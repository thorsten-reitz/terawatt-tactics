const fs=require('fs'),read=n=>fs.readFileSync('d9/'+n,'utf8'),json=n=>JSON.parse(read(n)),lines=n=>read(n).trim().split(/\r?\n/),sum=a=>a.reduce((x,y)=>x+y,0),fix=x=>Math.round(x*10000)/10000
const ne=json('ne').features,city=lines('cities500.txt').map(l=>l.split('\t')).filter(c=>['ES','DK','PL','AT'].includes(c[8])&&+c[14]>0).map(c=>[c[1],+c[5],+c[4],+c[14],c[8]]).sort((a,b)=>b[3]-a[3])
const flat=g=>(g.type==='MultiPolygon'?g.coordinates.map(p=>p[0]):[g.coordinates[0]]).map(r=>r.map(([x,y])=>[fix(x),fix(y)]))
function inside([x,y],r){
 let v=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 let [a,b]=r[i],[c,d]=r[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)v=!v
 }return v
}
function area(r){return Math.abs(sum(r.map(([x,y],i)=>x*r[(i+1)%r.length][1]-y*r[(i+1)%r.length][0]))/2)}
function center(r){let x=0,y=0,a=0;for(let i=1;i<r.length;i++){let [b,c]=r[i-1],[d,e]=r[i],v=b*e-d*c;a+=v;x+=v*(b+d);y+=v*(c+e)}return a?[x/(3*a),y/(3*a)]:r[0]}
function locate(pt,list){
 let best=1e12,id=-1
 for(let i=0;i<list.length;i++){let d=list[i];if(d.rings.some(r=>pt[0]>=r.b[0]&&pt[0]<=r.b[1]&&pt[1]>=r.b[2]&&pt[1]<=r.b[3]&&inside(pt,r)))return i
 let t=km(pt,d.center);if(t<best){best=t;id=i}}
 return id
}
function bounds(r){let xx=r.map(p=>p[0]),yy=r.map(p=>p[1]);return [Math.min(...xx),Math.max(...xx),Math.min(...yy),Math.max(...yy)]}
function shape(name,polys){let rings=polys.filter(r=>area(r)>0).sort((a,b)=>area(b)-area(a));for(let r of rings)r.b=bounds(r)
 return {name,rings,center:center(rings[0]),area:sum(rings.map(area)),pop:0,gen:{}}}
function km(a,b){return 111*Math.hypot((a[0]-b[0])*Math.cos((a[1]+b[1])*Math.PI/360),a[1]-b[1])}
function simplify(r,eps){
 if(r.length<=3)return r
 const [x,y]=r[0],[a,b]=r.at(-1),u=a-x,v=b-y;let max=eps,p=-1
 for(let i=1;i<r.length-1;i++){let [c,d]=r[i],k=Math.max(0,Math.min(1,((c-x)*u+(d-y)*v)/(u*u+v*v||1))),h=Math.hypot(c-x-k*u,d-y-k*v);if(h>max){max=h;p=i}}
 return p<0?[r[0],r.at(-1)]:simplify(r.slice(0,p+1),eps).slice(0,-1).concat(simplify(r.slice(p),eps))
}
const csv=l=>l.match(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g).map(t=>t.replace(/,$/,'').replace(/^"|"$/g,''))
const rawWRI=lines('wri').filter(l=>/^(DNK|AUT|POL|ESP),/.test(l)).map(csv)
const cfg={
 DK:{iso:'DNK',load:40.67,hydro:.02,pv:5.1,on:4.87,off:2.64,bio:2.22,coal:1.6,gas:1.63,pump:0,op:2240,om:310,targets:[61,82,110],scale:.16,unit:1,sun:.10,wind:.242,cost:1.07,starts:4,inter:5.2,clean:.55},
 AT:{iso:'AUT',load:71.516,hydro:37.93,pv:11.6,on:4.48,off:0,bio:.56,coal:0,gas:4.46,pump:3.27,op:3200,om:530,targets:[95,116,141],scale:.22,unit:1,sun:.115,wind:.224,cost:1.02,starts:4,inter:4.5,clean:.45},
 PL:{iso:'POL',load:174.31,hydro:1.7,pv:24,on:10.7,off:0,bio:.70,coal:25.49,gas:5.43,pump:1.52,op:7400,om:1250,targets:[236,302,367],scale:.45,unit:1,sun:.111,wind:.24,cost:.84,starts:5,inter:4.2,clean:.29},
 ES:{iso:'ESP',load:250,hydro:30.3,pv:41.43,on:32.45,off:0,bio:.75,coal:1.26,gas:29.92,pump:3.42,op:9100,om:1570,targets:[335,419,511],scale:.65,unit:1,sun:.175,wind:.218,cost:.9,starts:6,inter:4.8,clean:.40}
}
function profiles(c){
 let years=[]
 for(let y of ['2023','2024','prod']){
 let a=json(c.toLowerCase()+y),N=a.unix_seconds.length,days=N>20000?N/96:N/24
 let by=n=>a.production_types.filter(p=>n.includes(p.name)),profiles=[]
 for(let names of [['Solar'],['Wind onshore','Wind offshore'],['Hydro Run-of-River','Hydro water reservoir'],['Load']]){
 let raw=by(names),day=Array.from({length:days},(_,i)=>sum(raw.map(p=>sum(p.data.slice(i*N/days,(i+1)*N/days).map(x=>Math.max(0,x||0)))))),avg=sum(day)/days
 profiles.push(day.map(v=>avg?Math.min(350,Math.round(100*v/avg)):100))
 }
 years.push(profiles)
 }return years
}
const packs={}
for(let [c,P] of Object.entries(cfg)){
 let f=ne.filter(x=>x.properties.adm0_a3===P.iso),district=[],zone=[],code=c.toLowerCase()
 if(c==='ES'){
 f=f.filter(x=>!['Ceuta','Melilla','Canary Is.','Islas Baleares'].includes(x.properties.region))
 for(let x of f){let d=shape(x.properties.name,flat(x.geometry));d.zone=x.properties.region.replace('Foral de Navarra','Navarra').replace('La Rioja','Navarra / La Rioja').replace(/^Navarra$/,'Navarra / La Rioja');district.push(d)}
 }else{
 let map=new Map
 for(let x of json(c==='DK'?'dkl':code).features){let p=x.properties,name=p.KOMNAVN||p.name||p.nazwa.replace(/^powiat /,'')
 if(c==='PL')name+=' #'+p.id;if(p.iso==='900')continue
 if(name==='Christiansø')name='Bornholm'
 let parts=map.get(name)||[];map.set(name,parts.concat(flat(x.geometry)))}
 let zones=f.map(x=>shape((x.properties.name_pl&&c==='PL'?x.properties.name_pl.replace('województwo ',''):x.properties.name).replace('Sjaælland','Sjælland'),flat(x.geometry)))
 for(let [name,parts] of map){let d=shape(name,parts)
 d.zone=zones[locate(d.center,zones)].name;if(c==='PL')d.name=name.split(' #')[0]
 if(c==='AT')d.zone=['','Burgenland','Kärnten','Niederösterreich','Oberösterreich','Salzburg','Steiermark','Tirol','Vorarlberg','Wien'][+jsonAT(name)]
 if(c==='DK'){let no=+jsonDK(name)
 d.zone=no<270||no===400?'Hovedstaden':no<410?'Sjælland':no<500?'Fyn':no<650||no===707?'Sydjylland':no<800?'Midtjylland':'Nordjylland'
 if([410,411,420,430,440,450,461,479,480,482,492].includes(no))d.zone='Fyn'
 if([253,259,265,269].includes(no))d.zone='Sjælland';if(no===270)d.zone='Hovedstaden';if([615,707].includes(no))d.zone='Midtjylland';if([773,787].includes(no))d.zone='Nordjylland'
 }
 district.push(d)}
 }
 function jsonAT(n){return jsonAT.cache??=new Map(json('at').features.map(x=>[x.properties.name,x.properties.iso[0]])),jsonAT.cache.get(n)}
 function jsonDK(n){return jsonDK.cache??=new Map(json('dkl').features.map(x=>[x.properties.KOMNAVN,x.properties.KOMKODE])),jsonDK.cache.get(n)}
 zone=[...new Set(district.map(d=>d.zone))].sort();district.forEach(d=>d.z=zone.indexOf(d.zone))
 let cities=[],ok=(x,y)=>c!=='ES'||(y>35.95&&x<3.5&&!(x>=1.2&&y<40.6))
 for(let [n,x,y,p,g] of city)if(g===c&&ok(x,y)){let d=district[locate([x,y],district)];d.pop+=p
 if(cities.length<10&&!cities.some(([n,a,b])=>km([a,b],[x,y])<({ES:123,PL:95,DK:49,AT:72})[c]))cities.push([n,fix(x),fix(y)])}
 let historic=[]
 for(let [iso,,name,,cap,y,x,k] of rawWRI)if(iso===P.iso&&ok(+x,+y)&&+cap>0){
 let d=district[locate([+x,+y],district)]
 d.gen[k]=(d.gen[k]||0)+(+cap)
 historic.push([name.replace(/[<>&]/g,''),+cap,fix(+x),fix(+y),k])}
 let rawNodes=lines('osm').filter(l=>l.includes('"country"=>"'+c+'"')).map(l=>{let a=l.split(',');return [+a.at(-2),+a.at(-1),+a[0],a[4],a[5]]}).filter(([x,y,i,k,b])=>b==='f'&&ok(x,y))
 for(let l of lines('osm')){let v=l.split(',');if(v[4]!=='joint'||l.includes('country'))continue;let x=+v.at(-2),y=+v.at(-1);if(x< -11||x>26||y<35||y>58)continue
 if(district.some(d=>d.rings.some(r=>x>=r.b[0]&&x<=r.b[1]&&y>=r.b[2]&&y<=r.b[3]&&inside([x,y],r))))rawNodes.push([x,y,+v[0],'joint','f'])
 }
 let nodes=rawNodes.map(([x,y,i,k])=>[fix(x),fix(y),district[locate([x,y],district)].z,i,+(k.toLowerCase()==='joint')])
 let ids=new Map(nodes.map((n,j)=>[n[3],j])),edges=[]
 for(let l of lines('lines')){let [,i,j,v,n,len,,u]=l.split(',');if(!ids.has(+i)||!ids.has(+j)||i===j||u==='True')continue
 let a=ids.get(+i),b=ids.get(+j)
 edges.push([a,b,+v||220,+n||1,Math.max(1,Math.round(+len/1000||km(nodes[a],nodes[b])))])}
 let dc=[]
 for(let l of lines('dklines')){let [,i,j,len,,u]=l.split(',');if(!ids.has(+i)||!ids.has(+j)||u==='t')continue;dc.push([ids.get(+i),ids.get(+j),+len/1000])}
 console.log(c,district.length,historic.length,nodes.length,edges.length,dc,zone.map((n,z)=>n+' '+district.filter(d=>d.z===z).length+'/'+nodes.filter(d=>d[2]===z&&!d[4]).length).join(', '),cities.map(a=>a[0]).join(' '))
 for(let a of cities)a[0]=({Copenhagen:'København',Vienna:'Wien',Warsaw:'Warszawa','Klagenfurt am Wörthersee':'Klagenfurt','Århus':'Aarhus'})[a[0]]||a[0]
 let geo=district.map(d=>[d.name,d.z,d.rings.filter((r,j)=>!j||area(r)>.0007).map(r=>{let a=simplify(r,c==='ES'?.008:.003);return a.length>3?a:r}),d.pop,fix(d.area),d.gen])
 packs[c]={dc,...P,gdp:json('GDP').value[json('GDP').dimension.geo.category.index[c]],geo,zone,nodes,edges,historic,cities,profiles:profiles(c)}
}
fs.writeFileSync('d9/packs',JSON.stringify(packs))

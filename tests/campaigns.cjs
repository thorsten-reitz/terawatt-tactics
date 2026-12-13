// Run with Node 22+ from a trusted local checkout. Executes the inline game.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8')
const game=html.split('<script>')[1].split('</script>')[0]
const data=new Map(),storage={getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value)}
function checks(){
 assert.equal(districts.length,expected)
 assert(districts.every(d=>d.i>=0&&zone(d.i)===d.z))
 assert.equal(s.country,CC)
 assert(!db.auto)
 assert(Number.isFinite(r.price))
 assert(Math.abs(netMonth*12-(P?P.op-P.om+P.gdp*.005:55493.5))<1e-6)
 for(let trip of [false,true]){
  begin(trip)
  for(let k=0;k<15;k++){
   const project=k<12?proposal(k,id,edge):reg7(k,id)
   assert.equal(project.duration[0]===0,trip)
   assert(project.cost>0&&project.duration[2]>0)
  }
  newDC7()
  assert.equal(pending7.duration[0]===0,trip)
  assert(programme7(16).duration[0]>0)
  for(layer=0;layer<6;layer++)draw()
  for(tab=0;tab<4;tab++)panel()
  settings();roadmap(true);startScreen()
  de=true;render();startScreen();assert(document.getElementById('dlg').innerHTML.includes(countryName()));de=false
  document.getElementById('saveName').value=trip?'Fast':'Regular'
  named()
  advance(1,1)
  tab=3;render()
  const before=JSON.stringify(s), modal=()=>document.getElementById('dlg').innerHTML
  function trigger(el,expr){
   let content=document.getElementById(el).innerHTML
   assert(content.includes('onclick="'+expr+'"'))
   // Inline event handlers see the button's id before the selected district.
   const id=''
   eval(expr)
   assert(modal().includes('Replay the past'))
  }
  trigger('head','replay()')
  assert(modal().includes(dotLabel(id)))
  homeId=(id+1)%districts.length
  trigger('head','replay()')
  assert(modal().includes(dotLabel(homeId)))
  trigger('side','replaySelected()')
  assert(modal().includes(dotLabel(id)))
  assert.equal(JSON.stringify(s),before)
  assert.equal(tab,3)
  restore(db.saves[0])
  assert.equal(s.t,0)
  assert.equal(s.trip,trip)
  assert.equal(s.country,CC)
  advance(360,1)
  assert(s.winDay&&s.t<=360&&s.streak===365)
  assert(Number.isFinite(score()))
  const final=JSON.stringify(s)
  replay(id,0);assert.equal(historyMonth,0)
  assert(modal().includes('less fossil backup'))
  replay(id,13);assert.equal(historyMonth,13)
  replay(id,s.t-1);assert.equal(historyMonth,s.t-1)
  assert.equal(JSON.stringify(s),final)
  layer=4;locate()
  const map=document.getElementById('map').innerHTML
  assert(map.includes('class="coverage"')&&!map.includes('data-p='))
  ranking(trip)
  console.log(CC,trip?'Power Trip':'Campaign',s.t,'months',score(),'points')
 }
 assert.equal(db.scores.length,1)
 assert.equal(db.tripScores.length,1)
 assert.equal(JSON.parse(localStorage.getItem(dbKey)).saves.length,2)
}
const play=new Function('document','localStorage','location','assert','expected',game+'\n;('+checks.toString()+')()')
for(const [code,count] of Object.entries({DK:98,AT:116,ES:47,PL:380,DE:434})){
 const elements={},doc={getElementById:id=>elements[id]??={close(){},showModal(){},addEventListener(){},focus(){}}}
 play(doc,storage,{hash:'#'+code},assert,count)
}
assert.equal([...data.keys()].filter(k=>k==='gridshift-v7'||k.startsWith('tt-v09-')).length,5)

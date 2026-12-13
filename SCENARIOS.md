# Scenario notes · 0.9.0

Each campaign controls one grid from January 2027 through December 2056. Neighbours provide limited emergency energy and cannot be built on. Germany retains the 0.8.1 calibration and district IDs. The table covers the four new packages.

| Scenario | Local areas / dispatch zones | Grid nodes / AC segments | Historical sites | 2025 reference TWh | 2045 A / B / C in TWh | Initial monthly starts |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| Denmark | 98 / 6 | 198 / 225 | 47 | 40.67 | 61 / 82 / 110 | 4 |
| Spain | 47 / 14 | 1,085 / 1,283 | 796 | 250 | 335 / 419 / 511 | 6 |
| Poland | 380 / 16 | 211 / 242 | 189 | 174.31 | 236 / 302 / 367 | 5 |
| Austria | 116 / 9 | 85 / 79 | 103 | 71.516 | 95 / 116 / 141 | 4 |

Denmark uses municipalities and groups islands into larger balancing zones. The existing Storebælt link is modelled at 600 MW. Poland uses powiats. Austria counts Vienna's 23 municipal districts separately. Spain covers the mainland only, combines Navarra and La Rioja, and uses a rounded mainland demand estimate. Spain's national GDP and national daily profiles serve as proxies. The simulation omits separate island markets and submarine supply routes to them.

## Budget assumptions

Amounts in € million per year. The transformation fund uses 0.5% of 2025 nominal GDP. Operator contributions and maintenance are gameplay estimates pending consistent TSO and DSO accounts. Annual net funds equal the first two contributions less maintenance. Project upkeep, price settlements and citizen contributions are calculated separately.

| Country | Operator allocation | GDP fund | Maintenance | Net funds | Standard project size vs Germany |
| --- | ---: | ---: | ---: | ---: | ---: |
| Denmark | 2,240 | 2,089.22 | 310 | 4,019.22 | 16% |
| Spain | 9,100 | 8,450.06 | 1,570 | 15,980.06 | 65% |
| Poland | 7,400 | 4,617.54 | 1,250 | 10,767.54 | 45% |
| Austria | 3,200 | 2,590.98 | 530 | 5,260.98 | 22% |

Standard wind, solar, gas, storage and hydrogen projects scale with country size. Nuclear units and interregional grid upgrades retain their original sizes. Regional works and research use separate cost scaling. Price multipliers and the three 2045 demand paths are game assumptions.

## Model limits

- Daily national load, solar, wind and hydro profiles cycle through 2023–25. Each series is normalized to its annual mean. Missing generation series fall back to flat output. Leap days repeat February 28 if needed. The warming slider changes demand. These are historical stress patterns, with no forecast of future weather.
- Demand interpolates between baseline sector shares and assumed 2045 sector quantities. Local weights use 78% population from sampled settlements and 22% geographic area. Industrial loads, plant locations and substations do not determine individual household connections.
- Regional wind, solar, coal and hydro allocation blends area or demand with historical site capacity. National totals are calibrated separately. Sites on the map illustrate historical infrastructure. Hydro output is seasonal. Pumped storage starts empty and is allocated by hydro share. District resilience estimates exclude shared storage.
- The model phases out legacy coal by 2030 in Denmark and Spain and 2049 in Poland. Legacy gas declines until 2050. Spanish nuclear output tapers between 2030 and 2036. These are simplified scenarios. New nuclear construction assumes policy approval even where current policy would prevent it.
- Residual deficits use a shared country import limit of 5.2 GW in DK, 4.8 in ES, 4.2 in PL and 4.5 in AT, derated to 78% normally and 35% during dark calms. Local bottlenecks and unmet deficits require local emergency generation. Both interrupt the clean streak. No adjacent country is simulated individually.
- Scores are separate by mode and country. The local storage quota is shared across countries. Named checkpoints can consume significant space late in a campaign.

## Maintaining the data

See [data sources](DATA-SOURCES.md). The four packages live in the inline **packs** JSON object. The optional Node converter in [tools](tools/pack.cjs) reads a local d9 directory from the working directory and writes d9/packs. No downloads are required to run the distributed game or tests.

Use the filenames in [the SHA-256 manifest](tools/input-sha256.txt). The files osm, lines and dklines are GridKit buses.csv, lines.csv and links.csv. The file ne is Natural Earth's ne_10m_admin_1_states_provinces GeoJSON. Use GeoNames cities500.txt, wri for the historical CSV, dkl for DAGI kommuner.geojson, at for bezirke_95_geo.json and pl for powiaty-min.geojson. GDP is Eurostat JSON-stat for 2025 GDP. Country prefixes followed by 2023, 2024 and prod denote Energy-Charts public_power full-year JSON for 2023, 2024 and 2025 respectively.

Review zone order, units, source terms and totals before replacing the embedded JSON. Changing district or network indices requires a save migration. Run the regression tests after any revision.

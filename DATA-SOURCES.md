# Data, attribution and release checks

The game embeds all five scenarios in [index.html](index.html). The [MIT licence](LICENSE) covers the original game code. Third-party data retains its own terms. The links below document the sources identified in the prototype. Several links point to evolving datasets. The original extraction scripts, download dates and exact upstream revisions are not available in this package.

**Before public redistribution**, resolve the grid and boundary questions below and record the applicable attribution and reuse terms for the German statistical extracts. This also matters for the map shown in the screenshots. The game works offline, so publishing the HTML distributes the embedded data.

## Additional countries in 0.9.0

Data processed on 13 December 2026. The input manifest in [tools](tools/input-sha256.txt) records checksums for the offline conversion script. The source downloads are excluded. [Scenario notes](SCENARIOS.md) distinguish calibration from assumptions.

- DK boundaries from [DAGI](https://github.com/ok-dk/dagi), Geodatastyrelsen & Danske Kommuner, FOT 2014-02-13, 1:500,000. Review applicable reuse terms.
- AT districts from [Flooh Perlot](https://github.com/ginseng666/GeoJSON-TopoJSON-Austria), Statistik Austria, January 2021, simplified 95% file, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Austrian annual consumption from [E-Control 2025 electricity balance](https://www.e-control.at/documents/d/guest/e-control-statistikbroschuere-2026-pdf#page=32).
- PL powiats from [ppatrzyk/polska-geojson](https://github.com/ppatrzyk/polska-geojson), GUGiK PRG, simplified powiaty-min extract. Check upstream terms.
- ES provinces and regional assignment from [Natural Earth](https://www.naturalearthdata.com/), public domain Admin 1, 1:10m. All boundary sets simplified further, retaining exterior rings. Islands and small features may be omitted.
- [GeoNames cities500](https://download.geonames.org/export/dump/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), city labels and local population weights. See GridKit and WRI below for transmission and historical plant locations. The same grid rights issue applies to all five countries.
- [Fraunhofer ISE Energy-Charts](https://api.energy-charts.info/) public_power for DK, ES, AT and PL in 2023–25. Values grouped by day, normalized, capped and rounded. Check dataset-specific terms and underlying provider attribution before publishing. National installed capacities are rounded and adapted from available installed_power, [Eurostat capacity](https://ec.europa.eu/eurostat/databrowser/view/nrg_inf_epcrw/default/table) and scenario estimates.
- [Eurostat GDP](https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table), B1GQ, CP_MEUR, 2025. [Our World in Data Energy](https://github.com/owid/energy-data) used for annual demand and hydro reference values. Check original providers for derived series.

## Germany and shared datasets

## Embedded maps and site records

### Transmission network

The schematic is based on the [unofficial ENTSO-E dataset processed by GridKit](https://github.com/PyPSA/pypsa-eur/tree/master/data/entsoegridkit), distributed by the PyPSA-Eur authors. The Germany scenario uses a simplified 2022 network with 478 nodes and 614 base segments. Coordinates and electrical attributes are compacted, nodes assigned to zones and corridors aggregated. The game estimates ratings, internal flows and new routes.

The [PyPSA-Eur REUSE metadata](https://github.com/PyPSA/pypsa-eur/blob/master/REUSE.toml) lists the GridKit directory under CC BY 4.0. The [PyPSA-Eur data inventory](https://pypsa-eur.readthedocs.io/en/v2026.02.0/data-repos.html) labels the upstream ENTSO-E licence unknown. Confirm the terms of the specific network extract, including its upstream map rights, or replace it with an explicitly redistributable network.

### Districts

Historical administrative geography comes from [deutschlandGeoJSON by isellsoap](https://github.com/isellsoap/deutschlandGeoJSON), which credits DIVA-GIS. The game uses 434 historical shapes, simplified and encoded for offline display. The set includes older boundaries and names. It is unsuitable for identifying current administrative jurisdictions.

The [repository licence](https://github.com/isellsoap/deutschlandGeoJSON/blob/main/LICENSE.md) uses the Unlicense. Check the original boundary dataset and its terms separately, or substitute a versioned open boundary product.

### Generation sites

World Resources Institute and Global Energy Observatory collaborators, [Global Power Plant Database](https://github.com/wri/global-power-plant-database), [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Changes include geographic and field selection, compressed coordinates and display by fuel type. Historical markers illustrate locations and do not add a second copy of capacity to the regional fleet. Display does not imply current operation or endorsement.

## Scenario references

| Source | Use and interpretation |
| --- | --- |
| Bundesnetzagentur, [MaStR renewable statistics](https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EE-Statistik/DL/EEStatistikMaStR.pdf?__blob=publicationFile&v=57) | Regional capacity assumptions labelled September 2026 in the game. The model apportions onshore capacity across districts. |
| Bundesnetzagentur, [monitoring report](https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Monitoringberichte/MonitoringberichtEnergie2026.pdf) | Reference for electricity and operator aggregates. The budget and maintenance figures are fixed scenario inputs. |
| Bundesnetzagentur, [electricity network development scenario framework](https://bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/NEP/DL_Szenariorahmen/2025/Genehm_SR_2025Strom.pdf?__blob=publicationFile&v=2) | Sector demand assumptions for 2037 and 2045. Interpolation and time profiles belong to the game. |
| [Destatis national accounts](https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen/Inlandsprodukt/Tabellen/bip-bubbles.html) | GDP reference. The annual 0.5% transformation fund is a game rule. |
| [PyPSA technology data](https://github.com/PyPSA/technology-data) | Reference for technology costs and performance. Portfolio sizes, cost curves, construction durations, approval effects and programme outcomes are gameplay assumptions. |
| Umweltbundesamt, [climate impact and risk analysis](https://www.umweltbundesamt.de/sites/default/files/medien/479/publikationen/kwra2021_teilbericht_zusammenfassung_bf_211027_0.pdf) | Climate context. Weather is generated by the game. Warming options adjust demand without forecasting actual dates or weather events. |
| German Coal Phase-out Act, [Annex 2](https://www.gesetze-im-internet.de/kvbg/anlage_2.html) and [section 4](https://www.gesetze-im-internet.de/kvbg/__4.html) | Basis for lignite retirement milestones. The game simplifies timing and available capacity. Hard coal and gas reductions use scenario rules. |

## What the model adds

The six inherited HVDC projects represent Ultranet, A-Nord, two SuedLink connections and two SuedOstLink connections. The game maps them to nearby nodes and assigns construction instalments and opening months. See the [Federal Network Agency project register](https://www.netzausbau.de/) for real project information.

Local feeder capacities, district demand weights, public reactions, land limits, imported fuel availability, weather sequences and technology breakthroughs are simulated. The [simulation guide](SIMULATION.md) explains how they affect play.

## When updating a dataset

Record the publisher, download URL, date, revision or checksum, licence, attribution and transformations. Keep a reproducible import script and compare totals before and after conversion. Recheck the map screenshots after geometry changes.

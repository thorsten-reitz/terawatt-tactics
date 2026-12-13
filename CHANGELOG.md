# Terawatt Tactics changelog

## 0.9.1 · 2026-12-13

- Fixed Replay from the header and System. Header Replay prefers the pinned district. System uses the current selection. Both unlock after the first settled month.
- Moved Legal & Privacy next to Settings. It remains available on the start screen.
- Added collision checks for map labels. Resilience prioritizes district percentages and hides project and station markers. Other project layers show counts where space permits.
- Added regression tests for replay selection, campaign integrity and resilience labels.

## 0.9.0 · 2026-12-13

- Added Denmark, mainland Spain, Poland and Austria to the bilingual country picker.
- Separated saves and scores by country. Kept Germany’s existing storage key.
- Added regional maps, daily profiles, storage, retirements and national budgets. See [scenario notes](SCENARIOS.md).
- Added automated full campaign checks for both modes in all five countries.

## 0.8.1 · 2026-12-13

- Added English and German publisher and privacy information on the start screen and below the turn controls. Save data and gameplay are unchanged.

## 0.8.0 · Preview · 2026-12-13

First repository package for the German scenario. This version label identifies the package and does not imply a published Git tag.

- Replaced the twin-pylon draft with an interlocking TT monogram. Both wordmark lines use the same cap height and tracking. Added a matching SVG favicon.
- Bundled the game as a self-contained HTML file with English and German controls.
- Added standalone vector assets, two gameplay screenshots, a simulation guide and source notes.
- Retained the previous Terawatt Tactics save key and scoring rules.

### Included from the playable prototypes

- **Terawatt Tactics** introduced Power Trip and separate scoreboards for the two game modes.
- **Gridshift v7** added four dispatch periods per day, local distribution limits, district upgrades, HVDC projects, research programmes and retrospective investment comparisons.
- **Gridshift v6** introduced strategy delegation, fund accounting, technology and retirement schedules, line histories and the 365-day victory condition.
- Earlier prototypes introduced the German map, monthly turns, local participation, project construction, regional resilience, historical comparisons and named saves.

## Known limitations

- The network and weather are simplified. Historic districts and generation markers do not establish current administrative boundaries or plant status.
- The two scoreboards separate modes but do not normalise for settings or delegation.
- Data provenance and redistribution questions are tracked in [DATA-SOURCES.md](DATA-SOURCES.md).

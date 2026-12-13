<img src="assets/logo-dark.svg" width="360" alt="Terawatt Tactics">

**Can you get through a whole winter without burning fossil fuels?**

You have 30 years to run Germany’s energy transition. Build generation, move electricity across the country and store enough for the days when the wind drops and the sun barely appears. Win by completing **365 consecutive days without fossil backup** before the end of 2056.

[Download the standalone game](https://github.com/thorsten-reitz/terawatt-tactics/raw/refs/heads/main/index.html) · [Simulation guide](SIMULATION.md) · [Data and attribution](DATA-SOURCES.md) · [Changes](CHANGELOG.md)

![Country selection](screenshots/countries.jpg)

## Five campaigns · 0.9.1

Choose one country before starting. Open **Game** to switch. Each country keeps its own autosave, named checkpoints and two leaderboards. Existing 0.8.1 saves remain under Germany at the same browser origin. The language preference applies across countries.

| Country | Local areas | Opening challenge |
| --- | ---: | --- |
| Germany | 434 | Carry northern wind south as lignite retires. |
| Denmark | 98 | Balance wind swings across the Great Belt. |
| Spain (mainland) | 47 | Store midday solar and replace retiring nuclear units. |
| Poland | 380 | Replace coal while connecting Baltic wind to inland demand. |
| Austria | 116 | Balance winter demand with seasonal hydro and Alpine storage. |

[View Austria](screenshots/austria.jpg) · [Scenario assumptions](SCENARIOS.md)

![Germany in January 2027 with the Oldenburg district selected, transmission routes and project options](screenshots/gameplay.jpg)

## Play

Save [index.html](index.html) and open it in a modern browser. The map, simulation, logo and favicon are embedded. No server, build step, user account or network connection is needed. Use **DE** or **EN** to switch languages. The [compact layout](screenshots/compact.jpg) puts the project panel below the map.

| Mode | What changes |
| --- | --- |
| Campaign | Planning and public participation take time. Offering local shares can shorten this phase. |
| Power Trip | New builds skip planning and public participation. Permits, construction, programme timelines and budgets still apply at standard speed. |

Both modes have their own local high scores. Use **Settings** before settling the first month to choose demand, warming and green hydrogen availability.

## Your first three decisions

1. **Where is power missing?** Open **System** and compare emergency imports with curtailment. Click a district on **Local grid** to check whether its connection limits what it can use or export.
2. **What would help?** Select a project under **Generation**, **Grid** or **Storage**. Compare the first year of operation with and without it. Once you have settled some months, try the historical replay too.
3. **When should you build?** Check the commissioning date, offer citizen equity where available and start a project. **Next month** settles the forecast. Open **Pipeline** to review progress or accelerate eligible projects.

Use **Roadmap** for technology programmes and retirements. **Ledger** shows the transformation fund draw. **Run…** lets you delegate several months with a strategy or advance without ordering new projects.

## An experiment

Create a named checkpoint before expanding a congested district. Try a local grid upgrade, run a year and record the curtailment and fossil backup. Restore the checkpoint, add generation instead and repeat with the same weather. Did the extra power reach the people who needed it?

## Saves and privacy

Open **Legal & Privacy** or **Impressum & Datenschutz** from the start screen or in the header beside Settings for publisher details, hosting information and deletion instructions. Contact [info@playterawatt.com](mailto:info@playterawatt.com).

The game keeps autosaves, named checkpoints, preferences and scores in browser local storage. Use the same browser profile and address to return. Moving the file, switching to a hosted site or clearing site data can make saves unavailable. Local file storage behaviour varies by browser. The JSON download is a snapshot for inspection. This release has no JSON import interface.

## Development and hosting

Edit the HTML, CSS and JavaScript in `index.html` directly. The SVGs in [assets](assets) are reusable artwork. Keep the inline artwork in sync when changing the brand. Check a new game in both languages and modes, start a project, advance a month and reload a checkpoint.

Run `node tests/campaigns.cjs` with Node.js 22 or newer to check all ten campaigns. This optional test runs the embedded engine against a minimal browser stub.

After reviewing [third-party data terms](DATA-SOURCES.md), the repository root can be served as a static site. For GitHub Pages, select **Settings → Pages → Deploy from a branch → main → / (root)**.

## Scope and licence

The game models electricity demand, including assumed electrification of transport, heating and industry. Winning does not establish economy-wide carbon neutrality. All outcomes are educational scenarios.

The original game code uses the [MIT licence](LICENSE). Third-party datasets have separate terms. See [DATA-SOURCES.md](DATA-SOURCES.md) for attribution and unresolved redistribution questions.

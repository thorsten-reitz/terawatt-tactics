# How Terawatt Tactics works

All five scenarios start in January 2027 and run through December 2056. The player acts once a month. The simulation settles electricity use in four six-hour blocks per day. The main dashboard previews the current month. Only settled days count toward the winning streak.

The following describes Germany and the shared mechanics. [Scenario differences](SCENARIOS.md) cover the four additional countries, including their demand curves, historical profiles and backup rules.

## From demand to dispatch

1. **Demand.** The selected path interpolates six sector series from a 2025 baseline through 2037 and 2045. These cover households, commerce and services, industry, transport, electrolysis and district heat. The final values stay flat after 2045. A regional weight, season, weekends, weather and a warming assumption shape demand. The 2045 totals displayed in Settings are rounded scenario labels.
2. **Time of day.** Starting demand multipliers for the four periods are 0.77, 1.08, 1.00 and 1.15. Solar multipliers are 0, 1, 2.8 and 0.2. Both profiles average to one. Flexibility programmes shift demand between periods. Wind and solar depend on deterministic weather factors, including multi-day dark, calm spells in some winter months. Replaying the same month reproduces the same weather.
3. **Local delivery.** Wind and solar enter stylised district feeders. Local consumption and a shared transformer limit determine how much can flow to or from the zone. Excess production can be curtailed. Supply that cannot enter through the transformer requires emergency backup. Storage and large generators connect upstream, so a battery may leave a local bottleneck unresolved.
4. **Transfers.** The game balances surpluses and shortages along available paths between 15 dispatch zones. Bremen shares a zone with Niedersachsen. AC corridors pool capacity. HVDC connects only its end zones. A direct-current link can move power past intermediate bottlenecks. Drawn routes are schematic.
5. **Storage and backup.** After initial transfers the model tries stored energy, charges from remaining local zonal surpluses, then uses eligible imported green hydrogen, fossil gas, the legacy fleet and emergency supply for residual deficits. Each supply step can trigger another exchange. Stored energy carries into the next month. Balances use GW for power and GWh for energy.

This is a capacity-constrained dispatch heuristic. It does not solve AC power flow, unit commitment, voltage stability, line losses or contingency security. Six-hour averages can miss short peaks. Costs do not determine an optimal dispatch.

## Reading the map

| Display | Interpretation |
| --- | --- |
| Network | 614 base line segments. Interzonal segments share their corridor’s utilisation. Internal line flows are estimated from a linear network approximation after dispatch. |
| Line charts | Up to 30 or 365 settled days. Absolute daily mean flow can hide peaks and reversals. The hours-at-limit counter uses six-hour blocks. |
| Local grid | Peak requested loading of synthetic district connections. Red indicates curtailment or a shortfall. The district panel separates the two and shows a rolling history. |
| Resilience | A separate local self-supply test. Local storage starts empty each month. The test excludes outside grid support, imported fuels and pooled storage. It does not predict survival during an outage. |
| Land | An illustrative site budget derived from district size and existing facilities. It does not establish legal or physical suitability. |

The 434 historical areas use softened area weights as a demand proxy. Existing land-based wind and solar are apportioned by area. District ratings reflect baseline generation, demand and distance to a substation. Routine renewals add 0.28% of base capacity per month, capped at 70%. Smart grid, reinforcement and expansion add 9%, 20% or 50% of the original rating.

## Investment and construction

At the start you have six project starts per month. The allowance grows at eight-year intervals and can increase through workforce investment. Orders reserve their sites and normally use the full agency share of capital at order time. Six inherited HVDC projects instead draw scheduled instalments. Their remaining costs and commissioning months are assumptions.

Campaign projects go through planning and participation, permitting and construction. Local support and citizen equity affect the first phase. Power Trip skips that phase. Standard project fast tracking adds 18% of base cost and cuts durations by about a quarter, subject to rounding. Research, pilot and rollout stages have separate timing. Up to three programmes can run concurrently.

The retirement schedule distinguishes normal service from permanent closure. Hard coal falls to zero in 2039 in the scenario. Legacy gas loses 4 GW in January 2035, 2040, 2045 and 2050. Player-built plants remain in service. Biomass appears in the inventory only.

## Storage assumptions

| Technology | Base duration | Round-trip efficiency |
| --- | ---: | ---: |
| Battery | 4 h | 87% |
| Pumped hydro | 12 h | 79% |
| Flow battery | 16 h | 74% |
| Hydrogen reserve | 240 h | 36% |
| Synthetic methane | 720 h | 32% |

Synthetic methane requires a gas plant in the same zone to generate power. Dedicated programmes can extend flow battery duration to 64 hours and hydrogen reserves to 600 hours. The hydrogen import option becomes available in 2040 and needs peakers. The model treats qualifying imported hydrogen as clean.

## Budget and score

The scenario holds annual funding constant in model euros.

| Annual item | € billion |
| --- | ---: |
| Operator allocation | 37.585 |
| Transformation fund, set to 0.5% of assumed GDP | 22.6485 |
| Existing maintenance | −4.740 |
| Net allocation | 55.4935 |

One twelfth is available each month. Ordinary spending uses operator money and savings first, then draws on the transformation reserve. Programme funding draws directly from that reserve. Citizen equity reduces the agency payment. The ledger separates project draws, upkeep and shortfalls.

System price includes assumed operating costs, monthly capital charges, maintenance, fossil generation, hydrogen and emergency purchases. The budget receives 32% of the difference between €115/MWh and the modelled price, multiplied by demand in MWh. A high price produces a debit. National trust also responds to price.

A day counts if fossil backup including emergency supply is at most 0.000001 GWh, a numerical tolerance. A larger value resets the streak. Nuclear and qualifying imported hydrogen count as clean in this operational measure. At day 365 the game stops, even partway through a month.

For a victory, let M be months begun and D be cumulative transformation fund withdrawals in € billion. The full 30-year reference fund is €679.455 billion.

```text
time points = 600000 × (361 − M) / 360
fund points = 400000 × clamp(1 − D / 679.455, 0, 1)
score       = round(time points + fund points)
```

Each browser keeps up to 50 winning campaigns per mode, retaining the best entry per campaign. Changing difficulty or delegating decisions can affect comparability.

## Comparing projects

The historical comparison assumes the proposed asset was online at the beginning of the last 12 settled months, or the shorter available history. The forward comparison starts at commissioning and runs up to a year within the campaign. Each pair uses the same starting storage, demand, weather and other committed projects. Differences include capital charges and upkeep. Replaying a past month from the header instead compares the historic system with today’s portfolio.

For a useful experiment, compare backup, curtailed energy, emergency imports and system cost together. Increasing transfer capacity has little value during a nationwide shortage with no surplus to move.

See [data and assumptions](DATA-SOURCES.md) for provenance.

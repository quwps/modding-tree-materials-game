# Prism Drift

Grow 96 crystals across twelve regions. Open index.html in a modern browser. No build, downloads, API keys, server or external assets required. On GitHub Pages publish main at the repository root.

## Playing

Start by tapping O once for quartz. The limiting element controls how much of the incoming feed can be used. The game models idealized atom ratios, including flattened hydrates and selected endmembers, with a passive growth floor. It is a fictional economy, not laboratory guidance. Spend insight on tools. Quartz enables automatic purchases. Periclase opens catalyst choices. Medals grant a permanent additive growth bonus for the current expedition. Each region trades tools and insight for new rules. The run ends when Tridymite completes and the sky lights up. A remix offers a faster route with shifted catalyst preferences and new lattice patterns.

## Timing observations

Accelerated runs used the same simulation as offline play with 30-second maximum steps. Active policies claim all, spend one available pulse and set the preferred catalyst at visits. No trial bonuses. All times in hours, rounded. Visits start at zero. These are simulations, not human play times.

|Visit interval and policy|First region|After 48|After 96|Longest specimen|
|---|---:|---:|---:|---:|
|30 min balanced|4.08|214.93|456.65|8.61|
|2 h output, mixer from region 3|4.19|216.39|414.38|7.28|
|4 h study|4.23|278.36|583.08|11.63|
|No input after start|4.28|299.46|642.36|12.69|
|5 min study, exact feeds and immediate lattice solutions at visits|2.52|136.24|247.38|4.71|
|4 h study, mixer from region 3|4.23|245.98|471.65|9.11|

The first pass took 812 hours unattended and failed the exact-feed save invariant for large formulas. Increased feed range to 20, softened penalties for imperfect mixes, added an automatic mixer tradeoff, and retuned targets. Four-hour check-ins approximate six visits per day. The model includes no sleep schedule. Continuous visible play may buy tools sooner than offline processing. Slow specimens still span hours. Repeated phase puzzles and automatic growth account for much of the duration. No claim of 500 hours of unique active tasks or long-term enjoyment.

Node checks covered two first purchases within floating-point tolerance, an eight-hour JSON round trip, invalid state rejection, all 96 perfect feeds, all 384 campaign boards by binary elimination, a full cycle of 239 charge challenges by enumeration, three unattended purchase policies, final state stability and a 21.54-hour simulated unattended remix.

## Sources and design

- [The Modding Tree](https://github.com/Acamaeda/The-Modding-Tree) and [MIT license](https://github.com/Acamaeda/The-Modding-Tree/blob/master/LICENSE). Reviewed the layer API, start data, resource and reset requirements. This game uses its own finite-number simulation and DOM renderer. It is not a drop-in TMT mod.
- [Universal Reconstruction discussion](https://forums.moddingtree.com/t/universal-reconstruction/85) informed testing of multiple routes and preservation of saves.
- [Celestial Incremental](https://icecreamdudes.github.io/celestial_incremental/) informed reward-bearing medals, automation, and jukebox design. Original procedural pixel illustrations and synthesized music. No third-party implementation, music or sprites bundled.
- [Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Inline scripts and CSS avoid project path dependencies.

## Local development

In the development archive run python3 build.py to join the four sources. Run cat src/core.js tests/check.cjs | node and cat src/core.js tests/sim.cjs | node to reproduce checks and durations.

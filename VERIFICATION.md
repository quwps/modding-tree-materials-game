# Prism Drift · release verification

Tested the live GitHub Pages build after commit 41ba2b1. The earlier build stopped before drawing the controls. The corrected renderer passed the checks below.

## Chrome playtest

- Started with Quartz, balanced oxygen and silicon to 100%, purchased a Collector, activated a pulse and unlocked Autobuy. Completed the first charge trial with counts 3, 6 and 4. Claimed the first medal and checked its 0.6% bonus.
- Exported the early run at 2/96. Imported a fresh test save with about 250 simulated hours away. The browser reached Fayalite at 41/96 in Glass Garden. Matching the feed and choosing Output raised growth from 19.89 to 31.15 units per second. Claiming 41 medals gave 24.6%.
- At 375 × 812 CSS pixels the lab, medal grid, puzzles and settings all fit the viewport horizontally. This was a desktop browser emulation.
- Imported a fresh test save with 700 simulated hours away. The game stopped at 96/96 after 642 h 21 min. Started a 30× remix and observed Quartz, then Periclase. Restoring the automatic backup brought the completed run back.
- Reimported the original exported save. After reloading, the Collector remained at level 5 and the third specimen continued growing. Music and effects switched independently. No listening study or broad device compatibility test was conducted.

The hands-on checks sampled the opening, middle, ending and remix. The long intervals came from adjusted save timestamps. They do not represent hundreds of hours of human testing.

## Simulated schedules

Each visit claims medals, picks the favored catalyst, spends one pulse if available, and enables the mixer from region 3 onward. Every row uses automatic buying after Quartz. No puzzles were solved for these runs. Times include the intervals away. The engine stops at completion even if the next visit would be later.

|Daily visits|Priority|Visits before ending|48 crystals (h)|96 crystals (h)|Longest crystal (h)|Longest phase (h)|
|---|---|---:|---:|---:|---:|---:|
|08, 13, 18, 23|Balanced|68|221.43|407.79|7.84|3.07|
|08, 13, 18, 23|Output|73|223.77|434.28|7.62|3.40|
|08, 13, 18, 23|Study|80|247.82|476.49|9.17|3.86|
|08, 15, 23|Balanced|52|222.52|409.20|8.57|3.75|
|08, 15, 23|Output|55|229.16|434.35|8.40|3.68|
|08, 15, 23|Study|60|248.19|479.30|8.78|3.92|
|08, 20|Balanced|35|223.89|411.12|8.18|3.67|
|08, 20|Output|37|230.32|437.20|8.04|3.64|
|08, 20|Study|40|254.32|477.41|9.43|4.17|

All nine reached eight crystals after about 4.28 hours. Each visit uses one offline calculation. A separate 30-second trace estimates intermediate milestones and checks for invalid values. The traces rejoin at each visit. Rounding the purchase checks around phase boundaries changed the recorded ending by at most 1.61 seconds in these trials.

The 500-hour target is approximate. Balanced automation can finish about four days sooner. There can be hours between phase changes. Optional charge trials stay available, but repeating them is not required. The simulations cannot establish long-term enjoyment.

## Reproduce

From a trusted checkout with Node 24 and Python 3, extract the simulation from the standalone page and run the overnight tests.

```sh
python3 -c "from pathlib import Path; print(Path('index.html').read_text().split('<script>')[1].split('const cache=new Map()')[0]); print(Path('overnight.cjs').read_text())" | node
```

Output columns give the gaps between visits, policy, visit count, estimated hours to 8, 48 and 96, direct completion hours, maximum timing difference in seconds, longest specimen hours and longest phase hours.

# Prism Drift 2.0 · engine checks

Run node verify.cjs from the checkout. The script loads the actual scripts from index.html into a Node VM, with browser storage, timers and Vue rendering stubbed. It tests the TMT layer runtime independently of browser rendering.

Passed with Node 24 on 2026-12-17

- First feed adjustment, native Collector buyable, milestones and medal claiming
- TMT autosave format round trip and migration from a first-edition snapshot with the original preserved
- Navigation among all five layers and a simulated 250-hour absence reaching Fayalite
- A simulated 700-hour absence stopping at 96 achievements and 12 regional milestones
- Recovery of all 96 medal rewards, remix reset and remix completion

Run node overnight.cjs for the nine schedules in PLAYTEST.md. Columns give hours between visits, upgrade priority, visits, and cumulative hours at 8, 48 and 96 specimens. All nine runs matched the first edition's completion times to two decimal places. The accelerated schedules are simulations, not long-term human playtests.

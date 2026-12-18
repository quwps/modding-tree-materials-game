# Prism Drift · The Modding Tree 2.7

[Play on GitHub Pages](https://quwps.github.io/modding-tree-materials-game/)

Grow 96 minerals across 12 regions. Adjust elemental feeds to the idealized formula, solve lattice and charge puzzles, and collect medals. Each region resets the lab tools. Finish Tridymite to unlock a 30× remix.

## How to play

Select How to play from any layer for the relevant chapter. The guide covers growth phases, element ratios, tools, automation, puzzles, medals, regional rules, saving, sound, accessibility and the remix. Open a numbered region for its specimens and effects. Use Settings for larger text, a plain font or higher contrast.

Tab and Shift + Tab move through controls. Enter or Space activates a button. Arrow keys move between lattice sites. Escape closes help. The skip link at the start jumps to the current layer.

## The port

This is a TMT mod. The framework source comes from Acamaeda/The-Modding-Tree at [4d8a86c](https://github.com/Acamaeda/The-Modding-Tree/tree/4d8a86cfb3c59ef3ef4c222f21ef4fbee980c621). The app loads the framework scripts in order from the root, without a bundler or dynamic loader. The framework uses Vue 2.7.16 from unpkg. An internet connection is required for initial loading. Offline production works while closed.

- tmt-base.js contains break_eternity and layer support. tmt.js includes the TMT loop, temporary data, Vue components, utilities, canvas, theme, options and saves. Source boundaries are labeled.
- mod.js configures the mod. layers.js registers Lab, Puzzles, Medals, Atlas and Settings with addLayer. The layer tree and region selector stay visible beside the active layer on desktop and above it on phones.
- chemistry.js holds the bounded phase and stoichiometry calculations. The lab layer integrates changing rates and automation in substeps. TMT owns the clock, resources, buyables, milestones, achievements and saves.
- interface.js registers a custom layer-tab component for the pixel UI. art.js draws the original scenes and synthesizes audio.
- THIRD_PARTY.md contains license notices. Celestial Incremental inspired the presentation. No game code or assets from that project are included.

## Saves

On the first load in the same browser profile and origin, a valid prism-drift-1 save migrates automatically into prism-drift-tmt. The original stays untouched. Settings exports a portable JSON game snapshot for both editions. Import rebuilds native progress from the snapshot and stores the previous run in a separate backup slot. Use one active tab. If you last played on a different device or origin, import the exported JSON there.

## Testing

Run node verify.cjs and node overnight.cjs in this directory with Node 24. See VERIFICATION.md and PLAYTEST.md for methods and results.

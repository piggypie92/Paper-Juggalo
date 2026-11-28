# Paper Carnival — Plain-English Customization Guide

Everything in **Paper Carnival — The Dark Carnival Gallery** is built so you can edit dialogue, character outfits, combat stats, Paper Mario feel, and SVG rigs without untangling engine code.

## Live In-App Customization Studio (`[C]` Key)

Press **`C`** (or click **Customize [C]**) in either room at any time:
- **Protagonist Tab:** Change display name, facepaint preset (`classic-triangles`, `jagged-smiles`, `milenko-diamond`, `minimal-goth`), hand prop (`faygo-moon-mist`, `faygo-redpop`, `rusty-mic`), and hoodie/accent/shoe colors live.
- **PM Feel Tab:** Switch instantly between **PM64 Classic**, **TTYD Standard**, and **SPM Bold Vector**, or tune ink stroke width, white sticker halo, flip speed, and Web Audio SFX volume.
- **Dialogue Tab:** Pick any greeting or Violent J Tattle line, edit it live with `[wave]`, `[shake]`, and `[color=#hex]` tags, test it immediately in-game, and click **Download Updated `dialogue.json`**.
- **Rigs & Export Tab:** Preview all 13 modular SVG rigs in any animation state and export `customizationConfig.json`.

## Direct File Cheatsheet

- **Rewrite any spoken text or Tattle:** `src/data/dialogue.json`
- **Change default outfit, colors, or feel preset:** `src/data/customizationConfig.json`
- **Tune walk speed, jump gravity, Action Command windows, Guard/Superguard ms:** `src/data/paperMarioMechanics.json`
- **Edit Joker's Card lore, pedestal positions, or Star Spirit Power damage/CP cost:** `src/data/jokerCards.json`
- **Edit or add Midway Battle Stage enemies:** `src/data/enemies.json` + add matching SVG rig in `src/assets/rigs/enemyRigs.ts`
- **Refine modular SVG shapes or limb pivots:** `src/assets/rigs/partyRigs.ts`, `src/assets/rigs/spiritRigs.ts`, `src/assets/rigs/enemyRigs.ts`

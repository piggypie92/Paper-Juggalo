# Master Build Plan & Starter Prompt for Google AI Studio
## Project: *Paper Carnival — The Dark Carnival Gallery*

> **EXECUTION DIRECTIVE FOR GOOGLE AI STUDIO:**
> Treat this document as an exhaustive, zero-placeholder engineering specification for a **React 18 + TypeScript + Vite + Tailwind CSS** web application.
> 1. **Execute Phase 1 (Tasks 1–11) immediately** in clean, complete files with zero `TODO` stubs or broken imports.
> 2. **Architecture Priority:** I plan to heavily edit, remix, and expand this game later (dialogue tone, protagonist facepaint/outfit, Paper Mario feel, SVG rig geometry, and new enemies). Keep **all** dialogue, stats, palettes, and tuning parameters externalized in JSON and expose an optional **in-app Customization Studio Drawer (`[C]`)** so I can tweak and export JSON configs live.
> 3. **Stop at the Upload Gate** after Phase 1 builds cleanly, then give me the concise Windows PC run + upload checklist so I can supply real Discogs data and Spriters Resource sprite measurements for **Phase 2**.

---

## 1. System Architecture & Repository Blueprint

### High-Level Hybrid Pipeline (AI Studio ↔ Local Windows PC)

```mermaid
graph TD
    subgraph Phase1["PHASE 1: AI Studio Immediate Playable Build"]
        CFG[src/data/customizationConfig.json] --> APP[src/App.tsx]
        MECH[src/data/paperMarioMechanics.json] --> GAL[Room 1: DarkCarnivalGallery.tsx]
        MECH --> BAT[Room 2: MidwayBattleStage.tsx]
        DLG[src/data/dialogue.json - PG-13 Editable] --> DBOX[DialogueBox.tsx]
        JC[src/data/jokerCards.json - 7 First Deck Cards] --> GAL
        JC --> BAT
        EN[src/data/enemies.json - chicken/richie/piggie] --> BAT
        RIGS[src/assets/rigs/*.ts - Modular Paper-Doll SVGs] --> PDR[PaperDollRig.tsx]
        SFX[src/utils/soundEngine.ts - Web Audio Synth] --> GAL
        SFX --> BAT
        CUST[CustomizationDrawer.tsx - Live Editor + JSON Export] --> APP
    end

    subgraph LocalPC["UPLOAD GATE: Local Windows PC Scripts"]
        PY1[scripts/pc_fetch_discogs.py] --> OUT1[pc_output/discogs_lore.json + album_refs/*.jpg]
        PY2[scripts/pc_measure_sprites.py] --> OUT2[pc_output/sprite_metrics.json + contact_*.png]
    end

    subgraph Phase2["PHASE 2: AI Studio Calibration & Art Upgrade"]
        OUT1 --> UP1[Upgrade jokerCards.json + Violent J Tattle Lore]
        OUT2 --> UP2[Calibrate SVG viewBox, strokeWidth, Head/Body Ratios & Silhouettes]
    end

    Phase1 --> LocalPC
    LocalPC --> Phase2
```

### Complete File Tree (32 Files — Well Under AI Studio's 1,000-File Limit)

```text
/
├── CUSTOMIZATION_GUIDE.md                 # Plain-English cheatsheet for editing everything later
├── docs/
│   ├── PC_UPLOAD_INSTRUCTIONS.md          # Step-by-step Windows CMD/PowerShell + upload guide
│   └── SPRITE_DOWNLOAD_LIST.md            # Exact Spriters Resource sheet shopping list
├── scripts/
│   ├── pc_fetch_discogs.py                # Local PC script: fetches 7 First Deck Discogs records & covers
│   └── pc_measure_sprites.py              # Local PC script: measures PNG sprite sheets & builds contact strips
├── src/
│   ├── App.tsx                            # Room router + global customization state + [C] Studio toggle
│   ├── main.tsx                           # Entry point importing styles/paperAnimations.css
│   ├── types/
│   │   └── game.ts                        # All strict TypeScript interfaces
│   ├── data/
│   │   ├── customizationConfig.json       # Protagonist presets, visual toggles, Paper Mario feel presets
│   │   ├── paperMarioMechanics.json       # Codified PM64 / TTYD / SPM physics, timing & combat math
│   │   ├── jokerCards.json                # All 7 First Deck Joker's Cards + Star Spirit Powers
│   │   ├── enemies.json                   # chicken, richie, piggie + reusable enemy template
│   │   └── dialogue.json                  # 100% of spoken text, Tattles & callouts (PG-13 default)
│   ├── assets/rigs/
│   │   ├── partyRigs.ts                   # Original Juggalo (customizable) + Milenko-era Violent J
│   │   ├── spiritRigs.ts                  # All 8 spirit rigs (7 cards, dual Jake & Jack, split Wraiths)
│   │   ├── enemyRigs.ts                   # chicken, richie, piggie modular paper-doll rigs
│   │   └── rigRegistry.ts                 # Unified rig lookup + palette/facepaint override resolver
│   ├── utils/
│   │   ├── dialogueParser.ts              # Parses [wave], [shake], [color=#hex], [pause=ms] tags
│   │   ├── galleryProximity.ts            # Pedestal & archway interaction range detection
│   │   ├── battleMath.ts                  # Damage, Action Command bonus, Guard/Superguard, Spirit Power math
│   │   └── soundEngine.ts                 # Procedural Web Audio API Paper Mario / Carnival SFX
│   ├── components/
│   │   ├── PaperDollRig.tsx               # TTYD-style layered SVG renderer with paper-flip & sticker halo
│   │   ├── DialogueBox.tsx                # Paper Mario speech box with typewriter, portrait & wobbly text
│   │   ├── StarPowerCardModal.tsx         # Detailed Joker's Card Star Spirit inspection card
│   │   └── CustomizationDrawer.tsx        # Toggleable [C] studio to customize protagonist, physics & dialogue
│   ├── scenes/
│   │   ├── DarkCarnivalGallery.tsx        # Room 1: 2.5D Hallway, partner trail, 7 floating card shrines
│   │   └── MidwayBattleStage.tsx          # Room 2: TTYD theater battle sandbox (chicken/richie/piggie)
│   ├── styles/
│   │   └── paperAnimations.css            # Keyframes for limb pivots, breathing bob, spirit hover, curtains
│   └── tests/
│       ├── mechanics.test.ts              # Verifies Paper Mario 1-3 mechanics spec
│       ├── dialogueParser.test.ts         # Verifies markup parser
│       ├── rigs.test.ts                   # Verifies all party, 8 spirit, and 3 enemy rigs + overrides
│       ├── loreIntegrity.test.ts          # Verifies 7 cards, dual Jeckel, split Wraiths, Tattle coverage
│       ├── galleryProximity.test.ts       # Verifies pedestal detection
│       └── battleMath.test.ts             # Verifies Action Command, Guard, Superguard & 7 Spirit Powers
```

---

## 2. Research Codification & Design Lock

### A. Paper Mario (First 3 Games) Mechanics Spec
Do not build a generic 2D platformer. Codify these exact traits from the first three Paper Mario titles into `src/data/paperMarioMechanics.json` and expose a preset switcher in `customizationConfig.json`:

1. ***Paper Mario 64* (2000) Pillar:**
   - **7 Star Spirits Architecture:** Mapped 1-to-1 to the 7 First Deck Joker's Cards (splitting *The Wraith* into *Shangri-La* and *Hell's Pit*).
   - **Resource Economy:** Starting HP (`20`), FP (`10`), Carnival Power (`0–700`, spent in `100 CP` increments per Star Spirit Power tier).
   - **Action Commands:** Pressing/clicking inside the active timing sweet spot adds `+2` bonus damage (Jump Stomp) or triggers secondary effects (Faygo Toss splash).
2. ***Paper Mario: The Thousand-Year Door* (2004) Pillar:**
   - **Modular Paper-Doll Rigging:** Every character is composed of discrete flat SVG shapes (`head`, `torso`, `leftArm`, `rightArm`, `leftLeg`, `rightLeg`, `faceNeutral`, `faceTalk`, `backProp`, `frontProp`) pivoting independently around explicit `(pivotX, pivotY)` joints rather than static pixel bitmaps.
   - **2.5D Pop-Up Hallway:** Left/right X movement plus shallow foreground/background Z depth (`-60px` to `+90px`) with dynamic `z-index` depth sorting and ground shadow scaling when jumping.
   - **Theatrical Battle Stage:** Combat happens in a separate theater room framed by red curtains, overhead spotlight cones, and wooden stage planks.
   - **Goombella-Style Partner Tattle:** Milenko-era Violent J delivers two-beat lore commentary for every Joker's Card in the Gallery and reveals exact HP/ATK/DEF/weakness data for every enemy on the Midway Stage.
   - **Guard & Superguard Defense:** During enemy counterattacks, a short telegraph window lets the player press `Guard` (`-1` damage) or nail the tighter `Superguard` window (`0` damage + `1` counter-damage).
3. ***Super Paper Mario* (2007) Pillar:**
   - **Crisp Vector Ink & Sticker Halo:** Uniform bold black outer strokes (`3.5px` default, calibrated later via `sprite_metrics.json`) surrounded by a thin white paper-cutout halo (`feMorphology` dilate filter).
   - **Snappy 180° Paper-Flip:** Turning left/right animates `scaleX(1)` ↔ `scaleX(-1)` over `180ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) so characters literally flip like cardstock paper.

### B. Authentic First Deck ICP Lore & Visual Anchors (Zero Generic Clown Tropes)
Every visual rig and lore entry must anchor to actual First Deck iconography (to be verified & enriched with your uploaded `discogs_lore.json` and `album_refs/*.jpg` in Phase 2):

| # | Card ID | Title & Year | Dual / Split Rule | Required Visual Motifs (for SVG Rigs) | Star Spirit Power (Battle Sandbox) |
| :- | :--- | :--- | :--- | :--- | :--- |
| 1 | `carnival-of-carnage` | **Carnival of Carnage** (1992) | Single Spirit | Classic two-pronged crimson/yellow jester cap with bells, pale harlequin grin, street-grit energy | **Ghetto Storm** (`100 CP`): `5` piercing damage to all foes (ignores DEF) |
| 2 | `ringmaster` | **Ringmaster** (1994) | Single Spirit | Tall black top hat with blazing orange band, sinister angled eyes, ringmaster cane/whip | **Spotlight Command** (`100 CP`): `4` damage + lowers enemy DEF by `2` for 3 turns |
| 3 | `riddle-box` | **Riddle Box** (1995) | Single Spirit | Weathered green wooden jack-in-the-box cube, prominent faded gold `?` on front face, brass side crank | **Turn the Crank** (`200 CP`): High-stakes roll — `8` shock damage OR `5` damage + enemy Stunned 1 turn |
| 4 | `great-milenko` | **The Great Milenko** (1997) | Single Spirit | Royal purple necromancer jester hood, gold star crest, hypnotic theatrical smile, purple mystic aura | **Necromancer's Encore** (`200 CP`): Restores `+8 HP` and `+4 FP` to the party |
| 5 | `jeckel-brothers` | **The Amazing Jeckel Brothers** (1999) | **DUAL SPRITES** (`spirit-jeckel-jake` + `spirit-jeckel-jack`) | Two separate floating candle-headed brothers hovering side-by-side: **Jake** (warm orange/gold candle flame, smiling) & **Jack** (crimson flame, furrowed scowl), each juggling 3 fireballs | **Twin Fireball Juggle** (`200 CP`): `7` fire damage + applies `Burn` (`2` dmg/turn for 2 turns) |
| 6 | `wraith-shangri-la` | **The Wraith: Shangri-La** (2002) | **Split Card (Light)** | Celestial blue/indigo hood, glowing golden eyes inside shadow, outstretched welcoming hand, radiant halo | **Beacon of Shangri-La** (`300 CP`): Restores `+12 HP` + grants `+3 Defense Shield` for 3 turns |
| 7 | `wraith-hells-pit` | **The Wraith: Hell's Pit** (2004) | **Split Card (Dark)** | Tattered crimson-black hood, jagged dark-red horns piercing the cowl, glowing ember eyes, rising pit flames | **Abyssal Reckoning** (`300 CP`): `11` defense-ignoring abyssal damage to all foes |

### C. Cast & Sandbox Enemy Profiles
- **Protagonist (`protagonist-juggalo`):** Original Juggalo soul. Ships with **4 customizable facepaint presets** (`classic-triangles`, `jagged-smiles`, `milenko-diamond`, `minimal-goth`), **4 hoodie/jersey color themes**, and **3 selectable hand props** (`faygo-moon-mist`, `faygo-redpop`, `rusty-mic`) editable both in `customizationConfig.json` and live via the `[C]` Customization Drawer.
- **Partner (`partner-violent-j`):** Stylized **Violent J — *The Great Milenko* Era (1997)**. Spiked dark hair, sharp angled black eye-triangles & upturned mouth paint on crisp white facepaint, purple/black 1997 carnival vest/jersey with high collar and gold `J` emblem, holding a stage microphone.
- **Room 2 Practice Enemies (`src/data/enemies.json`):**
  1. **`chicken`** (*Chicken Huntin'* archetype): `10 HP | 2 ATK | 0 DEF` — Barn-yard red cap, blue overalls, frantic feather charge. Best for practicing basic Jump Action Commands.
  2. **`richie`** (*Richie Boy / Beverly Kills* greed archetype): `14 HP | 3 ATK | 2 DEF` — Black tuxedo, gold top-hat band, monocle, green `$` sack. High defense teaches piercing (`Ghetto Storm`) or defense-breaking (`Spotlight Command`).
  3. **`piggie`** (*Piggy Pie* slumlord archetype): `18 HP | 4 ATK | 1 DEF` — Broad suit, crooked gold crown, heavy belly-slam attack. High HP & attack teaches Guard/Superguard timing and `Shangri-La` / `Milenko` recovery.

---

## 3. Built-In Customization Options ("Everything Editable Later")

Build every single customization lever below so I never have to untangle spaghetti code when modifying the game later:

| What I Want to Customize Later | Where It Lives | Live In-App Option (`[C]` Drawer)? | How It Applies |
| :--- | :--- | :--- | :--- |
| **Rewrite / Uncensor Any Dialogue or Tattle** | `src/data/dialogue.json` | Yes (Live JSON inspector + download updated `dialogue.json`) | Edit `"text"` strings directly; markup tags (`[wave]`, `[shake]`, `[color=#hex]`) animate automatically. |
| **Protagonist Facepaint, Colors & Prop** | `src/data/customizationConfig.json` + `partyRigs.ts` | Yes (Instant dropdowns + color pickers + JSON export) | `rigRegistry.ts` applies color & facepaint SVG overrides dynamically at render time. |
| **Paper Mario Feel Preset (PM64 / TTYD / SPM)** | `src/data/customizationConfig.json` + `paperMarioMechanics.json` | Yes (Preset switcher: outline px, flip speed, Action Command window ms) | Live-adjusts CSS stroke width, flip duration, walk speed, and battle timing windows. |
| **Add / Edit Enemies or Wave Combos** | `src/data/enemies.json` + `enemyRigs.ts` | Sandbox Enemy Spawner + Multi-Enemy toggle | Append a new enemy object to `enemies.json` and add its rig ID to `enemyRigs.ts`. |
| **Tune Star Spirit Power Costs & Damage** | `src/data/jokerCards.json` | Sandbox Max-CP Refill toggle | Edit `cpCost`, `baseValue`, or `statusEffect` in `jokerCards.json`. |
| **Swap / Refine SVG Geometry After PC Scripts** | `src/assets/rigs/*.ts` | Rig Preview Inspector tab in `[C]` Drawer | Every rig part is isolated in its own `svgPaths` string with `// CUSTOMIZE:` comments and pivot coordinates. |
| **Audio / SFX Volume & Style** | `src/data/customizationConfig.json` + `soundEngine.ts` | Mute / Volume slider in HUD & `[C]` Drawer | Pure Web Audio API oscillators (zero broken MP3 links). |

---

## 4. Phase 1 Detailed Implementation Tasks (Execute Now in AI Studio)

### Task 1: TypeScript Contracts, Paper Mario Mechanics & Customization Config
- **Files to Create:** `src/types/game.ts`, `src/data/paperMarioMechanics.json`, `src/data/customizationConfig.json`, `src/tests/mechanics.test.ts`.
- **Requirements:**
  - Define strict interfaces in `src/types/game.ts`: `RoomId`, `JokerCardId`, `EnemyId`, `RigAnimationState` (`'idle' | 'walk' | 'jump' | 'talk' | 'attack' | 'hurt' | 'guard' | 'float' | 'celebrate'`), `RigPart`, `PaperRigSpec`, `ProtagonistCustomization`, `PaperMarioPresetId` (`'pm64' | 'ttyd' | 'spm'`), `CustomizationConfig`, `JokerSpiritPower`, `JokerCardSpirit`, `DialogueLine`, `DialogueEntry`, `EnemySpec`, `PaperMarioMechanicsConfig`.
  - Populate `src/data/paperMarioMechanics.json` with:
    - `pillars.pm64`: `starSpiritCount: 7`, `startingHp: 20`, `startingFp: 10`, `turnBasedActionCommands: true`
    - `pillars.ttyd`: `paperDollModularRig: true`, `partnerTattleEnabled: true`, `stageCurtainBattleRoom: true`, `guardTimingWindowMs: 240`, `superguardTimingWindowMs: 110`
    - `pillars.spm`: `paperFlipDurationMs: 180`, `boldOutlinePx: 3.5`, `snappyUiPopScale: 1.06`
    - `movement`: `walkSpeedPxPerSec: 265`, `depthMinZ: -60`, `depthMaxZ: 90`, `jumpVelocity: 500`, `gravity: 1480`, `partnerFollowDelayFrames: 14`, `galleryWidthPx: 2650`
    - `combat`: `actionCommandWindowMs: 260`, `actionCommandBonusDamage: 2`, `guardDamageReduction: 1`, `superguardCounterDamage: 1`, `maxCarnivalPower: 700`, `spiritPowerUnitCost: 100`, `startingCarnivalPower: 300`, `faygoTossFpCost: 3`
  - Populate `src/data/customizationConfig.json`:
    ```json
    {
      "paperMarioPreset": "ttyd",
      "sfxEnabled": true,
      "sfxVolume": 0.35,
      "showDebugHitboxes": false,
      "protagonist": {
        "displayName": "Juggalo Soul",
        "facepaintPreset": "classic-triangles",
        "hoodieColor": "#18181b",
        "accentColor": "#dc2626",
        "shoeColor": "#dc2626",
        "propPreset": "faygo-moon-mist"
      },
      "rigVisualOverrides": {
        "strokeWidth": 3.5,
        "stickerBorderWidth": 3.0,
        "flipDurationMs": 180
      }
    }
    ```
  - **Verification:** `src/tests/mechanics.test.ts` asserts 7 Star Spirits, valid Guard/Superguard windows (`superguard < guard`), and `maxCarnivalPower === 700`.

### Task 2: Procedural Web Audio SFX Engine
- **Files to Create:** `src/utils/soundEngine.ts`.
- **Requirements:**
  - Build a zero-dependency singleton `soundEngine` using browser `AudioContext` (lazy-initialized on first user gesture so browsers never block it) with safe SSR/Vitest guards (`typeof window === 'undefined'`).
  - Implement crisp Paper Mario / Dark Carnival procedural sounds:
    - `playJump()` (rising triangle pitch sweep `220Hz -> 540Hz`)
    - `playPaperFlip()` (short filtered noise burst `65ms`)
    - `playTextBlip(pitchHz?: number)` (short square blip per dialogue character)
    - `playActionNice()` (ascending triad chime `C5-E5-G5-C6` for Action Command success / Superguard)
    - `playHit()` (low punchy square/noise impact)
    - `playSpiritSummon()` (spooky carnival organ chord `D4-F4-A4-C#5` with slow vibrato)
    - `playDoorTransition()` (creaky downward/upward chime)
  - Respect `sfxEnabled` and `sfxVolume` from `customizationConfig`.

### Task 3: Modular Paper-Doll SVG Animator (`<PaperDollRig/>`) & CSS Keyframes
- **Files to Create:** `src/components/PaperDollRig.tsx`, `src/styles/paperAnimations.css`.
- **Requirements:**
  - `<PaperDollRig />` renders every part in `rig.parts` sorted by `zIndex`, wrapped in an SVG `<filter>` using `feMorphology operator="dilate"` for the authentic white sticker-cut paper border and optional spirit glow `auraColor`.
  - Apply dynamic props: `strokeWidthOverride`, `stickerBorderOverride`, `flipDurationMs`, `facing ('left' | 'right')`, `animation`, `talking`, `width`, `height`.
  - Support all 9 animation states in `src/styles/paperAnimations.css`:
    - `idle`: subtle torso/head breathing bob
    - `walk`: alternating `leftLeg`/`rightLeg` swing + arm counter-swing + jaunty torso bounce
    - `jump`: arms raised, legs tucked
    - `talk`: head tilt + `faceTalk` swap
    - `attack`: forward lunge + arm swing
    - `hurt`: quick red flash + horizontal shake + backward tilt
    - `guard`: defensive crouch + arms crossed
    - `float`: smooth hovering sine wave + gentle tilt (for the 7 Joker's Card Spirits)
    - `celebrate`: double hop

### Task 4: Paper Mario Dialogue Markup Parser & `<DialogueBox/>`
- **Files to Create:** `src/utils/dialogueParser.ts`, `src/components/DialogueBox.tsx`, `src/tests/dialogueParser.test.ts`.
- **Requirements:**
  - Parse inline tags: `[wave]...[/wave]`, `[shake]...[/shake]`, `[color=#RRGGBB]...[/color]`, and gracefully handle plain text or nested-safe fallback without crashing if the user makes a typo while manually editing `dialogue.json`.
  - `<DialogueBox />` features:
    - Character-by-character typewriter reveal (pressing `Space`/`Enter`/`E` completes the current line immediately, or advances to the next line if already revealed).
    - Animated portrait box rendering `<PaperDollRig animation="talk" talking={isTyping} />`.
    - Plays `soundEngine.playTextBlip()` every 3 characters while typing.
    - Speaker badge colored dynamically by speaker role (purple for Violent J, card accent color for Joker's Cards).
  - **Verification:** `src/tests/dialogueParser.test.ts` tests `[wave]`, `[shake]`, `[color=#a855f7]`, plain strings, and malformed-tag resilience.

### Task 5: Complete Modular Paper-Doll SVG Rig Libraries + Customization Resolver
- **Files to Create:** `src/assets/rigs/partyRigs.ts`, `src/assets/rigs/spiritRigs.ts`, `src/assets/rigs/enemyRigs.ts`, `src/assets/rigs/rigRegistry.ts`, `src/tests/rigs.test.ts`.
- **Requirements:**
  - **`partyRigs.ts`:**
    - Build `buildProtagonistRig(custom: ProtagonistCustomization): PaperRigSpec` so changing `facepaintPreset` (`classic-triangles`, `jagged-smiles`, `milenko-diamond`, `minimal-goth`), `hoodieColor`, `accentColor`, `shoeColor`, or `propPreset` (`faygo-moon-mist`, `faygo-redpop`, `rusty-mic`) immediately updates the SVG geometry & fills. Include clear `// CUSTOMIZE:` comments on every part.
    - Build `VIOLENT_J_MILENKO_RIG` (`partner-violent-j`): 1997 *Great Milenko* purple/black collared vest with gold `J`, spiked dark hair, angled black eye-triangles & mouth paint, stage mic prop.
  - **`spiritRigs.ts`:**
    - Build all **8 distinct modular spirit rigs**:
      1. `spirit-carnival-of-carnage`
      2. `spirit-ringmaster`
      3. `spirit-riddle-box`
      4. `spirit-great-milenko`
      5. `spirit-jeckel-jake` *(smiling candle head + warm fireballs)*
      6. `spirit-jeckel-jack` *(scowling candle head + crimson fireballs)*
      7. `spirit-wraith-shangri-la` *(blue shroud, gold glowing eyes, outstretched welcoming hand)*
      8. `spirit-wraith-hells-pit` *(crimson-black shroud, jagged crimson horns, volcanic ember wisps)*
  - **`enemyRigs.ts`:**
    - Build `enemy-chicken`, `enemy-richie`, and `enemy-piggie` matching the authentic ICP song archetypes in Section 2C.
  - **`rigRegistry.ts`:**
    - Export `getRigRegistry(custom: ProtagonistCustomization, visualOverrides: CustomizationConfig['rigVisualOverrides'])` that merges all party, spirit, and enemy rigs and injects calibrated `strokeWidth` / `stickerBorderWidth`.
  - **Verification:** `src/tests/rigs.test.ts` confirms all 13 rigs exist (`protagonist-juggalo`, `partner-violent-j`, 8 spirit rigs, 3 enemy rigs), every rig has valid non-empty `head`, `torso`, `faceNeutral`, `faceTalk`, and `buildProtagonistRig` changes output when `facepaintPreset` changes.

### Task 6: Complete Externalized Data Packs (`jokerCards.json`, `enemies.json`, `dialogue.json`)
- **Files to Create:** `src/data/jokerCards.json`, `src/data/enemies.json`, `src/data/dialogue.json`, `src/tests/loreIntegrity.test.ts`.
- **Requirements:**
  - `src/data/jokerCards.json`: All 7 First Deck cards with `id`, `order` (1–7), `title`, `releaseYear`, `discogsMasterId`, `isDualSpirit` (`true` for `jeckel-brothers`), `spiritRigIds` (array — `['spirit-jeckel-jake', 'spirit-jeckel-jack']` for card #5), `accentColor`, `secondaryColor`, `pedestalX` (`320` to `2240` spaced `320px` apart), `loreSummary`, `visualMotifs`, `starPower` (name, cpCost, target, baseValue, statusEffect, description).
  - `src/data/enemies.json`: `chicken`, `richie`, `piggie` with full combat stats, `loreSource`, `tattleDialogueId`, `attackName`, `attackWarningText`, `weaknessTag`, plus a documented `_templateNote` field showing how to add more enemies.
  - `src/data/dialogue.json`: Complete PG-13 entries for:
    - `intro-gallery` (Violent J welcoming the Juggalo protagonist to the Dark Carnival Gallery)
    - `greet-<cardId>` for all 7 cards (note: `greet-jeckel-brothers` alternates lines between `Jake Jeckel` and `Jack Jeckel` with their respective portrait rigs!)
    - `tattle-<cardId>` for all 7 cards (2-line Milenko-era Violent J lore + battle tip)
    - `tattle-enemy-chicken`, `tattle-enemy-richie`, `tattle-enemy-piggie` (exact HP/ATK/DEF + weakness callout)
  - **Verification:** `src/tests/loreIntegrity.test.ts` asserts 7 cards, dual Jeckel rig IDs, split Wraith IDs, and 100% dialogue ID coverage for all cards and all 3 enemies.

### Task 7: Room 1 — The Dark Carnival Gallery (`DarkCarnivalGallery.tsx`)
- **Files to Create:** `src/utils/galleryProximity.ts`, `src/components/StarPowerCardModal.tsx`, `src/scenes/DarkCarnivalGallery.tsx`, `src/tests/galleryProximity.test.ts`.
- **Requirements:**
  - **2.5D Atmospheric Hallway:** Deep purple-and-crimson striped carnival drapes on the back wall, overhead golden spotlight cones over each of the 7 pedestals, checkered stone floor, and smooth camera lerp tracking `player.x`.
  - **Controls:**
    - `A/D` or `Left/Right`: Walk X with `180ms` paper-flip + `soundEngine.playPaperFlip()` on direction change.
    - `W/S` or `Up/Down`: Shallow Z-depth movement with dynamic `z-index` layering so protagonist and partner cleanly pass in front of/behind each other.
    - `Space`: Jump with gravity curve, ground shadow shrink, and `soundEngine.playJump()`.
    - `E`: Talk to nearest Joker's Card Spirit OR enter the Midway Stage Archway at the far right (`x = 2490`).
    - `T`: Trigger Milenko-era Violent J's Tattle lore dialogue on the nearest card.
    - `I`: Open `<StarPowerCardModal />` to inspect the card's lore motifs and Star Spirit Power stats.
    - `C`: Toggle the Customization Studio Drawer.
  - **Dual Jeckel Pedestal:** When `card.isDualSpirit === true`, render **both** `spirit-jeckel-jake` and `spirit-jeckel-jack` hovering side-by-side with slightly offset float phase so they bounce in lively tandem above Pedestal #5.
  - **Partner Breadcrumb Trail:** Milenko-era Violent J trails smoothly behind the protagonist using a delayed position buffer (`partnerFollowDelayFrames`), automatically mirroring the paper-flip when turning.
  - **Gallery Progress Tracker HUD:** Shows `Cards Discovered: X / 7` (marks a card discovered once spoken to or Tattled), mute toggle, `[C] Customize` button, and a quick-warp `Midway Stage →` button.
  - **Verification:** `src/tests/galleryProximity.test.ts` tests nearest pedestal detection and out-of-range null behavior.

### Task 8: Room 2 — Midway Stage Battle Practice Sandbox (`MidwayBattleStage.tsx`)
- **Files to Create:** `src/utils/battleMath.ts`, `src/scenes/MidwayBattleStage.tsx`, `src/tests/battleMath.test.ts`.
- **Requirements:**
  - **Theatrical *TTYD* Stage Visuals:** Red velvet curtains framing left/right edges, dramatic spotlight beam on the active attacker, wooden stage planks, floating damage popups (`-5!`, `NICE!`, `GUARD!`, `SUPERGUARD!`), and spirit summon flash banner.
  - **Sandbox Controls Bar:**
    - Instant enemy selector buttons: `Spawn Chicken`, `Spawn Richie`, `Spawn Piggie`, plus `Spawn Trio Wave (All 3!)` toggle so I can test both 1v1 timing and multi-target Joker's Card Star Powers (`Ghetto Storm`, `Twin Fireball Juggle`, `Abyssal Reckoning`).
    - `Refill Sandbox (Full HP/FP & 700 CP)` button.
    - `← Back to Dark Carnival Gallery` door button.
  - **Turn-Based Combat Loop:**
    1. **Jump Stomp (0 FP):** Launches an interactive **Action Command Timing Bar** (press `Space` or click `STOMP!` inside the green sweet-spot window for `+2` bonus damage + `NICE!` popup + `+100 CP`).
    2. **Faygo Toss (3 FP):** Launches an Action Command bar that splashes `4` base damage (+`2` on `NICE!`) and pierces `1` DEF.
    3. **Violent J: Tattle (0 FP):** Opens `<DialogueBox />` with Violent J's full enemy Tattle entry and reveals enemy HP/DEF weakness badge on stage.
    4. **7 Joker's Card Star Spirit Powers:** A clean 7-card ribbon along the bottom where every First Deck Spirit can be summoned live if `CP >= cpCost`, triggering its exact effect (`pierce`, `defense-down`, `random-effect` Riddle Box roll, `heal`, `burn` DoT, `shield`, or full-stage `Abyssal Reckoning`) + `soundEngine.playSpiritSummon()`.
    5. **Enemy Counterattack + Timed Guard / Superguard:** Enemy displays a `1.1s` warning telegraph (`attackWarningText`) with a shrinking ring/bar. Clicking `GUARD [Space]` in the standard window reduces damage by `1`; nailing the tight final `Superguard` sliver negates **all** damage and deals `1` counter-damage!
  - **Verification:** `src/tests/battleMath.test.ts` tests Action Command damage math, piercing vs. defense, Guard/Superguard calculation, Burn tick math, and all 7 Joker's Card Star Spirit Power outcomes.

### Task 9: Live In-App Customization Studio Drawer (`CustomizationDrawer.tsx`)
- **Files to Create:** `src/components/CustomizationDrawer.tsx`.
- **Requirements:**
  - Opens/closes via `[C]` key or HUD button from **either room** without losing room progress.
  - Contains **4 clean tabs**:
    1. **Protagonist Tab:** Live preview of `<PaperDollRig />` + dropdowns for Facepaint Preset (`classic-triangles`, `jagged-smiles`, `milenko-diamond`, `minimal-goth`), Hand Prop (`faygo-moon-mist`, `faygo-redpop`, `rusty-mic`), and color pickers for Hoodie, Accent, and Shoes.
    2. **Paper Mario Feel Tab:** Preset buttons (`PM64 Classic`, `TTYD Standard`, `SPM Bold Vector`) + sliders for Ink Stroke Width (`2–5px`), White Sticker Halo (`1–5px`), Flip Speed (`100–320ms`), and SFX Volume.
    3. **Dialogue Quick-Editor Tab:** Select any entry ID from `dialogue.json`, edit its spoken lines live in textareas (with `[wave]`, `[shake]`, `[color=#hex]` helper insert buttons), preview immediately in-game, and click **Download Updated `dialogue.json`** so I can drop my custom script straight into the repo!
    4. **Rig & Export Tab:** Inspect all 13 SVG rigs side-by-side in any animation state (`idle`, `walk`, `jump`, `talk`, `float`, `hurt`) + **Download `customizationConfig.json`** button.

### Task 10: Generate Local Windows PC Python Prep Scripts & Documentation
- **Files to Create:** `scripts/pc_fetch_discogs.py`, `scripts/pc_measure_sprites.py`, `docs/PC_UPLOAD_INSTRUCTIONS.md`, `docs/SPRITE_DOWNLOAD_LIST.md`, `CUSTOMIZATION_GUIDE.md`.
- **Requirements:**
  - Write `scripts/pc_fetch_discogs.py` using this exact complete implementation (supports `--dry-run`, Discogs 60 req/min rate-limit sleep, fetches all 7 First Deck masters + main release art credits/notes + downloads resized 512px cover refs):

```python
# scripts/pc_fetch_discogs.py
"""
Local Windows PC script: fetches verified First Deck Joker's Card metadata
and cover art references from Discogs for Paper Carnival.

Setup on Windows:
  pip install requests pillow
  set DISCOGS_TOKEN=your_token_here          (CMD)
  $env:DISCOGS_TOKEN="your_token_here"       (PowerShell)
  python scripts/pc_fetch_discogs.py --dry-run
  python scripts/pc_fetch_discogs.py
"""
import argparse
import json
import os
import time
from io import BytesIO
from pathlib import Path
from typing import Any, Dict, List
import requests
from PIL import Image

USER_AGENT = "PaperCarnivalAssetPrep/1.0 (+local-windows-dev)"

FIRST_DECK_TARGETS: List[Dict[str, Any]] = [
    {"id": "carnival-of-carnage", "query": "Insane Clown Posse Carnival of Carnage", "year": 1992},
    {"id": "ringmaster", "query": "Insane Clown Posse Ringmaster", "year": 1994},
    {"id": "riddle-box", "query": "Insane Clown Posse Riddle Box", "year": 1995},
    {"id": "great-milenko", "query": "Insane Clown Posse The Great Milenko", "year": 1997},
    {"id": "jeckel-brothers", "query": "Insane Clown Posse The Amazing Jeckel Brothers", "year": 1999},
    {"id": "wraith-shangri-la", "query": "Insane Clown Posse The Wraith Shangri-La", "year": 2002},
    {"id": "wraith-hells-pit", "query": "Insane Clown Posse The Wraith Hell's Pit", "year": 2004},
]


def fetch_master_record(session: requests.Session, target: Dict[str, Any]) -> Dict[str, Any]:
    resp = session.get(
        "https://api.discogs.com/database/search",
        params={"q": target["query"], "type": "master", "per_page": 3},
        timeout=20,
    )
    resp.raise_for_status()
    results = resp.json().get("results", [])
    if not results:
        raise RuntimeError(f"No Discogs master found for {target['query']}")

    master_id = results[0]["master_id"]
    time.sleep(1.15)
    master = session.get(f"https://api.discogs.com/masters/{master_id}", timeout=20).json()

    main_release_id = master.get("main_release")
    release_notes = ""
    art_credits: List[Dict[str, str]] = []
    if main_release_id:
        time.sleep(1.15)
        rel_resp = session.get(f"https://api.discogs.com/releases/{main_release_id}", timeout=20)
        if rel_resp.ok:
            rel_data = rel_resp.json()
            release_notes = rel_data.get("notes", "")
            art_credits = [
                {"name": a.get("name", ""), "role": a.get("role", "")}
                for a in rel_data.get("extraartists", [])
                if any(k in a.get("role", "").lower() for k in ("art", "design", "illust", "cover", "paint", "layout"))
            ]

    images = master.get("images", [])
    cover_url = images[0].get("uri") if images else None

    return {
        "id": target["id"],
        "title": master.get("title", target["query"]),
        "year": master.get("year", target["year"]),
        "discogsMasterId": master_id,
        "mainReleaseId": main_release_id,
        "tracklist": [t.get("title", "") for t in master.get("tracklist", []) if t.get("title")],
        "artCredits": art_credits,
        "releaseNotes": release_notes[:1500],
        "coverImageUrl": cover_url,
    }


def download_resized_cover(session: requests.Session, url: str, dest: Path) -> None:
    resp = session.get(url, timeout=25)
    resp.raise_for_status()
    img = Image.open(BytesIO(resp.content)).convert("RGB")
    img.thumbnail((512, 512), Image.Resampling.LANCZOS)
    img.save(dest, format="JPEG", quality=88)


def main() -> None:
    parser = argparse.ArgumentParser(description="Fetch First Deck ICP Discogs metadata & cover refs.")
    parser.add_argument("--dry-run", action="store_true", help="Verify configuration without network calls.")
    parser.add_argument("--out-dir", default="pc_output", help="Output folder.")
    args = parser.parse_args()

    if args.dry_run:
        assert len(FIRST_DECK_TARGETS) == 7
        print("DRY_RUN_PASS: 7 First Deck Joker's Card targets configured.")
        return

    token = os.environ.get("DISCOGS_TOKEN", "").strip()
    if not token:
        raise SystemExit("ERROR: Set DISCOGS_TOKEN env var first (from https://www.discogs.com/settings/developers).")

    out_dir = Path(args.out_dir)
    img_dir = out_dir / "album_refs"
    img_dir.mkdir(parents=True, exist_ok=True)

    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT, "Authorization": f"Discogs token={token}"})

    records: List[Dict[str, Any]] = []
    for target in FIRST_DECK_TARGETS:
        print(f"Fetching {target['id']}...")
        rec = fetch_master_record(session, target)
        if rec["coverImageUrl"]:
            cover_path = img_dir / f"{target['id']}.jpg"
            download_resized_cover(session, rec["coverImageUrl"], cover_path)
            rec["localRefFile"] = cover_path.as_posix()
        records.append(rec)

    out_json = out_dir / "discogs_lore.json"
    out_json.write_text(json.dumps(records, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"SUCCESS: Saved {len(records)} cards to {out_json} and cover refs to {img_dir}")


if __name__ == "__main__":
    main()
```

  - Write `scripts/pc_measure_sprites.py` using this exact complete implementation (supports `--self-test`, alpha-island bounding box detection, aspect ratio + SVG viewBox recommendation, and clean AI-Studio contact sheets):

```python
# scripts/pc_measure_sprites.py
"""
Local Windows PC script: analyzes manually downloaded Spriters Resource
Paper Mario Custom PNG sheets to measure exact proportions and build
clean contact sheets for AI Studio SVG calibration.

Setup on Windows:
  pip install pillow
  python scripts/pc_measure_sprites.py --self-test
  python scripts/pc_measure_sprites.py --in-dir pc_input/spriters_resource --out-dir pc_output
"""
import argparse
import json
from pathlib import Path
from typing import Any, Dict, List, Tuple
from PIL import Image, ImageDraw


def find_sprite_islands(img: Image.Image, min_size: int = 12) -> List[Tuple[int, int, int, int]]:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    alpha = rgba.getchannel("A")
    pixels = alpha.load()
    visited = bytearray(w * h)
    boxes: List[Tuple[int, int, int, int]] = []

    for y in range(h):
        row = y * w
        for x in range(w):
            if visited[row + x] or pixels[x, y] < 16:
                continue
            stack = [(x, y)]
            visited[row + x] = 1
            min_x = max_x = x
            min_y = max_y = y
            while stack:
                cx, cy = stack.pop()
                if cx < min_x: min_x = cx
                if cx > max_x: max_x = cx
                if cy < min_y: min_y = cy
                if cy > max_y: max_y = cy
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        idx = ny * w + nx
                        if not visited[idx] and pixels[nx, ny] >= 16:
                            visited[idx] = 1
                            stack.append((nx, ny))
            if (max_x - min_x + 1) >= min_size and (max_y - min_y + 1) >= min_size:
                boxes.append((min_x, min_y, max_x + 1, max_y + 1))

    boxes.sort(key=lambda b: (b[1] // 40, b[0]))
    return boxes


def build_contact_sheet(img: Image.Image, boxes: List[Tuple[int, int, int, int]], dest: Path, max_frames: int = 8) -> None:
    sample = boxes[:max_frames]
    if not sample:
        return
    cell = 160
    sheet = Image.new("RGBA", (cell * len(sample), cell), (24, 24, 30, 255))
    draw = ImageDraw.Draw(sheet)
    for i, box in enumerate(sample):
        crop = img.crop(box)
        crop.thumbnail((cell - 20, cell - 20), Image.Resampling.NEAREST)
        ox = i * cell + (cell - crop.width) // 2
        oy = (cell - crop.height) // 2
        sheet.paste(crop, (ox, oy), crop)
        draw.rectangle([i * cell + 2, 2, (i + 1) * cell - 3, cell - 3], outline=(250, 204, 21, 200))
    sheet.save(dest, format="PNG")


def analyze_sheet(path: Path, ref_out: Path) -> Dict[str, Any]:
    img = Image.open(path).convert("RGBA")
    boxes = find_sprite_islands(img)
    widths = [b[2] - b[0] for b in boxes]
    heights = [b[3] - b[1] for b in boxes]
    avg_w = round(sum(widths) / len(widths), 1) if widths else 0.0
    avg_h = round(sum(heights) / len(heights), 1) if heights else 0.0
    aspect = round(avg_w / avg_h, 2) if avg_h > 0 else 1.0

    contact_path = ref_out / f"contact_{path.stem}.png"
    build_contact_sheet(img, boxes, contact_path)

    return {
        "sheetName": path.name,
        "detectedFrames": len(boxes),
        "avgSpriteWidthPx": avg_w,
        "avgSpriteHeightPx": avg_h,
        "widthToHeightRatio": aspect,
        "recommendedSvgViewBox": "0 0 120 140" if aspect < 0.92 else "0 0 140 140",
        "recommendedStrokeWidth": 3.5,
        "recommendedStickerBorderWidth": 3.0,
        "contactSheetFile": contact_path.as_posix(),
    }


def run_self_test() -> None:
    test_img = Image.new("RGBA", (120, 60), (0, 0, 0, 0))
    draw = ImageDraw.Draw(test_img)
    draw.rectangle([10, 10, 35, 45], fill=(255, 0, 0, 255))
    draw.rectangle([60, 10, 90, 50], fill=(0, 255, 0, 255))
    boxes = find_sprite_islands(test_img)
    assert len(boxes) == 2, f"Expected 2 sprite islands, got {len(boxes)}"
    print("SELF_TEST_PASS: Found 2/2 synthetic sprites.")


def main() -> None:
    parser = argparse.ArgumentParser(description="Measure Spriters Resource Paper Mario PNG sheets.")
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--in-dir", default="pc_input/spriters_resource")
    parser.add_argument("--out-dir", default="pc_output")
    args = parser.parse_args()

    if args.self_test:
        run_self_test()
        return

    in_dir = Path(args.in_dir)
    out_dir = Path(args.out_dir)
    ref_out = out_dir / "sprite_refs"
    ref_out.mkdir(parents=True, exist_ok=True)

    pngs = sorted(in_dir.glob("*.png"))
    if not pngs:
        raise SystemExit(f"ERROR: No PNG files found in {in_dir}. Download reference sheets first.")

    metrics = [analyze_sheet(p, ref_out) for p in pngs]
    out_json = out_dir / "sprite_metrics.json"
    out_json.write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print(f"SUCCESS: Analyzed {len(metrics)} sheets -> {out_json}")


if __name__ == "__main__":
    main()
```

### Task 11: App Entry Wiring, Full Verification Suite & Phase 1 Gate
- **Files to Touch:** `src/App.tsx`, `src/main.tsx`.
- **Requirements:**
  - `src/App.tsx` manages `activeRoom` (`'gallery' | 'sandbox'`), `config` (`CustomizationConfig` initialized from `customizationConfig.json`), `dialogueEntries` (initialized from `dialogue.json` and live-editable via `<CustomizationDrawer />`), `discoveredCards` (`Set<JokerCardId>`), and `drawerOpen` (`[C]` keyboard shortcut).
  - Run full verification before pausing:
    - `npx tsc --noEmit` (0 errors)
    - `npx vitest run` (all 6 test suites pass)
    - `npm run build` (clean production bundle)

---

## 5. UPLOAD GATE — Pause & Instruct Me (What I Run on My Windows PC)

After Phase 1 passes build and preview cleanly, **STOP** and prompt me with these exact steps:

1. **Discogs Prep (Album Lore + Cover Art):**
   - Create a free Personal Access Token at `https://www.discogs.com/settings/developers`.
   - Copy `scripts/pc_fetch_discogs.py` to your PC and run:
     ```powershell
     pip install requests pillow
     $env:DISCOGS_TOKEN="YOUR_TOKEN_HERE"
     python scripts/pc_fetch_discogs.py --dry-run
     python scripts/pc_fetch_discogs.py
     ```
2. **Spriters Resource Prep (Paper Mario Proportions):**
   - Visit `https://www.spriters-resource.com/custom_edited/papermariocustoms/` in your browser and manually download **4–6 transparent PNG sheets** into `pc_input/spriters_resource/` named:
     - `hero_ref.png` *(humanoid Paper Mario TTYD hero proportions + walk/jump poses)*
     - `partner_ref.png` *(modular paper-doll partner sheet showing exploded limb/head layers for Milenko Violent J)*
     - `spirit_ref.png` *(Star Spirit / floating ghost proportions for the 7 Joker's Cards)*
     - `enemy_ref.png` *(classic Paper Mario enemy proportions for `chicken`, `richie`, `piggie`)*
     - *(Optional)* `props_ref.png` *(pedestal/curtain/UI frame reference)*
   - Run:
     ```powershell
     python scripts/pc_measure_sprites.py --self-test
     python scripts/pc_measure_sprites.py --in-dir pc_input/spriters_resource --out-dir pc_output
     ```
3. **Upload Back to AI Studio Chat:**
   - `pc_output/discogs_lore.json`
   - `pc_output/album_refs/*.jpg` *(all 7 First Deck covers + any optional CD booklet scans I want referenced)*
   - `pc_output/sprite_metrics.json`
   - `pc_output/sprite_refs/contact_*.png`

---

## 6. Phase 2 Refinement Plan (Execute After My Upload)

As soon as I upload the PC outputs back into chat, execute these exact upgrade passes without breaking my customization structure:

1. **Proportion Calibration Pass:** Update `viewBox`, `headToBodyRatio`, `strokeWidth`, and `stickerBorderWidth` across `partyRigs.ts`, `spiritRigs.ts`, and `enemyRigs.ts` using `sprite_metrics.json` and the `contact_*.png` strips.
2. **Album-Faithful SVG Art Pass:** Upgrade every Joker's Card SVG silhouette, hat/hood shape, face paint, and prop to accurately match the uploaded `album_refs/*.jpg` (including distinct dual **Jake & Jack Jeckel** silhouettes and contrasting **Shangri-La** vs. **Hell's Pit** Wraith details).
3. **Verified Lore & Tattle Enrichment Pass:** Update `src/data/jokerCards.json` (release years, Discogs master IDs, illustrator/art credits, authentic tracklist/booklet callbacks) and enrich Violent J's Tattle lines in `src/data/dialogue.json`—keeping `dialogue.json` cleanly formatted and 100% editable for my future rewrites.
4. **Regression Verification Pass:** Re-run `npx tsc --noEmit && npx vitest run && npm run build` and confirm all 6 test suites and the in-app Customization Studio Drawer still work cleanly.

---

## 7. Begin Phase 1 Now

Acknowledge the **Built for Future Customization** mandate, confirm you will pause at the **Upload Gate** after Phase 1 builds cleanly, and begin implementing **Phase 1 (Tasks 1–11)** now.
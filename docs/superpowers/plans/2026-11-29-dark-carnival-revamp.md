# Dark Carnival Layout, Party Rigs & Paper-Mario Cardstock Revamp Plan

> **For agentic workers / Google AI Studio Build Mode:** Execute this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Verify `npm run lint`, `npm test`, and `npm run build` before claiming completion.

**Goal:** Revamp `Paper-Juggalo` using the curated assets in `assets_staged/` to upgrade Violent J and the Protagonist to Paper Mario TTYD cel-shaded craft, apply authentic Paper-Mario cardstock/puppet-physics treatment to all 8 Joker's Cards **without altering their canonical vector designs**, and transform both rooms (`DarkCarnivalGallery.tsx` and `MidwayBattleStage.tsx`) into a macabre, theatrical Dark Carnival diorama.

**Architecture:** Five decoupled layers: (1) publish Vite-servable runtime assets from `assets_staged/runtime_assets/` into `public/assets/carnival/` behind a typed `CARNIVAL_ASSETS` catalog; (2) upgrade `src/assets/rigs/partyRigs.ts` with refined TTYD airbrushed cel gradients (`rig-protag-*` / `rig-vj-*` IDs) and sculpted proportions while keeping all 10 part IDs and customization hooks intact; (3) enhance `src/components/PaperDollRig.tsx` + `src/styles/paperAnimations.css` with non-destructive die-cut cardstock SVG filters, subtle paper grain/sheen masked to `SourceAlpha`, and 2.5D paper tilt/secondary bobbing around untouched `spiritRigs.ts`, `faithfulVectorRestyler.ts`, and `jeckelBrothersVector.ts` vectors; (4) build `CarnivalStageBackdrop.tsx`, `MacabreAudienceRow.tsx`, and `CutoutSpriteActor.tsx` using the staged backdrops, glitch/dither overlays, smoke puffs, cards, and UI frames to revamp both scenes + `App.tsx` title screen; (5) layer CC0 Kenney OGG SFX into `src/utils/soundEngine.ts` with automatic Web Audio synth fallback.

**Architecture Diagram:**

```mermaid
graph TD
    A["assets_staged/runtime_assets"] --> B["public/assets/carnival"]
    B --> C["src/data/carnivalAssetManifest.ts"]
    C --> D["CarnivalStageBackdrop.tsx & soundEngine.ts"]
    E["assets_staged/style_refs (PMTTYD/ICP)"] -. "visual reference" .-> F["partyRigs.ts & PaperDollRig.tsx"]
    F --> G["PaperDollRig.tsx (cardstock filter + 2.5D tilt)"]
    H["spiritRigs.ts (canonical untouched)"] --> G
    G --> I["DarkCarnivalGallery.tsx & MidwayBattleStage.tsx"]
    D --> I
    J["MacabreAudienceRow.tsx & CutoutSpriteActor.tsx"] --> I
```

**Tech Stack:** React 19, TypeScript 5, Vite 8, Tailwind CSS v4, Motion, Node `tsx --test`, Web Audio API + CC0 OGG SFX.

## Bundled Skill Routing (`agents/AGENTS.md`)

Read `agents/AGENTS.md` first, then load **only** the 1–3 `agents/skills/<skill-id>/SKILL.md` files listed in each task's **Required Skills** block before writing code. Respect `AGENTS.md` negative boundaries: do **not** load `pxl-pixel-art`, `phaser-core`, `threejs-scene-setup`, `pixijs-rendering`, `godot-gdscript`, or `unity-csharp-scripting` for this React/SVG/Vite revamp.

| Task | Required Skills (`agents/skills/...`) | Purpose |
| :--- | :--- | :--- |
| Task 1 | `create-game-assets/SKILL.md`, `sprite-gen/SKILL.md` | Asset provenance, alpha fringe QA, `style_refs` exclusion |
| Task 2 | `svg-character-animator/SKILL.md` (+ `references/`), `svg-craft/SKILL.md` | Articulated SVG pivots, cel-shaded props, `viewBox` discipline |
| Task 3 | `svg-character-animator/SKILL.md`, `svg-craft/SKILL.md`, `game-feel/SKILL.md` | Cardstock `<filter>`, `SourceAlpha` grain/sheen, 2.5D tilt juice |
| Task 4 | `game-ui-ux/SKILL.md`, `game-feel/SKILL.md`, `level-design/SKILL.md`, `create-game-assets/SKILL.md` | Safe HUD layering, stage juice, corridor clearances, `MP1` cutout QA |
| Task 5 | `game-engine/SKILL.md` (`references/web-apis.md`), `game-feel/SKILL.md` | Web Audio unlock, lazy OGG decode + synth fallback, pitch jitter |

## Global Constraints

- **NEVER alter canonical Joker's Card artwork or colors** in `src/assets/rigs/carnivalOfCarnageVector.ts`, `ringmasterVector.ts`, `riddleBoxVector.ts`, `greatMilenkoVector.ts`, `jeckelBrothersVector.ts`, `faithfulVectorRestyler.ts`, `spiritRigs.ts`, or `src/components/JeckelBrothersTandem.tsx` — make them Paper-Marioesque strictly via cardstock filters, lighting sheen, die-cut rim, and 2.5D paper puppet motion in `PaperDollRig.tsx` + `paperAnimations.css`.
- Keep `assets_staged/style_refs/` out of `public/` (prompting/visual reference only; never bundle ICP/Nintendo rips into runtime `public/`).
- Preserve all 13 rig IDs, `data-twinkle="true"` accents, `hidePartIds` support in `PaperDollRig.tsx`, all existing `CustomizationDrawer` presets, keyboard shortcuts (`WASD/Arrows`, `Space`, `E`, `T`, `I`, `C`, `Esc/P`), and all 7 existing test suites in `src/tests/*.test.ts` (including `jeckelJuggleMath.test.ts` and `rigs.test.ts`).
- All SVG `<defs>` gradient/filter IDs must obey `src/tests/rigs.test.ts` scoped prefixes (`rig-protag-*`, `rig-vj-*`, and `useId()` in `PaperDollRig.tsx`) to prevent DOM ID collisions when multiple rigs render simultaneously.
- Maintain 60 FPS decoupled simulation in `DarkCarnivalGallery.tsx` (no React state updates inside `requestAnimationFrame` physics ticks; use GPU-composited `transform`/`opacity` for smoke, flicker, and parallax).

## Review Focus

- Multiple `PaperDollRig` instances on screen sharing duplicate `<defs>` IDs (breaks gradients/filters when one unmounts — pin with unique prefix test in `rigs.test.ts`).
- Vite runtime 404s if scenes reference `/assets_staged/...` instead of `/assets/carnival/...` inside `public/` (pin with disk-existence test in `carnivalAssets.test.ts`).
- Cardstock filter (`feMorphology` / `feTurbulence` / sheen) accidentally clipping wide Joker's Card vectors or breaking transparent backgrounds (keep generous filter bounds `x="-28%" y="-28%" width="156%" height="156%"` and mask texture/sheen strictly to `SourceAlpha`).
- `SoundEngine` throwing in Node `tsx --test` or when browser blocks autoplay / `.ogg` decode fails (guard `typeof window !== 'undefined'` and fall back silently to procedural Web Audio synth).
- Heavy visual overlays (`dither`, `smoke`, `audience`, `spotlight`) stealing pointer events or hiding Action Command / Guard / Dialogue overlays (all decorative layers must use `pointer-events-none` and stay below HUD `z-30` / modals `z-40`).

---
### Task 1: Publish Vite Runtime Assets & Typed Asset Manifest

**Required Skills (read before Step 1):**
- `agents/skills/create-game-assets/SKILL.md` (asset provenance, alpha fringe-halo QA, keeping `style_refs` out of runtime)
- `agents/skills/sprite-gen/SKILL.md` (manifest discipline & verifying clean alpha on staged PNGs)

**Files:**
- Create: `scripts/sync_staged_to_public.mjs`
- Create: `src/data/carnivalAssetManifest.ts`
- Modify: `src/index.css`
- Test: `src/tests/carnivalAssets.test.ts`

**Interfaces:**
- Produces: `CARNIVAL_ASSETS` (frozen nested object mapping `backdrops`, `overlays`, `vfx`, `cards`, `uiFrames`, `uiIcons`, `fonts`, `audio`, `mp1Enemies` to `/assets/carnival/...` URLs).
- Produces CLI: `node scripts/sync_staged_to_public.mjs` copying `assets_staged/runtime_assets/**` into `public/assets/carnival/**`.

- [ ] **Step 1: Write the failing test**

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CARNIVAL_ASSETS } from '../data/carnivalAssetManifest';

test('every CARNIVAL_ASSETS path exists under public/ and excludes style_refs', () => {
  const urls: string[] = [];
  const walk = (node: unknown) => {
    if (typeof node === 'string') urls.push(node);
    else if (node && typeof node === 'object') Object.values(node).forEach(walk);
  };
  walk(CARNIVAL_ASSETS);
  assert.ok(urls.length >= 60);
  for (const url of urls) {
    assert.ok(url.startsWith('/assets/carnival/'), `Bad prefix: ${url}`);
    assert.ok(!url.includes('style_refs'), `Forbidden ref path: ${url}`);
    const disk = path.join(process.cwd(), 'public', url.replace(/^\//, ''));
    assert.ok(fs.existsSync(disk), `Missing on disk: ${disk}`);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx --test src/tests/carnivalAssets.test.ts`
Expected: FAIL (`Cannot find module '../data/carnivalAssetManifest'`).

- [ ] **Step 3: Implement `scripts/sync_staged_to_public.mjs`, run it, create `src/data/carnivalAssetManifest.ts`, and register `@font-face` (`Kenney Thick`, `Kenney Pixel`) in `src/index.css`**

- [ ] **Step 4: Run tests & commit**

Run: `node scripts/sync_staged_to_public.mjs && npm test`
Expected: PASS. Commit: `git add scripts/sync_staged_to_public.mjs public/assets/carnival src/data/carnivalAssetManifest.ts src/index.css src/tests/carnivalAssets.test.ts && git commit -m "feat: publish staged carnival assets and typed manifest"`

---

### Task 2: Upgrade Protagonist & Violent J to TTYD Paper-Doll Craft

**Required Skills (read before Step 1):**
- `agents/skills/svg-character-animator/SKILL.md` + `references/path-normalization.md`, `references/idle-animation-recipes.md`, `references/state-machine-patterns.md` (articulated React SVG pivots, rigid vs. morph paths, breathing/blinking)
- `agents/skills/svg-craft/SKILL.md` (`viewBox` discipline, cel-shaded inline SVG props like Faygo bottle & stage microphone)

**Files:**
- Modify: `src/assets/rigs/partyRigs.ts`
- Test: `src/tests/rigs.test.ts`

**Interfaces:**
- Preserves: `buildProtagonistRig(custom: ProtagonistCustomization): PaperRigSpec` and `VIOLENT_J_MILENKO_RIG: PaperRigSpec` with all 10 part IDs (`backProp`, `leftLeg`, `rightLeg`, `torso`, `leftArm`, `rightArm`, `head`, `faceNeutral`, `faceTalk`, `frontProp`) and strict `rig-protag-*` / `rig-vj-*` `<defs>` prefixes enforced by `src/tests/rigs.test.ts`.

- [ ] **Step 1: Add failing TTYD silhouette/detail assertions to `src/tests/rigs.test.ts`**

```ts
test('Protagonist and Violent J rigs include sculpted TTYD hand mittens, boots, and layered backProp silhouettes', () => {
  const hero = buildProtagonistRig(cfg.protagonist);
  const heroParts = Object.fromEntries(hero.parts.map((p) => [p.id, p.svgPaths]));
  const vjParts = Object.fromEntries(VIOLENT_J_MILENKO_RIG.parts.map((p) => [p.id, p.svgPaths]));
  assert.ok(!/<circle[^>]*r="6(\.5)?"/i.test(heroParts.leftArm), 'Protagonist leftArm should use sculpted TTYD mitten paths, not plain circle hands');
  assert.ok(!/<circle[^>]*r="6(\.5)?"/i.test(vjParts.leftArm), 'Violent J leftArm should use sculpted TTYD mitten paths, not plain circle hands');
  assert.ok(heroParts.backProp.includes('rig-protag-'), 'Protagonist backProp should use scoped rig-protag-* shading');
  assert.ok(vjParts.backProp.includes('rig-vj-'), 'Violent J backProp should use scoped rig-vj-* velvet coat-tail shading');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx --test src/tests/rigs.test.ts`
Expected: FAIL.

- [ ] **Step 3: Upgrade `partyRigs.ts` on top of commit `6724da0` using `assets_staged/style_refs/pmttyd/mario_rig_sheet.png` as visual guide**

Keep `rig-protag-*` and `rig-vj-*` prefixes 100% intact; replace plain `<circle>` hands with expressive curved TTYD mitten/thumb hands; upgrade boots with sculpted rounded toes, thick soles, and laces; refine Protagonist draped hood/drawstrings (`backProp`/`torso`) and spiked hair specular crest; upgrade Violent J with dramatic 1997 Milenko high notched velvet collar + fluttering coat-tails (`backProp`), quilted purple-black lapels, beveled gold `J` emblem, sharper arched facepaint shading, and detailed chrome/purple mic while preserving all 4 facepaint presets and 3 hand props.

- [ ] **Step 4: Run tests & commit**

Run: `npm test`
Expected: PASS. Commit: `git add src/assets/rigs/partyRigs.ts src/tests/rigs.test.ts && git commit -m "feat: upgrade Protagonist and Violent J rigs to TTYD cel-shaded craft"`

---
### Task 3: Non-Destructive Paper-Mario Cardstock & Puppet Physics for Joker's Cards

**Required Skills (read before Step 1):**
- `agents/skills/svg-character-animator/SKILL.md` (staggered secondary puppet motion around untouched canonical vectors)
- `agents/skills/svg-craft/SKILL.md` (SVG `<filter>` die-cut cardstock rim & `feTurbulence` grain masked strictly to `SourceAlpha`)
- `agents/skills/game-feel/SKILL.md` (eased paper-flip, spring pop, and bob curves)

**Files:**
- Modify: `src/types/game.ts`, `src/components/PaperDollRig.tsx`, `src/styles/paperAnimations.css`
- Test: `src/tests/paperTreatment.test.ts`

**Interfaces:**
- Consumes untouched `SPIRIT_RIGS` (`src/assets/rigs/spiritRigs.ts`), `faithfulVectorRestyler.ts`, `jeckelBrothersVector.ts`, and `JeckelBrothersTandem.tsx`; extends `PaperDollRig.tsx` (preserving `hidePartIds`, `data-category`, and filter bounds `x="-28%" y="-28%" width="156%" height="156%"`) with optional `paperFinish?: 'auto' | 'standard' | 'cardstock'` (defaults `'auto'`, applying `'cardstock'` whenever `rig.category === 'spirit'`).

- [ ] **Step 1: Write the failing test (`src/tests/paperTreatment.test.ts`)**

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('PaperDollRig exposes paperFinish cardstock filter and paperAnimations defines 2.5D tilt', () => {
  const rigTsx = fs.readFileSync(path.join(process.cwd(), 'src/components/PaperDollRig.tsx'), 'utf8');
  const animCss = fs.readFileSync(path.join(process.cwd(), 'src/styles/paperAnimations.css'), 'utf8');
  assert.ok(rigTsx.includes('paperFinish'));
  assert.ok(rigTsx.includes('feTurbulence'));
  assert.ok(animCss.includes('pm-cardstock-tilt'));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx --test src/tests/paperTreatment.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement non-destructive cardstock filter & 2.5D puppet physics**

In `PaperDollRig.tsx`: keep all canonical vector `<g>` paths and `hidePartIds` support untouched; keep existing generous `<filter>` bounds (`x="-28%" y="-28%" width="156%" height="156%"`); add double-rim die-cut sticker contour (`#faf6ee` cardstock + `#18121f` hairline), subtle `feTurbulence` paper fiber texture (`0.85` baseFrequency) + top-left stage spotlight sheen masked strictly to `SourceAlpha`. In `paperAnimations.css`: add `.paper-cardstock-spirit` (`perspective(680px)`, `pm-cardstock-tilt`, staggered `.rig-part-*` bounce phases).

- [ ] **Step 4: Run tests, lint & commit**

Run: `npm run lint && npm test`
Expected: PASS. Commit: `git add src/types/game.ts src/components/PaperDollRig.tsx src/styles/paperAnimations.css src/tests/paperTreatment.test.ts && git commit -m "feat: add non-destructive cardstock filter and 2.5D tilt to Joker's Cards"`

---

### Task 4: Macabre Dark Carnival Revamp (Room 1, Room 2 & Title Screen)

**Required Skills (read before Step 1):**
- `agents/skills/game-ui-ux/SKILL.md` (responsive HUD/safe areas, event-driven status plaques, keyboard/pointer focus & z-index layering)
- `agents/skills/game-feel/SKILL.md` + `references/feedback-recipes.md` (hitstop, trauma screen shake, glitch flash, audience cheer/gasp juice)
- `agents/skills/level-design/SKILL.md` (preserving gallery corridor/jump clearances, pedestal interact radii, and sightlines)
- `agents/skills/create-game-assets/SKILL.md` (alpha fringe-halo QA when rendering staged `MP1` PNGs in `CutoutSpriteActor`)

**Files:**
- Create: `src/components/CarnivalStageBackdrop.tsx`, `src/components/MacabreAudienceRow.tsx`, `src/components/CutoutSpriteActor.tsx`
- Modify: `src/scenes/DarkCarnivalGallery.tsx`, `src/scenes/MidwayBattleStage.tsx`, `src/App.tsx`, `src/styles/paperAnimations.css`
- Test: `src/tests/stageRevamp.test.ts`

**Interfaces:**
- Produces: `CarnivalStageBackdrop({ variant: 'gallery' | 'battle' | 'title', spotlightSide?, glitchPulseKey? })`, `MacabreAudienceRow({ mood: 'idle' | 'cheer' | 'gasp' | 'hype' })`, `CutoutSpriteActor({ src, label, facing?, anim?, width?, height? })`.

- [ ] **Step 1: Write the failing test (`src/tests/stageRevamp.test.ts`)**

Assert `CarnivalStageBackdrop.tsx` consumes `CARNIVAL_ASSETS.backdrops` and `CARNIVAL_ASSETS.overlays` with `pointer-events-none`, and `MacabreAudienceRow.tsx` exports mood-to-animation mapping for `'idle' | 'cheer' | 'gasp' | 'hype'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx --test src/tests/stageRevamp.test.ts`
Expected: FAIL.

- [ ] **Step 3: Build `CarnivalStageBackdrop`, `MacabreAudienceRow`, `CutoutSpriteActor`, and revamp both rooms + Title Screen**

- **`DarkCarnivalGallery.tsx`:** Replace flat CSS drapes with `CarnivalStageBackdrop variant="gallery"` (cemetery moon horizon, gothic library, torchlit walls, drifting `blackSmoke00..05` mist, hanging `cardJoker`/`cardBack_red1` pennants), add `dither1.png` floor grain, wrought-iron shrine frames, and marquee bulbs on the Midway Archway.
- **`MidwayBattleStage.tsx`:** Replace radial gradient with `CarnivalStageBackdrop variant="battle"`, add scalloped proscenium valance + amber footlights, wire `MacabreAudienceRow` to Action Commands / Guards / Spirit Powers, pulse `glitchPulseKey` on hurt/Spirit Flash, apply `Kenney Thick` display headers, and add optional `CutoutSpriteActor` Dark Carnival Wave encounter (`015_Mask_A`, `014_Switcharms_A`, `016_FlyingSkull_A`).
- **`App.tsx`:** Dress Title Screen with `CarnivalStageBackdrop variant="title"`, hanging Joker cards, and `Kenney Thick` marquee title.

- [ ] **Step 4: Run full verification & commit**

Run: `npm run lint && npm test && npm run build`
Expected: PASS. Commit: `git add src/components src/scenes src/App.tsx src/styles/paperAnimations.css src/tests/stageRevamp.test.ts && git commit -m "feat: revamp gallery, battle stage, and title screen into macabre Dark Carnival"`

---
### Task 5: Hybrid CC0 Kenney OGG + Web Audio SFX Engine

**Required Skills (read before Step 1):**
- `agents/skills/game-engine/SKILL.md` + `references/web-apis.md` (Web Audio API user-gesture unlock, lazy decode + procedural fallback, zero broken external media)
- `agents/skills/game-feel/SKILL.md` (impact SFX pitch jitter & hitstop sync)

**Files:**
- Modify: `src/utils/soundEngine.ts`
- Modify: `src/scenes/DarkCarnivalGallery.tsx`, `src/scenes/MidwayBattleStage.tsx`
- Test: `src/tests/soundEngine.test.ts`

**Interfaces:**
- Preserves all existing `soundEngine` methods (`configure`, `playJump`, `playPaperFlip`, `playTextBlip`, `playActionNice`, `playDoorTransition`).
- Adds: `playCardFan(): void`, `playSlashHit(): void`, `playUiClick(): void`, `playFootstep(): void`.

- [ ] **Step 1: Write the failing test (`src/tests/soundEngine.test.ts`)**

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { soundEngine } from '../utils/soundEngine';

test('soundEngine hybrid SFX methods are SSR/Node-safe and honor mute', () => {
  soundEngine.configure(false, 0);
  assert.doesNotThrow(() => {
    soundEngine.playCardFan();
    soundEngine.playSlashHit();
    soundEngine.playUiClick();
    soundEngine.playFootstep();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsx --test src/tests/soundEngine.test.ts`
Expected: FAIL (`soundEngine.playCardFan is not a function`).

- [ ] **Step 3: Implement lazy OGG buffer cache + procedural fallback in `src/utils/soundEngine.ts`**

Preload/decode `CARNIVAL_ASSETS.audio` (`cardFan1.ogg`, `knifeSlice.ogg`, `click1.ogg`, `footstep00.ogg`, `creak1.ogg`, `doorOpen_1.ogg`) lazily on first user gesture; if `fetch` or `decodeAudioData` fails (or in Node), fall back cleanly to procedural Web Audio synthesis. Trigger `playCardFan` on Spirit Summon / Card Inspect and `playSlashHit` on combat hits.

- [ ] **Step 4: Run full verification gate & commit**

Run: `npm run lint && npm test && npm run build`
Expected: `tsc --noEmit` exits 0, all `src/tests/*.test.ts` suites pass, and `vite build` succeeds cleanly.
Commit: `git add src/utils/soundEngine.ts src/scenes/DarkCarnivalGallery.tsx src/scenes/MidwayBattleStage.tsx src/tests/soundEngine.test.ts && git commit -m "feat: add hybrid CC0 Kenney OGG and Web Audio SFX"`

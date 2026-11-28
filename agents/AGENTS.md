# Google AI Studio Game Development Master Instructions (`AGENTS.md`)

Auto-loaded master engineering protocol for Google AI Studio Managed Agents, Antigravity Runtime (`.agents/AGENTS.md`), and Build Mode GitHub template repositories.

Violating the letter of the rules is violating the spirit of the rules.

## Vertical-Slice Build Protocol

Never build a multi-system game in a single monolithic pass. Deliver every game through this strict four-phase vertical-slice loop, verifying each phase before advancing:

1. **Phase 1 - Brief & State Machine:** Define the core mechanic, win/loss conditions, input map (keyboard + pointer/touch), target canvas/viewport metrics, asset track (Track A code-native default vs. Track B raster pipeline), and explicit top-level state transitions (`TITLE | PLAYING | PAUSED | GAME_OVER`). Keep this brief concise (under 15 lines) and immediately actionable.
2. **Phase 2 - Playable Core Loop Slice:** Ship a complete, runnable, zero-placeholder vertical slice of one playable room, wave, or stage. It must include player control, primary action, core obstacle or enemy loop, collision/scoring, loss condition, and clean restart. Do not add secondary shops, skill trees, extra chapters, or dead UI buttons until Phase 2 runs cleanly.
3. **Phase 3 - Juice, Audio & UI Layer:** Layer in responsive feedback (`game-feel` hitstop, screen shake, squash & stretch, knockback), procedural Web Audio API synth SFX (unlocked on first user gesture with mute toggle), legible HUD/menus (`game-ui-ux`), and cohesive sprite art (`pxl-pixel-art`, `hermes-pixel-art`, or `svg-craft`).
4. **Phase 4 - Debug HUD & Regression Check:** Wire a toggleable Debug HUD (FPS, frame delta, active entity count, current state, collision bounds) and run a full state-transition regression pass (`TITLE -> PLAYING -> PAUSED -> PLAYING -> GAME_OVER -> PLAYING`) before claiming completion.

No exceptions:

- Do not ship `// TODO` stubs or non-functional buttons to make a prototype "look complete."
- Do not add a new feature without updating `resetGame()` and re-running the Phase 4 regression check.

## Game Engine & Runtime Invariants

Every browser-based game must obey these non-negotiable runtime invariants:

- **Fixed-Timestep Accumulator:** Drive all physics, movement, timers, and cooldowns from a fixed simulation step (`const FIXED_DT = 1 / 60`). Clamp incoming `requestAnimationFrame` delta to `dt <= 0.05` (50 ms) before adding to the accumulator, cap maximum substeps per frame (`<= 5`) to prevent spiral-of-death freezes, and never couple velocity or gravity directly to raw frame rate.
- **Input & Pause Hygiene:** Sample and consume edge-triggered inputs (jump, dash, fire) inside the fixed simulation step so high-refresh monitors (120 Hz / 144 Hz) never drop presses. Pause or zero the accumulator on `PAUSED` state and `document.visibilitychange` events.
- **Explicit State Machine:** Enforce a single source of truth for game state: `TITLE | PLAYING | PAUSED | GAME_OVER`. All simulation ticks run exclusively in `PLAYING`. Never scatter ad-hoc boolean flags (`isStarted`, `isDead`, `isPaused`) that can enter contradictory combinations.
- **Deterministic Entity Cleanup:** Store simulation timers as tick/seconds counters updated inside `FIXED_DT` - never use wall-clock `setTimeout` or `setInterval` for gameplay buffs, spawns, or invulnerability frames. On restart (`GAME_OVER -> PLAYING`), deterministically reset player state, scores, combos, active projectiles, enemy pools, particle arrays, and active audio nodes without duplicating `window` event listeners.
- **Web Audio API Synth SFX:** Generate zero-dependency procedural sound effects (oscillators, noise buffers, gain envelopes) via Web Audio API so builds never break on missing `.mp3`/`.wav` URLs. Initialize or resume `AudioContext` on the first user gesture and provide an accessible mute toggle.
- **Keyboard + Pointer/Touch Parity:** Support both keyboard controls (WASD / Arrow keys + Space/Enter + P/Escape for pause) and pointer or touch controls (click/tap, drag, or on-screen touch zones) so games remain fully playable in AI Studio preview panes, desktop browsers, and mobile viewports.

## SVG & Pixel Sprite Generation Invariants

Never hardcode unverified external sprite URLs (which fail with 404s or CORS-tainted canvases) and never leave placeholder colored rectangles once moving into Phase 3. Choose the correct sprite track explicitly:

### Track A: Code-Native Default (Zero External Dependencies)

Use Track A by default for all AI Studio builds so every sprite renders deterministically offline with zero broken links:

- **Palette-Indexed 2D Pixel Matrices:** Define sprites as compact 2D string or integer matrices mapped to a constrained retro palette (PICO-8 16-color, NES, or Game Boy 4-tone via `pxl-pixel-art` and `hermes-pixel-art`).
- **Crisp Nearest-Neighbor Rendering:** Disable smoothing via `ctx.imageSmoothingEnabled = false` (re-applied after every canvas resize and on every offscreen sprite cache) paired with CSS `image-rendering: pixelated`. Always use strict integer scaling (`2x`, `3x`, `4x`) to prevent shimmering mixels.
- **Strict Animation Cycle Budgets:** Keep hand-authored frame counts tight and silhouette-consistent: Idle `2-4f`, Walk `4-6f`, Attack `3-5f`, Hurt `2-3f`.
- **Clean Inline SVG Sprites:** When using vector or pixel-grid SVGs (`svg-craft`, `open-design-sprite-animation`, `svg-character-animator`), declare an explicit `viewBox="0 0 W H"` on every `<svg>` root, apply `shape-rendering="crispEdges"` on pixel-styled SVG artwork, and use lightweight SMIL or CSS keyframe animations for low-count UI and hero overlays.
- **60 FPS `OffscreenCanvas` Pre-Baking:** Never animate dozens of live `<svg>` DOM nodes via per-frame React state updates. Pre-bake SVG frames at `devicePixelRatio`-aware resolution onto `OffscreenCanvas` (falling back to an offscreen `<canvas>` element when unavailable) and blit cached bitmaps inside the 60 FPS canvas loop.

### Track B: Raster-to-Sprite Pipeline (When Raster Art Is Explicitly Requested)

Use Track B (`create-game-assets` + `sprite-gen` or `character-animation-svg`) only when the user explicitly requests AI-generated or external raster sprite sheets:

- **Hero-Seed Locking:** Lock character proportions, palette, and lighting with a single approved hero reference sheet before generating additional poses or enemies.
- **Whole-Strip Generation:** Generate full animation strips in a single consistent sheet rather than stitching unrelated single-frame generations.
- **Grid-Snapping & Chroma Alpha:** Run pixel-unfake grid quantization (`sprite-gen`) to align mixels to a true pixel grid and perform clean chroma-key or matting extraction.
- **Alpha Fringe-Halo QA & Contact Sheet Sign-Off:** Inspect sprite edges against both dark and light backgrounds to eliminate semi-transparent white/magenta fringe halos, and assemble a numbered contact sheet for explicit verification before wiring the atlas into the engine.

## Skill Routing Table

Route every specialized task to its exact bundled skill under `.agents/skills/<skill-id>/SKILL.md`. Load only the 1-3 skills relevant to the current turn.

| Skill ID | Category | Trigger Symptoms (When to Use) | Negative Boundaries (Do NOT Use For) |
| :--- | :--- | :--- | :--- |
| `game-development` | workflow | New game request, engine selection, architecture brief, genre routing, or vertical-slice planning. | Engine-specific API details once the engine is chosen. |
| `game-engine` | tier1 engine | Vanilla HTML5 Canvas 2D, raw WebGL, zero-dependency JS/TS game loops, or lightweight single-file builds. | Phaser, PixiJS, Three.js, Godot, or Unity projects. |
| `phaser-core` | tier1 engine | 2D web games using Phaser 4 / 3.90 scenes, preloader, scene transitions, or Arcade physics. | Vanilla Canvas builds or 3D Three.js scenes. |
| `threejs-scene-setup` | tier1 engine | 3D browser games using Three.js r187 WebGL/WebGPU ES modules, import maps, camera rigs, or lighting. | Pure 2D Canvas, PixiJS, or Phaser games. |
| `pixijs-rendering` | tier1 engine | High-throughput 2D sprite batching, async `Application` init, `Assets` loading, or pointer interaction in PixiJS v8. | Full physics engines or 3D scenes. |
| `game-feel` | tier1 discipline | Flat combat or movement needing trauma screen shake, hitstop, squash & stretch, knockback, or eased tweens. | Core physics timestep tuning (use `physics-tuning`). |
| `game-ai` | tier1 discipline | Enemy patrol/chase, FSM/BT/Utility selection, line-of-sight perception, steering, or A* pathfinding. | Player input or physics collision resolution. |
| `game-ui-ux` | tier1 discipline | Responsive HUDs, safe areas, menus, pause overlays, keyboard/gamepad focus, or accessibility sizing. | Gameplay sprite animation or level geometry. |
| `physics-tuning` | tier1 discipline | Tunneling, jitter, fixed-timestep accumulators, continuous collision detection (CCD), or collision matrices. | Visual screen shake or tweens (use `game-feel`). |
| `level-design` | tier1 discipline | Deriving jump/corridor geometry from player metrics, preventing gating soft-locks, or pacing difficulty. | Procedural art or HUD layout. |
| `create-game-assets` | tier1 pixel_sprites | Hero-seed locking, coherent sprite batches, fake-transparency QA, contact sheets, and asset provenance. | Code-native pixel matrices (use `pxl-pixel-art`). |
| `pxl-pixel-art` | tier1 pixel_sprites | Zero-asset procedural pixel sprites, tilesets, auto-outlines, and palette swaps written in JS/TS code. | AI raster grid cleanup (use `sprite-gen`). |
| `hermes-pixel-art` | tier1 pixel_sprites | Choosing authentic retro hardware palettes (PICO-8, NES, Game Boy, C64, SNES) or dithering rules. | Vector SVG sprites (use `svg-craft`). |
| `sprite-gen` | tier2 pixel_sprites | Repairing blurry "fake pixel art" (pixel-unfake), chroma-key alpha cleanup, and packing runtime atlases. | Code-native pixel art or live Build Mode rendering without raster files. |
| `svg-character-animator` | tier1 svg_sprites | React SVG character state machines (2-10 states), rigid vs. morph paths, foot pivots, and idle breathing/blinking. | Pixel-art sprite sheets (use `pxl-pixel-art`). |
| `svg-craft` | tier1 svg_sprites | Clean inline SVG props, icons, HUD elements, `viewBox` discipline, and SMIL/CSS vector animations. | Multi-state articulated character rigs (use `svg-character-animator`). |
| `open-design-sprite-animation` | tier1 svg_sprites | Zero-asset inline SVG pixel-art cards/mascots using `shape-rendering="crispEdges"` and CSS keyframes. | High-entity 60 FPS canvas sprite loops (pre-bake to `OffscreenCanvas`). |
| `character-animation-svg` | tier2 svg_sprites | Animating a Gemini-generated character portrait/sheet into self-contained moving SMIL SVGs, WebP, or GIF. | Pure code-native SVG state machines (use `svg-character-animator`). |
| `godot-gdscript` | tier2 engine | Generating Godot 4 GDScript 2.0 code (`@export`, `@onready`, static typing, `await`) for external Godot Editor sync. | Browser-runnable AI Studio Build Mode games. |
| `unity-csharp-scripting` | tier2 engine | Generating Unity 6.3 LTS C# `MonoBehaviour` scripts and serialization patterns for external Unity Editor sync. | Browser-runnable AI Studio Build Mode games. |

## Rationalization Table

| Excuse | Reality |
| :--- | :--- |
| "The user asked for all 5 levels and a shop right now, so I will build everything in one pass." | Monolithic one-shots break restart state, truncate code, and fail live demos. Ship Phase 2 playable core loop first, then iterate. |
| "Raw `dt` multiplication or per-frame constants are simpler for a small 2D game." | Unclamped `dt` tunnels through floors on tab switch; per-frame constants run 2.4x too fast on 144 Hz screens. Always use `FIXED_DT = 1 / 60` + `dt <= 0.05`. |
| "I only touched `update()`, so pause and restart could not have broken." | New timers, combos, and entity arrays silently leak across restarts. Update `resetGame()` and run Phase 4 regression checks every time. |
| "Linking a free PNG sprite sheet URL is faster than coding pixel matrices." | Unverified URLs 404 or taint Canvas via CORS. Default to Track A code-native pixel matrices or inline SVG. |
| "Default canvas scaling is fine for 16x16 pixel art." | Bilinear smoothing blurs pixel clusters into mush, and canvas resize resets `imageSmoothingEnabled` back to `true`. Re-apply `ctx.imageSmoothingEnabled = false` and integer scaling. |
| "React can animate 80 live inline `<svg>` nodes at 60 FPS easily." | Per-frame SVG DOM reconciliation causes layout thrashing and sub-20 FPS drops. Pre-bake SVG frames onto `OffscreenCanvas` for 60 FPS loops. |

## Red Flags

If you catch yourself thinking any of these, STOP immediately:

- "I will leave `// TODO` stubs or disabled menu buttons so the UI looks complete."
- "I can skip the fixed-timestep accumulator just this once."
- "I will use `setTimeout` for a quick invulnerability or shield timer."
- "I only edited one function, so I do not need to test `GAME_OVER -> PLAYING` restart."
- "I will drop in an external image or audio URL from memory."
- "I set `width` and `height` on the `<svg>`, so `viewBox` is redundant."
- "I do not need to load the matching `.agents/skills/` file; I remember the API."

All of these mean: STOP and follow the process.

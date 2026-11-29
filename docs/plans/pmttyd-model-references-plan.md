# PMTTYD Model Reference Library — Execution Plan

## 1. Objective
Gather the complete *Paper Mario: The Thousand-Year Door* (GameCube) 3D model catalog from `https://models.spriters-resource.com/gamecube/pmttyd/` as local visual and metadata references for *Paper Carnival: The First Deck*, following `/agents/skills/create-game-assets/SKILL.md` provenance and manifest standards.

## 2. Source Access & Provenance Strategy
- **Canonical Source**: `https://models.spriters-resource.com/gamecube/pmttyd/` (*The Models Resource* — GameCube / PMTTYD).
- **Access Constraint**: Live automated requests to `models.spriters-resource.com` and `www.models-resource.com` return HTTP `403` behind Cloudflare Turnstile protection.
- **Verified Archive Source**: Wayback Machine capture `20261025032917` (October 25, 2026) archived the complete catalog page (all 9 categories, 254 models) and the corresponding `/media/asset_icons/*.png` (`148×125` RGBA) preview thumbnails plus the `/media/game_icons/1/967.png` (`240×125`) game icon.
- **3D Mesh Archives (`.zip`)**: Individual `.zip` downloads are not mirrored by Wayback Machine and require interactive browser access past Cloudflare. Every manifest entry therefore stores both its canonical live page URL and its Wayback archive page URL alongside the locally cached preview PNG so specific `.zip` meshes can be manually downloaded on demand.
- **Usage Scope**: Strictly non-commercial art/rig/scale reference for proportion, layering, paper-cutout silhouettes, battle stage geometry, and prop design. No third-party textures or meshes are bundled into gameplay sprites.

## 3. Discovered Inventory Scope (254 Models · 9 Categories)
| Section ID | Category | Count | Paper Carnival Reference Value |
| :--- | :--- | ---: | :--- |
| `2405` | Playable Characters | 8 | Hero (`protagonist-juggalo`) & Partner (`partner-violent-j`, `partner-shaggy-2-dope`) proportions and articulated limb ratios |
| `3572` | Non-Playable Characters | 90 | Townfolk silhouettes, hats/hoods, floating spirits, crowd variation, and expressive facial proportions |
| `44184` | Enemies | 33 | Classic enemy silhouettes, stance readability, and scale calibration for `chicken`, `richie`, and `piggie` |
| `44185` | Bosses | 16 | Large multi-part articulated silhouettes and dramatic centerpiece scale for Joker's Card spirits |
| `15247` | Effects | 20 | Hit sparks, fireballs, magic auras, status badges, and paper-fold VFX references |
| `44186` | Objects | 23 | Pedestals, chests, signs, pipes, curtains, and overworld interactive props |
| `44187` | Locations | 28 | Paper diorama architecture, layered facades, depth parallax, and carnival/town landmarks |
| `44188` | Battle Stages | 24 | Theater proscenium framing, stage floorboards, backdrops, spotlights, and audience seating layout |
| `11086` | Unused Content | 12 | Experimental silhouettes, legacy Paper Mario 64 partners, and alternate prop studies |
| **Total** | **All Categories** | **254** | **Complete PMTTYD visual reference library** |

## 4. Deliverables & Architecture
1. **Local Preview Assets** (`public/assets/references/pmttyd-models/`):
   - `game-icon.png` — Official PMTTYD Models Resource game icon (`240×125` PNG).
   - `thumbnails/<assetId>.png` — Locally archived `148×125` RGBA PNG preview thumbnails fetched politely with concurrency throttling, retries, and PNG magic-byte verification (never saving 404/HTML error responses).
   - `manifest.json` — Machine-readable catalog with provenance metadata, category counts, per-model URLs, local thumbnail paths, download status, `has3dPreview` flag, and Paper Carnival design-mapping tags.
2. **Typed Data & Pure Query Helpers** (`src/data/pmttydModelReferences.ts` + `src/data/pmttydModelReferences.json`):
   - Strongly typed manifest loader and pure helper functions (`filterPmtReferences`, `getCategorySummaries`, `getPaperCarnivalReferencePicks`) decoupled for unit testing and UI reuse.
3. **Human-Readable Reference Catalog** (`docs/references/pmttyd-models-catalog.md`):
   - Provenance table, Paper Carnival art-mapping highlights, and complete 254-model index organized by all 9 categories with canonical links.
4. **In-App Reference Browser Tab** (`src/components/TtydModelReferenceBrowser.tsx` wired into `src/components/SpriteViewerModal.tsx`):
   - Adds a **`TTYD Refs (254)`** tab inside the existing Sprite Viewer modal.
   - Supports instant search, 9-category filter pills, `Paper Carnival Picks` quick filter, backdrop switcher (`dark` / `grid` / `paper`), and click-to-inspect detail panel showing zoomed preview, category/tags, and source URL copy.
5. **Automated Verification** (`src/tests/pmttydModelReferences.test.ts`):
   - Validates manifest schema, provenance fields, exact 254 count, 9 categories, zero duplicate IDs, pure filter helpers, and on-disk existence + valid PNG headers (`89 50 4E 47`) for `game-icon.png` and every downloaded thumbnail.

## 5. Execution Steps
1. Parse `/tmp/pmttyd_catalog_raw.html` into structured records and download `game-icon.png` + all 254 archived preview PNGs from Wayback Machine (`20261025032917im_`) with rate limiting, retries, and strict binary header checks.
2. Emit `public/assets/references/pmttyd-models/manifest.json`, `src/data/pmttydModelReferences.json`, `src/data/pmttydModelReferences.ts`, and `docs/references/pmttyd-models-catalog.md`.
3. Build `src/components/TtydModelReferenceBrowser.tsx` and integrate the `TTYD Refs` tab into `src/components/SpriteViewerModal.tsx`.
4. Add unit tests in `src/tests/pmttydModelReferences.test.ts`, remove temporary `/tmp` scratch files, run `npm test`, `compile_applet`, and `lint_applet`.
5. Restart dev server and verify the rendered `TTYD Refs` tab in headless Chromium (`playwright-cli`), confirming loaded thumbnails, search/category filtering, and zero console/network errors.

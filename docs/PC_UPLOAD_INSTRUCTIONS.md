# Windows PC Prep & Upload Instructions (Phase 1 -> Phase 2 Gate)

Run these two Python scripts on your local Windows PC to supply authentic First Deck Discogs lore, album covers, and Paper Mario proportion measurements for Phase 2 calibration.

## 1. Discogs Lore & Cover Art Prep

1. Create a free Personal Access Token at `https://www.discogs.com/settings/developers`.
2. Open PowerShell in your local working folder containing `scripts/pc_fetch_discogs.py` and run:

```powershell
pip install requests pillow
$env:DISCOGS_TOKEN="YOUR_TOKEN_HERE"
python scripts/pc_fetch_discogs.py --dry-run
python scripts/pc_fetch_discogs.py
```

This creates:
- `pc_output/discogs_lore.json`
- `pc_output/album_refs/*.jpg` (all 7 First Deck album cover references)

## 2. Spriters Resource Proportion Prep

1. Download 4–6 transparent PNG reference sheets into `pc_input/spriters_resource/` (see `docs/SPRITE_DOWNLOAD_LIST.md`).
2. Run:

```powershell
python scripts/pc_measure_sprites.py --self-test
python scripts/pc_measure_sprites.py --in-dir pc_input/spriters_resource --out-dir pc_output
```

This creates:
- `pc_output/sprite_metrics.json`
- `pc_output/sprite_refs/contact_*.png`

## 3. Upload Back Into Chat for Phase 2

Upload these files into your next message:
- `pc_output/discogs_lore.json`
- `pc_output/album_refs/*.jpg` (plus any optional CD booklet scans)
- `pc_output/sprite_metrics.json`
- `pc_output/sprite_refs/contact_*.png`

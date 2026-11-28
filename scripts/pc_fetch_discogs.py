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

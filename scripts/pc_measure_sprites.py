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
                if cx < min_x:
                    min_x = cx
                if cx > max_x:
                    max_x = cx
                if cy < min_y:
                    min_y = cy
                if cy > max_y:
                    max_y = cy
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


def build_contact_sheet(
    img: Image.Image,
    boxes: List[Tuple[int, int, int, int]],
    dest: Path,
    max_frames: int = 8,
) -> None:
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

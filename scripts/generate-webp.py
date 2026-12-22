"""Generate and verify 800px WebP siblings for all JPG assets under public/media/."""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path
from PIL import Image, ImageOps

MEDIA_ROOT = Path(__file__).resolve().parent.parent / "public" / "media"
JPG_EXTS = {".jpg", ".jpeg"}
SKIP_FILES = {"og-default.jpg"}


def collect_media_files() -> tuple[list[Path], list[Path]]:
    jpgs: list[Path] = []
    webps: list[Path] = []
    for path in sorted(MEDIA_ROOT.rglob("*")):
        if not path.is_file():
            continue
        rel = path.relative_to(MEDIA_ROOT).as_posix().lower()
        if rel in SKIP_FILES:
            continue
        suffix = path.suffix.lower()
        if suffix in JPG_EXTS:
            jpgs.append(path)
        elif suffix == ".webp":
            webps.append(path)
    return jpgs, webps


def verify_pairs(jpgs: list[Path], webps: list[Path]) -> int:
    jpg_stems = {p.with_suffix("") for p in jpgs}
    webp_stems = {p.with_suffix("") for p in webps}
    missing = sorted(p for p in jpgs if p.with_suffix("") not in webp_stems)
    orphan = sorted(p for p in webps if p.with_suffix("") not in jpg_stems)

    if missing:
        print(f"[webp][error] Missing .webp siblings ({len(missing)}):", file=sys.stderr)
        for p in missing[:20]:
            print(f"  - {p.relative_to(MEDIA_ROOT.parent.parent)}", file=sys.stderr)
    if orphan:
        print(f"[webp][error] Orphan .webp files without .jpg ({len(orphan)}):", file=sys.stderr)
        for p in orphan[:20]:
            print(f"  - {p.relative_to(MEDIA_ROOT.parent.parent)}", file=sys.stderr)

    if missing or orphan:
        return 1

    jpg_mb = sum(p.stat().st_size for p in jpgs) / 1048576
    webp_mb = sum(p.stat().st_size for p in webps) / 1048576
    print(f"[webp] OK: {len(jpgs)}/{len(jpgs)} matched (.jpg={jpg_mb:.2f} MB, .webp={webp_mb:.2f} MB)")
    return 0


def convert_one(src: Path, dst: Path, max_size: int, quality: int) -> None:
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "LA", "PA") or "transparency" in im.info:
            rgba = im.convert("RGBA")
            bg = Image.new("RGB", rgba.size, (255, 255, 255))
            bg.paste(rgba, mask=rgba.split()[3])
            rgb = bg
        else:
            rgb = im.convert("RGB")
        if max(rgb.size) > max_size:
            rgb.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
        tmp = dst.with_name(f"{dst.stem}.tmp.webp")
        rgb.save(tmp, format="WEBP", quality=quality, method=6)
    os.replace(tmp, dst)


def generate_all(max_size: int, quality: int, force: bool) -> int:
    jpgs, _ = collect_media_files()
    generated = 0
    skipped = 0

    for src in jpgs:
        dst = src.with_suffix(".webp")
        if not force and dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
            skipped += 1
            continue
        convert_one(src, dst, max_size=max_size, quality=quality)
        generated += 1

    _, webps = collect_media_files()
    jpg_mb = sum(p.stat().st_size for p in jpgs) / 1048576
    webp_mb = sum(p.stat().st_size for p in webps) / 1048576
    print(
        f"[webp] Done: total={len(jpgs)}, generated={generated}, skipped={skipped} | "
        f".jpg={jpg_mb:.2f} MB, .webp={webp_mb:.2f} MB"
    )
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate and check WebP media siblings.")
    parser.add_argument("--force", action="store_true", help="Regenerate all WebP files.")
    parser.add_argument("--check", action="store_true", help="Verify JPG/WebP pairs match without writing.")
    parser.add_argument("--max-size", type=int, default=800, help="Max image width/height (default: 800).")
    parser.add_argument("--quality", type=int, default=82, help="WebP quality (default: 82).")
    args = parser.parse_args()

    if not MEDIA_ROOT.exists():
        print(f"[webp][error] Media root not found: {MEDIA_ROOT}", file=sys.stderr)
        return 1

    if args.check:
        jpgs, webps = collect_media_files()
        return verify_pairs(jpgs, webps)

    return generate_all(max_size=args.max_size, quality=args.quality, force=args.force)


if __name__ == "__main__":
    raise SystemExit(main())

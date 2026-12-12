"""
optimize_images.py  -  shrink every photo inside assets/images (in place)

HOW TO USE (Windows PowerShell, inside your model-portfolio folder):
    pip install pillow
    python optimize_images.py

What it does:
  * Makes the longest side at most 1600 px (change MAX_SIDE below)
  * Compresses JPG (quality 80) and PNG
  * Removes hidden camera data, including GPS location
  * Saves your ORIGINALS to a folder NEXT TO the project (not inside it),
    so full-size photos never get uploaded to GitHub by accident.
  * Files that are already small are skipped, so it is safe to run again
    after you add more photos.
"""
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing. Run:  pip install pillow   then run this script again.")

MAX_SIDE = 1600        # longest edge in pixels
JPG_QUALITY = 80       # 70-85 is a good range
HERO_MAX_SIDE = 1200   # hero.png (the cut-out) can be smaller, it is not shown full-screen
SKIP_UNDER_KB = 450    # leave a file alone if it is already this small AND not oversized

project = Path(__file__).resolve().parent
images = project / "assets" / "images"
backup = project.parent / (project.name + "-originals")

if not images.is_dir():
    sys.exit(f"Could not find {images}. Put this script in the model-portfolio folder.")

files = [p for p in images.rglob("*") if p.suffix.lower() in {".jpg", ".jpeg", ".png"}]
if not files:
    sys.exit("No photos found yet in assets/images. Add your photos first.")

saved_total = 0
for path in sorted(files):
    before = path.stat().st_size
    with Image.open(path) as im:
        w, h = im.size
        if before / 1024 <= SKIP_UNDER_KB and max(w, h) <= MAX_SIDE:
            print(f"skip   {path.relative_to(images)}  ({before // 1024} KB, already small)")
            continue

        # keep an untouched copy of the original outside the project
        dest = backup / path.relative_to(project)
        dest.parent.mkdir(parents=True, exist_ok=True)
        if not dest.exists():
            shutil.copy2(path, dest)

        side = HERO_MAX_SIDE if path.name.lower() == "hero.png" else MAX_SIDE
        im = ImageOps.exif_transpose(im)          # fix phone-photo rotation first
        im.thumbnail((side, side), Image.LANCZOS)

        # saving without passing exif= drops all metadata (GPS included)
        if path.suffix.lower() == ".png":
            im.save(path, "PNG", optimize=True)
        else:
            im.convert("RGB").save(path, "JPEG", quality=JPG_QUALITY, optimize=True, progressive=True)

    after = path.stat().st_size
    saved_total += before - after
    print(f"shrunk {path.relative_to(images)}  {before // 1024} KB -> {after // 1024} KB")

print(f"\nDone. Saved about {saved_total / 1024 / 1024:.1f} MB.")
print(f"Originals are safe in: {backup}")
print("Do NOT upload that originals folder to GitHub.")
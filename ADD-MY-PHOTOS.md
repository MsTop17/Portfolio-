# Adding Your Photos

All images in `assets/images/` are currently grey placeholders showing their exact expected filename. Replace them with your own self-portraits (no photographer credit required).

> **IMPORTANT — Privacy & Metadata:** Before uploading or deploying your site, **remove GPS / EXIF location metadata** from your photos (on Windows: right-click image → *Properties* → *Details* → *Remove Properties and Personal Information*; or export via Squoosh / Photoshop "Save for Web").

---

## Photo Checklist & Exact Filenames

Keep each image around **1600px on the long edge** and **under 400 KB** (use `.jpg` for photos, `.png` with a transparent background for `hero.png`).

| File Path | Recommended Size | Max File Size | Where It Appears |
| :--- | :--- | :--- | :--- |
| `assets/images/header/header.jpg` | `400 × 400 px` (square) | `< 100 KB` | Slim black header bar (top left) |
| `assets/images/hero/hero.png` | `1200 × 1600 px` (transparent PNG cut-out) | `< 400 KB` | Hero section, overlapping in front of `"Tanishka"` |
| `assets/images/background/bg.jpg` | `1600 × 1000 px` (landscape) | `< 400 KB` | Fixed background behind the page |
| `assets/images/sections/about.jpg` | `1200 × 1500 px` (4:5 portrait) | `< 350 KB` | **About Me** overlay card (left side) |
| `assets/images/sections/measurements.jpg` | `1200 × 1500 px` (4:5 portrait) | `< 350 KB` | **Measurements** overlay card (left side) |
| `assets/images/sections/contact.jpg` | `1200 × 1500 px` (4:5 portrait) | `< 350 KB` | **Contact** overlay card (left side) |
| `assets/images/sections/book.jpg` | `1200 × 1500 px` (4:5 portrait) | `< 350 KB` | **Book** split-section card (left side) |
| `assets/images/gallery/gallery-01.jpg` … `gallery-12.jpg` (and more!) | `1200–1600 px` long edge | `< 400 KB` each | **Gallery** masonry grid (`gallery.html`) **and** randomly chosen for the **4-Image Scroll Section** |

*(Note: `assets/images/fourimages/img-1.jpg` … `img-4.jpg` are kept as fallbacks, while the 4-image scroll section automatically picks 4 random photos from your `gallery` list every time you scroll.)*

---

## Adding Your Gallery Photos (`g1`, `g2`, `g3`, ...)

1. **Rename your photos serially before dragging & dropping** — e.g. `g1.jpg`, `g2.jpg`, `g3.png`, `g4.jpg` ... `g25.jpg`.
   - The number in the filename controls its exact position (`g1` = 1st, `g2` = 2nd, `g10` = 10th).
   - You can use **1:1**, **4:5**, **9:16**, or any portrait/square ratio — the gallery automatically detects each image's ratio and displays it across the full screen with clean white gaps.
2. Drag and drop your renamed files into `assets/images/gallery/` in Antigravity IDE (you can delete the placeholder `gallery-01.jpg`..`gallery-12.jpg` files once your own photos are in).
3. Run the sync script once in the terminal:
   ```bash
   python sync_gallery.py
   ```
   This scans `assets/images/gallery/`, sorts them serially (`g1`, `g2`, ...), detects each image's exact ratio (`1:1`, `4:5`, `9:16`, etc.), and updates `js/gallery-manifest.js` for both `gallery.html` and the 4-image random scroll section.

---

## How to Add Your Photos in Antigravity IDE

1. In the **Explorer** sidebar on the left, expand `assets/images/` and open the target subfolder (for example `assets/images/gallery/`).
2. Drag and drop your prepared `.jpg` or `.png` files from Windows File Explorer directly into that folder in Antigravity IDE.
3. Make sure the filenames match the table above (overwrite the grey placeholders when prompted).
4. If you added new gallery files beyond `gallery-12.jpg`, list them in `js/data.js` under `gallery.items` and save (`Ctrl+S`).
5. Refresh your browser (`Ctrl+Shift+R` for a hard refresh) on `http://localhost:5500/` to see your photos live.

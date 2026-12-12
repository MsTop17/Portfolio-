# Tanishka — Model Portfolio

A fast, accessible, zero-dependency model portfolio built with **plain HTML, CSS, and vanilla JavaScript** (self-hosted fonts, relative paths, no npm, no frameworks).

---

## 1. How to View & Edit Code Files

Open the project folder in **Antigravity IDE** (`d:\Research\aabhyass\Portfolio\model-portfolio`). All key settings are in just three files:

- **`js/data.js`** — Edit your name, tagline, bio, measurements, email, Instagram, gallery photos (`gallery.items`), and the active scroll animation preset (`activePreset`).
- **`js/animations.js`** — Adjust hero reveal timing or customize the 3 scroll presets:
  - `"card-stack"` (default)
  - `"3d-ring"`
  - `"horizontal-parallax"`
- **`css/tokens.css`** — Change `--photo-filter: grayscale(100%) contrast(1.05);` to `--photo-filter: none;` if you ever want photos to appear in full colour.

---

## 2. Running Locally

In the project folder, run:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500/` in your browser.

---

## 3. Deploying for Free (Cloudflare Pages or GitHub Pages)

Because this site uses only static files and relative paths, you can deploy it for free:

- **Cloudflare Pages:** Connect your GitHub repo (or drag-and-drop the folder in the Cloudflare Pages dashboard). Set *Build command* to empty and *Build output directory* to `/`.
- **GitHub Pages:** Push the folder to a GitHub repository, open **Settings → Pages**, and select `main` branch `/ (root)`.

> **Before deploying:** Strip GPS/EXIF metadata from all self-portraits (see `ADD-MY-PHOTOS.md`) and keep each image under `400 KB`.

---

## 4. How to Connect a Real Database & User Login / Booking Inbox

Right now, the **Book** form opens the visitor's email client (`mailto:tanishka.anwekar2026@gmail.com`) so no server is needed. When you are ready to store booking requests in a real database (and optionally let clients log in):

### Option A — Instant Booking Database (No Backend Code)
1. Create a free account on **Formspree** or **Web3Forms**.
2. Create a form endpoint and copy your form URL / access key.
3. In `js/overlays.js` inside `bindBookingForm()`, replace `window.location.href = mailtoUrl;` with a `fetch(YOUR_ENDPOINT, { method: "POST", body: new FormData(form) })`.
4. Every booking submission is saved in your Formspree/Web3Forms dashboard and emailed to you automatically.

### Option B — Full Database + User Login (Supabase or Cloudflare D1)
If you want clients to **log in** and save bookings in your own database:
1. **Create a Supabase project** (free tier includes Postgres database + Authentication).
2. **Create a `bookings` table** with columns: `id`, `user_id`, `name`, `email`, `brand`, `shoot_type`, `dates`, `message`, `created_at`.
3. **Enable Email/Magic-Link Auth** in Supabase Authentication settings so clients can sign in before submitting.
4. **Update `js/overlays.js`** to call Supabase's REST/Auth API (or a small **Cloudflare Worker** connected to **Cloudflare D1** SQLite) on form submit, and view all saved bookings in the Supabase Table Editor.

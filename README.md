# tshoki! — photobooth (PWA)

A digital photobooth, installable as an app on phones and desktops.

## Files in this folder

```
index.html                 — the app (now wired up to the manifest + service worker)
manifest.json               — tells browsers this is an installable app
sw.js                        — service worker, caches the app so it opens instantly / offline
icons/icon-192.png
icons/icon-512.png
icons/icon-maskable-512.png — app icons (generated to match your blue/pink theme)
camera.png                  — ⚠️ NOT included — add your own camera graphic here (see below)
```

## ⚠️ One thing you need to add

Your original HTML references `camera.png` for the frame-select thumbnails. That
image wasn't part of what you sent me, so add your own `camera.png` file into
this same folder before deploying (same folder as `index.html`).

## Deploying with GitHub Pages

1. Create a new GitHub repo (e.g. `tshoki-photobooth`) — public, since Pages
   needs a public repo unless you're on GitHub Enterprise/Pro with private Pages.
2. Push everything in this folder to the repo root:
   ```bash
   git init
   git add .
   git commit -m "tshoki! PWA"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/tshoki-photobooth.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**, under "Build and deployment" set
   **Source: Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. After a minute or two your site is live at:
   `https://YOUR_USERNAME.github.io/tshoki-photobooth/`

GitHub Pages serves everything over HTTPS automatically — that's required both
for the camera (`getUserMedia`) to work and for the app to be installable as a PWA.

## How people "download" it

Once it's live on GitHub Pages, visitors can install it like a native app:

- **Android (Chrome):** an "Install App" button will appear in the bottom-left
  of the page automatically (wired up in the code), or they can tap the
  browser menu → **Install app / Add to Home screen**.
- **iPhone/iPad (Safari):** tap the Share icon → **Add to Home Screen**.
  (iOS doesn't support the automatic install prompt, so this manual step is
  the only path there — it's an Apple/Safari limitation, not something fixable
  in the code.)
- **Desktop (Chrome/Edge):** an install icon appears in the address bar, or
  they can use the same "Install App" button on the page.

Once installed, it opens in its own window without browser chrome, has its
own home screen icon, and reloads instantly thanks to the service worker
caching the app shell.

## Notes

- Camera access only works over HTTPS (or `localhost`) — GitHub Pages covers
  this automatically, but if you ever test locally via `file://`, the camera
  won't work; run a local server instead (e.g. `python3 -m http.server`) and
  open `http://localhost:8000`.
- If you update `index.html` later and want returning visitors to get the new
  version immediately rather than a cached one, bump `CACHE_NAME` in `sw.js`
  (e.g. `tshoki-v1` → `tshoki-v2`).
- Photos never leave the device — everything happens in-browser via canvas,
  matching the disclaimer already in the app.

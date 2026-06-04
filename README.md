# Discover Cabo Verde 2026 — React

Pure React (Vite) SPA celebrating Cabo Verde's first FIFA World Cup appearance (Group H, June 2026). Same island-editorial design as the static version, now component-based and richer in photography.

**Stack:** React 18 + React Router · Vite · Leaflet · client-side i18n (EN/PT) · deployed static to Cloudflare Pages.

---

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

> The full dependency tree (Vite/esbuild/Rollup) is sizeable — first `npm install` may take a minute. `node_modules/` is git-ignored.

---

## Structure

```
dcv-react/
├── index.html                 # Vite entry (meta, OG, fonts)
├── package.json, vite.config.js
├── public/                    # copied as-is to the build root
│   ├── _headers, _redirects   # Cloudflare: security headers + SPA fallback
│   ├── robots.txt, sitemap.xml
│   ├── data/{matches,events}.json
│   └── assets/images/{islands,culture,events}/  + hero.png
└── src/
    ├── main.jsx               # Router + I18nProvider + App
    ├── App.jsx                # routes
    ├── config.js              # SITE_URL, AUTHOR_NAME, AUTHOR_URL  ← edit your link here
    ├── styles.css
    ├── useData.js             # data hooks + time helpers
    ├── galleries.js           # islands & culture photo data
    ├── i18n/{I18nContext.jsx,en.json,pt.json}
    ├── components/{Nav,Footer,Countdown,Facts,MatchList,Mosaic,PhotoCards,WatchMap}.jsx
    └── pages/{Home,Discover,Football,Matches,WatchParties}.jsx
```

---

## Deploy to Cloudflare Pages

1. Push to GitHub.
2. **Workers & Pages → Create → Pages → Connect to Git.**
3. Build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. `public/_redirects` makes deep links (`/discover`, `/matches`) work as an SPA.

---

## What changed vs the static version

- **Pure React (Vite) SPA** with React Router. Components replace duplicated HTML.
- **Footer credit:** "Built with morabeza by **cdfortes**", linking to `AUTHOR_URL` in `src/config.js` (defaults to your GitHub — change it to your personal site).
- **More photography** for a "party & pride" feel: a hero image, an islands **photo mosaic** (click to zoom — lightbox), and a **culture cards** grid (Morna, Funaná, Cachupa, Grogue, Carnival, Atlantic life). Map popups also show a photo per watch party.
- All images under `public/assets/images/` are **flag-themed placeholders** — replace with real photos, keeping the same paths (or edit `src/galleries.js`).

---

## Editing content

- **Matches:** `public/data/matches.json` (confirm exact UTC kick-off times; the 3rd game is flagged `kickoff_confirmed: false`).
- **Watch parties:** `public/data/events.json` — ships with sample events (red banner shows while any `"sample": true` exists). Each has an `image` field; replace placeholders with real photos.
- **Google Form:** set `FORM_EMBED_URL` in `src/pages/WatchParties.jsx`.
- **UI strings:** `src/i18n/en.json` / `pt.json`. Long-form prose (Discover/Football) is English-only for now — a content task, not code.

---

## Trade-offs (read before launch)

- **SPA + OG:** only the homepage gets a perfect social card without prerendering. Since diaspora sharing is mostly the homepage/watch-parties link, this is acceptable; add prerendering (e.g. `vite-plugin-prerender` or a switch to a static-site generator) later if per-page cards matter.
- **Build step:** unlike the previous no-build static version, content edits now go through a Vite build on deploy (Cloudflare handles this automatically).
- **CSP:** Leaflet is now bundled (not from a CDN), so `_headers` was tightened to `script-src 'self'`. If you add external image hosts or analytics, update `img-src` / `script-src` accordingly.
- **FIFA marks:** informational, non-commercial, with a "not affiliated with FIFA" disclaimer. Keep it that way.

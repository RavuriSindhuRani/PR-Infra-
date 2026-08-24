# Veda's Valley — PR Infra Developers

A premium, visual-first marketing site for **Veda's Valley**, a DTCP-approved
residential plot layout at Ammanabole (Yadadri Bhuvanagiri district) by
PR Infra Developers. Built with React + Vite.

## What's inside

- **Cinematic hero** with an animated SVG scene (illustrative — swap for real
  drone/video footage when available)
- **Scroll-reveal animations** throughout (fade/slide-up on section headers
  and staggered grid entrances), plus hover-lift and image-zoom transitions
  on cards
- **Interactive plot layout** (`Plots` section) — click a plot to see
  indicative size and status
- **Location map & highlights** pulled from the project brochure (NH-163,
  Aleru, Yadadri Gutta, Kolanpaka Jain Temple, IT Hub, etc.)
- **Amenities, gallery, and video-story carousel** sections, now using
  photographic placeholder imagery (via picsum.photos) for a richer look
- Every non-verified visual is explicitly labelled **"Illustrative"** so the
  site never implies stock/placeholder art is real project footage — swap
  these out for actual site photography and drone video as it becomes
  available.

## Project structure

```
vedas-valley-vite/
├── index.html            # Vite entry HTML (loads fonts, mounts #root)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx           # React root
│   ├── App.jsx            # Page composition + interactivity (hooks)
│   ├── App.css             # All component styles
│   ├── index.css           # Global reset
│   └── data/
│       └── content.js      # Brochure-sourced content (locations, amenities, etc.)
└── public/                 # Static assets (add real photos/video here)
```

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview   # preview the production build locally
```

## Replacing illustrative content with real media

1. Drop real photos/video into `public/media/`.
2. In `src/App.jsx`, swap the `PHOTO` map at the top of the file (or the
   inline `<img>` / `<svg>` placeholders) to point at `/media/your-file.jpg`
   instead of the picsum.photos placeholder URLs.
3. Remove or update the accompanying `Illustrative` tag once the visual is
   confirmed project media — keep the `Actual` tag styling for anything
   sourced directly from the approved brochure (already used for the layout
   diagram and route map placeholders).

## Contact data used

Sourced from the PR Infra Developers visiting card:

- **PR Infra Developers** (PR Groups) — P.No. 24, Sarada
  Complex, Co-Op Bank Colony, Nagole Petrol Bunk Back Side, Bandlaguda Road,
  Nagole, Hyderabad – 500068
- A. Pandu (CMD) — 85208 42200
- prinfraadevelopers@gmail.com
- Project: Veda's Valley, Ammanabole Vill, Motakondur Mdl, Yadadri
  Bhuvanagiri Dist. — T.L.P. No. 202/2022/H

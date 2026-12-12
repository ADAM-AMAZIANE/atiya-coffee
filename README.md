# Atiya Coffee — Website

> Coffee · Flowers · Books — Branes 2, Tangier, Morocco
> *"Take a coffee, smell the flowers."*

Official-style website concept for **Atiya Coffee** (@atiyacoffee), the cozy coffee shop
in Branes 2, Tangier with a DIY flower bar, shelves of books and swing seats.

## Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- **React Three Fiber + drei + three.js** — 3D falling petals & coffee beans in the hero,
  a floating 3D latte cup with steam in the story section
- **Framer Motion** — preloader, reveals, parallax, pinned horizontal-scroll gallery
- **Lenis** — buttery smooth scrolling
- Hand-crafted CSS design system (no UI framework)

## Sections

1. Cinematic preloader with blooming flower
2. Hero with full-bleed 3D petal/bean scene, mouse parallax, photo collage
3. Story — the concept, swing seats, book corner, floating 3D cup
4. Menu — 4 tabs (Coffee & Classics / Signature & Iced / Matcha & Mocktails / Brunch & Sweets),
   real items from Atiya's menu, editorial photo + list layout, **no invented prices**
5. Flower bar — how the DIY bouquet experience works
6. Pinned horizontal-scroll gallery (measured scroll distance, vertical grid on mobile)
7. Voices — real quotes about Atiya from Instagram / Facebook / TikTok posts
8. Visit — address, hours (09:00–23:00 daily), phone, live Google Maps embed
9. Footer with giant wordmark

## Run locally

```bash
npm install
npm run fetch:images   # downloads the photography into public/img/
npm run dev
# → http://localhost:3000
```

## Photography

All photos in `public/img/` are **real photos of Atiya Coffee**, sourced from public
Instagram posts:

- `@atiyacoffee` — the shop's own account (posts: "Flowers & Coffee", "A touch of taste,
  a touch of love", "Crown cloud / LOTUS – NUTELLA – PISTACHIO", …)
- `@my_tangier_` — visitor post "Brunch & flowers"

The storefront window photo contains a small baked-in label from the original post;
it was cropped out where possible. To swap any photo, replace the file in `public/img/`
and keep the filename.

## Honesty notes

- **No prices are shown** on the website. Atiya doesn't publish prices online, so none
  were invented — visitors are asked to check the counter, call, or see the Menu
  highlight on Instagram.
- Menu item names are taken from Atiya's public Instagram highlights and posts
  (iced latte, matcha, ube, mojito, milkshake, Red Velvet Coffee, Coffee Butterscotch
  Sea Salt, floats, brunch, breakfast…).
- Facts sourced from Atiya's Instagram bio & public listings:
  Rue Hammadi Ameziane, Branes 2, Tanger · +212 6 60 65 62 13 · 09:00–23:00 daily.

## Repository notes

The photography is not committed through the git contents API (text-only upload from
the build sandbox), so `public/img/` ships with a tiny fetch script instead —
`npm run fetch:images` downloads the exact photos served by the live site.
You can also point the script at any mirror: `bash scripts/fetch-images.sh <base-url>`.
The file list comes from `img-manifest.txt` at the repo root.

`package-lock.json` is likewise not part of the API push — `npm install` regenerates it
from `package.json`.

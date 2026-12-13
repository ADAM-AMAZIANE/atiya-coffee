# Atiya Coffee — Website

> Coffee · Flowers · Books — Branes 2, Tangier, Morocco
> *"Take a coffee, smell the flowers."*

Official-style website concept for **Atiya Coffee** (@atiyacoffee), the cozy coffee shop
in Branes 2, Tangier with a DIY flower bar, shelves of books and swing seats.

## Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- **Hand-written Canvas2D petal engine** — falling petals & coffee beans in the hero,
  pointer parallax, pauses off-screen, static frame under reduced motion
  (replaced the original three.js scene — ~700 KB of async JS removed)
- **Illustrated SVG latte cup** — CSS-animated steam, float and petal orbit in the
  story section (replaced the 3D cup; zero JS, fully on-brand)
- **Framer Motion** — preloader, reveals, parallax, pinned horizontal-scroll gallery
- **Lenis** — buttery smooth scrolling
- Hand-crafted CSS design system (no UI framework)

## Sections

1. Cinematic preloader — plays **once per session**, skipped on repeat visits and
   under `prefers-reduced-motion`
2. Hero with full-bleed petal/bean canvas, mouse parallax, photo collage
3. Story — the concept, swing seats, book corner, floating illustrated cup with steam
4. Menu — 4 tabs (Coffee & Classics / Signature & Iced / Matcha & Mocktails / Brunch & Sweets),
   real items from Atiya's menu, keyboard-navigable tablist, editorial photo + list layout,
   **no invented prices**
5. Flower bar — how the DIY bouquet experience works
6. Pinned horizontal-scroll gallery (measured scroll distance, vertical grid on mobile)
7. Voices — real quotes about Atiya from Instagram / Facebook / TikTok posts
8. Visit — address, hours (09:00–23:00 daily), phone, live Google Maps embed
9. Footer with giant wordmark
10. Mobile-only sticky quick-action bar (Call · Maps · Instagram) that slides in after
    the hero

## SEO & accessibility (v2)

- `CafeOrCoffeeShop` JSON-LD structured data — name, address, phone, daily 09:00–23:00
  hours, Instagram — for Google Search / Maps rich results
- Canonical URL, OpenGraph + Twitter card metadata, `robots.txt`, `sitemap.xml`,
  SVG flower-mark favicon (`app/icon.svg`)
- Visible `:focus-visible` outlines for keyboard users, ARIA tablist semantics with
  arrow-key navigation on the menu, `aria-hidden` on all decorative layers

## Run locally

```bash
npm install
npm run fetch:images      # downloads the photography into public/img/
node scripts/fetch-fonts.mjs   # downloads the self-hosted fonts into app/fonts/
npm run dev
# → http://localhost:3000
```

## Host on GitHub Pages

The repo ships with a GitHub Actions workflow (`.github/workflows/deploy.yml`) that
builds the static export and publishes it automatically on **every push to `main`**.
The site lands at:

**https://adam-amaziane.github.io/atiya-coffee/**

How it works:

- **One-time setup:** enable Pages by hand at **Settings → Pages → Source: GitHub
  Actions**. GitHub does not allow the workflow's own token to create the Pages site
  on a repository that never had it (`configure-pages` with `enablement: true` fails
  with "Must have admin rights"), so this first toggle can only be done in the UI.
  After that, every push to `main` deploys automatically.
- `npm run fetch:images` pulls the real photography into `public/img/` before the build.
- `node scripts/fetch-fonts.mjs` pulls the variable fonts into `app/fonts/`
  (Fontsource packages via jsDelivr) so `next build` never calls Google Fonts —
  Google rate-limits CI runner IPs, which fails the build step.
- The build step sets `NEXT_PUBLIC_BASE_PATH=/atiya-coffee`, so every asset, photo and
  OG-image URL is served correctly under the `/atiya-coffee/` subpath
  (`lib/base.ts` + `next.config.mjs` handle the prefixing).
- Redeploy anytime: **Actions → Deploy to GitHub Pages → Run workflow**.
- Deploy progress shows under the repo's **Actions** tab; the URL is also listed in
  **Settings → Pages** once the first run succeeds.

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

Fonts follow the same pattern: `node scripts/fetch-fonts.mjs` (Fontsource packages
via jsDelivr, byte-identical to the Google Fonts latin subsets) drops the four
variable woff2 files into `app/fonts/`, and `app/layout.tsx` serves them through
`next/font/local` — no build-time Google Fonts access at all.

`package-lock.json` is likewise not part of the API push — `npm install` regenerates it
from `package.json`.

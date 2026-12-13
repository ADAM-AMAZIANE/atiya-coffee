# Atiya Coffee — Website (v3)

> Coffee · Flowers · Books — Branes 2, Tangier, Morocco
> *"Take a coffee, smell the flowers."*

Official-style website for **Atiya Coffee** (@atiyacoffee), the cozy coffee shop
in Branes 2, Tangier with a DIY flower bar, shelves of books and swing seats.

**v3 — the multi-page, premium editorial edition.** The site grew from a single
scrolling page into a real website with five destination pages, an interactive
menu with prices in MAD, a WhatsApp reservation flow, a flower-bar experience
page and a digital loyalty card — all in the refined Atiya palette.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, story, **01 — Discover** pillar cards, **02 — The menu** favourites, flower-bar teaser, **The Atiya Circle** loyalty band, Instagram band, gallery, voices, **04 — Visit us** |
| `/menu` | Full interactive menu — category filters (Everything / Popular / Seasonal / 4 categories), indicative prices in MAD, product photos, keyboard-navigable chips. Deep-linkable: `/menu#brunch` opens pre-filtered |
| `/flowers` | The flower-bar experience — how it works, what's in season, bouquet inspiration, three packages with indicative MAD prices |
| `/reserve` | Table reservation — name, date, time, guests, seating (swing table!), notes → composed into a pre-filled **WhatsApp** message |
| `/loyalty` | The Atiya Circle — buy 9 coffees, the 10th is free. Interactive petal stamp card persisted in `localStorage` |
| `/visit` | Directions, **live hours table** (dynamic "today" highlight + open/closed chip in Africa/Casablanca time), clickable `tel:` link, WhatsApp, Instagram + TikTok, map embed |
| `404` | "This page went for coffee." |

## Design system (v3)

- Palette: warm cream `#F6F1E8` · coffee brown `#493528` · dark espresso
  `#241B17` · muted green `#78816A` · soft beige `#E8DDCD` (+ rose/petal/gold
  accents from the flower identity)
- Editorial typography: oversized Playfair Display section titles, numbered
  kickers (`01 — Discover`), italic petal-word highlights
- Generous section breathing room, consistent 12–22px radii, uniform image
  aspect ratios, hover lift + image zoom on every card
- Motion that stays out of the way: parallax hero, scroll reveals, drifting
  petals, animated steam cup — everything honours `prefers-reduced-motion`

## Stack

- **Next.js 15** (App Router, static export) + React 19 + TypeScript
- **Framer Motion** — preloader, reveals, parallax, pinned horizontal gallery
- **Lenis** — buttery smooth scrolling
- **Canvas2D petal engine** — falling petals & coffee beans, pointer parallax,
  pauses off-screen (no three.js — ~700 KB saved)
- **Illustrated SVG latte cup** — CSS-animated steam, float and petal orbit
- Hand-crafted CSS design system (no UI framework), shared layout shell in
  `app/layout.tsx` (nav, footer, floating WhatsApp button, mobile quick bar,
  preloader — one source, every page)

## Technical

- **SEO**: per-page titles/descriptions, canonicals, OpenGraph + Twitter cards,
  `CafeOrCoffeeShop` JSON-LD (hours, address, phone, sameAs → Instagram + TikTok),
  `robots.txt`, multi-route `sitemap.xml`
- **Performance**: static export, self-hosted variable fonts (`fetch-fonts.mjs`,
  no build-time Google Fonts), lazy-loaded below-fold images, session-skipped
  preloader, GA4 loads **only** when `NEXT_PUBLIC_GA_ID` is set
- **Accessibility**: skip-link, visible focus rings, ARIA tablist/chips with
  arrow-key navigation, alt text everywhere, live open/closed status
- **Deployment**: GitHub Actions builds & publishes on every push to `main`
  → **https://adam-amaziane.github.io/atiya-coffee/**

## Run locally

```bash
npm install
npm run fetch:images      # downloads the photography into public/img/
node scripts/fetch-fonts.mjs   # downloads the self-hosted fonts into app/fonts/
npm run dev
# → http://localhost:3000
```

## Photography

Photos in `public/img/` are **real photos of Atiya Coffee** from public
Instagram posts (`@atiyacoffee`, `@my_tangier_`). The menu product shots and
bouquet images (`m-*.jpg`, `f-*.jpg`) are **AI-generated illustrations in the
café's warm editorial style** — they stand in until the café photographs its
own products; drop real photos over the same filenames to replace them.

To swap any photo: replace the file in `public/img/` and keep the filename.

## Honesty notes

- **Prices in MAD are indicative placeholders** chosen to be realistic for a
  Tangier specialty café. Atiya doesn't publish prices online — the owner
  should replace them in one place: `lib/menu.ts` (menu items) and
  `PACKAGES` (bouquets). The site shows a small "prices are indicative" note.
- The **TikTok link** (`https://www.tiktok.com/@atiyacoffee`) assumes the
  handle matches Instagram — verify and update `lib/site.ts` if different.
- Facts verified from Atiya's Instagram bio & public listings:
  Rue Hammadi Ameziane, Branes 2, Tanger · +212 6 60 65 62 13 · 09:00–23:00
  daily · 4.4★ Google Maps rating (linked to Maps, not just claimed).

## Repository notes

The photography is not committed through the git contents API (text-only
upload from the build sandbox), so `public/img/` ships with a tiny fetch
script — `npm run fetch:images` downloads the exact photos served by the live
mirror. The file list comes from `img-manifest.txt` at the repo root. Add new
image filenames there and redeploy the mirror. Point the script at any mirror:
`bash scripts/fetch-images.sh <base-url>`.

Fonts follow the same pattern: `node scripts/fetch-fonts.mjs` (Fontsource
packages via jsDelivr) drops the four variable woff2 files into `app/fonts/`,
and `app/layout.tsx` serves them through `next/font/local`.

`package-lock.json` is likewise not part of the API push — `npm install`
regenerates it from `package.json`.

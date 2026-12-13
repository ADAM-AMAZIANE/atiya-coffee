import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BASE } from "../lib/base";
import "./globals.css";

// Fonts are vendored in app/fonts/ (latin variable woff2) instead of being
// fetched from Google Fonts at build time — CI runners get rate-limited by
// Google, which fails `next build`. Same families, same CSS variables.
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-normal-var.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-italic-var.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const jost = localFont({
  src: [
    { path: "./fonts/jost-latin-normal-var.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/jost-latin-italic-var.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

// Canonical site origin for absolute social/OG URLs.
// GitHub Pages build (basePath set) → the Pages domain; otherwise the live
// mirror. Override with NEXT_PUBLIC_SITE_URL when hosting elsewhere.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NEXT_PUBLIC_BASE_PATH
    ? "https://adam-amaziane.github.io"
    : "https://atiya-coffee-t1tu.zai-ai.site");

const sitePath = `${BASE}/`;
const heroImage = `${siteUrl}${BASE}/img/hero.jpg`;

const description =
  "Atiya Coffee in Branes 2, Tangier: specialty coffee, a DIY flower bar, shelves of books and swing seats. Take a coffee, smell the flowers. Open every day 09:00–23:00.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Atiya Coffee — Coffee, Flowers & Books | Tangier",
  description,
  alternates: { canonical: sitePath },
  keywords: [
    "Atiya Coffee",
    "Tangier coffee shop",
    "Tanger café",
    "flower bar Tangier",
    "brunch Tangier",
    "specialty coffee Morocco",
  ],
  openGraph: {
    title: "Atiya Coffee — Coffee, Flowers & Books | Tangier",
    description:
      "Take a coffee, smell the flowers. A little corner of pure happiness in Branes 2, Tangier.",
    images: [`${BASE}/img/hero.jpg`],
    type: "website",
    url: sitePath,
    siteName: "Atiya Coffee",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atiya Coffee — Coffee, Flowers & Books | Tangier",
    description: "Take a coffee, smell the flowers. Branes 2, Tangier.",
    images: [`${BASE}/img/hero.jpg`],
  },
};

export const viewport: Viewport = {
  themeColor: "#2a1b12",
  width: "device-width",
  initialScale: 1,
};

// Rich result data for Google Maps / Search: hours, address, phone, Instagram.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Atiya Coffee",
  alternateName: "عطية",
  description,
  url: `${siteUrl}${sitePath}`,
  image: heroImage,
  telephone: "+212660656213",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rue Hammadi Ameziane, Branes 2",
    addressLocality: "Tangier",
    addressCountry: "MA",
  },
  servesCuisine: ["Coffee", "Brunch", "Pastries"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "23:00",
    },
  ],
  sameAs: ["https://www.instagram.com/atiyacoffee/"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

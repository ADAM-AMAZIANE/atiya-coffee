import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { BASE } from "../lib/base";
import { SITE } from "../lib/site";
import SmoothScroll from "../components/SmoothScroll";
import Preloader from "../components/Preloader";
import Cursor from "../components/Cursor";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import CallBar from "../components/CallBar";
import "./globals.css";
import "./globals-more.css";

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
  title: {
    default: "Atiya Coffee — Coffee, Flowers & Books | Tangier",
    template: "%s | Atiya Coffee",
  },
  description,
  alternates: { canonical: sitePath },
  // PWA — installable on mobile (relative paths resolve under basePath)
  manifest: `${BASE}/manifest.webmanifest`,
  icons: {
    icon: [{ url: `${BASE}/icon.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${BASE}/img/icon-192.png`, sizes: "192x192" }],
  },
  appleWebApp: {
    capable: true,
    title: "Atiya",
    statusBarStyle: "black-translucent",
  },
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
  themeColor: "#241b17",
  width: "device-width",
  initialScale: 1,
};

// Rich result data for Google Maps / Search: hours, address, phone, socials.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: SITE.name,
  alternateName: SITE.nameAr,
  description,
  url: `${siteUrl}${sitePath}`,
  image: heroImage,
  telephone: SITE.phoneTel,
  priceRange: "MAD 15–75",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.street}, ${SITE.address.area}`,
    addressLocality: SITE.address.city,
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
  sameAs: [SITE.socials.instagram, SITE.socials.tiktok],
};

// Privacy-conscious analytics: GA4 only loads when NEXT_PUBLIC_GA_ID is set.
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable}`}>
      <body>
        {/* Runs before hydration so hero/preloader timing knows whether the
            intro already played this session (no flash, no reflow). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{window.__ATIYA_SEEN=sessionStorage.getItem('atiya-preloaded')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){window.__ATIYA_SEEN=false}",
          }}
        />
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <div className="grain" aria-hidden />

        <a className="skip-link" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />

        <WhatsAppFloat />
        <CallBar />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
            </Script>
          </>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

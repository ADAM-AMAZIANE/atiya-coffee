import type { Metadata, Viewport } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atiya Coffee — Coffee, Flowers & Books | Tangier",
  description:
    "Atiya Coffee in Branes 2, Tangier: specialty coffee, a DIY flower bar, shelves of books and swing seats. Take a coffee, smell the flowers. Open every day 09:00–23:00.",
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
    images: ["/img/hero.jpg"],
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#2a1b12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}

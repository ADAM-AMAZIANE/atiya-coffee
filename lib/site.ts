import { BASE } from "./base";

/**
 * Single source of truth for the café's real, verified details.
 * Every component reads from here — change once, updates everywhere.
 */
export const SITE = {
  name: "Atiya Coffee",
  nameAr: "عطية",
  tagline: "Take a coffee, smell the flowers.",
  address: {
    street: "Rue Hammadi Ameziane",
    area: "Branes 2",
    city: "Tangier",
    country: "Morocco",
  },
  phoneDisplay: "+212 6 60 65 62 13",
  phoneTel: "+212660656213",
  // Opening hours: matches the café's OWN Instagram bio ("Take a coffee,
  // smell the flowers — 09:00 - 23:00", @atiyacoffee, checked Dec 2026).
  // Note: ousortir.ma lists 10:00–00:00 — directories disagree, the café's
  // own bio is the source of truth here. TODO(owner): confirm with the
  // counter and update this one line if the real hours differ.
  hours: { open: 9, close: 23, label: "09:00 – 23:00" },
  // Google rating observed December 2026 via the reviews embedded on
  // ousortir.ma (4.3 ★ from 83 reviews; an earlier snapshot showed 4.4 —
  // ratings drift as new reviews land). Update when the owner re-checks
  // the Google listing.
  rating: { value: 4.3, source: "Google Maps" },
  socials: {
    instagram: "https://www.instagram.com/atiyacoffee/",
    instagramHandle: "@atiyacoffee",
    // TODO(owner): confirm the exact TikTok handle — currently assumed to
    // match the Instagram one. Update if the café's account differs.
    tiktok: "https://www.tiktok.com/@atiyacoffee",
    tiktokHandle: "@atiyacoffee",
  },
} as const;

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Atiya+Coffee+Rue+Hammadi+Ameziane+Tanger";

export const MAPS_EMBED =
  "https://maps.google.com/maps?q=Atiya%20Coffee%20Rue%20Hammadi%20Ameziane%20Tanger&z=15&output=embed";

/** wa.me deep link with an optional pre-filled message. */
export function waLink(text?: string): string {
  const base = `https://wa.me/${SITE.phoneTel.replace("+", "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Default reservation message — the Reserve page overrides the fields. */
export const WA_DEFAULT = "Hello Atiya! I'd like to book a table.";

/** Path of a bundled/manifest image under the base path. */
export function img(file: string): string {
  return `${BASE}/img/${file}`;
}

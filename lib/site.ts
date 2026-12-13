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
  hours: { open: 9, close: 23, label: "09:00 – 23:00" },
  rating: { value: 4.4, source: "Google Maps" },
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

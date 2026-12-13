import { BASE } from "./base";

/**
 * Interactive menu data.
 *
 * IMPORTANT — PRICES ARE INDICATIVE: Atiya Coffee does not publish prices
 * online. The MAD values below are realistic placeholder estimates chosen
 * by the developer so the menu can ship with prices, and live in this one
 * file so the owner can replace them with the real counter prices in
 * minutes. The /menu page shows a small "prices are indicative" note.
 *
 * Badges: `popular` = house favourites, `seasonal` = limited / seasonal.
 */
export type Badge = "popular" | "seasonal" | "new";

export type MenuItem = {
  name: string;
  desc: string;
  price: number; // MAD
  cat: CategoryId;
  badges?: Badge[];
  img?: string; // file name under public/img/
};

export type CategoryId = "coffee" | "signature" | "matcha" | "brunch";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "coffee", label: "Coffee & Classics" },
  { id: "signature", label: "Signature & Iced" },
  { id: "matcha", label: "Matcha & Mocktails" },
  { id: "brunch", label: "Brunch & Sweets" },
];

export const MENU: MenuItem[] = [
  // ——— Coffee & Classics ———————————————————————————————————————
  { name: "Espresso", desc: "Short, dark and honest — the base of everything good at Atiya.", price: 14, cat: "coffee" },
  { name: "Americano", desc: "Long and smooth, hot or over ice. Made for slow conversations.", price: 18, cat: "coffee", img: "m-americano.jpg" },
  { name: "Macchiato", desc: "A double shot marked with a cloud of steamed milk.", price: 16, cat: "coffee" },
  { name: "Cappuccino", desc: "Velvety foam over a double shot, dusted the way you like it.", price: 20, cat: "coffee", img: "hotlatte.jpg" },
  { name: "Café Latte", desc: "Silky steamed milk over espresso — ask for the rose-petal treatment.", price: 22, cat: "coffee" },
  { name: "Spanish Latte", desc: "Espresso, milk and a touch of sweetness — Tangier's favourite.", price: 26, cat: "coffee", badges: ["popular"], img: "m-spanish.jpg" },

  // ——— Signature & Iced ————————————————————————————————————————
  { name: "Iced Latte", desc: "Layered cream over espresso, garnished with dried flowers — the one everyone photographs.", price: 24, cat: "signature", badges: ["popular"], img: "latte.jpg" },
  { name: "Crown Croissant Latte", desc: "Our iced latte crowned with a mini croissant — lotus, Nutella or pistachio.", price: 35, cat: "signature", badges: ["popular", "new"], img: "latte2.jpg" },
  { name: "Red Velvet Coffee", desc: "Deep red, creamy and unapologetically dessert-like.", price: 30, cat: "signature", img: "m-redvelvet.jpg" },
  { name: "Butterscotch Sea Salt Coffee", desc: "Sweet butterscotch meets a whisper of sea salt over cold coffee.", price: 30, cat: "signature" },
  { name: "Ube Latte", desc: "Purple yam and steamed milk — pastel dreams in a glass.", price: 32, cat: "signature", badges: ["new"], img: "m-ube.jpg" },
  { name: "Milkshake", desc: "Thick, cold and topped with whatever the counter is dreaming up today.", price: 28, cat: "signature" },

  // ——— Matcha & Mocktails ——————————————————————————————————————
  { name: "Matcha Latte", desc: "Whisked to order, hot or iced — grassy, sweet and vivid green.", price: 30, cat: "matcha", badges: ["popular"], img: "m-matcha.jpg" },
  { name: "Atiya Mojito", desc: "Mint, lime and sparkle — the non-coffee star of the counter.", price: 28, cat: "matcha", badges: ["seasonal"], img: "m-mojito.jpg" },
  { name: "Mint Lemonade", desc: "Fresh-squeezed lemons, crushed mint, ice — Tangier summer in a glass.", price: 20, cat: "matcha", badges: ["seasonal"] },
  { name: "Fresh Orange Juice", desc: "Squeezed to order — Moroccan oranges don't need help.", price: 22, cat: "matcha" },
  { name: "Coffee Float", desc: "Cold coffee, a scoop of ice cream, and a spoon you'll need.", price: 30, cat: "matcha" },

  // ——— Brunch & Sweets —————————————————————————————————————————
  { name: "Atiya Brunch", desc: "The full ritual — eggs, pancakes, fresh juice and a coffee of your choice.", price: 75, cat: "brunch", badges: ["popular"], img: "brunch.jpg" },
  { name: "Breakfast Set", desc: "Served all day, because mornings shouldn't have a deadline.", price: 55, cat: "brunch" },
  { name: "Smoked Salmon Toast", desc: "Good bread, cream cheese, salmon — as photogenic as it is filling.", price: 55, cat: "brunch", img: "barista.jpg" },
  { name: "Avocado Toast", desc: "Sourdough, smashed avocado, seeds and a little chilli kick.", price: 45, cat: "brunch" },
  { name: "Cake of the Day", desc: "Ask the counter — it changes with the baker's mood.", price: 25, cat: "brunch", badges: ["seasonal"], img: "cake.jpg" },
  { name: "Cheesecake", desc: "Creamy, with a buttery base and a berry on top.", price: 30, cat: "brunch" },
  { name: "Croissant & Pastries", desc: "Flaky, buttery, drizzled — best paired with a cappuccino.", price: 15, cat: "brunch" },
];

export const BADGE_LABEL: Record<Badge, string> = {
  popular: "Popular",
  seasonal: "Seasonal",
  new: "New",
};

/** Items used on the home-page "next favourite sip" preview. */
export const FEATURED: MenuItem[] = [
  MENU.find((m) => m.name === "Spanish Latte")!,
  MENU.find((m) => m.name === "Crown Croissant Latte")!,
  MENU.find((m) => m.name === "Iced Latte")!,
  MENU.find((m) => m.name === "Atiya Brunch")!,
];

export function imgPath(file?: string): string | undefined {
  return file ? `${BASE}/img/${file}` : undefined;
}

/**
 * Flower-bar bouquet packages — same INDICATIVE-pricing note as above.
 */
export type Pack = {
  id: string;
  name: string;
  price: number; // MAD
  stems: string;
  desc: string;
  img: string;
  featured?: boolean;
};

export const PACKAGES: Pack[] = [
  {
    id: "petite",
    name: "Petite Atiya",
    price: 80,
    stems: "5–7 stems",
    desc: "A little gift: a handful of seasonal blooms, kraft-wrapped with a dried-flower topper.",
    img: "f-small.jpg",
  },
  {
    id: "signature",
    name: "Signature Bouquet",
    price: 150,
    stems: "10–14 stems",
    desc: "Our classic — roses, tulips and greenery in cream paper with a satin ribbon. The one for photographing.",
    img: "f-signature.jpg",
    featured: true,
  },
  {
    id: "grand",
    name: "Grand Amour",
    price: 250,
    stems: "18–24 stems",
    desc: "For the big little moments: a lush armful of premium blooms, wrapped and ribboned like a real gift.",
    img: "f-premium.jpg",
  },
];

/** Blooms typically available at the bar, by season — editable by the owner. */
export const STEMS: { season: string; flowers: string[] }[] = [
  { season: "Always on the bar", flowers: ["Roses", "Baby's breath", "Eucalyptus", "Carnations"] },
  { season: "Spring", flowers: ["Tulips", "Ranunculus", "Peonies", "Daisies"] },
  { season: "Summer", flowers: ["Sunflowers", "Lisianthus", "Lavender", "Hydrangea"] },
  { season: "Autumn / Winter", flowers: ["Dried flowers", "Anemones", "Chrysanthemums", "Berries"] },
];

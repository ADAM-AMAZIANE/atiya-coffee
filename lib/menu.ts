import { BASE } from "./base";

/**
 * Interactive menu data.
 *
 * PRICES ARE INDICATIVE: Atiya Coffee does not publish prices online. The
 * MAD values below are realistic estimates so the menu can ship with
 * prices; they live in this one file so the owner can replace them with
 * the real counter prices in minutes. The /menu page shows a small
 * "prices are indicative" note.
 *
 * Descriptions are deliberately short and plain — what the item is, not
 * marketing copy.
 *
 * Badges: `popular` = house favourites, `seasonal` = limited / seasonal.
 * `temps` = how the drink is served ("hot" / "iced") — drives the Hot/Iced
 * menu filters. Items without temps are food, matched by the "Food" filter.
 */
export type Badge = "popular" | "seasonal" | "new";
export type Temp = "hot" | "iced";
export type DietTag = "vegetarian" | "vegan";

/** A paid add-on offered at the counter (indicative price, MAD). */
export type Extra = { name: string; price: number };

export type MenuItem = {
  name: string;
  desc: string;
  price: number; // MAD
  cat: CategoryId;
  badges?: Badge[];
  temps?: Temp[]; // drinks only — food items omit it
  img?: string; // file name under public/img/
  /** Optional flavour / variant choices shown in the product detail modal. */
  flavors?: string[];
  /** Optional paid add-ons (e.g. Lotus / Nutella / Pistachio syrup). */
  extras?: Extra[];
  /** Dietary tags — only when obvious from the ingredients. */
  diet?: DietTag[];
  /** Allergens that are clearly part of the named ingredients. */
  allergens?: string[];
};

/** Latte upgrades the counter offers — indicative +5 MAD, confirmed in person. */
export const LATTE_EXTRAS: Extra[] = [
  { name: "Lotus", price: 5 },
  { name: "Nutella", price: 5 },
  { name: "Pistachio", price: 5 },
];

export type CategoryId = "coffee" | "signature" | "matcha" | "brunch";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "coffee", label: "Coffee & Classics" },
  { id: "signature", label: "Signature & Iced" },
  { id: "matcha", label: "Matcha & Mocktails" },
  { id: "brunch", label: "Brunch & Sweets" },
];

export const MENU: MenuItem[] = [
  // ——— Coffee & Classics ———————————————————————————————————————
  { name: "Espresso", desc: "A short double shot of the house blend.", price: 14, cat: "coffee", temps: ["hot"], img: "m-espresso.jpg" },
  { name: "Americano", desc: "Espresso lengthened with hot water — or served over ice.", price: 18, cat: "coffee", temps: ["hot", "iced"], img: "m-americano.jpg" },
  { name: "Macchiato", desc: "Double shot marked with a dollop of steamed milk.", price: 16, cat: "coffee", temps: ["hot"], img: "m-macchiato.jpg", diet: ["vegetarian"], allergens: ["dairy"] },
  { name: "Cappuccino", desc: "Double shot under velvety steamed-milk foam.", price: 20, cat: "coffee", temps: ["hot"], img: "hotlatte.jpg", diet: ["vegetarian"], allergens: ["dairy"], extras: LATTE_EXTRAS },
  { name: "Café Latte", desc: "Espresso with silky steamed milk — ask for the rose-petal touch.", price: 22, cat: "coffee", temps: ["hot"], img: "m-cafelatte.jpg", diet: ["vegetarian"], allergens: ["dairy"], extras: LATTE_EXTRAS },
  { name: "Spanish Latte", desc: "Espresso and milk with a touch of sweetness — the house favourite.", price: 26, cat: "coffee", temps: ["hot", "iced"], badges: ["popular"], img: "m-spanish.jpg", diet: ["vegetarian"], allergens: ["dairy"], extras: LATTE_EXTRAS },

  // ——— Signature & Iced ————————————————————————————————————————
  { name: "Iced Latte", desc: "Espresso over ice with cream, finished with dried flowers.", price: 24, cat: "signature", temps: ["iced"], badges: ["popular"], img: "latte.jpg", diet: ["vegetarian"], allergens: ["dairy"], extras: LATTE_EXTRAS },
  { name: "Crown Croissant Latte", desc: "Iced latte crowned with a mini croissant — lotus, Nutella or pistachio.", price: 35, cat: "signature", temps: ["iced"], badges: ["popular", "new"], img: "latte2.jpg", flavors: ["Lotus", "Nutella", "Pistachio"], diet: ["vegetarian"], allergens: ["dairy", "gluten", "nuts"] },
  { name: "Red Velvet Coffee", desc: "Creamy red-velvet iced coffee.", price: 30, cat: "signature", temps: ["iced"], img: "m-redvelvet.jpg", diet: ["vegetarian"], allergens: ["dairy"] },
  { name: "Butterscotch Sea Salt Coffee", desc: "Cold coffee with butterscotch and a pinch of sea salt.", price: 30, cat: "signature", temps: ["iced"], img: "m-butterscotch.jpg", diet: ["vegetarian"], allergens: ["dairy"] },
  { name: "Ube Latte", desc: "Iced latte with purple yam — mild and lightly sweet.", price: 32, cat: "signature", temps: ["iced"], badges: ["new"], img: "m-ube.jpg", diet: ["vegetarian"], allergens: ["dairy"] },
  { name: "Milkshake", desc: "Thick and cold — ask the counter for today's flavours.", price: 28, cat: "signature", temps: ["iced"], img: "m-milkshake.jpg", diet: ["vegetarian"], allergens: ["dairy"] },

  // ——— Matcha & Mocktails ——————————————————————————————————————
  { name: "Matcha Latte", desc: "Matcha whisked to order with steamed milk — hot or iced.", price: 30, cat: "matcha", temps: ["hot", "iced"], badges: ["popular"], img: "m-matcha.jpg", diet: ["vegetarian"], allergens: ["dairy"] },
  { name: "Atiya Mojito", desc: "Mint, lime and sparkle — the non-coffee star of the counter.", price: 28, cat: "matcha", temps: ["iced"], badges: ["seasonal"], img: "m-mojito.jpg", diet: ["vegan"] },
  { name: "Mint Lemonade", desc: "Fresh-squeezed lemons with crushed mint, over ice.", price: 20, cat: "matcha", temps: ["iced"], badges: ["seasonal"], img: "m-mintlemonade.jpg", diet: ["vegan"] },
  { name: "Fresh Orange Juice", desc: "Moroccan oranges, squeezed to order.", price: 22, cat: "matcha", temps: ["iced"], img: "m-orange.jpg", diet: ["vegan"] },
  { name: "Coffee Float", desc: "Cold coffee over a scoop of ice cream.", price: 30, cat: "matcha", temps: ["iced"], img: "m-float.jpg", diet: ["vegetarian"], allergens: ["dairy"] },

  // ——— Brunch & Sweets —————————————————————————————————————————
  { name: "Atiya Brunch", desc: "Eggs, pancakes, fresh juice and a coffee of your choice.", price: 75, cat: "brunch", badges: ["popular"], img: "brunch.jpg", diet: ["vegetarian"], allergens: ["eggs", "dairy", "gluten"] },
  { name: "Breakfast Set", desc: "The breakfast set — served all day.", price: 55, cat: "brunch", img: "m-breakfast.jpg" },
  { name: "Smoked Salmon Toast", desc: "Toast with cream cheese and smoked salmon.", price: 55, cat: "brunch", img: "m-salmon.jpg", allergens: ["fish", "dairy", "gluten"] },
  { name: "Avocado Toast", desc: "Sourdough with smashed avocado, seeds and a little chilli.", price: 45, cat: "brunch", img: "m-avocado.jpg", diet: ["vegetarian"], allergens: ["gluten"] },
  { name: "Cake of the Day", desc: "A different cake each day — ask the counter.", price: 25, cat: "brunch", badges: ["seasonal"], img: "cake.jpg" },
  { name: "Cheesecake", desc: "Creamy, on a buttery base, with berries on top.", price: 30, cat: "brunch", img: "m-cheesecake.jpg", diet: ["vegetarian"], allergens: ["dairy", "gluten"] },
  { name: "Croissant & Pastries", desc: "Croissants and pastries — ask what's fresh today.", price: 15, cat: "brunch", img: "m-croissant.jpg", diet: ["vegetarian"], allergens: ["gluten", "dairy", "may contain nuts"] },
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



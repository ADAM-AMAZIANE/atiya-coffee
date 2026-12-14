import type { Metadata } from "next";
import { MENU, CATEGORIES, BADGE_LABEL, type CategoryId } from "../../../lib/menu";
import { SITE } from "../../../lib/site";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Printable Menu",
  description:
    "The complete Atiya Coffee menu with indicative MAD prices — print it or save it as a PDF.",
  robots: { index: false },
};

/**
 * Print-friendly complete menu — the "download the menu" destination.
 * Rendered from the same lib/menu.ts data as the interactive menu, so it
 * can never drift. Visitors print it or save it as a PDF from the browser.
 */
export default function MenuPrintPage() {
  const byCat = CATEGORIES.map((c) => ({
    ...c,
    items: MENU.filter((m) => m.cat === (c.id as CategoryId)),
  }));

  return (
    <div className="print-page">
      <header className="print-head">
        <p className="print-kicker">Atiya Coffee · عطية — Branes 2, Tangier</p>
        <h1>The complete menu</h1>
        <p className="print-meta">
          {SITE.address.street}, {SITE.address.area} — {SITE.address.city} ·{" "}
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a> · Open daily{" "}
          {SITE.hours.label} · Instagram {SITE.socials.instagramHandle}
        </p>
        <PrintButton />
      </header>

      {byCat.map((c) => (
        <section className="print-cat" key={c.id}>
          <h2>{c.label}</h2>
          <ul>
            {c.items.map((m) => (
              <li key={m.name}>
                <div className="print-row">
                  <span className="print-name">
                    {m.name}
                    {m.badges?.map((b) => (
                      <em key={b} className={`print-badge pb-${b}`}>
                        {BADGE_LABEL[b]}
                      </em>
                    ))}
                  </span>
                  <span className="print-dots" aria-hidden />
                  <span className="print-price">{m.price} MAD</span>
                </div>
                <p className="print-desc">{m.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="print-foot">
        <p>
          Prices in MAD are indicative — the counter always confirms the final
          word. Take a coffee, smell the flowers.
        </p>
        <p className="print-url">atiya-coffee-t1tu.zai-ai.site/menu</p>
      </footer>
    </div>
  );
}

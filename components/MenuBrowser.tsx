"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU, CATEGORIES, BADGE_LABEL, type CategoryId, type MenuItem } from "../lib/menu";
import { img } from "../lib/site";
import ProductModal from "./ProductModal";

type Filter = "all" | "popular" | "seasonal" | CategoryId;
type TempFilter = "all" | "hot" | "iced" | "food";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "popular", label: "Popular" },
  { id: "seasonal", label: "Seasonal" },
  ...CATEGORIES,
];

const TEMP_FILTERS: { id: TempFilter; label: string; icon: string }[] = [
  { id: "all", label: "All", icon: "✶" },
  { id: "hot", label: "Hot", icon: "☕" },
  { id: "iced", label: "Iced", icon: "❄" },
  { id: "food", label: "Food", icon: "✿" },
];

/**
 * The interactive menu: category filters, hot/iced/food filters, indicative
 * MAD prices, product photos and Popular / Seasonal / New badges. Filter
 * state also reacts to the URL hash so /menu#brunch opens with Brunch
 * pre-selected. Filters genuinely filter — the count and grid update live.
 */
export default function MenuBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const [temp, setTemp] = useState<TempFilter>("all");
  const [detail, setDetail] = useState<MenuItem | null>(null);

  // deep link support: /menu#brunch → brunch tab pre-selected
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Filter;
    if (FILTERS.some((f) => f.id === hash)) setFilter(hash);
  }, []);

  const items = useMemo(() => {
    let out = MENU;
    if (filter === "popular") out = out.filter((m) => m.badges?.includes("popular"));
    else if (filter === "seasonal") out = out.filter((m) => m.badges?.includes("seasonal"));
    else if (filter !== "all") out = out.filter((m) => m.cat === filter);

    if (temp === "hot") out = out.filter((m) => m.temps?.includes("hot"));
    else if (temp === "iced") out = out.filter((m) => m.temps?.includes("iced"));
    else if (temp === "food") out = out.filter((m) => !m.temps);
    return out;
  }, [filter, temp]);

  const onKey = (e: React.KeyboardEvent) => {
    const idx = FILTERS.findIndex((f) => f.id === filter);
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % FILTERS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + FILTERS.length) % FILTERS.length;
    if (next === null) return;
    e.preventDefault();
    setFilter(FILTERS[next].id);
    requestAnimationFrame(() =>
      document.getElementById(`filter-${FILTERS[next].id}`)?.focus()
    );
  };

  return (
    <div className="menu-browser">
      <div className="filter-row" role="tablist" aria-label="Menu filters" onKeyDown={onKey}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            id={`filter-${f.id}`}
            role="tab"
            aria-selected={filter === f.id}
            tabIndex={filter === f.id ? 0 : -1}
            className={`chip ${filter === f.id ? "active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="filter-row temp-row" role="group" aria-label="Hot, iced or food">
        {TEMP_FILTERS.map((f) => (
          <button
            key={f.id}
            className={`chip chip-sub ${temp === f.id ? "active" : ""}`}
            aria-pressed={temp === f.id}
            onClick={() => setTemp(f.id)}
          >
            <span aria-hidden>{f.icon}</span> {f.label}
          </button>
        ))}
      </div>

      <p className="filter-count" aria-live="polite">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${filter}-${temp}`}
          className="menu-grid"
          role="tabpanel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.length === 0 && (
            <motion.div
              className="menu-empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span aria-hidden>✿</span>
              <b>Nothing here yet</b>
              <p>
                No {temp === "all" ? "" : temp} items in this category — try another
                filter, or ask the counter about today&apos;s off-menu specials.
              </p>
            </motion.div>
          )}
          {items.map((item, i) => (
            <motion.article
              key={item.name}
              className={`menu-card ${item.img ? "has-img" : "text-only"}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              data-hover
              onClick={() => setDetail(item)}
              role="button"
              tabIndex={0}
              aria-label={`${item.name} — open details`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setDetail(item);
                }
              }}
            >
              <figure className="menu-card-fig">
                {item.img && (
                  <img
                    src={img(item.img)}
                    alt={`${item.name} at Atiya Coffee`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {item.badges?.map((b) => (
                  <span key={b} className={`badge badge-${b}`}>{BADGE_LABEL[b]}</span>
                ))}
                <span className="menu-card-view" aria-hidden>View details</span>
              </figure>
              <div className="menu-card-body">
                <div className="menu-card-row">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price} <small>MAD</small></span>
                </div>
                <p>{item.desc}</p>
                {item.diet?.length ? (
                  <div className="menu-card-diet" aria-label="Dietary tags">
                    {item.diet.map((d) => (
                      <span key={d} className={`diet-pill diet-${d}`}>
                        {d === "vegan" ? "Vegan" : "Veg"}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      <ProductModal item={detail} onClose={() => setDetail(null)} />
    </div>
  );
}

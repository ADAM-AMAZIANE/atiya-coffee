"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU, CATEGORIES, BADGE_LABEL, type CategoryId } from "../lib/menu";
import { img } from "../lib/site";

type Filter = "all" | "popular" | "seasonal" | CategoryId;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "popular", label: "Popular" },
  { id: "seasonal", label: "Seasonal" },
  ...CATEGORIES,
];

/**
 * The interactive menu: category filters, indicative MAD prices, product
 * photos and Popular / Seasonal / New badges. Filter state also reacts to
 * the URL hash so /menu#brunch opens with Brunch pre-selected.
 */
export default function MenuBrowser() {
  const [filter, setFilter] = useState<Filter>("all");

  // deep link support: /menu#brunch → brunch tab pre-selected
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Filter;
    if (FILTERS.some((f) => f.id === hash)) setFilter(hash);
  }, []);

  const items = useMemo(() => {
    if (filter === "all") return MENU;
    if (filter === "popular") return MENU.filter((m) => m.badges?.includes("popular"));
    if (filter === "seasonal") return MENU.filter((m) => m.badges?.includes("seasonal"));
    return MENU.filter((m) => m.cat === filter);
  }, [filter]);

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

      <p className="filter-count" aria-live="polite">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          className="menu-grid"
          role="tabpanel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((item, i) => (
            <motion.article
              key={item.name}
              className={`menu-card ${item.img ? "has-img" : "text-only"}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              data-hover
            >
              <figure className="menu-card-fig">
                {item.img && (
                  <img
                    src={img(item.img)}
                    alt={`${item.name} at Atiya Coffee`}
                    loading="lazy"
                  />
                )}
                {item.badges?.map((b) => (
                  <span key={b} className={`badge badge-${b}`}>{BADGE_LABEL[b]}</span>
                ))}
              </figure>
              <div className="menu-card-body">
                <div className="menu-card-row">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price} <small>MAD</small></span>
                </div>
                <p>{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

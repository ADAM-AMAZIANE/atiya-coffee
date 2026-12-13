"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BASE } from "../lib/base";

type Item = { name: string; desc: string; tag?: string };
type Tab = { id: string; label: string; photo: string; photoAlt: string; items: Item[] };

/**
 * Real menu items — names taken from Atiya Coffee's official Instagram
 * (@atiyacoffee) highlights and public posts: Americano, Latte, Cappuccino,
 * Spanish Latte, Red Velvet Coffee, Coffee Butterscotch Sea Salt, iced latte,
 * matcha, ube, mojito, milkshake, floats, juice, cake, brunch, breakfast.
 * No prices are shown anywhere online — we do not invent them.
 */
const TABS: Tab[] = [
  {
    id: "classics",
    label: "Coffee & Classics",
    photo: `${BASE}/img/hotlatte.jpg`,
    photoAlt: "Latte art and berry cake on a marble table at Atiya Coffee",
    items: [
      { name: "Espresso", desc: "Short, dark and honest — the base of everything good at Atiya." },
      { name: "Americano", desc: "Long and smooth, hot or over ice. Made for slow conversations." },
      { name: "Cappuccino", desc: "Velvety foam over a double shot, dusted the way you like it." },
      { name: "Café Latte", desc: "Silky steamed milk over espresso — ask for the rose-petal treatment." },
      { name: "Spanish Latte", desc: "Espresso, milk and a touch of sweetness — Tangier's favourite.", tag: "House favourite" },
    ],
  },
  {
    id: "signature",
    label: "Signature & Iced",
    photo: `${BASE}/img/latte.jpg`,
    photoAlt: "The signature iced latte crowned with a buttery croissant at Atiya Coffee",
    items: [
      { name: "Iced Latte", desc: "Layered cream over espresso, garnished with dried flowers — the one everyone photographs.", tag: "The famous one" },
      { name: "Crown Croissant Latte", desc: "Our iced latte crowned with a mini croissant — lotus, Nutella or pistachio.", tag: "Signature" },
      { name: "Red Velvet Coffee", desc: "Deep red, creamy and unapologetically dessert-like." },
      { name: "Butterscotch Sea Salt Coffee", desc: "Sweet butterscotch meets a whisper of sea salt over cold coffee." },
      { name: "Ube Latte", desc: "Purple yam and steamed milk — pastel dreams in a glass." },
      { name: "Milkshake", desc: "Thick, cold and topped with whatever the counter is dreaming up today." },
    ],
  },
  {
    id: "matcha",
    label: "Matcha & Mocktails",
    photo: `${BASE}/img/barista.jpg`,
    photoAlt: "A barista carrying an iced latte and smoked salmon toast at Atiya Coffee",
    items: [
      { name: "Matcha Latte", desc: "Whisked to order, hot or iced — grassy, sweet and vivid green.", tag: "Whisked to order" },
      { name: "Atiya Mojito", desc: "Mint, lime and sparkle — the non-coffee star of the counter.", tag: "Mocktail" },
      { name: "Fresh Orange Juice", desc: "Squeezed to order — Moroccan oranges don't need help." },
      { name: "Coffee Float", desc: "Cold coffee, a scoop of ice cream, and a spoon you'll need." },
    ],
  },
  {
    id: "brunch",
    label: "Brunch & Sweets",
    photo: `${BASE}/img/brunch.jpg`,
    photoAlt: "Brunch spread by the flower window at Atiya Coffee — avocado toast, croissant pastries and iced drinks",
    items: [
      { name: "Atiya Brunch", desc: "The full ritual — eggs, pancakes, fresh juice and a coffee of your choice.", tag: "Weekend classic" },
      { name: "Breakfast", desc: "Served all day, because mornings shouldn't have a deadline." },
      { name: "Smoked Salmon Toast", desc: "Good bread, cream cheese, salmon — as photogenic as it is filling." },
      { name: "Cake of the Day", desc: "Ask the counter — it changes with the baker's mood." },
      { name: "Croissant & Pastries", desc: "Flaky, buttery, drizzled — best paired with a cappuccino." },
    ],
  },
];

function TiltPhoto({ src, alt }: { src: string; alt: string }) {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-4px)`;
    el.style.transition = "transform 0.08s linear";
  };
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
  };
  return (
    <div className="menu-photo" onMouseMove={onMove} onMouseLeave={onLeave} data-hover>
      <img src={src} alt={alt} loading="lazy" />
      <span className="menu-photo-mark">☕ Atiya Coffee</span>
    </div>
  );
}

export default function Menu() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active)!;

  // roving focus: ← → Home End move between tabs, like a real tablist
  const onTablistKeyDown = (e: React.KeyboardEvent) => {
    const idx = TABS.findIndex((t) => t.id === active);
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    const id = TABS[next].id;
    setActive(id);
    requestAnimationFrame(() => document.getElementById(`menu-tab-${id}`)?.focus());
  };

  return (
    <section className="menu-section" id="menu">
      <div className="section">
        <span className="ghost-word" style={{ top: "0%", left: "-3%" }}>menu</span>

        <div className="section-head">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The menu
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Sip it, <span className="petal-word">taste it</span>, stay a while
          </motion.h2>
        </div>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories" onKeyDown={onTablistKeyDown}>
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`menu-tab-${t.id}`}
              role="tab"
              aria-selected={active === t.id}
              aria-controls={`menu-panel-${t.id}`}
              tabIndex={active === t.id ? 0 : -1}
              className={`menu-tab ${active === t.id ? "active" : ""}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            id={`menu-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`menu-tab-${tab.id}`}
            className="menu-split"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltPhoto src={tab.photo} alt={tab.photoAlt} />

            <div className="menu-list">
              {tab.items.map((item, i) => (
                <motion.div
                  className="menu-item"
                  key={item.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mi-row">
                    <h3>{item.name}</h3>
                    {item.tag && <span className="mi-tag">{item.tag}</span>}
                  </div>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="menu-note">
          We list what we serve, not made-up prices — our menu moves with the seasons.
          Ask the counter for today's prices, call{" "}
          <a href="tel:+212660656213">+212 6 60 65 62 13</a>, or check the{" "}
          <a href="https://www.instagram.com/atiyacoffee" target="_blank" rel="noopener noreferrer">
            Menu highlight on Instagram&nbsp;↗
          </a>
        </p>
      </div>
    </section>
  );
}

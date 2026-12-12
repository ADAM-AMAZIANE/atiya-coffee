"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Take a coffee",
  "Smell the flowers",
  "Coffee · Flowers · Books",
  "Branes 2 — Tangier",
  "Open daily 09:00 – 23:00",
];

export default function Marquee({ alt = false }: { alt?: boolean }) {
  const row = (key: string) => (
    <div key={key} style={{ display: "flex", gap: 48 }}>
      {ITEMS.map((item, i) => (
        <span key={i}>
          {item} <span className="sep">✿</span>
        </span>
      ))}
    </div>
  );
  return (
    <motion.div
      className={`marquee ${alt ? "alt" : ""}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </motion.div>
  );
}

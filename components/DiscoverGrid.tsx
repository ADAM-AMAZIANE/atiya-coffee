"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BASE } from "../lib/base";

/**
 * "01 — Discover" pillar cards. The four things Atiya is, each one
 * navigating to its own page — this is what makes the site multi-page.
 */
const PILLARS = [
  {
    num: "01",
    title: "Coffee",
    text: "Specialty espresso, the famous Spanish latte and signature iced drinks.",
    href: "/menu",
    img: "latte.jpg",
    alt: "The crown-croissant iced latte at Atiya Coffee",
  },
  {
    num: "02",
    title: "Flowers",
    text: "A DIY flower bar — pick your stems, we wrap your bouquet like a gift.",
    href: "/flowers",
    img: "flowerbar.jpg",
    alt: "Buckets of fresh flowers at the Atiya flower bar",
  },
  {
    num: "03",
    title: "Books",
    text: "Shelves of stories in every corner. Take one down, stay an hour.",
    href: "/visit",
    img: "books.jpg",
    alt: "Books and coffee stacked on a table at Atiya",
  },
  {
    num: "04",
    title: "Brunch",
    text: "All-day breakfasts, avocado toast and cake of the day by the window.",
    href: "/menu#brunch",
    img: "brunch.jpg",
    alt: "Brunch spread at Atiya Coffee",
  },
];

export default function DiscoverGrid() {
  return (
    <section className="section discover" id="discover">
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          01 — Discover
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          More than <em className="petal-word">just</em> coffee.
        </motion.h2>
      </div>

      <div className="discover-grid">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="pillar-card" href={p.href} data-hover>
              <figure className="pillar-fig">
                <img src={`${BASE}/img/${p.img}`} alt={p.alt} loading="lazy" />
                <span className="pillar-num">{p.num}</span>
              </figure>
              <h3>
                {p.title}
                <svg className="pillar-arrow" viewBox="0 0 24 24" aria-hidden>
                  <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </h3>
              <p>{p.text}</p>
              <span className="pillar-link">Explore</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

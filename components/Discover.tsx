"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BASE } from "../lib/base";
import { MAPS_URL, SITE } from "../lib/site";

const CupScene = dynamic(() => import("./CupScene"), { ssr: false });

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

/**
 * The four things Atiya is, each one navigating to its own page. The old
 * "More than just coffee" heading is gone — these cards now live inside
 * the Discover Atiya section, as its visual second half.
 */
const PILLARS = [
  {
    title: "Coffee",
    text: "Specialty espresso, the famous Spanish latte and signature iced drinks.",
    href: "/menu",
    img: "latte.jpg",
    alt: "The crown-croissant iced latte at Atiya Coffee",
  },
  {
    title: "Flowers",
    text: "A flower corner by the counter — choose a bouquet, we wrap it like a gift.",
    href: "/flowers",
    img: "flowerbar.jpg",
    alt: "Buckets of fresh flowers at the Atiya flower corner",
  },
  {
    title: "Books",
    text: "Shelves of stories in every corner. Take one down, stay an hour.",
    href: "/visit",
    img: "books.jpg",
    alt: "Books and coffee stacked on a table at Atiya",
  },
  {
    title: "Brunch",
    text: "All-day breakfasts, avocado toast and cake of the day by the window.",
    href: "/menu#brunch",
    img: "brunch.jpg",
    alt: "Brunch spread at Atiya Coffee",
  },
];

const openLabel = `${String(SITE.hours.open).padStart(2, "0")}→${String(
  SITE.hours.close
).padStart(2, "0")}`;

/**
 * "02 — Discover Atiya": the one storytelling section of the homepage.
 * The old Story, "More than just coffee" and the pillar grid were merged
 * here — one short paragraph that adds to (not repeats) the hero, the
 * three facts, the photo collage, and the four navigation cards.
 */
export default function Discover() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const yMain = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yFloat = useTransform(scrollYProgress, [0, 1], [120, -90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <section className="section discover" id="discover">
      <span className="ghost-word" style={{ top: "-4%", right: "-2%" }}>عطية</span>

      <div className="section-head">
        <motion.p className="eyebrow" {...fadeUp}>02 — Discover Atiya</motion.p>
        <motion.h2 className="section-title" {...fadeUp}>
          A little corner of <em>pure happiness</em>
        </motion.h2>
      </div>

      <div className="story-grid">
        <motion.div className="story-copy" {...fadeUp}>
          <p className="lede">
            Swing seats hung on ropes, dried flowers over every table, novels on
            the corner shelf — and a flower bar right by the counter.
          </p>
          <p>
            Pick your book, pick your stems, order a Spanish latte and stay an
            hour longer than you planned. The room is quiet, the playlist is
            gentle, and nobody rushes you out.
          </p>
          <div className="story-facts">
            <div className="fact"><b>{openLabel}</b><span>Open every day</span></div>
            <div className="fact">
              <b>
                <a
                  className="rating-link"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE.rating.value}★
                </a>
              </b>
              <span>Loved by locals — Google Maps</span>
            </div>
            <div className="fact"><b>3-in-1</b><span>Coffee · flowers · books</span></div>
          </div>
        </motion.div>

        <motion.div className="story-visual" ref={visualRef}>
          <div className="cup-scene" aria-hidden>
            <CupScene />
          </div>
          <motion.figure className="sv-main" style={{ y: yMain, rotate }}>
            <img src={`${BASE}/img/swings.jpg`} alt="The swing seats at Atiya Coffee" loading="lazy" decoding="async" />
          </motion.figure>
          <motion.figure className="sv-float" style={{ y: yFloat }}>
            <img src={`${BASE}/img/books.jpg`} alt="Books stacked with a coffee at Atiya" loading="lazy" decoding="async" />
          </motion.figure>
        </motion.div>
      </div>

      <div className="discover-grid">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link className="pillar-card" href={p.href} data-hover>
              <figure className="pillar-fig">
                <img src={`${BASE}/img/${p.img}`} alt={p.alt} loading="lazy" decoding="async" />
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

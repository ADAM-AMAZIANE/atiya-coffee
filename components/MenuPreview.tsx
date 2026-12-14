"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FEATURED, BADGE_LABEL, imgPath, type MenuItem } from "../lib/menu";
import { img } from "../lib/site";
import ProductModal from "./ProductModal";

/**
 * "02 — The menu" home preview: the house favourites with their indicative
 * prices, lifting on hover, linking to the full interactive menu.
 */
export default function MenuPreview() {
  const [detail, setDetail] = useState<MenuItem | null>(null);
  return (
    <section className="section menu-preview" id="menu">
      <span className="ghost-word" style={{ top: "0%", right: "-3%" }} aria-hidden>
        menu
      </span>
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          01 — Our favourites
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Your next <em className="petal-word">favourite</em> sip.
        </motion.h2>
        <motion.p
          className="section-lede"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          The house favourites, priced in dirhams. The full menu — iced, matcha,
          mocktails and all the brunch — lives one tap away.
        </motion.p>
      </div>

      <div className="preview-grid">
        {FEATURED.map((item, i) => (
          <motion.div
            className="menu-card"
            key={item.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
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
              <img src={item.img ? img(item.img) : imgPath("latte.jpg")} alt={item.name + " at Atiya Coffee"} loading="lazy" decoding="async" />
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
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="center-cta"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Link className="btn btn-primary" href="/menu">
          Explore the full menu
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <span className="cta-note">Prices are indicative — ask the counter for today&apos;s specials.</span>
      </motion.div>

      <ProductModal item={detail} onClose={() => setDetail(null)} />
    </section>
  );
}

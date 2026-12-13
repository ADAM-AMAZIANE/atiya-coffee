"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BASE } from "../lib/base";

const STEPS = [
  {
    num: "01",
    title: "Pick your stems",
    text: "Roses, tulips, baby's breath — fresh buckets restocked through the week. Choose one bloom or build a whole armful.",
  },
  {
    num: "02",
    title: "Wrap it your way",
    text: "Kraft paper, ribbons, dried flower toppers. The counter helps you wrap it like a gift — because عطية means gift.",
  },
  {
    num: "03",
    title: "Sip while you build",
    text: "Your latte arrives mid-bouquet. Take your time: the flowers aren't going anywhere, and neither is the coffee.",
  },
];

export { STEPS };

export default function FlowerBar() {
  return (
    <section className="flowerbar" id="flowerbar">
      <div className="fb-petals" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="petal-deco"
            style={{
              left: `${6 + i * 12}%`,
              animationDuration: `${9 + (i % 4) * 3}s`,
              animationDelay: `${i * 1.4}s`,
            }}
          >
            <svg viewBox="0 0 26 26" width="26" height="26">
              <path d="M13 1 C20 6, 22 14, 13 25 C4 14, 6 6, 13 1 Z" fill="#f2c4c5" opacity="0.85" />
            </svg>
          </span>
        ))}
      </div>

      <div className="section">
        <div className="flowerbar-grid">
          <motion.figure
            className="flowerbar-fig"
            initial={{ opacity: 0, y: 60, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={`${BASE}/img/flowerbar.jpg`} alt="The DIY flower bar at Atiya Coffee" />
          </motion.figure>

          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              The flower bar
            </motion.p>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Build your own <em>bouquet</em>
            </motion.h2>

            <div className="fb-steps">
              {STEPS.map((s, i) => (
                <motion.div
                  className="fb-step"
                  key={s.num}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="num">{s.num}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              <Link className="btn btn-primary" href="/flowers">
                Discover the flower bar
              </Link>
              <Link className="btn btn-ghost" href="/reserve">
                Reserve a table
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

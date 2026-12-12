"use client";

import { motion } from "framer-motion";

const VOICES = [
  {
    quote: "Coffee, flowers & books… a little corner of pure happiness.",
    who: "Maryam Chahdi · journalist, Facebook",
  },
  {
    quote: "A touch of taste, a touch of love.",
    who: "@atiyacoffee · Instagram caption",
  },
  {
    quote: "They have a DIY flower bar inside alongside coffee.",
    who: "Tabi.place visitor review",
  },
  {
    quote: "The cutest coffee shop in Tangier.",
    who: "Instagram · menu post",
  },
  {
    quote: "Coffee and flowers in Tangier.",
    who: "@my_tangier_ · Instagram",
  },
  {
    quote: "J'ai trouvé une adresse très sympa pour prendre un brunch, ou travailler.",
    who: "@mavieatanger · TikTok",
  },
];

export default function Voices() {
  return (
    <section className="voices">
      <div className="section">
        <div className="section-head">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Whispers about Atiya
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            What people <em>say</em>
          </motion.h2>
        </div>

        <div className="voices-grid">
          {VOICES.map((v, i) => (
            <motion.div
              className="voice-card"
              key={v.who}
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="quote-mark">“</span>
              <p>{v.quote}</p>
              <span className="who">{v.who}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

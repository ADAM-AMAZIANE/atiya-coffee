"use client";

import { motion } from "framer-motion";
import { MAPS_URL, SITE } from "../lib/site";

/**
 * Genuine, verifiable quotes about Atiya — every card links to the source
 * where it was published. The Google reviews were checked verbatim on the
 * café's Google listing (via the reviews embedded on ousortir.ma, re-checked
 * December 2026: 4.3 ★ from 83 reviews); the editorial quote is from Où
 * Sortir's own review page; the last links to the exact public Facebook post
 * by journalist Maryam Chahdi (URL verified December 2026). Nothing
 * invented, nothing rewritten — French reviews are shown in the original
 * with a plain literal translation.
 */
type Voice = {
  quote: string;
  translation?: string;
  who: string;
  meta: string;
  href: string;
  linkLabel: string;
};

const GOOGLE_REVIEWS: Voice[] = [
  {
    quote: "Un véritable coup de cœur ! Un cadre magnifique, une ambiance chaleureuse et un excellent café. Tout était parfait !",
    translation: "A real favourite — beautiful setting, warm atmosphere, excellent coffee. Everything was perfect.",
    who: "Salma Essaih",
    meta: "Google review · 5★",
    href: MAPS_URL,
    linkLabel: "read on Google",
  },
  {
    quote: "Franchement un super endroit — la qualité, le goût, la saveur, tout est uni chez Atiya Coffee. Le service était rapide et le personnel accueillant.",
    translation: "Honestly a great place — quality, taste and flavour all come together at Atiya. Fast service, welcoming staff.",
    who: "abdelrahman kbn",
    meta: "Google review · 5★",
    href: MAPS_URL,
    linkLabel: "read on Google",
  },
  {
    quote: "Très bon café, ambiance agréable et service impeccable. Une très belle adresse, je recommande !",
    translation: "Very good coffee, pleasant atmosphere, impeccable service. A lovely address — recommended.",
    who: "Mounia E'R",
    meta: "Google review · 5★",
    href: MAPS_URL,
    linkLabel: "read on Google",
  },
  {
    quote: "Service impeccable, cadre magnifique et ambiance très agréable. J'ai passé un excellent moment.",
    translation: "Impeccable service, beautiful setting, very pleasant atmosphere. I had an excellent time.",
    who: "Meryem Yahyaoui",
    meta: "Google review · 5★",
    href: MAPS_URL,
    linkLabel: "read on Google",
  },
];

const OTHER_VOICES: Voice[] = [
  {
    quote: "The service is quick, smiling, and the team doesn't rush anyone. Here, you settle in, order a small dessert with your drink, and stay.",
    who: "Où Sortir — editorial review",
    meta: "ousortir.ma",
    href: "https://ousortir.ma/en/lieu/atiya-coffee",
    linkLabel: "read the review",
  },
  {
    quote: "ATIYA coffee, flowers & books… a little corner of pure happiness.",
    who: "Maryam Chahdi · journalist",
    meta: "Facebook post",
    href: "https://www.facebook.com/JournalistMaryamChahdi/posts/122140756304737194",
    linkLabel: "see the post",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 50, rotate: 0 },
  whileInView: { opacity: 1, y: 0, rotate: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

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
            05 — What people say
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Reviews from the <em>guests</em>
          </motion.h2>
          <motion.p
            className="section-lede"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Real reviews from our guests, in the language they were written —
            French quotes carry a plain translation. Read them all on{" "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Google&nbsp;Maps&nbsp;↗
            </a>
          </motion.p>
        </div>

        <div className="voices-grid">
          {GOOGLE_REVIEWS.map((v, i) => (
            <motion.div
              className="voice-card"
              key={v.who}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.12 }}
            >
              <span className="quote-mark">“</span>
              <p>{v.quote}</p>
              {v.translation && <p className="voice-tr">{v.translation}</p>}
              <span className="who">
                {v.who} · {v.meta}
                {" — "}
                <a href={v.href} target="_blank" rel="noopener noreferrer">
                  {v.linkLabel}&nbsp;↗
                </a>
              </span>
            </motion.div>
          ))}

          {OTHER_VOICES.map((v, i) => (
            <motion.div
              className="voice-card"
              key={v.who}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.12 }}
            >
              <span className="quote-mark">“</span>
              <p>{v.quote}</p>
              <span className="who">
                {v.who} · {v.meta}
                {" — "}
                <a href={v.href} target="_blank" rel="noopener noreferrer">
                  {v.linkLabel}&nbsp;↗
                </a>
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="voices-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Rated {SITE.rating.value} on {SITE.rating.source} —{" "}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            read the verified reviews&nbsp;↗
          </a>
        </motion.p>
      </div>
    </section>
  );
}

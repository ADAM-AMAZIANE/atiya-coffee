"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { img, waLink } from "../lib/site";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

/**
 * How the flower bar works — three short beats, kept deliberately simple.
 * No configurator, no per-stem price list: the bar quotes stems in person,
 * the way a real florist counter does.
 */
const STEPS = [
  {
    num: "01",
    title: "Pick your stems",
    text: "Roses, tulips, seasonal blooms — the buckets are restocked through the week. Choose one flower or a whole armful.",
  },
  {
    num: "02",
    title: "We wrap it with you",
    text: "Kraft paper, ribbon, a dried-flower topper — the counter wraps your bouquet like a gift, because عطية means gift.",
  },
  {
    num: "03",
    title: "Sip while it's wrapped",
    text: "Your latte arrives mid-bouquet. Take your time — the flowers aren't going anywhere, and neither is the coffee.",
  },
];

/**
 * A few bouquet examples — real photos, short captions. Prices stay at the
 * bar: stems change with the market and the season, so the site doesn't
 * quote numbers it can't stand behind.
 */
const BOUQUETS = [
  { src: "f-small.jpg", alt: "A small kraft-wrapped bouquet of pink roses beside a coffee", cap: "A small kraft-wrapped bouquet — roses and baby's breath" },
  { src: "f-signature.jpg", alt: "A generous hand-wrapped bouquet with roses and tulips", cap: "The hand-tied classic — roses, tulips and greenery" },
  { src: "f-premium.jpg", alt: "A large bouquet arranged on a marble table", cap: "A big occasion bouquet, ribboned and finished" },
  { src: "flowerbar.jpg", alt: "The DIY flower bar with buckets of fresh stems at Atiya", cap: "The bar itself — pick, mix, wrap" },
];

/**
 * The flower-bar page, kept intentionally simple: how it works, a few
 * bouquet examples from the real bar, and a WhatsApp button. The heavy
 * bouquet configurator was removed on purpose — ask the counter instead.
 */
export default function FlowersContent() {
  return (
    <>
      {/* ——— how it works ——— */}
      <section className="section">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>The ritual</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            Three steps to <em className="petal-word">your bouquet</em>
          </motion.h2>
          <motion.p className="section-lede" {...fadeUp}>
            The bar sits right by the coffee counter — roses, tulips and
            seasonal stems in buckets, restocked through the week. What&apos;s
            available changes with the market, and every stem is priced at the
            bar.
          </motion.p>
        </div>
        <div className="fb-steps fb-steps-wide">
          {STEPS.map((s, i) => (
            <motion.div
              className="fb-step fb-step-card"
              key={s.num}
              {...fadeUp}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="num">{s.num}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ——— bouquet examples ——— */}
      <section className="section">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>From the bar</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            A few bouquets we&apos;ve <em className="petal-word">wrapped</em>
          </motion.h2>
          <motion.p className="section-lede" {...fadeUp}>
            Every bouquet is built by hand with whatever is freshest that week —
            these are the kinds of arrangements that leave the bar.
          </motion.p>
        </div>
        <div className="inspo-grid">
          {BOUQUETS.map((shot, i) => (
            <motion.figure
              className="inspo-card"
              key={shot.src}
              {...fadeUp}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              data-hover
            >
              <img src={img(shot.src)} alt={shot.alt} loading="lazy" decoding="async" />
              <figcaption>{shot.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* ——— simple contact CTA ——— */}
      <section className="section packages" id="bouquet-contact">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>Order or ask</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            The fastest way to a bouquet? <em className="petal-word">Just ask.</em>
          </motion.h2>
          <motion.p className="section-lede" {...fadeUp}>
            Tell us the occasion and your budget on WhatsApp and we&apos;ll put
            something together — or build your own at the bar while your coffee
            is being made.
          </motion.p>
        </div>
        <motion.div
          className="center-cta"
          {...fadeUp}
          transition={{ duration: 0.8 }}
        >
          <a
            className="btn btn-primary"
            href={waLink("Hello Atiya! I'd like to ask about a bouquet.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about a bouquet on WhatsApp
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M3 11.5 21 3l-4.5 18-5.3-6.2L3 11.5Zm8.2 3.3.6 3.9L15 12.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </a>
          <Link className="btn btn-ghost" href="/reserve">
            Reserve the flower-bar table
          </Link>
        </motion.div>
      </section>
    </>
  );
}

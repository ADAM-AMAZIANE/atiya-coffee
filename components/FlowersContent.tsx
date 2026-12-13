"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BASE } from "../lib/base";
import { STEPS } from "./FlowerBar";
import { PACKAGES, STEMS } from "../lib/menu";
import { img, waLink } from "../lib/site";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
};

/**
 * The full flower-bar experience: how it works, what's in season, bouquet
 * inspiration and the three indicative packages with MAD prices.
 */
export default function FlowersContent() {
  return (
    <>
      {/* ——— how it works ——— */}
      <section className="section">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>01 — The ritual</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            Three steps to <em className="petal-word">your bouquet</em>
          </motion.h2>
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

      {/* ——— what's in season ——— */}
      <section className="seasonal">
        <div className="section">
          <div className="section-head">
            <motion.p className="eyebrow light" {...fadeUp}>02 — On the bar</motion.p>
            <motion.h2 className="section-title light" {...fadeUp}>
              What&apos;s in <em className="petal-word">season</em>
            </motion.h2>
            <motion.p className="section-lede light" {...fadeUp}>
              The buckets are restocked through the week — here&apos;s what usually
              waits for you. The bar always has a surprise or two that didn&apos;t
              make this list.
            </motion.p>
          </div>
          <div className="seasonal-grid">
            {STEMS.map((s, i) => (
              <motion.div
                className="seasonal-card"
                key={s.season}
                {...fadeUp}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>{s.season}</h3>
                <div className="stem-chips">
                  {s.flowers.map((f) => (
                    <span key={f} className="stem-chip">{f}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— inspiration ——— */}
      <section className="section">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>03 — Inspiration</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            Wrapped like a <em className="petal-word">gift</em>
          </motion.h2>
          <motion.p className="section-lede" {...fadeUp}>
            Kraft paper, satin ribbon, a dried-flower topper — because عطية means
            gift. A few combinations the bar loves to build.
          </motion.p>
        </div>
        <div className="inspo-grid">
          {[
            { src: "f-small.jpg", alt: "A small kraft-wrapped bouquet of pink roses beside a coffee", cap: "The Petite — six stems and baby's breath" },
            { src: "flowerbar.jpg", alt: "The DIY flower bar with buckets of fresh stems at Atiya", cap: "The bar — pick, mix, wrap" },
            { src: "f-signature.jpg", alt: "A generous hand-wrapped bouquet with roses and tulips", cap: "The Signature — roses, tulips & eucalyptus" },
            { src: "f-premium.jpg", alt: "A large premium bouquet arranged on a marble table", cap: "The Grand — for the big little moments" },
          ].map((shot, i) => (
            <motion.figure
              className="inspo-card"
              key={shot.src}
              {...fadeUp}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              data-hover
            >
              <img src={img(shot.src)} alt={shot.alt} loading="lazy" />
              <figcaption>{shot.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* ——— packages ——— */}
      <section className="section packages" id="packages">
        <div className="section-head">
          <motion.p className="eyebrow" {...fadeUp}>04 — Packages</motion.p>
          <motion.h2 className="section-title" {...fadeUp}>
            Pick your <em className="petal-word">price of petals</em>
          </motion.h2>
        </div>
        <div className="packages-grid">
          {PACKAGES.map((p, i) => (
            <motion.div
              className={`package-card ${p.featured ? "featured" : ""}`}
              key={p.id}
              {...fadeUp}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              data-hover
            >
              {p.featured && <span className="pack-flag">Most loved</span>}
              <figure>
                <img src={img(p.img)} alt={p.name} loading="lazy" />
              </figure>
              <div className="pack-body">
                <h3>{p.name}</h3>
                <p className="pack-stems">{p.stems}</p>
                <p className="pack-desc">{p.desc}</p>
                <span className="pack-price">{p.price} <small>MAD</small></span>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="menu-note center">
          Package prices are indicative — stems change with the market and the
          seasons. Build-your-own is always possible: every stem is priced at the bar.
        </p>

        <motion.div
          className="center-cta"
          {...fadeUp}
          transition={{ duration: 0.8 }}
        >
          <a
            className="btn btn-primary"
            href={waLink("Hello Atiya! I'd like to order a bouquet.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about a bouquet on WhatsApp
          </a>
          <Link className="btn btn-ghost" href="/reserve">
            Reserve the flower-bar table
          </Link>
        </motion.div>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FlowerSVG } from "./Preloader";

/**
 * Loyalty band on the home page — "The Atiya Circle": buy 9 coffees, the
 * 10th is ours. Deep-links to the interactive card on /loyalty.
 */
export default function LoyaltyBand() {
  return (
    <section className="loyalty-band">
      <div className="section loyalty-inner">
        <motion.div
          className="loyalty-copy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow light">03.5 — The Atiya Circle</p>
          <h2>
            Nine coffees, <em className="petal-word">the tenth is ours.</em>
          </h2>
          <p className="loyalty-text">
            Pick up a circle card at the counter. Every drink earns a petal stamp —
            and when the card is full, your next coffee is on the house. Track your
            stamps digitally between visits.
          </p>
          <div className="loyalty-actions">
            <Link className="btn btn-light" href="/loyalty">
              Get your circle card
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="loyalty-card-demo"
          initial={{ opacity: 0, rotate: 6, y: 40 }}
          whileInView={{ opacity: 1, rotate: 3, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <div className="lcd-head">
            <span>ATIYA CIRCLE</span>
            <FlowerSVG className="lcd-flower" />
          </div>
          <div className="lcd-stamps">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={`lcd-stamp ${i < 7 ? "filled" : ""}`} />
            ))}
          </div>
          <div className="lcd-foot">
            <span>3 more coffees → a free one</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

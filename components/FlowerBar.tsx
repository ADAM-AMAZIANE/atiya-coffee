"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BASE } from "../lib/base";

/**
 * Homepage flower-corner teaser — deliberately small and editorial:
 * one beautiful photograph, one short line, one button. Flowers are a
 * detail of the café, never the headline, so this sits quietly between
 * the Discover section and the gallery. The full page covers the rest.
 */
export default function FlowerBar() {
  return (
    <section className="flowerbar" id="flowerbar">
      <div className="section">
        <div className="flowerbar-grid">
          <motion.figure
            className="flowerbar-fig"
            initial={{ opacity: 0, y: 60, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={`${BASE}/img/flowerbar.jpg`} alt="The flower corner at Atiya Coffee with buckets of fresh stems" loading="lazy" decoding="async" />
          </motion.figure>

          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              03 — The flower corner
            </motion.p>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              A little something <em>extra.</em>
            </motion.h2>
            <motion.p
              className="section-lede"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Discover our flower corner, choose a bouquet and take home a
              little gift — عطية means gift.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              <Link className="btn btn-primary" href="/flowers">
                Discover the flower corner
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

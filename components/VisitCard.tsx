"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import HoursTable from "./HoursTable";
import { SITE, MAPS_URL, waLink, WA_DEFAULT } from "../lib/site";

/**
 * "06 — Visit us" — the compact visit block on the home page. Hours table
 * is live (dynamic today + open/closed), the phone is a real tel: link and
 * WhatsApp is one tap away.
 */
export default function VisitCard() {
  return (
    <section className="section visit-compact" id="visit">
      <span className="ghost-word" style={{ bottom: "0%", right: "-4%" }} aria-hidden>
        Tanger
      </span>
      <div className="section-head">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          06 — Visit us
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Your little corner <em className="petal-word">in Tangier.</em>
        </motion.h2>
      </div>

      <div className="visit-compact-grid">
        <motion.div
          className="vc-info"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className="visit-row">
            <span className="vr-label">Address</span>
            <div>
              <h3>{SITE.address.street}, {SITE.address.area}</h3>
              <p>{SITE.address.city} — tell your taxi &ldquo;Branes 2, rue Hammadi Ameziane&rdquo;.</p>
            </div>
          </div>

          <div className="visit-row">
            <span className="vr-label">Contact</span>
            <div>
              <h3><a className="tel-link" href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></h3>
              <p>
                <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>{" "}
                to book the swing table — or just walk in.
              </p>
            </div>
          </div>

          <div className="visit-row">
            <span className="vr-label">Rated {SITE.rating.value}</span>
            <div>
              <h3>Loved by locals</h3>
              <p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  {SITE.rating.value}★ on {SITE.rating.source} — read the reviews ↗
                </a>
              </p>
            </div>
          </div>

          <div className="visit-actions">
            <Link className="btn btn-primary" href="/visit">Plan your visit</Link>
            <Link className="btn btn-ghost" href="/reserve">Reserve a table</Link>
          </div>
        </motion.div>

        <motion.div
          className="vc-hours"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <span className="vr-label">Hours</span>
          <HoursTable compact />
        </motion.div>
      </div>
    </section>
  );
}

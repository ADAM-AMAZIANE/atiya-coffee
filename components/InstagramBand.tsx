"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SITE, waLink } from "../lib/site";

/**
 * Instagram band — follow CTA, tag prompt and the social row. Feeds into
 * the gallery that follows it on the home page.
 */
export default function InstagramBand() {
  return (
    <section className="insta-band">
      <div className="section insta-inner">
        <motion.p
          className="eyebrow light"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Follow the story
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Made to be <em className="petal-word">tagged.</em>
        </motion.h2>
        <motion.p
          className="insta-text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          New bouquets, latte art and behind-the-counter moments land daily on
          Instagram. Post your visit and tag {SITE.socials.instagramHandle} — your
          photo could end up in our gallery.
        </motion.p>
        <motion.div
          className="insta-actions"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <a
            className="btn btn-light"
            href={SITE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow {SITE.socials.instagramHandle}
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
              <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="17" cy="7" r="1" fill="currentColor" />
            </svg>
          </a>
          <a
            className="btn btn-ghost-light"
            href={SITE.socials.tiktok}
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>
          <a
            className="btn btn-ghost-light"
            href={waLink("Hello Atiya!")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}

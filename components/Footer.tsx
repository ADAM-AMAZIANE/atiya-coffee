"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE, waLink, WA_DEFAULT, MAPS_URL } from "../lib/site";
import { casablancaNow } from "../lib/hours";

export default function Footer() {
  const [now, setNow] = useState<ReturnType<typeof casablancaNow> | null>(null);
  useEffect(() => {
    setNow(casablancaNow());
    const t = setInterval(() => setNow(casablancaNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className="footer">
      <motion.h2
        className="footer-brand"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        data-hover
      >
        ATIYA
      </motion.h2>

      <div className="footer-grid">
        <p className="footer-tag">{SITE.tagline}</p>

        <div className="footer-col">
          <b>Visit</b>
          <p>{SITE.address.street}</p>
          <p>{SITE.address.area} — {SITE.address.city}, {SITE.address.country}</p>
          <p>
            Open daily · {SITE.hours.label}
            {now && (
              <span className={`footer-open ${now.open ? "is-open" : ""}`}>
                {now.open ? " · open now" : " · closed now"}
              </span>
            )}
          </p>
        </div>

        <div className="footer-col">
          <b>Contact</b>
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
            Instagram — {SITE.socials.instagramHandle}
          </a>
          <a href={SITE.socials.tiktok} target="_blank" rel="noopener noreferrer">
            TikTok — {SITE.socials.tiktokHandle}
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            Google Maps
          </a>
        </div>

        <div className="footer-col">
          <b>Wander</b>
          <Link href="/menu">The menu</Link>
          <Link href="/flowers">Flower bar</Link>
          <Link href="/reserve">Reserve a table</Link>
          <Link href="/loyalty">Loyalty card</Link>
          <Link href="/visit">Find us</Link>
        </div>
      </div>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} Atiya Coffee — {SITE.address.area}, {SITE.address.city}</span>
        <span>Crafted with coffee, code &amp; petals</span>
      </div>
    </footer>
  );
}

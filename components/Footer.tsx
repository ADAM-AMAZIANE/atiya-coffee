"use client";

import { motion } from "framer-motion";
import { scrollToSection } from "./SmoothScroll";

export default function Footer() {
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
        <p className="footer-tag">Take a coffee, smell the flowers.</p>

        <div className="footer-col">
          <b>Visit</b>
          <p>Rue Hammadi Ameziane</p>
          <p>Branes 2 — Tangier, Morocco</p>
          <p>Open daily · 09:00 – 23:00</p>
        </div>

        <div className="footer-col">
          <b>Contact</b>
          <a href="tel:+212660656213">+212 6 60 65 62 13</a>
          <a
            href="https://www.instagram.com/atiyacoffee/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram — @atiyacoffee
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Atiya+Coffee+Rue+Hammadi+Ameziane+Tanger"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Maps
          </a>
        </div>

        <div className="footer-col">
          <b>Wander</b>
          {[
            { label: "Story", href: "#story" },
            { label: "Menu", href: "#menu" },
            { label: "Flower Bar", href: "#flowerbar" },
            { label: "Gallery", href: "#gallery" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(l.href); }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} Atiya Coffee — Branes 2, Tangier</span>
        <span>Crafted with coffee, code & petals</span>
      </div>
    </footer>
  );
}

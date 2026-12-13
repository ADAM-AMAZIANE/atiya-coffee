"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE, waLink, WA_DEFAULT } from "../lib/site";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Flower Bar", href: "/flowers" },
  { label: "Loyalty", href: "/loyalty" },
  { label: "Visit", href: "/visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the drawer is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.nav
        className={`nav ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link className="nav-logo" href="/" onClick={() => setOpen(false)}>
          Atiya <em>coffee · tanger</em>
        </Link>
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={isActive(l.href) ? "active" : ""}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <Link className="nav-cta" href="/reserve">
          Reserve a table
        </Link>
        <button
          className={`nav-burger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <i /><i /><i />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mm-links">
              {LINKS.map((l, i) => (
                <motion.span
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)}>
                    <small>0{i + 1}</small>
                    {l.label}
                  </Link>
                </motion.span>
              ))}
            </div>
            <motion.div
              className="mm-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Link className="btn btn-primary" href="/reserve" onClick={() => setOpen(false)}>
                Reserve a table
              </Link>
              <div className="mm-socials">
                <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={SITE.socials.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
                <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
              <p className="mm-meta">
                {SITE.address.street} · {SITE.address.area} · {SITE.address.city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

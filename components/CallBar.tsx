"use client";

import { useEffect, useState } from "react";

const PHONE = "+212660656213";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Atiya+Coffee+Rue+Hammadi+Ameziane+Tanger";
const IG = "https://www.instagram.com/atiyacoffee/";

/**
 * Mobile-only quick-action bar: once the visitor scrolls past the hero,
 * Call / Maps / Instagram are always one tap away — the three things a café
 * visitor actually does from their phone.
 */
export default function CallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`callbar ${show ? "show" : ""}`} aria-label="Quick actions">
      <a href={`tel:${PHONE}`}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M5 4h4l1.5 4L8 10a12 12 0 0 0 6 6l2-2.5 4 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
        Call
      </a>
      <a href={MAPS} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
        Maps
      </a>
      <a href={IG} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
        </svg>
        Instagram
      </a>
    </nav>
  );
}

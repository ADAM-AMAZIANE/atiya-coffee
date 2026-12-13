"use client";

import { useEffect, useState } from "react";
import { SITE, waLink, WA_DEFAULT, MAPS_URL } from "../lib/site";

/**
 * Mobile-only quick-action bar: once the visitor scrolls past the hero,
 * Call / WhatsApp / Maps / Instagram are always one tap away — the four
 * things a café visitor actually does from their phone.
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
      <a href={`tel:${SITE.phoneTel}`}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M5 4h4l1.5 4L8 10a12 12 0 0 0 6 6l2-2.5 4 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
        Call
      </a>
      <a href={waLink(WA_DEFAULT)} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 32 32" aria-hidden>
          <path
            fill="currentColor"
            d="M16 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.9L4 29l8.4-1.6c1.7.9 3.6 1.4 5.6 1.4 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.2 14.6c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z"
          />
        </svg>
        WhatsApp
      </a>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
        Maps
      </a>
      <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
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

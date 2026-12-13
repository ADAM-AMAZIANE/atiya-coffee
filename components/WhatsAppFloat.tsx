"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { waLink, WA_DEFAULT } from "../lib/site";

/**
 * Floating WhatsApp button — appears after the first viewport, on every
 * page. The one-tap path to the café for anyone who prefers chat to calls.
 */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.a
      className={`wa-float ${show ? "show" : ""}`}
      href={waLink(WA_DEFAULT)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Atiya Coffee on WhatsApp"
      initial={false}
      animate={{ scale: show ? 1 : 0.6, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: show ? "auto" : "none" }}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden>
        <path
          fill="currentColor"
          d="M16 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.9L4 29l8.4-1.6c1.7.9 3.6 1.4 5.6 1.4 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm0 21.5c-1.8 0-3.5-.5-5-1.3l-.4-.2-4.9.9.9-4.7-.3-.4a9.3 9.3 0 0 1-1.5-5C5.8 9.4 10.4 4.9 16 4.9S26.2 9.4 26.2 15 21.6 24.5 16 24.5Zm5.2-6.9c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3Z"
        />
      </svg>
      <span>WhatsApp</span>
    </motion.a>
  );
}

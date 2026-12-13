"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlowerSVG } from "./Preloader";

const KEY = "atiya-circle-stamps";
const GOAL = 10;

/**
 * Digital companion to the physical Atiya Circle card. Stamps persist in
 * localStorage so returning visitors see their real progress. Tap "stamp"
 * after each coffee — at 10, the next one is on the house.
 */
export default function LoyaltyCard() {
  const [stamps, setStamps] = useState(0);
  const [fresh, setFresh] = useState(false);

  useEffect(() => {
    try {
      setStamps(Math.min(GOAL, parseInt(localStorage.getItem(KEY) ?? "0", 10) || 0));
    } catch {
      /* private mode — card works but won't persist */
    }
  }, []);

  const save = (n: number) => {
    setStamps(n);
    setFresh(true);
    setTimeout(() => setFresh(false), 700);
    try {
      localStorage.setItem(KEY, String(n));
    } catch {
      /* ignore */
    }
  };

  const full = stamps >= GOAL;

  return (
    <div className="circle-wrap">
      <motion.div
        className={`circle-card ${full ? "complete" : ""}`}
        initial={{ opacity: 0, rotate: -4, y: 40 }}
        animate={{ opacity: 1, rotate: full ? 0 : -1.5, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="cc-head">
          <div>
            <span className="cc-brand">ATIYA</span>
            <span className="cc-sub">coffee · flowers · books</span>
          </div>
          <FlowerSVG className="cc-flower" />
        </div>

        <div className="cc-stamps" aria-label={`${stamps} of ${GOAL} stamps`}>
          {Array.from({ length: GOAL }).map((_, i) => (
            <motion.span
              key={i}
              className={`cc-stamp ${i < stamps ? "filled" : ""}`}
              animate={fresh && i === stamps - 1 ? { scale: [0.4, 1.3, 1], rotate: [-20, 0] } : {}}
              transition={{ duration: 0.5 }}
              aria-hidden
            >
              <svg viewBox="0 0 26 26" width="22" height="22">
                <path d="M13 1 C20 6, 22 14, 13 25 C4 14, 6 6, 13 1 Z" fill="currentColor" opacity={i < stamps ? 0.95 : 0.12} />
              </svg>
            </motion.span>
          ))}
        </div>

        <div className="cc-foot">
          <span className="cc-count">
            {full ? "Card complete — your coffee is on us" : `${GOAL - stamps} more coffees → a free one`}
          </span>
          <span className="cc-name">THE ATIYA CIRCLE</span>
        </div>
      </motion.div>

      <div className="circle-controls">
        {!full ? (
          <button className="btn btn-primary" onClick={() => save(stamps + 1)}>
            Stamp a coffee ({stamps}/{GOAL})
          </button>
        ) : (
          <AnimatePresence>
            <motion.div
              className="reward-box"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Show this to the counter — your 10th coffee is free.
            </motion.div>
          </AnimatePresence>
        )}
        {stamps > 0 && (
          <button className="link-btn" onClick={() => save(0)}>
            reset the card
          </button>
        )}
      </div>

      <p className="circle-note">
        Your stamps live in this browser only — the stamped paper card at the
        counter stays the real one. This is the companion that never gets lost
        in a drawer.
      </p>
    </div>
  );
}

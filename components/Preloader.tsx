"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORD = "ATIYA".split("");

/**
 * `skip` = the visitor has already seen the intro this session (or asked the
 * OS for reduced motion) — skip straight to the page instead of replaying the
 * 2.3s preloader on every visit.
 */
export default function Preloader({
  onDone,
  skip = false,
}: {
  onDone: () => void;
  skip?: boolean;
}) {
  const [visible, setVisible] = useState(!skip);

  useEffect(() => {
    if (skip) {
      setVisible(false);
      return;
    }
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const t = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      window.__lenis?.start();
      setTimeout(onDone, 900);
    }, 2300);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [onDone, skip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <FlowerSVG className="preloader-flower f1" />
          <FlowerSVG className="preloader-flower f2" />
          <div className="preloader-word" aria-label="Atiya">
            {WORD.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="preloader-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            coffee · flowers · books
          </motion.p>
          <motion.div className="preloader-bar">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 1.7, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FlowerSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="none" stroke="#c9a26b" strokeWidth="1.4">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="50" cy="30" rx="10" ry="20" transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="7" fill="#d98e96" stroke="none" />
      </g>
    </svg>
  );
}

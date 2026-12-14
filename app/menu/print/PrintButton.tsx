"use client";

import { motion } from "framer-motion";

/** Triggers the browser print dialog — "Save as PDF" is right there too. */
export default function PrintButton() {
  return (
    <motion.button
      className="btn btn-primary print-btn"
      onClick={() => window.print()}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
        <path
          d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      Print / save as PDF
    </motion.button>
  );
}

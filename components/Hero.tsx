"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Fragment, useRef, useState } from "react";
import { BASE } from "../lib/base";
import { scrollToSection } from "./SmoothScroll";

const PetalsCanvas = dynamic(() => import("./PetalsCanvas"), { ssr: false });

const line1 = ["Take", "a", "coffee,"];
const line2 = ["smell", "the"];
const line3 = ["flowers."];

/**
 * The full sentence, spelled with real spaces — "Take a coffee, smell
 * the flowers." — so copy/paste, translation tools and screen readers
 * all read it correctly, while the animation still moves word by word.
 */
const HERO_ARIA = "Take a coffee, smell the flowers.";

function Word({ children, delay, className = "" }: { children: string; delay: number; className?: string }) {
  return (
    <span className="reveal-mask" style={{ display: "inline-block" }}>
      <motion.span
        className={`word ${className}`}
        initial={{ y: "110%", rotate: 6 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  /**
   * Timing follows the preloader: first visit this session → the full
   * orchestrated reveal (the preloader covers it); repeat visits → the
   * reveal plays almost immediately. Read pre-hydration via the inline
   * script in the layout, so there is no flash of the wrong timing.
   */
  const [fast] = useState(
    () => typeof window !== "undefined" && window.__ATIYA_SEEN === true
  );
  const d = (n: number) => n * (fast ? 0.12 : 1);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-canvas">
        <PetalsCanvas />
      </div>

      <motion.div className="hero-inner" style={{ y: yText, opacity }}>
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: d(2.5), duration: 0.9 }}
        >
          Atiya — عطية · Branes 2, Tangier
        </motion.p>

        <h1 className="hero-title" aria-label={HERO_ARIA}>
          <span className="line" aria-hidden>
            {line1.map((w, i) => (
              <Fragment key={i}>
                <Word delay={d(2.35 + i * 0.08)} className={w === "coffee," ? "accent" : ""}>
                  {w}
                </Word>
                {" "}
              </Fragment>
            ))}
          </span>
          <span className="line" aria-hidden>
            {line2.map((w, i) => (
              <Fragment key={i}>
                <Word delay={d(2.6 + i * 0.08)}>{w}</Word>{" "}
              </Fragment>
            ))}
            <Word delay={d(2.76)} className="rose">{line3[0]}</Word>{" "}
          </span>
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d(3.0), duration: 0.9 }}
        >
          Atiya means <em>“a gift”</em> in Arabic — and this little corner of Branes 2 feels
          like one: specialty coffee, a DIY flower bar, shelves of books and seats that gently
          sway. Come for a latte, leave with a bouquet.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d(3.15), duration: 0.9 }}
        >
          <Link className="btn btn-primary" href="/menu">
            Explore the menu
          </Link>
          <Link className="btn btn-ghost" href="/visit">
            Find us in Branes 2
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-collage"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: d(3.3), duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <figure className="hc1"><img src={`${BASE}/img/interior.jpg`} alt="Inside Atiya — swing chair and dried flowers" /></figure>
        <figure className="hc2"><img src={`${BASE}/img/books.jpg`} alt="Books and coffee at Atiya" /></figure>
        <figure className="hc3"><img src={`${BASE}/img/latte.jpg`} alt="Iced latte with flower garnish" /></figure>
      </motion.div>

      <motion.p
        className="hero-meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d(3.6), duration: 1 }}
      >
        Coffee · Flowers · Books — Open daily 09:00 – 23:00
      </motion.p>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d(3.8), duration: 1 }}
        onClick={() => scrollToSection("#discover")}
        style={{ cursor: "pointer" }}
      >
        <div className="mouse" />
        scroll
      </motion.div>
    </section>
  );
}

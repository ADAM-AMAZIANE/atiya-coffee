"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BASE } from "../lib/base";

const CupScene = dynamic(() => import("./CupScene"), { ssr: false });

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Story() {
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const yMain = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yFloat = useTransform(scrollYProgress, [0, 1], [120, -90]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <section className="section" id="story">
      <span className="ghost-word" style={{ top: "-4%", right: "-2%" }}>عطية</span>

      <div className="section-head">
        <motion.p className="eyebrow" {...fadeUp}>The story</motion.p>
        <motion.h2 className="section-title" {...fadeUp}>
          A little corner of <em>pure happiness</em>
        </motion.h2>
      </div>

      <div className="story-grid">
        <motion.div className="story-copy" {...fadeUp}>
          <p className="lede">
            Atiya means “gift” in Arabic. Step inside and you get why: the smell of fresh
            espresso, bouquets being wrapped by hand, pages turning on the corner table.
          </p>
          <p>
            In the heart of Branes 2, Tangier, Atiya Coffee blends three simple joys into one
            room — specialty coffee, a DIY flower bar and a library-corner stacked with books.
            The seats literally swing: wooden benches hung on ropes, made for slow mornings
            and long talks.
          </p>
          <p>
            Order a Spanish latte, take a seat under the dried flowers, grab a novel from the
            shelf. If the mood strikes, build your own bouquet stem by stem at the flower bar —
            wrapped in kraft paper while your matcha is still cooling.
          </p>
          <div className="story-facts">
            <div className="fact"><b>09→23</b><span>Open every day</span></div>
            <div className="fact">
              <b>
                <a
                  className="rating-link"
                  href="https://www.google.com/maps/search/?api=1&query=Atiya+Coffee+Rue+Hammadi+Ameziane+Tanger"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  4.4★
                </a>
              </b>
              <span>Loved by locals — Google Maps</span>
            </div>
            <div className="fact"><b>3-in-1</b><span>Coffee · flowers · books</span></div>
          </div>
        </motion.div>

        <motion.div className="story-visual" ref={visualRef}>
          <div className="cup-scene" aria-hidden>
            <CupScene />
          </div>
          <motion.figure className="sv-main" style={{ y: yMain, rotate }}>
            <img src={`${BASE}/img/swings.jpg`} alt="The swing seats at Atiya Coffee" />
          </motion.figure>
          <motion.figure className="sv-float" style={{ y: yFloat }}>
            <img src={`${BASE}/img/books.jpg`} alt="Books stacked with a coffee at Atiya" />
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
}

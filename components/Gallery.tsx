"use client";

import { useRef, useState, useLayoutEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BASE } from "../lib/base";

/**
 * Real photos from Atiya Coffee's public Instagram (@atiyacoffee) and
 * visitor @my_tangier_. w/h are the processed file dimensions — they keep
 * the track width correct before images finish loading, so the scroll
 * distance never drifts.
 */
const SHOTS = [
  { img: `${BASE}/img/exterior.jpg`, caption: "The flower window — Rue Hammadi Ameziane", w: 1600, h: 1282 },
  { img: `${BASE}/img/interior.jpg`, caption: "Swing seats & the wall that says it all", w: 1200, h: 1600 },
  { img: `${BASE}/img/swings.jpg`, caption: "The terrace, curtains in the breeze", w: 1200, h: 1600 },
  { img: `${BASE}/img/flowerbar.jpg`, caption: "Bouquets, books & bistro tables", w: 1200, h: 1600 },
  { img: `${BASE}/img/brunch.jpg`, caption: "Brunch by the window", w: 1600, h: 562 },
  { img: `${BASE}/img/barista.jpg`, caption: "From the counter — iced latte & salmon toast", w: 1088, h: 1440 },
  { img: `${BASE}/img/latte.jpg`, caption: "The famous crown-croissant latte", w: 1086, h: 1448 },
  { img: `${BASE}/img/latte2.jpg`, caption: "Lotus · Nutella · Pistachio", w: 1086, h: 1448 },
  { img: `${BASE}/img/cake.jpg`, caption: "Cake of the day, roses included", w: 1320, h: 1385 },
  { img: `${BASE}/img/hotlatte.jpg`, caption: "Latte art & berries", w: 1242, h: 1303 },
];

export default function Gallery() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    const measure = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
      const track = trackRef.current;
      if (!track) return;
      // distance the track must travel so its right edge meets the viewport
      const over = Math.max(0, track.scrollWidth - window.innerWidth + 24);
      setMaxX(over);
    };
    measure();
    // re-measure once fonts/images settle
    const t = window.setTimeout(measure, 800);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  if (isMobile) {
    return (
      <section className="gallery-wrap gallery-mobile" id="gallery" ref={wrapRef}>
        <div className="section">
          <p className="eyebrow">The gallery</p>
          <h2 className="section-title">
            Made to be <span className="petal-word">photographed</span>
          </h2>
          <div className="gallery-mobile-grid">
            {SHOTS.map((s) => (
              <figure className="gallery-card" key={s.caption}>
                <img src={s.img} alt={s.caption} loading="lazy" style={{ aspectRatio: `${s.w} / ${s.h}` }} />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <GalleryEnd />
        </div>
      </section>
    );
  }

  return (
    <section
      className="gallery-wrap"
      id="gallery"
      ref={wrapRef}
      style={{ height: maxX > 0 ? `calc(100svh + ${Math.round(maxX * 0.85)}px)` : "220vh" }}
    >
      <div className="gallery-sticky">
        <div className="gallery-head-abs">
          <p className="eyebrow">The gallery</p>
        </div>
        <motion.div className="gallery-track" style={{ x }} ref={trackRef}>
          <div className="gallery-intro-card">
            <h2 className="section-title">
              Made to be <span className="petal-word">photographed</span>
            </h2>
            <p>
              Swing seats, walls of blooms, latte art and stacks of books — every corner of
              Atiya is a postcard waiting to happen. Scroll on.
            </p>
            <p className="gallery-credit">
              Photography from the real Atiya — <strong>@atiyacoffee</strong> & visitors on Instagram
            </p>
          </div>

          {SHOTS.map((s) => (
            <figure className="gallery-card" key={s.caption}>
              <img
                src={s.img}
                alt={s.caption}
                loading="lazy"
                style={{ aspectRatio: `${s.w} / ${s.h}` }}
              />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}

          <div className="gallery-end-card" data-hover>
            your photo here —<br />tag <strong>@atiyacoffee</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function GalleryEnd() {
  return (
    <div className="gallery-end-card gallery-end-inline" data-hover>
      your photo here —<br />tag <strong>@atiyacoffee</strong>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { BASE } from "../lib/base";
import { SITE, waLink } from "../lib/site";

/**
 * Real photos from Atiya Coffee's public Instagram (@atiyacoffee) and
 * visitor @my_tangier_. w/h are the processed file dimensions — they keep
 * the track width correct before images finish loading, so the scroll
 * distance never drifts. Every photo opens in a fullscreen lightbox.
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
  const [lightbox, setLightbox] = useState<number | null>(null);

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

  // ——— lightbox behaviour ——————————————————————————————————
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) => (cur === null ? cur : (cur + dir + SHOTS.length) % SHOTS.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  const { scrollYProgress } = useScroll({ target: wrapRef });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  const shotsMarkup = (onOpen: (i: number) => void) =>
    SHOTS.map((s, i) => (
      <figure
        className="gallery-card"
        key={s.caption}
        onClick={() => onOpen(i)}
        data-hover
        style={{ cursor: "zoom-in" }}
      >
        <img
          src={s.img}
          alt={s.caption}
          loading="lazy"
          decoding="async"
          style={{ aspectRatio: `${s.w} / ${s.h}` }}
        />
        <figcaption>
          {s.caption}
          <span className="gallery-zoom" aria-hidden>⤢</span>
        </figcaption>
      </figure>
    ));

  if (isMobile) {
    return (
      <section className="gallery-wrap gallery-mobile" id="gallery" ref={wrapRef}>
        <div className="section">
          <p className="eyebrow">04 — The gallery</p>
          <h2 className="section-title">
            Made to be <span className="petal-word">photographed</span>
          </h2>
          <p className="gallery-credit">
            Real photos from the café — tag {SITE.socials.instagramHandle} and
            yours could be here.
          </p>
          <div className="insta-actions gallery-follow">
            <a
              className="btn btn-primary"
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow {SITE.socials.instagramHandle}
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
                <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="17" cy="7" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              className="btn btn-ghost"
              href={SITE.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
            <a
              className="btn btn-ghost"
              href={waLink("Hello Atiya!")}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
          <div className="gallery-mobile-grid">{shotsMarkup(setLightbox)}</div>
          <GalleryEnd />
        </div>
        <Lightbox index={lightbox} onClose={close} onStep={step} />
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
          <p className="eyebrow">04 — The gallery</p>
        </div>
        <motion.div className="gallery-track" style={{ x }} ref={trackRef}>
          <div className="gallery-intro-card">
            <h2 className="section-title">
              Made to be <span className="petal-word">photographed</span>
            </h2>
            <p>
              Real photos of the café — swing seats, walls of blooms, latte art and
              stacks of books. Tap any photo to view it full-screen.
            </p>
            <p className="gallery-credit">
              Photography from the real Atiya — <strong>@atiyacoffee</strong> & visitors on Instagram
            </p>
            <div className="insta-actions gallery-follow">
              <a
                className="btn btn-primary"
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow {SITE.socials.instagramHandle}
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
                  <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17" cy="7" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                className="btn btn-ghost"
                href={SITE.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </div>
          </div>

          {shotsMarkup(setLightbox)}

          <div className="gallery-end-card" data-hover>
            your photo here —<br />tag <strong>@atiyacoffee</strong>
          </div>
        </motion.div>
      </div>
      <Lightbox index={lightbox} onClose={close} onStep={step} />
    </section>
  );
}

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number | null;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const open = index !== null;
  const shot = open ? SHOTS[index] : null;
  return (
    <AnimatePresence>
      {open && shot && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={shot.caption}
        >
          <button className="lb-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <button
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <motion.figure
            key={index}
            className="lb-figure"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={shot.img} alt={shot.caption} decoding="async" />
            <figcaption>
              <span>{shot.caption}</span>
              <small>
                {(index ?? 0) + 1} / {SHOTS.length}
              </small>
            </figcaption>
          </motion.figure>
          <button
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GalleryEnd() {
  return (
    <div className="gallery-end-card gallery-end-inline" data-hover>
      your photo here —<br />tag <strong>@atiyacoffee</strong>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight Canvas2D reimplementation of the original three.js petal scene:
 * the same flat petal silhouettes drifting down with a gentle sway, a few
 * slower coffee beans, and a subtle pointer parallax — without shipping
 * three.js / @react-three/fiber / drei to the browser (~700 KB of async JS
 * saved on the live site).
 *
 * Perf notes: pauses when the hero is off-screen or the tab is hidden, and
 * renders a single static frame under prefers-reduced-motion.
 */

const PETAL_COLORS = ["#f2c4c5", "#e7b0b6", "#f6d9d5", "#e6c8a8", "#dcc0e2"];
const BEAN_COLOR = "#4a2f1c";

type Drifter = {
  x: number;        // 0..1 across the width
  y: number;        // 0..1 down the height (wraps)
  speed: number;    // screen-heights per second
  swayAmp: number;  // fraction of width
  swayFreq: number; // radians per second
  phase: number;
  rot: number;
  rotSpeed: number; // radians per second
  scale: number;    // petal: px factor · bean: rx in px
  color: string;
  depth: number;    // 0..1 — drives the parallax offset
};

function makePetals(count: number): Drifter[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.04 + Math.random() * 0.06,
    swayAmp: 0.02 + Math.random() * 0.05,
    swayFreq: 0.35 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 1.4,
    scale: 14 + Math.random() * 26,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    depth: 0.3 + Math.random() * 0.7,
  }));
}

function makeBeans(count: number): Drifter[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.02 + Math.random() * 0.025,
    swayAmp: 0.01 + Math.random() * 0.03,
    swayFreq: 0.3 + Math.random() * 0.4,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.6,
    scale: 4 + Math.random() * 5,
    color: BEAN_COLOR,
    depth: 0.3 + Math.random() * 0.7,
  }));
}

/** Petal silhouette — the same bezier shape the 3D version extruded. */
function petalPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0.28 * s, 0.17 * s, 0.34 * s, 0.69 * s, 0, s);
  ctx.bezierCurveTo(-0.34 * s, 0.69 * s, -0.28 * s, 0.17 * s, 0, 0);
  ctx.closePath();
}

export default function PetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // phones get a lighter scene — same atmosphere, less GPU work
    const small = window.innerWidth < 768;
    const petals = makePetals(small ? 26 : 64);
    const beans = makeBeans(small ? 6 : 10);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let onScreen = true;
    let tabVisible = !document.hidden;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const draw = (t: number, parX: number, parY: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const paint = (p: Drifter, isBean: boolean) => {
        const y = ((p.y + t * p.speed) % 1 + 1) % 1;
        const x =
          (p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp) % 1;
        const px = x * w + parX * p.depth * 26;
        const py = y * h + parY * p.depth * 14;
        const rot = p.rot + t * p.rotSpeed;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.globalAlpha = isBean ? 0.9 : 0.85;
        if (isBean) {
          ctx.scale(1, 0.62);
          ctx.beginPath();
          ctx.arc(0, 0, p.scale, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          // centre crease, like a real bean
          ctx.globalAlpha = 0.5;
          ctx.strokeStyle = "#2a1b12";
          ctx.lineWidth = Math.max(1, p.scale * 0.16);
          ctx.beginPath();
          ctx.moveTo(-p.scale * 0.7, 0);
          ctx.quadraticCurveTo(0, p.scale * 0.28, p.scale * 0.7, 0);
          ctx.stroke();
        } else {
          petalPath(ctx, p.scale);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
        ctx.restore();
      };

      // petals behind beans, like the original scene
      petals.forEach((p) => paint(p, false));
      beans.forEach((p) => paint(p, true));
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!onScreen || !tabVisible) return;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      draw(now / 1000, pointer.x, pointer.y);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };
    const onVis = () => { tabVisible = !document.hidden; };

    resize();
    if (reduced) {
      // one calm, static frame — no animation at all
      draw(0, 0, 0);
      return;
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000, pointer.x, pointer.y);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => { onScreen = entry.isIntersecting; },
      { threshold: 0 }
    );
    io.observe(canvas);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} className="petals-canvas" aria-hidden />;
}

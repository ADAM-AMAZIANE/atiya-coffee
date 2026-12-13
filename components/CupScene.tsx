"use client";

/**
 * Illustrated latte cup — replaces the old three.js canvas with a hand-drawn
 * SVG that matches Atiya's illustrated brand style (cream ceramic, caramel
 * latte, gold rim, orbiting petals, rising steam). All animation is CSS
 * (`cup-float`, `cup-orbit`, `steam-wisp` in globals.css), so it costs almost
 * nothing and respects prefers-reduced-motion via the global media query.
 */

const ORBIT_PETALS = Array.from({ length: 7 }, (_, i) => {
  const angle = (i / 7) * Math.PI * 2;
  const r = 84;
  return {
    x: 110 + Math.cos(angle) * r,
    y: 105 + Math.sin(angle) * r,
    rot: i * 43,
    fill: i % 2 ? "#e7b0b6" : "#f2c4c5",
  };
});

export default function CupScene() {
  return (
    <svg
      viewBox="0 0 220 220"
      className="cup-svg"
      role="img"
      aria-label="A latte cup with rising steam, surrounded by drifting rose petals"
    >
      {/* orbiting petal ring — spins behind the cup */}
      <g className="cup-orbit">
        {ORBIT_PETALS.map((p, i) => (
          <path
            key={i}
            d="M0 0 C6 4, 8 14, 0 24 C-8 14, -6 4, 0 0 Z"
            fill={p.fill}
            opacity={0.8}
            transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot}) scale(1.15)`}
          />
        ))}
      </g>

      {/* the cup itself — gentle float */}
      <g className="cup-float">
        {/* saucer */}
        <ellipse cx="110" cy="178" rx="66" ry="13" fill="#f7f1e6" stroke="rgba(42,27,18,0.10)" strokeWidth="1" />
        <ellipse cx="110" cy="176.5" rx="44" ry="8" fill="#efe6d6" />

        {/* handle (two strokes: soft outline + cream body) */}
        <path
          d="M145 118 C167 114, 168 142, 144 139"
          fill="none"
          stroke="rgba(42,27,18,0.10)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M145 118 C167 114, 168 142, 144 139"
          fill="none"
          stroke="#fbf7ee"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* cup body */}
        <path
          d="M74 106 C74 150, 88 168, 110 168 C132 168, 146 150, 146 106 Z"
          fill="#fbf7ee"
          stroke="rgba(42,27,18,0.08)"
          strokeWidth="1"
        />
        {/* subtle inner shading on the body */}
        <path
          d="M132 112 C131 144, 122 160, 110 163 C124 162, 138 148, 139 112 Z"
          fill="rgba(176,125,79,0.16)"
        />

        {/* latte surface + rim */}
        <ellipse cx="110" cy="106" rx="36" ry="11" fill="#c08a55" />
        <path
          d="M110 101 c-2.5 -4 -8 -3 -8 0.8 c0 3 5 5.6 8 8 c3 -2.4 8 -5 8 -8 c0 -3.8 -5.5 -4.8 -8 -0.8 Z"
          fill="#f4e3cf"
          opacity="0.92"
        />
        <ellipse cx="110" cy="106" rx="36" ry="11" fill="none" stroke="#e9ddc8" strokeWidth="2" />
        {/* gold accent line under the rim */}
        <path d="M78 118 C90 126, 130 126, 142 118" fill="none" stroke="rgba(201,162,107,0.5)" strokeWidth="1.2" />

        {/* steam — three wisps */}
        <g className="cup-steam">
          <path className="steam-wisp w1" d="M97 90 C93 82, 101 76, 97 68 C94 62, 99 57, 97 50" />
          <path className="steam-wisp w2" d="M111 88 C107 80, 115 74, 111 66 C108 60, 113 55, 111 48" />
          <path className="steam-wisp w3" d="M125 90 C121 82, 129 76, 125 68 C122 62, 127 57, 125 50" />
        </g>
      </g>
    </svg>
  );
}

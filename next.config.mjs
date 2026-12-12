/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static export — the site has no server features (no API routes / SSR),
  // so `next build` produces a portable `out/` folder deployable on any static host
  // (Vercel, GitHub Pages, Netlify, ZCode Sites…).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;

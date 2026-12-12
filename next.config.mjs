/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Fully static export — the site has no server features (no API routes / SSR),
  // so `next build` produces a portable `out/` folder deployable on any static host
  // (Vercel, GitHub Pages, Netlify, ZCode Sites…).
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages serves project sites at https://<user>.github.io/<repo>/.
  // The deploy workflow (`.github/workflows/deploy.yml`) sets
  // NEXT_PUBLIC_BASE_PATH=/atiya-coffee so all assets resolve under the subpath.
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;

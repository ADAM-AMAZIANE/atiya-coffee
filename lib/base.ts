// Base path for subpath hosting — GitHub Pages serves project sites under
// /<repo-name>/, e.g. https://adam-amaziane.github.io/atiya-coffee/.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/atiya-coffee at build time.
// Empty by default, so root-domain hosts (Vercel, ZCode Sites, npm run dev)
// need no configuration at all.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

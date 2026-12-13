#!/usr/bin/env node
// Downloads the latin variable woff2 fonts into app/fonts/ so that `next build`
// never talks to fonts.googleapis.com — Google rate-limits CI runner IPs, which
// fails the build (seen on GitHub Actions: build step exiting 1 within ~15s).
// The files come from the Fontsource packages via jsDelivr and are
// byte-identical to what the Google Fonts API serves for the latin subset.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";

const VERSION = "5.3.1";
const FILES = [
  ["@fontsource-variable/playfair-display", "playfair-display-latin-normal-var.woff2", "playfair-display-latin-wght-normal.woff2"],
  ["@fontsource-variable/playfair-display", "playfair-display-latin-italic-var.woff2", "playfair-display-latin-wght-italic.woff2"],
  ["@fontsource-variable/jost", "jost-latin-normal-var.woff2", "jost-latin-wght-normal.woff2"],
  ["@fontsource-variable/jost", "jost-latin-italic-var.woff2", "jost-latin-wght-italic.woff2"],
];

mkdirSync("app/fonts", { recursive: true });

for (const [pkg, out, file] of FILES) {
  const dest = `app/fonts/${out}`;
  if (existsSync(dest)) {
    console.log(`${dest} already present — skipping`);
    continue;
  }
  const url = `https://cdn.jsdelivr.net/npm/${pkg}@${VERSION}/files/${file}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.subarray(0, 4).toString() !== "wOF2") throw new Error(`${url} did not return woff2`);
  writeFileSync(dest, buf);
  console.log(`${dest}: ${buf.length} bytes`);
}

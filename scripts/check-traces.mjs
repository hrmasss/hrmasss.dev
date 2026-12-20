// Fails the build if the output carries any trace of the original design's author or its
// leftovers. The one allowed mention is the credit line in the footer.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const ALLOWED = "Design based on Aditya Ojha's portfolio";
const BANNED = [
  /aditya/i, // his name anywhere except the credit line
  /\bojha\b/i,
  /adityakodez/i,
  /akoder/i,
  /trazo/i,
  /posthog/i,
  /vercel/i, // @vercel/analytics and friends
  /discord/i,
  /sponsor/i,
  /polar\.sh|lemonsqueezy|stripe|buymeacoffee|ko-fi/i,
  /\/api\//, // no API routes in a static site
  /clone it,?\s*make it yours/i,
  /G-[A-Z0-9]{8,}|UA-\d{4,}-\d/, // analytics ids
];
const TEXT = /\.(html|xml|txt|js|mjs|css|json|svg|webmanifest)$/i;

const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
};
walk(DIST);

const hits = [];
for (const file of files) {
  const rel = relative(DIST, file);
  for (const re of BANNED) if (re.test(rel)) hits.push(`${rel}: file name matches ${re}`);
  if (!TEXT.test(file)) continue;
  const text = readFileSync(file, "utf8").split(ALLOWED).join("");
  for (const re of BANNED) {
    const m = text.match(re);
    if (m) {
      const i = m.index ?? 0;
      hits.push(`${rel}: ${re} near "${text.slice(Math.max(0, i - 40), i + 40).replace(/\s+/g, " ")}"`);
    }
  }
}

if (hits.length) {
  console.error(`trace check failed, ${hits.length} hit(s):\n` + hits.join("\n"));
  process.exit(1);
}
console.log(`trace check passed: ${files.length} files clean`);

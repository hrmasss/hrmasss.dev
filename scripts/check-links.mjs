// Checks every internal link and asset reference in the built HTML resolves to a file in dist,
// or to a rule in dist/_redirects. External links are not fetched.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const redirects = existsSync(join(DIST, "_redirects"))
  ? readFileSync(join(DIST, "_redirects"), "utf8").split("\n").filter(Boolean).map((l) => l.split(/\s+/)[0])
  : [];
const redirected = (path) =>
  redirects.some((r) => (r.endsWith("/*") ? path.startsWith(r.slice(0, -1)) : r === path));

const html = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) html.push(p);
  }
};
walk(DIST);

const resolves = (path) => {
  if (redirected(path)) return true;
  const clean = decodeURIComponent(path.split(/[?#]/)[0]);
  const p = join(DIST, clean);
  return (
    (existsSync(p) && statSync(p).isFile()) ||
    existsSync(join(p, "index.html")) ||
    existsSync(`${p.replace(/\/$/, "")}.html`)
  );
};

const bad = [];
let checked = 0;
for (const file of html) {
  const text = readFileSync(file, "utf8");
  const ids = new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    checked++;
    if (url.startsWith("#")) {
      if (url.length > 1 && !ids.has(url.slice(1))) bad.push(`${relative(DIST, file)}: missing anchor ${url}`);
      continue;
    }
    const [path, hash] = url.split("#");
    if (path.startsWith("/") && !resolves(path)) bad.push(`${relative(DIST, file)}: ${url}`);
    if (path === "/" && hash) {
      const home = readFileSync(join(DIST, "index.html"), "utf8");
      if (!home.includes(`id="${hash}"`)) bad.push(`${relative(DIST, file)}: missing anchor ${url}`);
    }
  }
}

if (bad.length) {
  console.error(`link check failed, ${bad.length} broken:\n` + bad.join("\n"));
  process.exit(1);
}
console.log(`link check passed: ${checked} internal links in ${html.length} pages`);

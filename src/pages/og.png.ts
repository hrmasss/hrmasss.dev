// Open Graph card, rendered once at build time with sharp (already Astro's image dependency).
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site, hero } from "../data/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/favicon.svg"), "utf8");
  const logoInner = logo.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const avatar = (await readFile(join(process.cwd(), "public/images/avatar.jpg"))).toString("base64");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#d4d4d4"/></pattern>
    <clipPath id="av"><rect x="96" y="96" width="112" height="112" rx="18"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="1200" height="630" fill="url(#dots)" opacity="0.6"/>
  <rect x="64" y="64" width="1072" height="502" rx="28" fill="#ffffff" stroke="#e5e5e5" stroke-width="2"/>
  <image x="96" y="96" width="112" height="112" clip-path="url(#av)" xlink:href="data:image/jpeg;base64,${avatar}" style="filter:grayscale(1)"/>
  <g transform="translate(1000 96) scale(2.6)" shape-rendering="crispEdges">${logoInner}</g>
  <text x="96" y="330" font-family="DejaVu Serif, Georgia, serif" font-style="italic" font-size="84" fill="#171717">${esc(site.name)}</text>
  <text x="96" y="410" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="40" fill="#171717">${esc(hero.headline.join(" "))}</text>
  <text x="96" y="500" font-family="DejaVu Sans Mono, monospace" font-size="26" fill="#737373">hrmasss.dev · ${esc(site.location)}</text>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}

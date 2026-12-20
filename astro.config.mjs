// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync, copyFileSync, writeFileSync } from "node:fs";

/** @param {string} dir */
const contentEntries = (dir) =>
  readdirSync(new URL(`./src/content/${dir}/`, import.meta.url)).filter((f) => /\.mdx?$/.test(f));

// Old URLs from the previous site. Blog and work redirect home only while those collections are empty.
function oldUrls() {
  return {
    name: "old-urls",
    hooks: {
      "astro:build:done": (/** @type {{ dir: URL }} */ { dir }) => {
        const lines = ["/resume /resume/hojayfa-resume.pdf 302", "/uses / 301", "/uses/ / 301"];
        if (contentEntries("blog").length === 0) lines.push("/blog / 301", "/blog/ / 301", "/blog/* / 301");
        if (contentEntries("work").length === 0) lines.push("/work / 301", "/work/ / 301", "/work/* / 301");
        writeFileSync(new URL("_redirects", dir), lines.join("\n") + "\n");
        // The old site served /sitemap.xml; keep that path alongside the integration's index.
        copyFileSync(new URL("sitemap-index.xml", dir), new URL("sitemap.xml", dir));
      },
    },
  };
}

export default defineConfig({
  site: "https://hrmasss.dev",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes("/404") }), oldUrls()],
  vite: { plugins: [tailwindcss()] },
});

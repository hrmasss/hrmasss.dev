import { getCollection } from "astro:content";
import { site, hero, work, contributed, openSource, experience } from "../data/site";

export async function GET() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${hero.headline.join(" ")} ${hero.description}`,
    "",
    "## Work",
    ...work.flatMap((g) => g.items.map((i) => `- ${i.title} (${g.year}): ${i.summary}${i.href ? ` (${i.href})` : ""}`)),
    "",
    "## Contributed to",
    ...contributed.map((p) => `- [${p.title}](${p.href}): ${p.description}`),
    "",
    "## Experience",
    ...experience.map((e) => `- ${e.company}: ${e.role}, ${e.years}`),
    "",
    "## Open source",
    ...openSource.map((p) => `- [${p.title}](${p.href}): ${p.description}`),
    "",
    "## Links",
    `- [Resume](${site.url}${site.resumeFile})`,
    `- [GitHub](https://github.com/${site.github})`,
    `- [LinkedIn](https://www.linkedin.com/in/${site.linkedin})`,
    `- Email: ${site.email}`,
  ];
  if (posts.length) {
    lines.push("", "## Writing", ...posts.map((p) => `- [${p.data.title}](${site.url}/blog/${p.id}/): ${p.data.description}`));
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

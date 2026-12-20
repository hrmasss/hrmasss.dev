# hrmasss.dev

Personal site of Hojayfa Rahman. Astro, static output, served by Cloudflare Workers static assets.

## Develop

```sh
pnpm install
GH_TOKEN=$(gh auth token) pnpm dev   # the token only feeds the contributions graph
pnpm build                           # astro build, then the trace check and the link check
pnpm check                           # astro check
pnpm preview                         # wrangler dev over ./dist, with _redirects and the 404 page
```

## Content

- Copy for the home page lives in `src/data/site.ts`.
- Posts go in `src/content/blog`, case studies in `src/content/work`, as `.md` or `.mdx`. Front matter is
  schema-checked in `src/content.config.ts`; a missing field fails the build.
- Both are empty for now. While a collection is empty, the build writes redirects from its old URLs to `/`,
  and the home page hides the Writing section. Adding the first post removes those redirects; pages for
  `/blog/[slug]` and `/work/[slug]` still need writing then.
- `/resume` redirects to `public/resume/hojayfa-resume.pdf`.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`):

| When | What |
|---|---|
| push to `main` | build, then `wrangler deploy` to `hrmasss-dev.hojayfarahman.workers.dev` |
| push to any other branch | build, then `wrangler versions upload --preview-alias <branch>` for a preview URL |
| daily, 03:00 UTC | rebuild and deploy `main`, so the contributions graph stays fresh |

Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## Credit

Design based on Aditya Ojha's portfolio, used under the MIT licence (see `LICENSE`). The text effect,
contributions graph, theme toggle, canvas scenes and stylesheets in `src/components/islands` and
`src/styles/modules` come from it, trimmed to what this page uses.

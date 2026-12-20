import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Both start empty. A post or case study with a missing or wrong field fails the build.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    year: z.number().int(),
    role: z.string().min(1),
    team: z.string().optional(),
    dates: z.string().min(1),
    status: z.enum(["live", "shipped", "paused", "archived"]),
    outcome: z.string().min(1),
    repo: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, work };

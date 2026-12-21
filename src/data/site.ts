// Everything the home page says. Plain facts only.

export const site = {
  name: "Hojayfa Rahman",
  firstName: "Hojayfa",
  url: "https://hrmasss.dev",
  title: "Hojayfa Rahman",
  description:
    "Hojayfa Rahman, software engineer in Dhaka. AI products, full stack: privacy-first agents, applied ML, cost and infrastructure.",
  location: "Dhaka, Bangladesh",
  email: "hi@hrmasss.dev",
  github: "hrmasss",
  linkedin: "hrmasss",
  resume: "/resume",
  resumeFile: "/resume/hojayfa-resume.pdf",
};

export const hero = {
  // Two halves so each stays on one line; the sticker sits after the first.
  headline: ["I build AI products", "and the backends under them."],
  description:
    "Recently: a privacy-first AI concierge for ultra-high-net-worth travellers, crop disease detection for farmers, and the cost and infrastructure behind a multi-model AI chat platform.",
};

// One list by year. `at` is where it was built; `href` only where a live site or public repo exists.
export type WorkItem = { title: string; at: string; summary: string; href?: string };

export const work: { year: string; items: WorkItem[] }[] = [
  {
    year: "2026",
    items: [
      { title: "AUREV", at: "SubscriptionPro", summary: "Private AI travel concierge for UHNW clients", href: "https://aurev.ai/" },
      { title: "Soluta", at: "SubscriptionPro", summary: "Agri-fintech: livestock, crop disease, weather", href: "https://soluta.co/" },
      { title: "Alveta", at: "SubscriptionPro", summary: "AI chat platform: workspaces, cost control", href: "https://alveta.ai/" },
      { title: "Oppora AI", at: "SoftStandard", summary: "Email verification, 27 min queue to 4", href: "https://oppora.ai/" },
      { title: "Sailor Search", at: "Hours Media", summary: "Search API for agents and RAG", href: "https://sailorsearch.dev/" },
      { title: "Heimdall", at: "Hours Media", summary: "Social media automation backend", href: "https://github.com/hrmasss/heimdall" },
    ],
  },
  {
    year: "2025",
    items: [
      { title: "Oppora Marketing", at: "SoftStandard", summary: "R&D lead for an AI marketing product" },
      { title: "ProTrac", at: "Humana", summary: "Live tracking on 17 garment production lines" },
      { title: "TrueSpec", at: "Humana", summary: "Order intelligence for raw materials" },
    ],
  },
];

export const openSource = [
  {
    title: "Animative",
    description: "Character-hosted explainer videos, made with Claude Code.",
    href: "https://github.com/hrmasss/animative",
    sticker: "code-block",
    isNew: true,
  },
  {
    title: "Antigravity Swap",
    description: "Multi-account switcher for the Antigravity CLI, with quota-aware failover.",
    href: "https://github.com/hrmasss/antigravity-swap",
    sticker: "press-button",
    isNew: true,
  },
  {
    title: "Fleet",
    description: "A dispatch queue for coding agents. Keeps every runner busy and checks that finished work actually shipped.",
    href: "https://github.com/hrmasss/fleet",
    sticker: "usage",
  },
  {
    title: "BracketKit",
    description: "A pure-CSS React tournament bracket that renders right in Safari.",
    href: "https://hrmasss.github.io/bracketkit/",
    sticker: "bookshelf",
  },
];

export const about = [
  {
    lead: "I build AI products, full stack",
    illustration: "engine",
    body: "from the data model and APIs to the agents and the tools on top.",
  },
  {
    lead: "I own what keeps it running",
    illustration: "stack",
    body: "releases, CI, backups and monitoring on AWS, and the model bill.",
  },
  {
    lead: "Lately: privacy and cost",
    illustration: "spark",
    body: "keeping private clients' personal data away from language models, and cutting what a chat platform spends on models and documents.",
  },
];

// One line, easy to drop: delete this and the About list loses its last item.
export const forwardDeployed = {
  lead: "Most of my work has been",
  term: "forward-deployed",
  body: "built next to the people who use it, from factory supervisors to travel advisors.",
};

export const experience = [
  { company: "SubscriptionPro", role: "Senior Full Stack Developer", years: "2026-now" },
  { company: "SoftStandard Solutions", role: "Software Engineer", years: "2025-26" },
  { company: "Humana Apparels", role: "Programmer", years: "2024-25" },
  { company: "Hours Media", role: "Co-founder, part-time", years: "2023-now" },
];

export const footer = {
  quote: "Simplicity is prerequisite for reliability.",
  quoteBy: "Edsger W. Dijkstra",
  presenceTitle: "Hojayfa Rahman",
  presenceLine: "Full stack and AI products.",
};

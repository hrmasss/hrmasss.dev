// Everything the home page says. Plain facts only.

export const site = {
  name: "Hojayfa Rahman",
  firstName: "Hojayfa",
  url: "https://hrmasss.dev",
  title: "Hojayfa Rahman",
  description:
    "Hojayfa Rahman, software engineer in Dhaka. Backends, data pipelines and AI agents, plus the tools people use to run them.",
  location: "Dhaka, Bangladesh",
  email: "hi@hrmasss.dev",
  github: "hrmasss",
  linkedin: "hrmasss",
  resume: "/resume",
  resumeFile: "/resume/hojayfa-resume.pdf",
};

export const hero = {
  // Two halves so each stays on one line; the sticker sits after the first.
  headline: ["I build backends", "and AI systems."],
  description:
    "APIs, data pipelines and agent workflows, plus the screens people use to run them. Nearly three years in production, from a garment factory floor to B2B sales data.",
};

export type WorkItem = { title: string; summary: string; href?: string };

export const work: { year: string; items: WorkItem[] }[] = [
  {
    year: "2026",
    items: [
      { title: "Oppora AI", summary: "Lead and email data pipelines" },
      { title: "Sailor Search", summary: "Search API for agents and RAG" },
      {
        title: "Heimdall",
        summary: "Social media automation backend",
        href: "https://github.com/hrmasss/heimdall",
      },
    ],
  },
  {
    year: "2025",
    items: [
      { title: "ProTrac", summary: "Live tracking for garment factories" },
      { title: "TrueSpec", summary: "Order intelligence for raw materials" },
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
    title: "Jelly Lab",
    description: "A soft body sandbox. Drop jellies on a plate and squish them.",
    href: "https://hrmasss.github.io/jelly-lab/",
    sticker: "usage",
  },
  {
    title: "BracketKit",
    description: "A pure-CSS React tournament bracket that renders right in Safari.",
    href: "https://hrmasss.github.io/bracketkit/",
    sticker: "bookshelf",
  },
];

// Products I worked on inside other teams. Links go to the products, not to code.
export const contributed = [
  {
    title: "AUREV",
    description:
      "Privacy layer for ultra-high-net-worth clients: personal data becomes tokens before any model or tool sees it, released on a need-to-know basis. Plus a bespoke AI service that remembers each client's profile, preferences and habits.",
    href: "https://aurev.ai/",
    sticker: "/images/stickers/earth.svg",
  },
  {
    title: "Soluta",
    description:
      "Agri-fintech platform. My part: the cattle farming module, and the ML and AI work on crop disease detection and weather-based advice for farmers.",
    href: "https://soluta.co/",
    sticker: "/images/stickers/flower-yellow.svg",
  },
  {
    title: "Alveta",
    description: "Multi-model AI chat platform: chat with models from several providers in one place. I work on it now.",
    href: "https://alveta.ai/",
    sticker: "/images/stickers/crt-monitor.svg",
  },
];

export const about = [
  {
    lead: "I'm Hojayfa. I build backends and AI systems",
    illustration: "engine",
    body: "from the data model and APIs to the agents and the tools on top.",
  },
  {
    lead: "I usually own the whole thing",
    illustration: "stack",
    body: "from the database and services to the interface and the servers it runs on.",
  },
  {
    lead: "I have built for a garment factory floor",
    illustration: "spark",
    body: "and for a B2B sales platform, where I replaced paid data vendors with our own pipelines.",
  },
];

// One line, easy to drop: delete this and the About list loses its last item.
export const forwardDeployed = {
  lead: "Most of my work has been",
  term: "forward-deployed",
  body: "built next to the people who use it, on the factory floor and beside the CEO whose project it was.",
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
  presenceLine: "Backend, AI systems, full-stack.",
};

import { resolveTech, type TechStackItem } from "@/config/site";

/**
 * Homepage content. The page follows marclou.com's personal-dashboard format:
 * a sticky identity column and a stack of product, experience and stack cards.
 *
 * Every number here must stay literally true. Update ESIGNA.revenue as it grows.
 */

export const HOME_INTRO = {
  hook: "I build products, and AI agents write most of the code.",
  openTo: "Open to full-time roles, contract work, or building something with a founder.",
} as const;

export const ESIGNA = {
  name: "esigna",
  url: "https://esigna.app/?ref=luisrodge.com",
  icon: "/projects/esigna-icon.png",
  screenshot: "/projects/esigna-editor.webp",
  screenshotWidth: 1976,
  screenshotHeight: 1073,
  screenshotAlt:
    "The esigna editor: details on the left, a signature with a round LR seal in the middle, and size, font and colour settings on the right",
  revenue: "$1,000+",
  revenueLabel: "in gross revenue",
  // First commit 2026-06-13. Same slot and format as a role's dates.
  dates: "2026–now",
  usage: "used every day",
  description:
    "Pick a template, fill in your details, and paste the signature into Gmail, Outlook, or Apple Mail. Works inside ChatGPT too. I built it and run it by myself.",
  /**
   * Mirrors the "used by" row on esigna's landing page (src/components/marketing/v2/used-by.tsx).
   * Counted from saved signatures with an email or website at that company: 982 on 2026-10-29,
   * kept as a floor. Say "used by people at", never "trusted by": one person isn't the company choosing it.
   * `aspect` is each SVG's viewBox; `height` (px) balances the marks by eye.
   */
  usedBy: {
    count: "900+",
    companies: [
      { name: "AstraZeneca", file: "astrazeneca", aspect: 295.69 / 39.8, height: 14 },
      { name: "SAP", file: "sap", aspect: 24 / 11.87, height: 18 },
      { name: "Allianz", file: "allianz", aspect: 399.76 / 99.15, height: 17 },
      { name: "AXA", file: "axa", aspect: 1, height: 24 },
      { name: "CANAL+", file: "canal", aspect: 285.03 / 52.14, height: 14 },
      { name: "Québecor", file: "quebecor", aspect: 381 / 125.31, height: 23 },
      { name: "Orange", file: "orange", aspect: 1, height: 24 },
      { name: "Air Algérie", file: "air-algerie", aspect: 269.87 / 48, height: 16 },
    ],
  },
} as const;

export type TechGroup = { label: string; tech: TechStackItem[] };

/**
 * Highlighted on its own: the agentic workflow, then concrete AI shipped to
 * users. Every "shipped" line is verified against the esigna codebase.
 */
export const AI_SECTION = {
  // esigna's commit count is from its git history (1,348 on 2026-11-22). Keep it a floor ("1,300+") so it never overstates.
  intro: "I haven't written code by hand in months. I figure out what to build and write the spec, then Claude Code and Codex do the coding and the code review. esigna has 1,300+ commits since June, and I'm the only person working on it.",
  workflow: { label: "Workflow", tech: resolveTech("Claude Code", "Codex", "herdr") },
  split: [
    { label: "Agents do", items: ["Writing code", "Code review", "Tests", "Refactors", "Customer research"] },
    { label: "I do", items: ["What to build", "The spec", "What ships"] },
  ],
  shipped: {
    label: "Shipped in esigna",
    items: [
      { title: "ChatGPT app", body: "An MCP server with 13 tools. People can make and edit their signature right in ChatGPT." },
      { title: "Agent evals", body: "A test harness that gives a model the same tools ChatGPT gets, then grades the signatures it designs." },
      { title: "Signature import", body: "Paste in your current signature and a model turns it into fields you can edit." },
    ],
  },
  builtWith: { label: "Built with", tech: resolveTech("MCP & ChatGPT Apps", "AI SDK", "OpenAI API") },
} as const;

/** Kept lean on purpose: no CSS frameworks or utility libraries. */
export const STACK_GROUPS: TechGroup[] = [
  { label: "Web", tech: resolveTech("TypeScript", "React", "Next.js", "NestJS", "PostgreSQL") },
  { label: "Mobile", tech: resolveTech("Swift", "React Native", "Expo") },
  {
    label: "Product & infra",
    tech: resolveTech("Supabase", "Convex", "Stripe", "Dodo Payments", "Clerk", "PostHog", "Vercel", "AWS", "Docker"),
  },
];

/** The aside under the Stack rows. Plain on purpose: say it like a person would. */
export const STACK_ASIDE = {
  summary: "Not that it matters much anymore",
  body: [
    "Agents write most of my code now, so I'm not attached to any of this. It's just what I pick when nobody else has an opinion. If your team uses something else, I'll work in that.",
  ],
} as const;

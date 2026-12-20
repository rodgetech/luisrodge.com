import { EXPERIENCE_ROLES } from "@/config/experience";
import {
  resolveTech,
  SITE_PATHS,
  USER,
} from "@/config/site";

/**
 * Content for /hire-a-software-developer-in-belize.
 *
 * Target intent is commercial: someone shopping for contract or MVP help who
 * has typed a Belize-shaped query. The page wins on first-hand facts the
 * ranking incumbents (programmatic directory pages) don't have, so every claim
 * here must stay literally true. Check the time zone copy against current DST
 * rules before editing it.
 */

export const HIRE_PAGE = {
  slug: SITE_PATHS.hire,
  title: "Hire a Software Developer in Belize",
  description:
    "An honest guide to hiring a software developer in Belize. Time zones, language, how contracts work, and what the talent pool actually looks like. Written by a full stack engineer based in Cayo.",
  lead: `I'm ${USER.fullName}, a full stack engineer based in ${USER.addressRegion}, Belize. I build MVPs and ship production software for founders and small teams.`,
  subLead:
    "If you're thinking about hiring in Belize, here's what I'd want to know, including the reasons not to.",
} as const;

/**
 * The belief ladder wants evidence before the ask. Reuses assets the homepage
 * already carries rather than minting new claims.
 */
const BUILDSHIP = EXPERIENCE_ROLES.find((role) => role.id === "buildship")!;

export const HIRE_PROOF = {
  heading: "What I've shipped",
  lead: "I spent two years at BuildShip helping founders get from an idea to a working backend, and I ship my own products on the side.",
  payoutImage: "/projects/first-payout-notification.webp",
  payoutAlt:
    "iPhone notification: Screen Mockups, your payout of USD 127.79 has been initiated",
  payoutCaption: "First payout from a product I built alone.",
  closing:
    "That notification is from Screen Mockups, the first app I built by myself that a stranger paid for.",
  companyLogo: BUILDSHIP.mark.kind === "logo" ? BUILDSHIP.mark.src : "",
  companyName: BUILDSHIP.company,
} as const;

/** Differentiators vs. the LatAm alternatives buyers are usually comparing. */
export const WHY_BELIZE = [
  {
    id: "timezone",
    title: "One clock, all year",
    body: "Belize sits at UTC-6 and does not observe daylight saving time. From roughly November to March that's identical to US Central. The rest of the year it lines up with US Mountain and sits an hour behind Central. Either way, your workday and mine overlap.",
  },
  {
    id: "language",
    title: "English is the official language",
    body: "Belize is the only country in Central America where English is the official language. It's what schools, the government, and businesses run on, so standups, specs, and code review all happen in plain English.",
  },
  {
    id: "overlap",
    title: "Real overlap with US teams",
    body: "A normal workday here covers a normal US workday. Nobody's up at 5am for standup, and you don't wait until tomorrow for an answer.",
  },
  {
    id: "cost",
    title: "Below US rates, in a currency that doesn't move",
    body: "Cost of living here is a fraction of a US metro, and rates reflect that. You get senior work without paying a US senior salary, and without picking the lowest bid off a marketplace. The Belize dollar has also been pegged to the US dollar at two to one since 1976, so a number agreed here doesn't drift with the exchange rate the way one from Mexico City or Buenos Aires can.",
  },
] as const;

/**
 * Answers "is this person a match for my project?" right before the ask.
 * Also the page's only non-geo keyword surface — stack queries carry far more
 * volume than anything Belize-shaped.
 */
export const HIRE_STACK = resolveTech(
  "TypeScript",
  "React",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "AWS",
  "Supabase",
);

/** Kept honest on purpose. This section is why the page deserves to rank. */
export const OTHER_OPTIONS = {
  intro:
    "I'm one person, which makes me right for some work and wrong for other work. If what you need doesn't match what's above, here's where else to look.",
  options: [
    {
      id: "agencies",
      title: "Local agencies and studios",
      body: "If you need a full team, ongoing staffing, or coverage that survives someone taking a holiday, a studio is the better structure. Be careful with the directory listings, though: most of the Belize “top software developers” lists recycle the same handful of names, and several are managed-IT or advertising firms rather than development shops. Idea Lab Studios in Belize City is a long-running digital agency that also builds software; eData, the company behind the NeoPeople HR platform, is the most established software business in the country, though it now focuses on its own product rather than client work.",
    },
    {
      id: "marketplaces",
      title: "Marketplaces",
      body: "Upwork and Freelancer both have Belize-based developers. You'll trade curation for volume and escrow, which is a fair swap for small, well-specified jobs.",
    },
    {
      id: "eor",
      title: "Employer of Record, for full-time hires",
      body: "You can employ someone in Belize without opening an entity here. An EOR handles payroll, contributions, and compliance. That's the standard route when you want headcount rather than a contract.",
    },
  ],
} as const;

/**
 * Deliberately not a fourth item in OTHER_OPTIONS — it isn't another way to
 * hire, it's a caveat about the whole country, and it's the most disarming
 * line on the page. Burying it in a list wasted it.
 */
export const HONEST_CAVEAT = {
  heading: "The catch",
  body: "Belize is a country of roughly 400,000 people. The developer pool is small. If you need several specialists in one niche, you'll have a hard time finding them here, whatever the directory sites say.",
} as const;

export const HIRE_CTA = {
  heading: "Working together",
  body: "Most of my work is one of two things: taking an idea to a launched MVP, or joining a small team whose product is stuck. Web and mobile, frontend and backend.",
  stackNote:
    "Most of what I build runs on this stack, and I've shipped iOS in Swift and SwiftUI too:",
  scopeNote:
    "The quickest way to see if we're a fit is a short call. You don't need a spec ready. Writing it is part of my job.",
} as const;

/**
 * FAQ copy is deliberately declarative and self-contained: these answers are
 * the units an AI Overview or LLM will lift, and they have to survive being
 * quoted without the surrounding page.
 */
export const HIRE_FAQ = [
  {
    question: "What time zone is Belize in?",
    answer:
      "Belize is UTC-6 all year and does not observe daylight saving time. That matches US Central Time during the US winter and US Mountain Time during the US summer, so a Belize-based developer overlaps a full US workday in either season.",
  },
  {
    question: "Do software developers in Belize speak English?",
    answer:
      "Yes. English is the official language of Belize, the only country in Central America where that's the case. It's the language of instruction in schools and the language of business, so no translation layer is needed on technical work.",
  },
  {
    question: "How do you pay a contractor in Belize?",
    answer:
      "The same tools you already use. I've been paid through Bill.com, Rippling, and Remitly, and Wise, Deel, and plain international bank transfer all work too. A contractor invoices you directly and handles their own taxes locally, so there's nothing to set up on your side. The Belize dollar is pegged to the US dollar at two to one, so the number you agree is the number you pay. If you'd rather employ someone full-time, an Employer of Record can run payroll without you registering a company in Belize.",
  },
  {
    question: "Is it cheaper to hire a software developer in Belize?",
    answer:
      "Generally yes, compared with hiring in a US metro. Rates track a much lower cost of living. The saving is real, but it isn't the main reason to hire here. The time zone overlap and English being the official language are what separate Belize from cheaper offshore options.",
  },
  {
    question: "How large is the software talent pool in Belize?",
    answer:
      "Small. Belize has a population of roughly 400,000 and only a fraction works in ICT. That makes it a poor fit for scaling a large team quickly, and a good fit for hiring one or two senior people who overlap your working day.",
  },
] as const;

export const HIRE_PROOF_LINKS = {
  experience: SITE_PATHS.experience,
  resume: SITE_PATHS.resumePdf,
} as const;

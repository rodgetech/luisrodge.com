import {
  resolveTech,
  type TechStackItem,
} from "@/config/site";

export type CompanyMarkModel =
  | { kind: "monogram"; text: string }
  | { kind: "logo"; src: string; fit: "contain" }
  | { kind: "logo"; src: string; fit: "cover"; surface: "dark" | "muted" };

export type ExperienceSection = "featured" | "earlier";

export type ExperienceRole = {
  id: string;
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  mark: CompanyMarkModel;
  section: ExperienceSection;
  narrative: string;
  outcomes: string[];
  tech: TechStackItem[];
};



/**
 * Role packages for /experience.
 * Story facts follow resume.pdf; tech marks are role-true tools (confirmed by Luis).
 */
export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: "capacitive",
    company: "Capacitive Media",
    title: "Website Engineer",
    startDate: "2019",
    endDate: "2026",
    mark: { kind: "logo", src: "/capacitive.png", fit: "contain" },
    section: "featured",
    narrative:
      "Worked on the company's web apps and ad tools on AWS, mostly infrastructure and the reporting behind ad revenue.",
    outcomes: [
      "Moved apps to AWS and defined the infrastructure in CloudFormation",
      "Built ETL pipelines to analyze ad spend and improve reporting",
      "Dockerized a legacy management tool and rewrote the ad revenue reconciliation app in React",
    ],
    tech: resolveTech("React", "AWS", "Docker", "NestJS"),
  },
  {
    id: "buildship",
    company: "BuildShip",
    title: "Software Engineer",
    startDate: "2023",
    endDate: "2025",
    mark: { kind: "logo", src: "/buildship.png", fit: "contain" },
    section: "featured",
    narrative:
      "BuildShip is a visual backend builder. My job was helping people build real things with it.",
    outcomes: [
      "Built demos and templates people could clone and start from",
      "Made and hosted weekly YouTube videos and livestreams",
      "Improved the docs and helped users directly over email, Discord, and calls",
    ],
    tech: resolveTech("TypeScript", "Next.js", "React", "GCP"),
  },
  {
    id: "dealer-spike",
    company: "Dealer Spike Belize",
    title: "Technical Support",
    startDate: "2018",
    endDate: "2018",
    mark: { kind: "logo", src: "/dealerspike.png", fit: "contain" },
    section: "earlier",
    narrative:
      "Short contract fixing frontend bugs and turning UI mockups into pages for overseas clients.",
    outcomes: [
      "Shipped approved UI mockups into production for client sites",
    ],
    tech: resolveTech("JavaScript", "HTML", "CSS", "jQuery"),
  },
  {
    id: "idealab",
    company: "Idealab Studios",
    title: "Full Stack Developer",
    startDate: "2018",
    endDate: "2018",
    mark: { kind: "logo", src: "/idealab.png", fit: "contain" },
    section: "earlier",
    narrative:
      "Built and maintained SaaS products for local institutions: REST APIs, hosting moves, and updating an old CMS.",
    outcomes: [
      "Versioned existing APIs and shipped new REST endpoints for internal and external use",
      "Migrated sites from shared hosting onto delegated VPS setups",
    ],
    tech: resolveTech("AngularJS", "Express.js", "MySQL", "DigitalOcean"),
  },
  {
    id: "belizing",
    company: "Belizing",
    title: "Software Engineer",
    startDate: "2017",
    endDate: "2018",
    mark: {
      kind: "logo",
      src: "/belizing.png",
      fit: "cover",
      surface: "dark",
    },
    section: "earlier",
    narrative:
      "Payments and booking for a tourism platform, plus the API its mobile app used.",
    outcomes: [
      "Shipped Belizing Payments REST API for mobile consumption",
      "Set up Stripe payments between tourists and suppliers",
      "Built admin and supplier portals for payments, deposits, and archives",
    ],
    tech: resolveTech("ASP.NET", "Ruby", "Ruby on Rails", "React"),
  },
  {
    id: "gitz",
    company: "Gitz Office Supplies",
    title: "Ecommerce Administrator",
    startDate: "2016",
    endDate: "2017",
    mark: {
      kind: "logo",
      src: "/gitz.png",
      fit: "cover",
      surface: "muted",
    },
    section: "earlier",
    narrative:
      "Set up the online store for gitz.bz and wrote the scripts staff used for inventory and orders.",
    outcomes: [
      "Built the storefront and custom customer tiers on top of Shopify",
    ],
    tech: resolveTech("Python", "Shopify"),
  },
  {
    id: "true-vine",
    company: "True Vine Adventures",
    title: "Technical Maintainer",
    startDate: "2011",
    endDate: "2012",
    mark: { kind: "monogram", text: "TV" },
    section: "earlier",
    narrative:
      "Part-time. Built and ran the booking site and PayPal payments for a tour company.",
    outcomes: [
      "Launched and maintained the booking site on a LAMP stack",
      "Kept the site and PayPal payments infrastructure running",
    ],
    tech: resolveTech("PHP"),
  },
];

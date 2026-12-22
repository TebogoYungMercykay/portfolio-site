/**
 * lib/seo.ts — Single source of truth for all SEO constants.
 *
 * Keyword strategy (three tiers per page):
 *   Tier 1 — Broad: "software engineer", "developer portfolio"
 *   Tier 2 — Tech + geo: "Next.js developer", "AWS cloud developer South Africa"
 *   Tier 3 — Long-tail: "hire software developer South Africa"
 */

import { totalContributions, journeySpan } from "@/data/journey";

const TOTAL = totalContributions.toLocaleString("en-US");
const { first: FIRST_YEAR, last: LAST_YEAR, Word: YEARS_WORD } = journeySpan;

export const SITE_URL = "https://www.tebogoyungmercykay.co.za";

/** Bump when the content changes; used for the sitemap and JSON-LD dateModified. */
export const LAST_UPDATED = "2026-12-22";

export const BRAND = {
  name: "Sello Selepe",
  shortName: "TebogoYungMercykay",
  alternateNames: ["Selepe Sello", "TebogoYungMercykay"],
  title: "Sello Selepe — Software Developer",
  tagline: "Full-stack developer by day, learning cybersecurity by night",
  description:
    "Sello Selepe is a full-stack Software Developer in Johannesburg, South Africa: co-founder of SmartKing Agriculture, developer at CrystalForge Technologies, and learning cybersecurity. BSc (Hons) Computer Science, University of Pretoria.",
  logoUrl: `${SITE_URL}/images/teyumek-g.png`,
  faviconUrl: "/images/teyumek-g.png",
} as const;

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/sello-selepe-tebogoyungmercykay",
  github: "https://github.com/TebogoYungMercykay",
  twitter: "@tebogoyungmercy",
  twitterUrl: "https://twitter.com/tebogoyungmercy",
  instagram: "https://www.instagram.com/tebogoyungmercykay",
  whatsapp: "https://wa.me/27664110178",
} as const;

export const OG_IMAGE = `${SITE_URL}/opengraph-image`;

export const CONTACT = {
  email: "sbkskhalo.kq@gmail.com",
  phone: "+27664110178",
  phoneDisplay: "+27 66 411 0178",
  location: {
    /** Shown on the page; the structured data uses locality and metro. */
    display: "Midrand, Johannesburg",
    locality: "Midrand",
    metro: "Johannesburg",
    region: "Gauteng",
    country: "ZA",
    countryName: "South Africa",
    postalCode: "1685",
    latitude: -25.9992,
    longitude: 28.1263,
  },
} as const;

const KEYWORDS_BROAD = [
  "software developer",
  "software engineer",
  "frontend developer",
  "full stack developer",
  "web developer",
  "developer portfolio",
  "software developer portfolio",
  "computer science honours graduate",
  "open source contributor",
];

const KEYWORDS_TECH = [
  "Vue developer",
  "Vuetify developer",
  "TypeScript developer",
  "PostgreSQL developer",
  "TanStack",
  "Next.js developer",
  "React developer",
  "Node.js developer",
  "Python developer",
  "Django HTMX developer",
  "FastAPI developer",
  "REST API development",
  "Tailwind CSS developer",
  "CI/CD pipelines",
];

const KEYWORDS_GEO = [
  "software developer South Africa",
  "software developer Johannesburg",
  "software developer Midrand",
  "frontend developer South Africa",
  "Vue developer South Africa",
  "full stack developer South Africa",
  "web developer Johannesburg",
  "software developer Gauteng",
];

export interface PageSEO {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalPath: string;
  keywords?: string[];
}

/**
 * Title: primary keyword first, ≤60 chars (the template appends " | Sello Selepe").
 * Description: 150–160 chars.
 */
export const PAGE_SEO = {
  home: {
    title: "Software Developer — Vue, TypeScript & PostgreSQL",
    description:
      "Sello Selepe, a full-stack Software Developer in Johannesburg: co-founder of SmartKing Agriculture, developer at CrystalForge, learning cybersecurity.",
    ogTitle: "Sello Selepe — Software Developer",
    ogDescription:
      "Full-stack Software Developer, co-founder of SmartKing Agriculture and developer at CrystalForge Technologies. BSc (Hons) Computer Science, University of Pretoria. #4 most active GitHub contributor in South Africa, 2024.",
    canonicalPath: "/",
    keywords: [
      "Sello Selepe",
      "Selepe Sello",
      "Sello Selepe developer",
      "TebogoYungMercykay",
      "TebogoYungMercykay portfolio",
      "CrystalForge Technologies developer",
      "University of Pretoria honours computer science",
      "TreeTutor binary search tree tutor",
      "insider threat detection research",
      "SmartKing Agriculture co-founder",
      "Maximum Notion website developer",
    ],
  },
  journey: {
    title: `Journey — ${YEARS_WORD} Years of Code, ${FIRST_YEAR}–${LAST_YEAR}`,
    description:
      `Year by year from ${FIRST_YEAR} to ${LAST_YEAR}: ${TOTAL} GitHub contributions, #4 most active contributor in South Africa for 2024, and the stack behind each role and degree.`,
    ogTitle: `${YEARS_WORD} years of code, year by year — Sello Selepe`,
    ogDescription:
      `${TOTAL} GitHub contributions, #4 most active GitHub contributor in South Africa for 2024, and how the stack moved from C++ and Java to Vue, TypeScript and PostgreSQL.`,
    canonicalPath: "/journey",
    keywords: [
      "GitHub contributions South Africa",
      "committers.top South Africa",
      "most active GitHub users South Africa",
      "developer career timeline",
      "PostgreSQL functions triggers developer",
    ],
  },
} satisfies Record<string, PageSEO>;

/** Merges site-wide keyword pools with page-specific keywords, deduplicated. */
export function buildKeywords(page: PageSEO): string[] {
  return Array.from(new Set([...KEYWORDS_BROAD, ...KEYWORDS_TECH, ...KEYWORDS_GEO, ...(page.keywords ?? [])]));
}

export const STRUCTURED_DATA = {
  person: {
    jobTitle: "Software Developer",
    alumniOf: [
      {
        name: "University of Pretoria",
        degree: "BSc (Hons) Computer Science",
        startDate: "2026-02",
        endDate: "2026-11",
      },
      {
        name: "University of Pretoria",
        degree: "BSc Computer Science",
        startDate: "2022-02",
        endDate: "2025-06",
        honors: "Distinction in Software Engineering",
      },
      {
        name: "ALX-T Cloud Development Nanodegree",
        degree: "AWS Cloud Development",
        startDate: "2022-08",
        endDate: "2022-10",
      },
    ],
    credentials: [
      { name: "BSc (Hons) Computer Science", category: "degree", issuer: "University of Pretoria" },
      { name: "BSc Computer Science", category: "degree", issuer: "University of Pretoria" },
      { name: "AWS Cloud Development Nanodegree", category: "certificate", issuer: "ALX-T / Udacity" },
    ],
    knowsAbout: [
      "Full-Stack Development",
      "Cybersecurity",
      "FastAPI",
      "Frontend Development",
      "Vue.js",
      "Vuetify",
      "TypeScript",
      "PostgreSQL",
      "PL/pgSQL",
      "TanStack",
      "Next.js",
      "React",
      "Django",
      "HTMX",
      "REST APIs",
      "Software Engineering",
      "Digital Forensics",
      "Insider Threat Detection",
      "Educational Software",
      "CI/CD",
    ],
  },
  faqs: [
    {
      question: "What technologies does Sello Selepe work with?",
      answer:
        "Sello Selepe is a full-stack developer. As co-founder and sole developer of SmartKing Agriculture, Sello builds its farm platform and public site; at CrystalForge Technologies, the work is Vue, Vuetify and TypeScript on PostgreSQL functions and triggers, with TanStack for newer features. Earlier work used React, Django with HTMX and Node.js. Sello is also learning cybersecurity, building on Honours work in insider-threat detection and digital forensics.",
    },
    {
      question: "Where does Sello Selepe work, and is Sello available for projects?",
      answer:
        "Sello works full-time as a Software Developer at CrystalForge Technologies and is open to collaboration and selected freelance projects. The contact form on this site goes straight to Sello's inbox.",
    },
    {
      question: "What is Sello Selepe's educational background?",
      answer:
        "Sello completed a BSc (Hons) in Computer Science at the University of Pretoria in November 2026, with research on insider threat detection and modules in digital forensics, software engineering and educational software. Sello also holds a BSc in Computer Science from the same university, with a distinction in Software Engineering, and completed the ALX-T AWS Cloud Development Nanodegree.",
    },
    {
      question: "What has Sello Selepe built?",
      answer:
        "Highlights include TreeTutor (an educational app that teaches binary search trees), The Republic (a civic engagement platform), insider threat detection research, SmartKing Agriculture (a farm decision-support startup Sello co-founded and is the sole developer of), a client website for Maximum Notion, a compiler written from scratch, network protocol implementations in C++ and a FastAPI backend service.",
    },
    {
      question: "Where is Sello Selepe based?",
      answer:
        "Sello is based in Midrand, Johannesburg, in Gauteng, South Africa, and works remotely or on-site.",
    },
  ],
} as const;

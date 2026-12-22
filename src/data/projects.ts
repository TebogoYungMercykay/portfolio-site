import { Project } from "@/types";

export const GITHUB_PROFILE = "https://github.com/TebogoYungMercykay";
/** Public repositories on GitHub, counted 22 Dec 2026 (55 own + 10 forks). */
export const PUBLIC_REPOS = 65;
export const OWN_PUBLIC_REPOS = 55;

export const projects: Project[] = [
  {
    slug: "smartking-agriculture",
    title: "SmartKing Agriculture",
    kind: "Co-founded startup",
    year: 2026,
    featured: true,
    description:
      "A decision-support platform that helps farmers spot crop stress, pests and weather risk early, from sensors in the field. I co-founded the company and am its sole developer, for the platform and the public site. Now piloting on working farms.",
    tags: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS"],
    liveLink: "https://www.smartkingagri.com",
    schemaType: "WebApplication",
  },
  {
    slug: "treetutor",
    title: "TreeTutor",
    kind: "Honours · COS750",
    year: 2026,
    featured: true,
    description:
      "Learn binary search trees before the lecture, one step at a time: lessons that run every idea beside its Java code, a playground, a practice gym and a readiness check. Built for COS750, and the design reference for this site.",
    tags: ["TypeScript", "React", "Vite", "Playwright", "GitHub Pages"],
    liveLink: "https://tebogoyungmercykay.github.io/cos750_final_exam/",
    githubLink: "https://github.com/TebogoYungMercykay/cos750_final_exam",
    schemaType: "WebApplication",
  },
  {
    slug: "the-republic",
    title: "The Republic",
    kind: "Final-year capstone · COS301",
    year: 2024,
    description:
      "A civic engagement platform where citizens report and track service delivery issues, with data visualisations and sentiment analysis. Built in a team of five; I worked on the backend services, CI/CD and deployment.",
    tags: ["Next.js", "TypeScript", "Express", "Flask", "Supabase", "Docker", "NGINX"],
    githubLink: "https://github.com/COS301-SE-2024/The-Republic",
    schemaType: "WebApplication",
  },
  {
    slug: "maximum-notion",
    title: "Maximum Notion",
    kind: "Client site",
    year: 2025,
    description: "WordPress to Next.js rebuild with a zero-downtime hosting migration.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveLink: "https://www.maximumnotion.co.za",
    schemaType: "WebApplication",
  },
  {
    slug: "insider-threat",
    title: "Insider Threat Baseline",
    kind: "Honours research",
    year: 2026,
    description:
      "Per-user behavioural baselines for detecting insider threats, falling back to the role when a user's history is short.",
    tags: ["Python", "Anomaly detection", "Docker"],
    githubLink: "https://github.com/TebogoYungMercykay/insider_threat_cos700",
    extraLinks: [{ label: "Video", href: "https://youtu.be/6-U47YhAnAs" }],
    schemaType: "SoftwareApplication",
  },
  {
    slug: "recspl-compiler",
    title: "RecSPL Compiler",
    kind: "Compilers",
    year: 2024,
    description: "A compiler written from scratch: lexer, parser, scope and type checking, code generation.",
    tags: ["Python", "PyTest", "NASM"],
    githubLink: "https://github.com/TebogoYungMercykay/RecSPL-Compiler-Construction-In-Python",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "networking-cpp",
    title: "Networking in C++",
    kind: "Networking",
    year: 2025,
    description: "HTTP, FTP, SMTP, POP3, LDAP and Telnet servers and clients built on raw sockets.",
    tags: ["C++", "Sockets", "RFCs"],
    githubLink: "https://github.com/TebogoYungMercykay/Computer-Networking-In-CPP",
    schemaType: "SoftwareApplication",
  },
  {
    slug: "fastapi-service",
    title: "FastAPI Backend & ML Service",
    kind: "API",
    year: 2023,
    description: "REST API with JWT auth, migrations, Swagger docs and a CI/CD pipeline.",
    tags: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "GitHub Actions"],
    githubLink: "https://github.com/TebogoYungMercykay/FastAPI-Backend-ML-Service",
    schemaType: "WebAPI",
  },
];

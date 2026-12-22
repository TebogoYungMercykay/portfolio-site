import { Project } from "@/types";

export const GITHUB_PROFILE = "https://github.com/TebogoYungMercykay";
/** Public repositories on GitHub, counted 22 Dec 2026 (55 own + 10 forks). */
export const PUBLIC_REPOS = 65;
/** For display: a floor that stays true as repositories are added. */
export const PUBLIC_REPOS_LABEL = `${PUBLIC_REPOS}+`;
export const OWN_PUBLIC_REPOS = 55;

export const projects: Project[] = [
  {
    slug: "smartking-agriculture",
    title: "SmartKing Agriculture",
    kind: "Co-founded startup",
    year: 2025,
    featured: true,
    description:
      "A decision-support platform that helps farmers spot crop stress, pests and weather risk early, from sensors in the field. I co-founded the company and am its sole developer, for the platform and the public site. Now piloting on working farms.",
    tags: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS"],
    liveLink: "https://www.smartkingagri.com",
    image: {
      src: "/images/projects/smartking.png",
      alt: "SmartKing Agri logo: a crown of wheat over golden fields, with the line Your farm. Smarter.",
      width: 512,
      height: 512,
      fit: "contain",
      backdrop: "#f4f5f0",
    },
    schemaType: "WebApplication",
  },
  {
    slug: "insider-threat",
    title: "Insider Threat Baseline",
    kind: "Honours research",
    year: 2026,
    featured: true,
    description:
      "My Honours research: insider-threat detection that judges each employee against their own normal, and falls back to their role when their history is short. Evaluated on the full CERT r6.2 dataset, with a dashboard that explains every alert.",
    tags: ["Python", "Anomaly detection", "Streamlit", "Docker"],
    githubLink: "https://github.com/TebogoYungMercykay/insider_threat_cos700",
    extraLinks: [{ label: "Video", href: "https://youtu.be/6-U47YhAnAs" }],
    image: {
      src: "/images/projects/insider-threat.jpg",
      alt: "Cover of the research: A Per-User Behavioural Baseline Framework for Insider Threat Detection, beside the risk explorer dashboard",
      width: 1200,
      height: 675,
      fit: "cover",
    },
    schemaType: "SoftwareApplication",
  },
  {
    slug: "treetutor",
    title: "TreeTutor",
    kind: "Honours · COS750",
    year: 2026,
    description:
      "Learn binary search trees before the lecture, one step at a time: lessons that run every idea beside its Java code, a playground, a practice gym and a readiness check. Built for COS750, and the design reference for this site.",
    tags: ["TypeScript", "React", "Vite", "Playwright", "GitHub Pages"],
    liveLink: "https://tebogoyungmercykay.github.io/cos750_final_exam/",
    githubLink: "https://github.com/TebogoYungMercykay/cos750_final_exam",
    image: {
      src: "/images/projects/treetutor.jpg",
      alt: "TreeTutor cover: Binary search trees, before the lecture, with a pre-order traversal animating step by step",
      width: 1200,
      height: 675,
      fit: "cover",
    },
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
    image: {
      src: "/images/projects/the-republic.png",
      alt: "The Republic logo",
      width: 486,
      height: 453,
      fit: "contain",
      backdrop: "#000000",
    },
    schemaType: "WebApplication",
  },
  {
    slug: "recspl-compiler",
    title: "RecSPL Compiler",
    kind: "Compilers",
    year: 2024,
    description: "A compiler written from scratch: lexer, parser, scope and type checking, code generation.",
    tags: ["Python", "PyTest", "NASM"],
    githubLink: "https://github.com/TebogoYungMercykay/RecSPL-Compiler-Construction-In-Python",
    image: {
      src: "/images/projects/recspl-compiler-art.jpg",
      alt: "Illustration of a developer at a computer, with code windows around them",
      width: 980,
      height: 980,
      fit: "contain",
      backdrop: "#00514b",
      inset: "0",
    },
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
    image: {
      src: "/images/projects/fastapi.png",
      alt: "FastAPI logo",
      width: 623,
      height: 584,
      fit: "contain",
      backdrop: "#15988a",
    },
    schemaType: "WebAPI",
  },
  {
    slug: "networking-cpp",
    title: "Networking in C++",
    kind: "Networking",
    year: 2025,
    description:
      "Network protocols built from scratch on raw sockets, following their RFCs and using no networking libraries: an HTTP server with custom routing and form handling (in C++ and Java), FTP with separate control and data connections, SMTP and POP3 mail servers, a multi-user Telnet server with ANSI terminal support, an LDAP client that encodes and decodes binary messages, and CGI programs behind Apache.",
    tags: ["C++", "Java", "Raw sockets", "Multithreading", "RFCs", "CGI", "Apache", "OpenLDAP"],
    githubLink: "https://github.com/TebogoYungMercykay/Computer-Networking-In-CPP",
    image: {
      src: "/images/projects/networking.jpg",
      alt: "Isometric illustration of servers, laptops and devices connected over a network",
      width: 626,
      height: 417,
      fit: "cover",
    },
    schemaType: "SoftwareApplication",
  },
];

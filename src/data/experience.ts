import { Role } from "@/types";

/** Single source for the CrystalForge start date ("YYYY-MM"). */
export const CRYSTALFORGE_START = "2026-07";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-07" → "Jul 2026" */
export function monthLabel(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "2026-07" → "July" */
export function monthLong(ym: string): string {
  return MONTHS_LONG[Number(ym.split("-")[1]) - 1];
}

/** "2026-07" → "Jul" */
export function monthShort(ym: string): string {
  return MONTHS[Number(ym.split("-")[1]) - 1];
}

export const experienceLede =
  "Full-stack work from 2023 onwards: a startup I co-founded, product teams, client sites and teaching.";

export const experience: Role[] = [
  {
    id: "crystalforge",
    company: "CrystalForge Technologies",
    location: "Sandton",
    title: "Software Developer",
    start: CRYSTALFORGE_START,
    end: null,
    dateLabel: `${monthLabel(CRYSTALFORGE_START)} – Present`,
    current: true,
    kind: "role",
    summary: `Joined in ${monthLong(CRYSTALFORGE_START)} 2026 as a Junior Frontend Developer.`,
    bullets: [
      "Build product interfaces in Vue with Vuetify. Most of my time goes into the frontend.",
      "Write PostgreSQL functions and triggers so business rules sit next to the data, and connect them to the UI through backend servers and APIs.",
      "Working on newer features with TanStack and TypeScript on top of Postgres.",
      "Joined while completing my Honours and worked through the final semester alongside it.",
    ],
    stack: ["Vue", "Vuetify", "TypeScript", "PostgreSQL", "PL/pgSQL", "TanStack", "REST APIs"],
  },
  {
    id: "smartking",
    company: "SmartKing Agriculture",
    location: "Woodmead",
    title: "Co-founder & Full-Stack Developer",
    start: "2025",
    end: null,
    dateLabel: "2025 – Present",
    current: true,
    kind: "role",
    summary:
      "An AgriTech startup helping South African farmers catch crop stress, pests and weather risk early. Now piloting on working farms.",
    bullets: [
      "Co-founded the company in 2025 and am its sole developer.",
      "Built the farm decision-support platform end to end, from the web app and APIs to the data pipelines and cloud deployment.",
      "Designed, built and run the public site, smartkingagri.com.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS"],
    links: [{ label: "smartkingagri.com", href: "https://www.smartkingagri.com" }],
  },
  {
    id: "map2tech",
    company: "Map2Tech",
    location: "Cape Town",
    title: "Software Developer",
    start: "2025-10",
    end: "2026-01",
    dateLabel: "Oct 2025 – Jan 2026",
    kind: "role",
    bullets: [
      "Designed and prototyped a new interface from scratch in HTML, Tailwind CSS and JavaScript, then rebuilt it in Django templates with HTMX.",
      "Integrated OpenAI and Google AI models for text, image and video generation, including image editing and generation from multiple reference images.",
      "Streamed model output to the browser in real time over Server-Sent Events.",
      "Replaced CDN scripts with a Django Vite build for bundled JavaScript and Tailwind.",
    ],
    stack: ["Django", "HTMX", "Tailwind CSS", "Vite", "PostgreSQL", "OpenAI API", "Google AI", "SSE"],
  },
  {
    id: "freelance",
    company: "Freelance",
    title: "Web Developer",
    start: "2025-08",
    end: "2025-08",
    dateLabel: "Aug 2025",
    kind: "freelance",
    summary: "Client websites, owned end to end: design, build, hosting and SEO.",
    bullets: [],
    stack: [],
    children: [
      {
        name: "Maximum Notion",
        dateLabel: "Aug 2025",
        text: "Rebuilt a security services company's WordPress site in Next.js and moved hosting and DNS across with zero downtime.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        href: "https://www.maximumnotion.co.za",
      },
    ],
  },
  {
    id: "virtu-tech",
    company: "Virtu-Tech",
    location: "Johannesburg",
    title: "Software Developer",
    start: "2024-01",
    end: "2025-06",
    dateLabel: "Jan 2024 – Jun 2025",
    kind: "role",
    bullets: [
      "Built web applications and APIs with Next.js and Tailwind on the frontend and FastAPI and Node.js behind them, in an Agile team.",
      "Set up CI/CD pipelines, automated tests and deployments.",
      "Worked on API services, including machine-learning-backed ones.",
      "The initial contract was extended through June 2025.",
    ],
    stack: ["Next.js", "Tailwind CSS", "FastAPI", "Node.js", "CI/CD", "Docker"],
  },
  {
    id: "axiom",
    company: "Axiom Private Tutoring",
    title: "IT Tutor",
    start: "2024-08",
    end: "2024-10",
    dateLabel: "Aug 2024 – Oct 2024",
    kind: "support",
    bullets: [
      "Tutored Grade 12 IT: SQL and object-oriented Java, plus guidance on the Practical Assessment Task.",
    ],
    stack: ["SQL", "Java"],
  },
  {
    id: "up-lab",
    company: "University of Pretoria",
    title: "Computer Laboratory Technician",
    start: "2023-02",
    end: "2024-02",
    dateLabel: "Feb 2023 – Feb 2024",
    kind: "support",
    bullets: [
      "Kept the computer labs running for students and staff while studying: hardware maintenance, software installs, troubleshooting, and live-casting setups for lectures and events.",
    ],
    stack: ["Hardware", "IT support"],
  },
];

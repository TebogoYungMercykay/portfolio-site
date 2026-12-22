import { ContactIntent, Stat } from "@/types";
import { CRYSTALFORGE_START, monthLong } from "./experience";
import { totalContributions } from "./journey";
import { PUBLIC_REPOS } from "./projects";

export const profile = {
  name: "Sello Selepe",
  handle: "TebogoYungMercykay",
  role: "Software Developer",
  company: "CrystalForge Technologies",
  location: "Midrand, Johannesburg",
  heroArt: "/images/hero-art.png",
};

export const hero = {
  greeting: "Hi there, Hero...",
  role: profile.role,
  /** By day, by night: the developer and the security learner. */
  lede: `I build secure, scalable web applications end to end at ${profile.company}. After dark, I'm learning cybersecurity.`,
};

export const homeStats: Stat[] = [
  { value: totalContributions.toLocaleString("en-US"), label: "GitHub contributions", href: "/journey#contributions" },
  { value: "#4", label: "most active in South Africa, 2024", href: "/journey#rankings", tone: "warm" },
  { value: String(PUBLIC_REPOS), label: "public repositories", href: "https://github.com/TebogoYungMercykay" },
  { value: "Hons", label: "BSc (Hons) Computer Science", href: "#about" },
];

export const about = [
  "I'm a full-stack developer based in Midrand, Johannesburg. My public record starts in 2022 at the University of Pretoria, and by 2024 I was the #4 most active GitHub contributor in South Africa. Paid work since then has covered the whole stack: Next.js, FastAPI and Node.js at Virtu-Tech, Django with HTMX and AI integrations at Map2Tech, and client sites as a freelancer.",
  `In 2025 I co-founded SmartKing Agriculture, where I'm the sole developer. In 2026 I built its farm decision-support platform end to end, joined ${profile.company} in ${monthLong(CRYSTALFORGE_START)} as a Junior Frontend Developer, and finished my Honours. Honours pulled me towards security through insider-threat research and digital forensics, and I'm now learning cybersecurity alongside development.`,
];

export const contactIntents: Record<ContactIntent, { label: string; subject: string; message: string }> = {
  general: { label: "General enquiry", subject: "General enquiry", message: "" },
  cv: { label: "Request CV", subject: "Request for CV", message: "Hi Sello, could you send me your latest CV?" },
  project: { label: "Project", subject: "Project enquiry", message: "" },
  role: { label: "Role", subject: "Role opportunity", message: "" },
};

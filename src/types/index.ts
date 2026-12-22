export type ThemeMode = "dark" | "light";

export interface SocialMedia {
  name: string;
  url: string;
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
  note?: string;
  href?: string;
  tone?: "warm";
}

export interface RoleChild {
  name: string;
  dateLabel: string;
  text: string;
  stack: string[];
  href?: string;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null while current */
  end: string | null;
  dateLabel: string;
  current?: boolean;
  /** Where the company is based, e.g. "Sandton". */
  location?: string;
  kind: "role" | "freelance" | "support";
  summary?: string;
  bullets: string[];
  stack: string[];
  children?: RoleChild[];
  links?: LinkItem[];
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  dateLabel: string;
  status?: string;
  summary: string;
  focus?: string[];
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface HonoursModule {
  code: string;
  name: string;
  term: string;
  text: string;
  stack: string[];
  links?: LinkItem[];
}

export interface Certification {
  date: string;
  name: string;
  issuer: string;
  note?: string;
  /** Kept for the CV and structured data, left off the home page. */
  minor?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: number;
  description: string;
  tags: string[];
  featured?: boolean;
  liveLink?: string;
  githubLink?: string;
  extraLinks?: LinkItem[];
  image: ProjectImage;
  schemaType: "WebApplication" | "SoftwareApplication" | "WebAPI";
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** cover fills the frame (screenshots, illustrations); contain shows a whole logo on a backdrop. */
  fit: "cover" | "contain";
  /** Frame colour behind a contained logo. */
  backdrop?: string;
  /** Space around a contained image (CSS length); defaults to 7%. Use "0" when the image has its own margins. */
  inset?: string;
}

export type ContactIntent = "general" | "cv" | "project" | "role";

export interface RankSnapshot {
  list: "commits" | "all";
  /** list date, "YYYY-MM-DD" */
  date: string;
  rank: number;
  count: number;
  archiveUrl: string;
}

export interface JourneyRepo {
  name: string;
  href: string;
  note?: string;
  live?: string;
}

export interface JourneyYear {
  year: number;
  tag: string;
  headline: string;
  contributions: number;
  partial?: string;
  breakdown?: string;
  publicReposCreated: number;
  context: string[];
  entered: string[];
  repos: JourneyRepo[];
}

export interface StackRow {
  name: string;
  group: "Languages" | "Frontend" | "Backend & data" | "Cloud & tooling" | "Security";
  years: number[];
}

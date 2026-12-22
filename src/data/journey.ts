import { JourneyYear, RankSnapshot, StackRow } from "@/types";
import { CRYSTALFORGE_START, monthLong, monthShort } from "./experience";

/** Date the GitHub and committers.top figures were last counted (for maintainers; not shown on the site). */
export const COUNTED_ON = "22 Dec 2026";

const gh = (name: string) => `https://github.com/TebogoYungMercykay/${name}`;
const wayback = (timestamp: string, path: string) =>
  `https://web.archive.org/web/${timestamp}/https://committers.top${path}`;

/** Yearly GitHub contribution calendar totals, including private contributions. */
/** `partial` labels a year that is still in progress, e.g. "to 22 Dec". */
export const yearlyContributions: { year: number; count: number; partial?: string }[] = [
  { year: 2022, count: 341 },
  { year: 2023, count: 4195 },
  { year: 2024, count: 8359 },
  { year: 2025, count: 3000 },
  { year: 2026, count: 4998 },
];

export const totalContributions = yearlyContributions.reduce((sum, y) => sum + y.count, 0);

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** The years the journey covers, derived from the data so the wording grows with it. */
export const journeySpan = (() => {
  const first = yearlyContributions[0].year;
  const last = yearlyContributions[yearlyContributions.length - 1].year;
  const count = last - first + 1;
  const word = NUMBER_WORDS[count] ?? String(count);
  return { first, last, count, word, Word: word[0].toUpperCase() + word.slice(1) };
})();

/** 2026 contributions per month, Jan–Dec (to 22 Dec). */
export const monthly2026 = [52, 495, 1953, 762, 355, 79, 55, 465, 95, 123, 85, 479];

/** committers.top South Africa, verified against Wayback Machine snapshots. */
export const rankSnapshots: RankSnapshot[] = [
  { list: "commits", date: "2024-02-28", rank: 4, count: 4615, archiveUrl: wayback("20240228190834", "/south_africa.html") },
  { list: "commits", date: "2024-04-08", rank: 5, count: 4385, archiveUrl: wayback("20240413011006", "/south_africa") },
  { list: "commits", date: "2024-06-22", rank: 5, count: 4729, archiveUrl: wayback("20240625100133", "/south_africa") },
  { list: "commits", date: "2024-09-20", rank: 5, count: 3816, archiveUrl: wayback("20240920214504", "/south_africa") },
  { list: "commits", date: "2025-01-13", rank: 6, count: 3191, archiveUrl: wayback("20250117160557", "/south_africa") },
  { list: "commits", date: "2025-04-19", rank: 12, count: 1765, archiveUrl: wayback("20250421024125", "/south_africa") },
  { list: "commits", date: "2025-07-18", rank: 14, count: 1419, archiveUrl: wayback("20250719155912", "/south_africa") },
  { list: "commits", date: "2025-10-09", rank: 15, count: 1160, archiveUrl: wayback("20251009054551", "/south_africa") },
  { list: "commits", date: "2026-01-15", rank: 47, count: 720, archiveUrl: wayback("20260117051247", "/south_africa") },
  { list: "all", date: "2024-02-28", rank: 5, count: 7230, archiveUrl: wayback("20240228181046", "/south_africa_private") },
  { list: "all", date: "2024-06-22", rank: 4, count: 10499, archiveUrl: wayback("20240625073622", "/south_africa_private") },
  { list: "all", date: "2025-01-13", rank: 4, count: 7762, archiveUrl: wayback("20250117134401", "/south_africa_private") },
  { list: "all", date: "2025-07-18", rank: 18, count: 4482, archiveUrl: wayback("20250719140838", "/south_africa_private") },
];

export const headlineRanks = [
  {
    rank: "#4",
    tone: "warm" as const,
    title: "Most active GitHub contributor in South Africa, 2024",
    note: "All contributions list · 7,762 contributions in the 12 months to January 2025.",
    href: wayback("20250117134401", "/south_africa_private"),
  },
  {
    rank: "#47",
    tone: undefined,
    title: "Top 50 in South Africa, 2025",
    note: "Commits list · 720 public commits in the 12 months to January 2026. Ranked #12 to #15 through most of the year.",
    href: wayback("20260117051247", "/south_africa"),
  },
];

/** Public, non-fork repositories by primary language (counted 22 Dec 2026). */
export const repoLanguages = [
  { name: "C++", count: 11 },
  { name: "Java", count: 11 },
  { name: "TypeScript", count: 7 },
  { name: "Python", count: 6 },
  { name: "PHP", count: 6 },
  { name: "JavaScript", count: 2 },
  { name: "Assembly", count: 2 },
  { name: "C#", count: 2 },
  { name: "HTML", count: 2 },
  { name: "Other", count: 6 },
];

const cfMonth = monthLong(CRYSTALFORGE_START);
export const crystalforgeShort = monthShort(CRYSTALFORGE_START);

export const journeyYears: JourneyYear[] = [
  {
    year: 2022,
    tag: "year 1 · BSc",
    headline: "First commits",
    contributions: 341,
    publicReposCreated: 17,
    context: [
      "First year of BSc Computer Science at the University of Pretoria.",
      "ALX-T Cloud Development Nanodegree (AWS, Udacity), Aug–Oct: finished three weeks early, in the top four.",
      "EPF Tech Hub Heritage Hackathon in October.",
      "STARS Mentorship Programme.",
    ],
    entered: ["C++", "Java", "C#", "Python", "TypeScript", "Angular", "Node.js", "PHP", "SQL", "HTML & CSS", "AWS", "Docker", "Kubernetes"],
    repos: [
      { name: "Udagram-Image-Social-Microservices", href: gh("Udagram-Image-Social-Microservices"), note: "cloud microservices" },
      { name: "AWS-Serverless-Task-Manager-App", href: gh("AWS-Serverless-Task-Manager-App"), note: "Lambda, serverless" },
      { name: "Java-Data-Structures-and-Algorithms", href: gh("Java-Data-Structures-and-Algorithms") },
      { name: "The_Straw_Hat_Basic_Heritage_Site", href: gh("The_Straw_Hat_Basic_Heritage_Site"), note: "hackathon" },
    ],
  },
  {
    year: 2023,
    tag: "year 2 · BSc + lab technician",
    headline: "Volume",
    contributions: 4195,
    breakdown: "2,631 commits · 1,004 pull requests",
    publicReposCreated: 22,
    context: [
      "Second year of BSc; Computer Laboratory Technician at UP from February.",
      "Monkey & River Hackathon, winners (September).",
      "Umuzi Web Development Bootcamp (Oct–Nov).",
      "Nemisa Data Science Datathon, winners (November).",
      "The first version of this portfolio (July).",
    ],
    entered: ["PostgreSQL (PL/pgSQL)", "WebSockets", "Ionic", "x86 Assembly", "Design patterns", "Concurrency", ".NET", "FastAPI"],
    repos: [
      { name: "Relational-Database_Using_Self-organizing_Treaps", href: gh("Relational-Database_Using_Self-organizing_Treaps"), note: "Java" },
      { name: "Brand_Race-Local_NodeJS_Socket_Server", href: gh("Brand_Race-Local_NodeJS_Socket_Server"), note: "real-time game" },
      { name: "Restaurant_Simulator_COS214_Group_Project", href: gh("Restaurant_Simulator_COS214_Group_Project"), note: "C++ design patterns" },
      { name: "Concurrent_Multithreaded_CRUD_API", href: gh("Concurrent_Multithreaded_CRUD_API"), note: "Java" },
    ],
  },
  {
    year: 2024,
    tag: "year 3 · BSc + Virtu-Tech",
    headline: "#4 in South Africa",
    contributions: 8359,
    breakdown: "3,330 commits · 570 pull requests · 86 reviews · 4,353 private",
    publicReposCreated: 7,
    context: [
      "Third year of BSc; Software Developer at Virtu-Tech from January.",
      "COS301 capstone: The Republic.",
      "Tutored Grade 12 IT at Axiom (Aug–Oct).",
      "MathWorks MATLAB and Machine Learning certificates (May).",
      "Lab technician role ended in February.",
    ],
    entered: ["Next.js", "React", "React Native", "Vue 3", "Supabase", "Django", "Flask", "Express", "NGINX", "CI/CD", "Compiler construction", "COBOL & Scheme"],
    repos: [
      { name: "The-Republic", href: "https://github.com/COS301-SE-2024/The-Republic", note: "capstone" },
      { name: "RecSPL-Compiler-Construction-In-Python", href: gh("RecSPL-Compiler-Construction-In-Python") },
      { name: "Concurrent-Testing-Framework", href: gh("Concurrent-Testing-Framework"), note: "Java" },
      { name: "HealthConnect_Django_WebApp---NEMISA", href: gh("HealthConnect_Django_WebApp---NEMISA") },
    ],
  },
  {
    year: 2025,
    tag: "graduate · SmartKing + Map2Tech",
    headline: "Co-founding an AgriTech startup, then shipping for clients",
    contributions: 3000,
    publicReposCreated: 6,
    context: [
      "Co-founded SmartKing Agriculture, an AgriTech startup, and became its sole developer.",
      "Finished BSc Computer Science and wrapped up Virtu-Tech in June.",
      "FNB App Academy Full Stack Development (July).",
      "Joined Map2Tech in October.",
      "NASA Space Apps: CO-ORDINATE (October).",
    ],
    entered: ["HTMX", "Vite", "OpenAI API", "Google AI", "Server-Sent Events", "GoHighLevel automation", "LaTeX"],
    repos: [
      { name: "Computer-Networking-In-CPP", href: gh("Computer-Networking-In-CPP") },
      { name: "Multi-Location-Lead-Routing-System", href: gh("Multi-Location-Lead-Routing-System"), note: "JavaScript" },
      { name: "Telephone-Call-Reporting-Dashboard", href: gh("Telephone-Call-Reporting-Dashboard"), note: "PHP" },
      { name: "Coordinate-Platform-Space-Apps", href: gh("Coordinate-Platform-Space-Apps"), note: "Python" },
    ],
  },
  {
    year: 2026,
    tag: "Hons + SmartKing + CrystalForge",
    headline: "Honours, the platform and a full-time role",
    contributions: 4998,
    breakdown: "4,794 private",
    publicReposCreated: 3,
    context: [
      "Wrapped up Map2Tech in January, then built SmartKing Agriculture's public site and its farm decision-support platform as the sole developer.",
      "BSc (Hons) Computer Science at UP, February to November: completed.",
      `Joined CrystalForge Technologies as a Junior Frontend Developer on 1 ${cfMonth} and finished Honours alongside it.`,
      "Almost all of this year's work is in private repositories: 4,794 of 4,998 contributions, most of them SmartKing.",
    ],
    entered: ["Vuetify", "PostgreSQL functions & triggers", "TanStack", "Digital forensics", "Threat detection"],
    repos: [
      { name: "cos750_final_exam", href: gh("cos750_final_exam"), note: "TreeTutor", live: "https://tebogoyungmercykay.github.io/cos750_final_exam/" },
      { name: "insider_threat_cos700", href: gh("insider_threat_cos700"), note: "Honours research" },
      { name: "COS730-SE-Assignment-2", href: gh("COS730-SE-Assignment-2"), note: "C++" },
    ],
  },
];

export const stackYears = [2022, 2023, 2024, 2025, 2026];

export const stackRows: StackRow[] = [
  { group: "Languages", name: "TypeScript", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Languages", name: "Python", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Languages", name: "C++", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Languages", name: "SQL / PL/pgSQL", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Languages", name: "JavaScript", years: [2023, 2024, 2025, 2026] },
  { group: "Languages", name: "Java", years: [2022, 2023, 2024] },
  { group: "Languages", name: "PHP", years: [2022, 2023, 2025] },
  { group: "Languages", name: "C#", years: [2022, 2023] },
  { group: "Languages", name: "Assembly", years: [2023, 2024] },
  { group: "Frontend", name: "HTML & CSS", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Frontend", name: "Angular / Ionic", years: [2022, 2023] },
  { group: "Frontend", name: "React / Next.js", years: [2024, 2025, 2026] },
  { group: "Frontend", name: "Tailwind CSS", years: [2024, 2025, 2026] },
  { group: "Frontend", name: "Vue", years: [2024, 2026] },
  { group: "Frontend", name: "Vuetify", years: [2026] },
  { group: "Frontend", name: "HTMX", years: [2025, 2026] },
  { group: "Frontend", name: "TanStack", years: [2026] },
  { group: "Backend & data", name: "PostgreSQL", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Backend & data", name: "Node.js / Express", years: [2022, 2023, 2024] },
  { group: "Backend & data", name: "FastAPI", years: [2023, 2024, 2025] },
  { group: "Backend & data", name: "Django", years: [2024, 2025, 2026] },
  { group: "Backend & data", name: "Supabase", years: [2024] },
  { group: "Cloud & tooling", name: "AWS", years: [2022, 2026] },
  { group: "Cloud & tooling", name: "Docker", years: [2022, 2023, 2024, 2025, 2026] },
  { group: "Cloud & tooling", name: "GitHub Actions / CI/CD", years: [2023, 2024, 2025, 2026] },
  { group: "Security", name: "Digital forensics", years: [2026] },
  { group: "Security", name: "Insider-threat detection", years: [2026] },
  { group: "Security", name: "Application security", years: [2026] },
];

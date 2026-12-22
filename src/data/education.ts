import { Certification, EducationEntry, HonoursModule } from "@/types";

export const COS700_PAPER =
  "A Per-User Behavioural Baseline Framework for Insider Threat Detection in Resource-Constrained Environments";

export const education: EducationEntry[] = [
  {
    id: "hons",
    qualification: "BSc (Hons) Computer Science",
    institution: "University of Pretoria",
    dateLabel: "Feb 2026 – Nov 2026",
    status: "Completed",
    focus: ["Cybersecurity", "Digital Forensics", "Threat Detection"],
    summary:
      "Focused on cybersecurity: research on insider-threat detection, two information security modules and digital forensics, with software engineering, data mining and educational software alongside.",
  },
  {
    id: "bsc",
    qualification: "BSc Computer Science",
    institution: "University of Pretoria",
    dateLabel: "Feb 2022 – Jun 2025",
    summary:
      "Distinction in Software Engineering. Final-year capstone: The Republic, a civic engagement platform built in a team for COS301.",
  },
];

export const honoursModules: HonoursModule[] = [
  {
    code: "COS700",
    name: "Research",
    term: "Full year",
    text: `Insider-threat detection that judges each employee against their own normal, not one rule for everyone. Implemented the framework from "${COS700_PAPER}" and tested it on the full CERT r6.2 dataset.`,
    stack: ["Python", "Anomaly detection", "Docker", "AWS"],
    links: [
      { label: "Code", href: "https://github.com/TebogoYungMercykay/insider_threat_cos700" },
      { label: "Video", href: "https://youtu.be/6-U47YhAnAs" },
    ],
  },
  {
    code: "COS720",
    name: "Computer & Information Security I",
    term: "Semester 1",
    text: "Attack and defence, hands on. Penetration tests from Kali Linux against Windows and Linux targets, evidence acquisition from a compromised machine, and an insider-threat detector that explains each alert in plain terms for a manager.",
    stack: ["Kali Linux", "Python", "Machine learning"],
  },
  {
    code: "COS783",
    name: "Digital Forensics & Investigations",
    term: "Semester 1",
    text: "Finding digital evidence and keeping it admissible. Final project: a forensic keyword search that uses language models to understand context and synonyms, so investigators get fewer false hits.",
    stack: ["Python", "NLP"],
  },
  {
    code: "COS730",
    name: "Software Engineering",
    term: "Semester 1",
    text: "Behavioural modelling and responsibility-driven design, taken from sequence diagrams to an optimised C++ submission-and-review system.",
    stack: ["C++", "UML"],
    links: [
      { label: "Code", href: "https://github.com/TebogoYungMercykay/COS730-SE-Assignment-2" },
    ],
  },
  {
    code: "COS721",
    name: "Computer & Information Security II",
    term: "Semester 2",
    text: "PDF forensics: working out which tool made a document from the marks it leaves behind. Proposed two new toolmarks that separate tools the existing marks could not, found a signature that survives metadata removal, and traced embedded fonts to their source.",
    stack: ["Python", "Forensics"],
  },
  {
    code: "COS750",
    name: "Educational Software",
    term: "Semester 2",
    text: "TreeTutor, a step-by-step tutor that teaches binary search trees before the lecture.",
    stack: ["TypeScript", "React"],
    links: [
      { label: "Live", href: "https://tebogoyungmercykay.github.io/cos750_final_exam/" },
      { label: "Code", href: "https://github.com/TebogoYungMercykay/cos750_final_exam" },
    ],
  },
  {
    code: "COS781",
    name: "Data Mining",
    term: "Semester 2",
    text: "Decision trees, rule induction, frequent itemsets, clustering, self-organising maps and nature-inspired algorithms, built and evaluated in Python.",
    stack: ["Python", "Jupyter"],
  },
];

/** Every certificate, in full, on LinkedIn. */
export const CERTIFICATIONS_URL = "https://www.linkedin.com/in/sello-selepe-tebogoyungmercykay/details/certifications/";

export const certifications: Certification[] = [
  { date: "2025-07", name: "Full Stack Development", issuer: "FNB App Academy" },
  { date: "2024-05", name: "MATLAB for Data Processing & Visualisation", issuer: "MathWorks" },
  { date: "2024-05", name: "Machine Learning Onramp", issuer: "MathWorks" },
  { date: "2023-11", name: "Nemisa Data Science Datathon", issuer: "Nemisa", note: "Winners" },
  { date: "2023-11", name: "Learning How to Learn", issuer: "Coursera" },
  { date: "2023-10", name: "Web Development Bootcamp", issuer: "Umuzi" },
  { date: "2023-09", name: "Monkey & River Hackathon", issuer: "Hackathon", note: "Winners" },
  { date: "2023", name: "Blue Crane Space Membership", issuer: "University of Pretoria" },
  { date: "2022-10", name: "Heritage Hackathon", issuer: "EPF Tech Hub" },
  { date: "2022-10", name: "Cloud Development Nanodegree (AWS)", issuer: "ALX-T / Udacity", note: "Finished three weeks early, top four" },
  { date: "2022", name: "STARS Mentorship Programme", issuer: "University of Pretoria" },
];

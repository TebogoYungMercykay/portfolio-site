# Portfolio Website

<img src="public/images/readme.png" style="width: 100%; height: 40%;" />

Welcome to my personal portfolio website repository. This project showcases my skills, projects, and professional experience as a full-stack developer.

**Live:** [www.tebogoyungmercykay.co.za](https://www.tebogoyungmercykay.co.za) · **Latest release:** [v6.0.0](https://github.com/TebogoYungMercykay/portfolio-site/releases/tag/v6.0.0)

<p>
  <img src=".github/assets/v6-home-dark.jpg" alt="Home page in the dark theme: the hero beside a line drawing of a hooded figure with glowing blue eyes" width="49%" />
  <img src=".github/assets/v6-home-light.jpg" alt="Home page in the light theme" width="49%" />
</p>
<p>
  <img src=".github/assets/v6-projects.jpg" alt="Projects section with picture cards for SmartKing Agriculture and the Insider Threat Baseline research" width="49%" />
  <img src=".github/assets/v6-journey.jpg" alt="Journey page: yearly GitHub contributions from 2022 to 2026" width="49%" />
</p>

## Overview

Two pages:

- **`/`**: hero, about and Honours (with each module and its term), experience timeline, selected projects with pictures, a journey teaser and the contact form.
- **`/journey`**: the career and tech stack year by year (2022 to 2026), with yearly and monthly GitHub contribution charts, committers.top rankings linked to their archived snapshots, and a technology-by-year matrix.

The look is quiet and a little cyber: a near-black ground, a cold steel-blue accent, one warm accent used sparingly, terminal-style details (HUD corner brackets, a `~/contact $` prompt, mono labels) and original hero art drawn as inline SVG: a hooded figure in a plain mask, in thin pencil-like lines, whose eyes glow blue, with the "Hi there, Hero..." greeting from the previous site. Clean section heads (eyebrow, mono tag, display heading, lede) follow the style of [TreeTutor](https://tebogoyungmercykay.github.io/cos750_final_exam/).

## Tech Stack

- **Framework:** Next.js (App Router, static export of both pages)
- **Language:** TypeScript
- **Styling:** Tailwind CSS and a token-based global stylesheet (`src/app/globals.css`)
- **Fonts:** Poppins, Montserrat and JetBrains Mono, all self-hosted via `next/font/local` (builds need no network)
- **Icons:** Boxicons
- **Charts:** hand-written SVG, no chart library
- **Deployment:** Vercel, Docker

## Design rules

- **Width:** content sits in a 1360px container.
- **Type:** no text renders below 16px (12pt) at any screen width, charts included. Charts are drawn at their real pixel width, so their labels never scale down.
- **Responsive:** checked at 1440, 1024, 920, 820, 768, 390 and 360px with no horizontal overflow.

## Features

- Dark and light themes, applied before first paint (no flash) and kept across pages
- The hover grid background with its sweeping band, now driven by one pointer listener so it works behind content
- Scroll-reveal and entrance animations that respect `prefers-reduced-motion`
- Contact form (EmailJS) with intent chips (role, project, general, CV) that swap the subject and message, unless the visitor has typed their own; "Request my CV" in the hero pre-fills it
- A floating back-to-top button that bobs gently, its shadow doing most of the work
- Footer year read from the visitor's clock, so it never goes stale
- Accessible charts: focusable bars with tooltips, text descriptions and a table view
- **SEO:** metadata per page, JSON-LD built from the same data the pages render, generated Open Graph image, sitemap and robots.txt on the `www` origin

## Editing content

All content lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Hero copy, about paragraphs, home stats, contact intents |
| `experience.ts` | Roles; `CRYSTALFORGE_START` is the single source for the current role's start date |
| `education.ts` | Degrees, Honours modules, certifications |
| `projects.ts` | Selected projects (in display order, the first two featured), their pictures and the repository count |
| `journey.ts` | Contribution counts, ranking snapshots, year chapters and the stack matrix |

SEO constants (site URL, titles, keywords, FAQs) are in `src/lib/seo.ts`; bump `LAST_UPDATED` there when content changes.

Project pictures live in `public/images/projects/`. Each project's `image` sets `fit: "cover"` for screenshots and illustrations, or `fit: "contain"` with a `backdrop` colour for logos.

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx             # Shell: theme boot script, fonts, backdrop, header, footer
│   ├── page.tsx               # Home
│   ├── journey/page.tsx       # Journey
│   ├── opengraph-image.tsx    # Generated share image
│   ├── fonts.ts               # next/font setup
│   ├── globals.css            # Tokens, components, motion
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── home/                  # Hero, HeroArt, About, Experience, Projects, JourneyTeaser, Contact(+Form, Info)
│   ├── journey/               # BarChart, ContributionChart, MonthlyChart, RankingStrip, YearRail, YearChapter, StackSection
│   ├── layout/                # Header, Footer
│   ├── ui/                    # SiteBackdrop, BackgroundAnimation, Reveal, SectionHead, StatStrip, StackLine, TextLinks,
│   │                          #   ButtonLink, ContactIntentLink, ThemeToggle, BackToTop, CurrentYear
│   ├── common/SocialLinks.tsx
│   └── JsonLd.tsx
├── data/                      # All content (see above)
├── lib/                       # seo.ts, theme.ts
└── types/index.ts
```

## Getting Started

Requires Node.js 24 (pinned in `package.json` under `engines`, which Vercel also reads).

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint

# Start production server
npm start

# Or run with Docker
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Releases

This site has evolved through multiple iterations. v6 is a redesign on the same Next.js codebase: two pages, a new theme and a data-driven career journey.

| Version                    | Stack                                    | Notable Features                                | Link                                                                                                     |
| -------------------------- | ---------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **v6.0.0**           | Next.js, TypeScript, Tailwind CSS        | Two-page redesign, career journey, cyber theme  | [v6.0.0](https://github.com/TebogoYungMercykay/portfolio-site/releases/tag/v6.0.0) |
| **v5.0.0**           | Next.js, TypeScript, Tailwind CSS        | SEO optimized with JSON-LD, sitemap, robots.txt | [v5.0.0](https://github.com/TebogoYungMercykay/portfolio-site/releases/tag/v5.0.0) |
| **v4.0.3**           | HTML, CSS, JavaScript, jQuery, Bootstrap | Legacy jQuery implementation                    | [v4.0.3](https://github.com/TebogoYungMercykay/portfolio-site/releases/tag/v4.0.3) |

View all previous releases: [All Releases](https://github.com/TebogoYungMercykay/portfolio-site/releases)

## License

This project is licensed under the Apache License. Please take a look at the [LICENSE](LICENCE.md) file for more details.

> _Original design inspiration from [codehalweb.com](https://codehalweb.com/responsive-portfolio-website/). Rebuilt from scratch in Next.js with TypeScript and Tailwind CSS._

## Contact

- WhatsApp/Mobile: +27 66 411 0178
- Email: [sbkskhalo.kq@gmail.com](mailto:sbkskhalo.kq@gmail.com)
- LinkedIn: [in/sello-selepe-tebogoyungmercykay](https://www.linkedin.com/in/sello-selepe-tebogoyungmercykay)
- GitHub: [TebogoYungMercykay](https://github.com/TebogoYungMercykay)
- Website: [www.tebogoyungmercykay.co.za](https://www.tebogoyungmercykay.co.za)

Feel free to reach out for collaboration, networking, or questions. Thank you for visiting my portfolio.

---

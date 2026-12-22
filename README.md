# Portfolio Website

<img src="public/images/readme.png" style="width: 100%; height: 40%;" />

Welcome to my personal portfolio website repository. This project showcases my skills, projects, and professional experience as a developer.

## Overview

Two pages:

- **`/`**: hero, about and Honours, experience timeline, selected projects, a journey teaser and the contact form.
- **`/journey`**: the career and tech stack year by year (2022 to 2026), with yearly and monthly GitHub contribution charts, committers.top rankings linked to their archived snapshots, and a technology-by-year matrix.

The look takes its cue from a minimalist "lit from the upper right" poster: a near-black ground, a cold steel-blue accent, one warm accent used sparingly, a soft spotlight and vignette, and a minimalist Batman illustration that brightens on hover ("lights on"), with the "Hi there, Hero..." greeting from the previous site. Clean section heads (eyebrow, mono tag, display heading, lede) follow the style of [TreeTutor](https://tebogoyungmercykay.github.io/cos750_final_exam/).

## Tech Stack

- **Framework:** Next.js (App Router, static export of both pages)
- **Language:** TypeScript
- **Styling:** Tailwind CSS and a token-based global stylesheet (`src/app/globals.css`)
- **Fonts:** Poppins and Montserrat (self-hosted via `next/font/local`), JetBrains Mono (`next/font/google`, downloaded at build time)
- **Icons:** Boxicons
- **Charts:** hand-written SVG, no chart library
- **Deployment:** Vercel, Docker

## Features

- Dark and light themes, applied before first paint (no flash) and kept across pages
- The hover grid background with its sweeping band, now driven by one pointer listener so it works behind content
- Scroll-reveal and entrance animations that respect `prefers-reduced-motion`
- Contact form (EmailJS) with intent chips; "Request my CV" in the hero pre-fills it
- Accessible charts: focusable bars with tooltips, text descriptions and a table view
- **SEO:** metadata per page, JSON-LD built from the same data the pages render, generated Open Graph image, sitemap and robots.txt on the `www` origin

## Editing content

All content lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Hero copy, about paragraphs, home stats, contact intents |
| `experience.ts` | Roles; `CRYSTALFORGE_START` is the single source for the current role's start date |
| `education.ts` | Degrees, Honours modules, certifications |
| `projects.ts` | Selected projects and repository counts |
| `journey.ts` | Contribution counts, ranking snapshots, year chapters and the stack matrix |

SEO constants (site URL, titles, keywords, FAQs) are in `src/lib/seo.ts`; bump `LAST_UPDATED` there when content changes.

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
│   ├── home/                  # Hero, About, Experience, Projects, JourneyTeaser, Contact(+Form, Info)
│   ├── journey/               # BarChart, ContributionChart, MonthlyChart, RankingStrip, YearRail, YearChapter, StackSection
│   ├── layout/                # Header, Footer
│   ├── ui/                    # SiteBackdrop, BackgroundAnimation, Reveal, SectionHead, Chip, StatStrip, ButtonLink, ContactIntentLink, ThemeToggle
│   ├── common/SocialLinks.tsx
│   └── JsonLd.tsx
├── data/                      # All content (see above)
├── lib/                       # seo.ts, theme.ts
└── types/index.ts
```

## Getting Started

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
docker build -t portfolio.
docker run -p 3000:3000 portfolio
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Releases

This site has evolved through multiple iterations. v6 is a redesign on the same Next.js codebase: two pages, a new theme and a data-driven career journey.

| Version                    | Stack                                    | Notable Features                                | Link                                                                                                     |
| -------------------------- | ---------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **v6** (unreleased) | Next.js, TypeScript, Tailwind CSS        | Two pages, career journey, new theme            | this branch |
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

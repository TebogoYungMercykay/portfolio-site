import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PAGE_SEO, buildKeywords } from "@/lib/seo";
import { journeySpan, journeyYears, totalContributions, yearlyContributions, PUBLIC_REPOS_LABEL } from "@/data";
import JsonLd from "@/components/JsonLd";
import StatStrip from "@/components/ui/StatStrip";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import ContactIntentLink from "@/components/ui/ContactIntentLink";
import ContributionChart from "@/components/journey/ContributionChart";
import RankingStrip from "@/components/journey/RankingStrip";
import YearRail from "@/components/journey/YearRail";
import YearChapter from "@/components/journey/YearChapter";
import StackSection from "@/components/journey/StackSection";

const seo = PAGE_SEO.journey;

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: buildKeywords(seo),
  alternates: {
    canonical: seo.canonicalPath,
    languages: { "en-ZA": seo.canonicalPath, en: seo.canonicalPath },
  },
  openGraph: {
    type: "article",
    url: seo.canonicalPath,
    title: seo.ogTitle,
    description: seo.ogDescription,
    // A page-level openGraph object replaces the root one, so repeat the share image.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sello Selepe — Software Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.ogTitle,
    description: seo.ogDescription,
    images: ["/opengraph-image"],
  },
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function JourneyPage() {
  const busiest = yearlyContributions.reduce((a, b) => (b.count > a.count ? b : a));
  const years = journeyYears.map((y) => y.year);
  const lastYear = years[years.length - 1];

  return (
    <>
      <JsonLd pageName="Journey" pageUrl="/journey" />
      <main id="main">
        <section className="journey-hero" aria-labelledby="journey-title">
          <div className="container grid gap-6">
            <p className="eyebrow rise">Journey · {journeySpan.first} to {journeySpan.last}</p>
            <h1 id="journey-title" className="display-1 rise" style={delay(80)}>
              {journeySpan.Word} years of code, year by year.
            </h1>
            <p className="lede rise" style={delay(160)}>
              From first-year C++ to a co-founded startup and a full-time developer role, full stack throughout. The
              numbers come from my GitHub contribution calendar, the rankings from archived committers.top snapshots,
              and the stack from what I actually committed each year.
            </p>
          </div>
        </section>

        <StatStrip
          stats={[
            { value: totalContributions.toLocaleString("en-US"), label: "total contributions", href: "#contributions" },
            { value: busiest.count.toLocaleString("en-US"), label: `in the busiest year (${busiest.year})`, href: `#y${busiest.year}` },
            { value: "#4", label: "most active GitHub contributor in South Africa, 2024", href: "#rankings", tone: "warm" },
            { value: PUBLIC_REPOS_LABEL, label: "public repositories", href: "https://github.com/TebogoYungMercykay" },
          ]}
        />

        <section id="contributions" className="section" aria-labelledby="contributions-title">
          <div className="container">
            <Reveal>
              <SectionHead
                id="contributions-title"
                eyebrow="Contributions"
                title="The shape of it"
                lede="Every commit, pull request, review and issue GitHub counted, public and private. 2024 was the high point: the final year of my BSc, alongside a developer role."
              />
            </Reveal>
            <Reveal className="card chart-card">
              <ContributionChart />
            </Reveal>
          </div>
        </section>

        <RankingStrip />

        <section className="section" aria-labelledby="years-title">
          <div className="container">
            <Reveal>
              <SectionHead
                id="years-title"
                eyebrow="Year by year"
                title="How the stack moved"
                lede="Each year: what was going on, what entered the stack, and the public repositories worth opening."
              />
            </Reveal>
            <YearRail years={years} variant="pills" />
            <div className="years-layout">
              <YearRail years={years} variant="rail" />
              <div>
                {journeyYears.map((year) => (
                  <YearChapter
                    key={year.year}
                    year={year}
                    isPeak={year.year === busiest.year}
                    isCurrent={year.year === lastYear}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <StackSection />

        <section className="section cta-section" aria-label="Next steps">
          <div className="container cta-band">
            <ButtonLink href="/#projects" variant="primary" icon="bx-left-arrow-alt">
              Back to the work
            </ButtonLink>
            <ContactIntentLink intent="general" variant="ghost">
              Get in touch
            </ContactIntentLink>
          </div>
        </section>
      </main>
    </>
  );
}

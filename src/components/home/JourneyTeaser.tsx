import { yearlyContributions, totalContributions } from "@/data";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

export default function JourneyTeaser() {
  const max = Math.max(...yearlyContributions.map((y) => y.count));
  const peak = yearlyContributions.find((y) => y.count === max)?.year;

  return (
    <section className="section" aria-labelledby="teaser-title">
      <div className="container">
        <Reveal className="card teaser">
          <div className="grid gap-4 relative">
            <p className="eyebrow">
              <span className="index">04</span>Journey
            </p>
            <h2 id="teaser-title" className="display-2">
              Five years, {totalContributions.toLocaleString("en-US")} contributions, and a stack that kept growing.
            </h2>
            <p className="lede">
              Year by year: the languages that came in, the roles and degrees around them, and the stretch where I was
              the #4 most active GitHub contributor in South Africa.
            </p>
            <div>
              <ButtonLink href="/journey" variant="primary" iconEnd="bx-right-arrow-alt">
                Read the journey
              </ButtonLink>
            </div>
          </div>
          <div className="relative grid gap-2 justify-items-center" aria-hidden="true">
            <div className="mini-bars">
              {yearlyContributions.map((y) => (
                <span
                  key={y.year}
                  className={y.year === peak ? "is-warm" : undefined}
                  style={{ height: `${Math.max(4, (y.count / max) * 100)}%` }}
                />
              ))}
            </div>
            <div className="flex gap-[10px] mono text-ink-3" style={{ fontSize: "0.65rem" }}>
              {yearlyContributions.map((y) => (
                <span key={y.year} className="w-7 text-center">
                  ’{String(y.year).slice(2)}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

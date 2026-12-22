import { headlineRanks, rankSnapshots } from "@/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import TextLinks from "@/components/ui/TextLinks";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (date: string) => {
  const [y, m] = date.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};

const LISTS = [
  { key: "commits" as const, name: "Public commits" },
  { key: "all" as const, name: "All contributions" },
];

export default function RankingStrip() {
  return (
    <section id="rankings" className="section" aria-labelledby="rankings-title">
      <div className="container">
        <Reveal>
          <SectionHead
            id="rankings-title"
            eyebrow="Rankings"
            title="Where that put me"
            lede="committers.top ranks GitHub users in each country by activity over a rolling 12 months. Every figure below links to the archived list it came from."
          />
        </Reveal>

        <div className="rank-grid">
          {headlineRanks.map((rank, i) => (
            <Reveal key={rank.rank} className={`card rank-card${rank.tone === "warm" ? " is-warm" : ""}`} delay={i * 80}>
              <p className="rank-num">{rank.rank}</p>
              <h3 className="role-title">{rank.title}</h3>
              <p className="fine">{rank.note}</p>
              <TextLinks links={[{ label: "Archived list", href: rank.href }]} context={rank.title} />
            </Reveal>
          ))}
        </div>

        <Reveal className="snap-rows">
          {LISTS.map((list) => (
            <div key={list.key} className="snap-row">
              <p className="eyebrow">{list.name}</p>
              <ul className="snap-scroll" aria-label={`${list.name} rank over time`}>
                {rankSnapshots
                  .filter((s) => s.list === list.key)
                  .map((s) => (
                    <li key={s.date}>
                      <a
                        className={`snap${s.rank <= 4 ? " is-top" : ""}`}
                        href={s.archiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Rank ${s.rank} on ${label(s.date)}, ${s.count.toLocaleString("en-US")} contributions. Archived snapshot.`}
                      >
                        <span className="snap-rank">#{s.rank}</span>
                        <span className="snap-date">{label(s.date)}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <p className="fine mt-8" style={{ maxWidth: "70ch" }}>
          Since 2026 most of my work is in private repositories, so it no longer shows on the public commits list.
        </p>
      </div>
    </section>
  );
}

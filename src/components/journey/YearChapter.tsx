import { JourneyYear } from "@/types";
import Reveal from "@/components/ui/Reveal";
import StackLine from "@/components/ui/StackLine";
import MonthlyChart from "./MonthlyChart";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function YearChapter({
  year,
  isCurrent,
  isPeak,
}: {
  year: JourneyYear;
  isCurrent: boolean;
  isPeak: boolean;
}) {
  return (
    <article
      id={`y${year.year}`}
      data-chapter
      className={`chapter${isPeak ? " is-warm" : ""}${isCurrent ? " is-current" : ""}`}
      aria-labelledby={`y${year.year}-title`}
    >
      <Reveal className="chapter-head">
        <p className="display-year" aria-hidden="true">
          {year.year}
        </p>
        <p className="chapter-kicker">{year.tag}</p>
        <h2 id={`y${year.year}-title`} className="display-2" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
          <span className="sr-only">{year.year}: </span>
          {year.headline}
        </h2>
      </Reveal>

      <Reveal className="chapter-meta">
        <span>
          <strong>{fmt(year.contributions)}</strong> contributions{year.partial ? ` (${year.partial})` : ""}
        </span>
        {year.breakdown && <span>{year.breakdown}</span>}
        <span>
          <strong>{year.publicReposCreated}</strong> public repos created
        </span>
      </Reveal>

      <Reveal className="chapter-cols">
        <div>
          <h3 className="col-title">Context</h3>
          <ul className="role-bullets" style={{ marginBottom: 0 }}>
            {year.context.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="chapter-side">
          <div>
            <h3 className="col-title">Entered the stack</h3>
            <StackLine items={year.entered} label={`New in ${year.year}`} />
          </div>
          <div>
            <h3 className="col-title">Notable repos</h3>
            <ul className="repo-list">
              {year.repos.map((repo) => (
                <li key={repo.name}>
                  <a href={repo.href} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>
                  {(repo.note || repo.live) && (
                    <span className="note">
                      {repo.note}
                      {repo.live && (
                        <>
                          {repo.note && " · "}
                          <a href={repo.live} target="_blank" rel="noopener noreferrer">
                            live ↗
                          </a>
                        </>
                      )}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      {isCurrent && (
        <Reveal>
          <MonthlyChart />
        </Reveal>
      )}
    </article>
  );
}

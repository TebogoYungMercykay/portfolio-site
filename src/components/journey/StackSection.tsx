import { journeySpan, stackRows, stackYears, repoLanguages, OWN_PUBLIC_REPOS, PUBLIC_REPOS, COUNTED_ON } from "@/data";
import { StackRow } from "@/types";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

const GROUPS: StackRow["group"][] = ["Languages", "Frontend", "Backend & data", "Cloud & tooling", "Security"];

export default function StackSection() {
  const maxLang = Math.max(...repoLanguages.map((l) => l.count));

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="container">
        <Reveal>
          <SectionHead
            id="stack-title"
            eyebrow="Stack"
            title="What I used, and when"
            lede="No proficiency scores. A filled cell means the technology shows up in that year's repositories or paid work."
          />
        </Reveal>

        <div className="stack-grid">
          <Reveal className="card matrix-wrap">
            <table className="matrix">
              <caption className="sr-only">Technologies used per year, {journeySpan.first} to {journeySpan.last}</caption>
              <thead>
                <tr>
                  <th scope="col" style={{ textAlign: "left", paddingLeft: 0 }}>
                    Technology
                  </th>
                  {stackYears.map((y) => (
                    <th key={y} scope="col">
                      <span className="yr-full">{y}</span>
                      <span className="yr-short" aria-hidden="true">
                        ’{String(y).slice(2)}
                      </span>
                    </th>
                  ))}
                  <th scope="col" className="col-years">
                    Years
                  </th>
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((group) => (
                  <GroupRows key={group} group={group} rows={stackRows.filter((r) => r.group === group)} />
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal className="card" delay={80}>
            <h3 className="col-title">Public repositories by primary language</h3>
            <ul className="lang-bars">
              {repoLanguages.map((lang) => (
                <li key={lang.name} className="lang-bar">
                  <span>{lang.name}</span>
                  <span className="track">
                    <span className="fill" style={{ width: `${(lang.count / maxLang) * 82}%` }} />
                    <span className="count">{lang.count}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="fine mt-5">
              {OWN_PUBLIC_REPOS} of my {PUBLIC_REPOS} public repositories are my own; the rest are forks. Counted{" "}
              {COUNTED_ON}. Private work, which is most of 2026, is not included. &ldquo;Other&rdquo; covers CSS, Shell,
              PL/pgSQL, COBOL, a Jupyter notebook and my profile README.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function GroupRows({ group, rows }: { group: string; rows: StackRow[] }) {
  return (
    <>
      <tr className="group-row">
        <th scope="colgroup" colSpan={stackYears.length + 2}>
          {group}
        </th>
      </tr>
      {rows.map((row) => (
        <tr key={row.name}>
          <th scope="row">{row.name}</th>
          {stackYears.map((y) => {
            const used = row.years.includes(y);
            return (
              <td key={y}>
                <span className={`cell-dot${used ? "" : " is-empty"}`} aria-hidden="true" />
                <span className="sr-only">{used ? "used" : "not used"}</span>
              </td>
            );
          })}
          <td className="years-count col-years">{row.years.length}</td>
        </tr>
      ))}
    </>
  );
}

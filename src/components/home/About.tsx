import { about, education, honoursModules, certifications, CERTIFICATIONS_URL } from "@/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import TextLinks from "@/components/ui/TextLinks";

export default function About() {
  const [hons, bsc] = education;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHead
            id="about-title"
            index="01"
            eyebrow="About"
            title="I build across the stack, and now I'm learning how to defend it."
          />
        </Reveal>

        <Reveal className="about-grid">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="prose">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <div className="edu">
          <div className="edu-side">
            <Reveal className="degree is-primary">
              <p className="eyebrow">Education</p>
              <h3 className="degree-title">{hons.qualification}</h3>
              <p className="degree-meta">
                {hons.institution} <span aria-hidden="true">·</span> {hons.dateLabel}
              </p>
              <p className="degree-status">{hons.status}</p>
              {hons.focus && (
                <p className="degree-focus">
                  <span className="degree-focus-label">Focus</span> {hons.focus.join(" · ")}
                </p>
              )}
              <p className="degree-text">{hons.summary}</p>
            </Reveal>

            <Reveal className="degree">
              <h3 className="degree-title is-small">{bsc.qualification}</h3>
              <p className="degree-meta">
                {bsc.institution} <span aria-hidden="true">·</span> {bsc.dateLabel}
              </p>
              <p className="degree-text">{bsc.summary}</p>
            </Reveal>

            <Reveal>
              <div className="col-head">
                <h3 className="col-title">Recognition</h3>
                <a
                  className="col-link"
                  href={CERTIFICATIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="All certificates on LinkedIn (opens in a new tab)"
                  title="All certificates on LinkedIn"
                >
                  <i className="bx bx-right-top-arrow-circle" aria-hidden="true" />
                </a>
              </div>
              <ul className="ledger is-tight">
                {certifications.map((cert) => (
                  <li key={`${cert.date}-${cert.name}`}>
                    <span className="ledger-key">{cert.date.slice(0, 4)}</span>
                    <span>
                      {cert.name}
                      <span className="text-ink-3"> · {cert.issuer}</span>
                      {cert.note && <span className="ledger-note">{cert.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <h3 className="col-title">Honours modules</h3>
            <ul className="ledger">
              {honoursModules.map((module) => (
                <li key={module.code}>
                  <span className="ledger-key">{module.code}</span>
                  <div className="ledger-body">
                    <h4>
                      {module.name} <span className="ledger-term">{module.term}</span>
                    </h4>
                    <p>{module.text}</p>
                    {module.links && <TextLinks links={module.links} context={module.code} />}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { experience, experienceLede } from "@/data";
import { Role } from "@/types";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import StackLine from "@/components/ui/StackLine";
import TextLinks from "@/components/ui/TextLinks";

function RoleBody({ role }: { role: Role }) {
  if (role.kind === "support") {
    return <p className="role-summary">{role.bullets[0]}</p>;
  }

  return (
    <>
      {role.summary && <p className="role-summary">{role.summary}</p>}

      {role.bullets.length > 0 && (
        <ul className="role-bullets">
          {role.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}

      {role.children && (
        <ul className="role-clients">
          {role.children.map((child) => (
            <li key={child.name}>
              <div className="role-client-head">
                <h4>{child.name}</h4>
                <span className="role-date">{child.dateLabel}</span>
              </div>
              <p>{child.text}</p>
              {child.href && (
                <TextLinks
                  links={[{ label: child.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""), href: child.href }]}
                  context={child.name}
                />
              )}
            </li>
          ))}
        </ul>
      )}

      <StackLine items={role.stack} />
      {role.links && <TextLinks links={role.links} context={role.company} />}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <Reveal>
          <SectionHead
            id="experience-title"
            index="02"
            eyebrow="Experience"
            title="Where I've worked"
            lede={experienceLede}
          />
        </Reveal>

        <ol className="roles">
          {experience.map((role) => (
            <Reveal
              as="li"
              key={role.id}
              className={`role${role.current ? " is-current" : ""}${role.kind === "support" ? " is-compact" : ""}`}
            >
              <div className="role-when">
                <span className="role-date">{role.dateLabel}</span>
                {role.location && <span className="role-place">{role.location}</span>}
                {role.current && (
                  <span className="role-now">
                    <span className="live-dot" aria-hidden="true" />
                    Current
                  </span>
                )}
              </div>
              <div className="role-main">
                <h3 className="role-title">
                  {role.title}
                  <span className="role-org">{role.company}</span>
                </h3>
                <RoleBody role={role} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

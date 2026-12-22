import { projects, GITHUB_PROFILE, PUBLIC_REPOS } from "@/data";
import { LinkItem, Project } from "@/types";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import StackLine from "@/components/ui/StackLine";
import TextLinks from "@/components/ui/TextLinks";

function linksOf(project: Project): LinkItem[] {
  return [
    ...(project.liveLink ? [{ label: "Live", href: project.liveLink }] : []),
    ...(project.githubLink ? [{ label: "Code", href: project.githubLink }] : []),
    ...(project.extraLinks ?? []),
  ];
}

const num = (i: number) => String(i + 1).padStart(2, "0");

function Featured({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal as="article" className="card feature" delay={index * 80}>
      <p className="feature-meta">
        <span className="mono">{num(index)}</span>
        {project.kind} · {project.year}
      </p>
      <h3 className="feature-title">{project.title}</h3>
      <p className="feature-desc">{project.description}</p>
      <div className="feature-foot">
        <StackLine items={project.tags} />
        <TextLinks links={linksOf(project)} context={project.title} />
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <span id="Portfolio" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <SectionHead
            id="projects-title"
            index="03"
            eyebrow="Projects"
            title="Things I've built"
            lede="A startup I co-founded, client sites, Honours work and the projects that taught me the most."
          />
        </Reveal>

        <div className="feature-grid">
          {featured.map((project, index) => (
            <Featured key={project.slug} project={project} index={index} />
          ))}
        </div>

        <ol className="project-index" start={featured.length + 1}>
          {rest.map((project, i) => (
            <Reveal as="li" key={project.slug} className="project-row">
              <span className="project-num mono" aria-hidden="true">
                {num(featured.length + i)}
              </span>
              <div className="project-main">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <StackLine items={project.tags} />
              </div>
              <div className="project-aside">
                <p className="project-kind">
                  {project.kind} · {project.year}
                </p>
                <TextLinks links={linksOf(project)} context={project.title} />
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="projects-foot">
          <ButtonLink href={GITHUB_PROFILE} variant="link" icon="bxl-github" iconEnd="bx-right-arrow-alt">
            All {PUBLIC_REPOS} repositories on GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

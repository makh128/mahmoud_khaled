import { useEffect } from "react";
import type { Project } from "./ProjectsHelper.ts";
import { nextProject, projectMeta, ProjectVisual } from "./projectMeta.tsx";
import { TransitionLink } from "../router.tsx";
import { LineReveal, Magnetic, Reveal } from "./ui.tsx";

/**
 * Standalone case-study page per project, Dennis-style:
 * giant title, meta row, hero visual, story sections, next-project footer.
 * Content comes only from ProjectsHelper data — nothing invented.
 */
export default function ProjectPage({ project }: { project: Project }) {
  const m = projectMeta[project.name];
  const next = nextProject(project);
  const nextMeta = projectMeta[next.name];
  const stack = project.features.find((f) => f.title === "Tech Stack");
  const story = project.features.filter((f) => f.title !== "Tech Stack");

  useEffect(() => {
    document.title = `${m.short} — Mahmoud Khaled`;
    return () => {
      document.title = "Mahmoud Khaled — Web & Mobile Developer";
    };
  }, [m.short]);

  return (
    <article className="project-page">
      <header className="project-hero">
        <Reveal>
          <TransitionLink to="/" label="Home" hash="#work" className="back-link">
            ← All work
          </TransitionLink>
        </Reveal>
        <h1 className="project-title">
          <LineReveal lines={[<>{m.short}</>]} />
        </h1>
        <Reveal delay={150}>
          <dl className="project-meta">
            <div>
              <dt>Role / Service</dt>
              <dd>{m.role}</dd>
            </div>
            <div>
              <dt>Deliverable</dt>
              <dd>Case study</dd>
            </div>
            {project.url && (
              <div>
                <dt>Live</dt>
                <dd>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live site ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </Reveal>
        <Reveal delay={250}>
          <ProjectVisual project={project} large />
        </Reveal>
      </header>

      <section className="project-body">
        <Reveal>
          <p className="project-lede">{project.description}</p>
        </Reveal>

        {story.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 60}>
            <div className="project-section">
              <span className="project-section-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>{feature.title}</h2>
                {feature.details.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {stack && (
          <Reveal>
            <div className="project-section">
              <span className="project-section-index">
                {String(story.length + 1).padStart(2, "0")}
              </span>
              <div>
                <h2>Tech stack</h2>
                <ul className="stack-chips">
                  {stack.details[0]
                    .replace(/\.$/, "")
                    .split(",")
                    .map((tech) => (
                      <li key={tech.trim()}>{tech.trim()}</li>
                    ))}
                </ul>
              </div>
            </div>
          </Reveal>
        )}

        {project.url && (
          <Reveal>
            <Magnetic>
              <a
                className="circle-cta circle-cta--gold"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Live site ↗</span>
              </a>
            </Magnetic>
          </Reveal>
        )}
      </section>

      <footer className="next-project">
        <p className="section-label">Next project</p>
        <TransitionLink
          to={`/work/${nextMeta.slug}`}
          label={nextMeta.short}
          className="next-project-link"
        >
          <span className="next-project-name">{nextMeta.short}</span>
          <span className="next-project-role">{nextMeta.role}</span>
          <span className="next-project-arrow" aria-hidden="true">
            →
          </span>
        </TransitionLink>
      </footer>
    </article>
  );
}

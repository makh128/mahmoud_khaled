import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ProjectsData, type Project } from "./ProjectsHelper.ts";
import { Reveal } from "./ui.tsx";

/** The four strongest pieces, in presentation order. */
const featuredNames = [
  "Hakeem (حكيم) - Mobile App",
  "ExpertEx",
  "Campanya",
  "ExpertEx Cut - Browser Video Editor",
];

const meta: Record<string, { short: string; role: string; hue: string }> = {
  "Hakeem (حكيم) - Mobile App": {
    short: "Hakeem",
    role: "Mobile App — Expo",
    hue: "linear-gradient(135deg,#3a2f14,#141517 70%)",
  },
  ExpertEx: {
    short: "ExpertEx",
    role: "AI Platform — Web",
    hue: "linear-gradient(135deg,#2c2410,#141517 70%)",
  },
  Campanya: {
    short: "Campanya",
    role: "SaaS Dashboard — Web",
    hue: "linear-gradient(135deg,#33270f,#141517 70%)",
  },
  "ExpertEx Cut - Browser Video Editor": {
    short: "ExpertEx Cut",
    role: "Browser Video Editor",
    hue: "linear-gradient(135deg,#26200f,#141517 70%)",
  },
};

const featured: Project[] = featuredNames
  .map((name) => ProjectsData.find((p) => p.name === name))
  .filter((p): p is Project => Boolean(p));

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const m = meta[project.name];
  return (
    <div
      className={`project-visual ${large ? "is-large" : ""}`}
      style={{ background: m.hue }}
      aria-hidden="true"
    >
      <span className="project-visual-initial">{m.short.charAt(0)}</span>
      <span className="project-visual-name">{m.short}</span>
      <span className="project-visual-note">Screenshot coming soon</span>
    </div>
  );
}

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const onMouseMove = (e: MouseEvent) => {
    const preview = previewRef.current;
    const section = sectionRef.current;
    if (!preview || !section) return;
    const rect = section.getBoundingClientRect();
    preview.style.transform = `translate(${e.clientX - rect.left}px, ${
      e.clientY - rect.top
    }px) translate(-50%, -55%) rotate(${
      hovered !== null && hovered % 2 ? 3 : -3
    }deg)`;
  };

  // Parallax media strip: rows drift opposite ways with scroll.
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const el = stripRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      el.style.setProperty("--strip-x", `${(progress - 0.5) * 120}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="section work"
      id="work"
      ref={sectionRef}
      onMouseMove={onMouseMove}
    >
      <Reveal>
        <p className="section-label">Selected work</p>
        <h2 className="section-title">
          Recent work<span className="gold">.</span>
        </h2>
      </Reveal>

      <div
        ref={previewRef}
        className={`hover-preview ${hovered !== null ? "is-active" : ""}`}
        aria-hidden="true"
      >
        {hovered !== null && (
          <>
            <ProjectVisual project={featured[hovered]} />
            <span className="hover-view">View</span>
          </>
        )}
      </div>

      <ul className="work-list" onMouseLeave={() => setHovered(null)}>
        {featured.map((project, i) => {
          const m = meta[project.name];
          const isOpen = expanded === i;
          return (
            <li
              key={project.name}
              className={`work-row ${hovered !== null && hovered !== i ? "is-dim" : ""}`}
              onMouseEnter={() => setHovered(i)}
            >
              <button
                className="work-row-head"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <span className="work-name">{m.short}</span>
                <span className="work-role">{m.role}</span>
                <span className="work-year">Case study</span>
                <span className={`work-plus ${isOpen ? "is-open" : ""}`}>+</span>
              </button>
              <div className={`work-story ${isOpen ? "is-open" : ""}`}>
                <div className="work-story-inner">
                  <ProjectVisual project={project} large />
                  <div className="work-story-text">
                    <p className="work-desc">{project.description}</p>
                    {project.features.map((f) => (
                      <div className="work-feature" key={f.title}>
                        <h4>{f.title}</h4>
                        {f.details.map((d) => (
                          <p key={d}>{d}</p>
                        ))}
                      </div>
                    ))}
                    {project.url && (
                      <a
                        className="pill-btn pill-btn--gold"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Visit live site ↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="media-strip" ref={stripRef} aria-hidden="true">
        {[0, 1].map((row) => (
          <div className={`strip-row strip-row--${row}`} key={row}>
            {[...featured, ...featured].map((p, i) => (
              <div className="strip-card" key={`${p.name}-${i}`}>
                <ProjectVisual project={p} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

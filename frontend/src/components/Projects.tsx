import { useRef, useState, type MouseEvent } from "react";
import { featured, projectMeta, ProjectVisual } from "./projectMeta.tsx";
import { TransitionLink } from "../router.tsx";
import { Reveal } from "./ui.tsx";

/* Home section 3 of 4 — Dennis-style recent work on white. */
export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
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

  return (
    <section
      className="section work home-work"
      id="work"
      ref={sectionRef}
      onMouseMove={onMouseMove}
    >
      <Reveal>
        <p className="recent-work-label">Recent work</p>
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
          const m = projectMeta[project.name];
          return (
            <li
              key={project.name}
              className={`work-row ${hovered !== null && hovered !== i ? "is-dim" : ""}`}
              onMouseEnter={() => setHovered(i)}
            >
              <TransitionLink
                to={`/work/${m.slug}`}
                label={m.short}
                className="work-row-head"
                aria-label={`Open ${m.short} case study`}
              >
                <span className="work-name">{m.short}</span>
                <span className="work-role">{m.services}</span>
              </TransitionLink>
            </li>
          );
        })}
      </ul>

      <Reveal>
        <div className="more-work-wrap">
          <TransitionLink to="/work" label="Work" className="more-work-pill">
            <span>
              More work<sup>6</sup>
            </span>
          </TransitionLink>
        </div>
      </Reveal>
    </section>
  );
}

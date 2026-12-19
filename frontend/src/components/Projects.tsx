import { useEffect, useRef, useState, type MouseEvent } from "react";
import { featured, projectMeta, ProjectVisual } from "./projectMeta.tsx";
import { TransitionLink } from "../router.tsx";
import { Reveal } from "./ui.tsx";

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
                <span className="work-role">{m.role}</span>
                <span className="work-year">Case study</span>
                <span className="work-plus" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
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

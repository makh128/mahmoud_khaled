import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { allProjects, projectMeta } from "./projectMeta.tsx";
import type { Project } from "./ProjectsHelper.ts";
import { TransitionLink } from "../router.tsx";
import { LineReveal } from "./ui.tsx";

type Filter = "all" | "web" | "mobile";
type View = "list" | "grid";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

/**
 * Labeled placeholder panel in a calm per-project colour, until real
 * screenshots are provided. Used for the list hover preview and the
 * inset visual inside each grid panel.
 */
function WorkVisual({ project }: { project: Project }) {
  const m = projectMeta[project.name];
  return (
    <div className="work-visual" style={{ background: m.panel }} aria-hidden="true">
      <span className="work-visual-initial">{m.short.charAt(0)}</span>
      <span className="work-visual-name">{m.short}</span>
      <span className="work-visual-note">Screenshot coming soon</span>
    </div>
  );
}

/**
 * Dennis-style /work page: white canvas, huge heading at the inner
 * inset, filter pills + list/grid toggle, then either the table-like
 * project list (cursor-chasing preview with blue View disc) or the
 * two-column grid of square panels. Exactly his divisions, Mo's
 * real projects.
 */
export default function WorkPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>("list");
  const [hovered, setHovered] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const counts: Record<Filter, number> = {
    all: allProjects.length,
    web: allProjects.filter((p) => projectMeta[p.name].category === "web")
      .length,
    mobile: allProjects.filter(
      (p) => projectMeta[p.name].category === "mobile"
    ).length,
  };
  const visible = allProjects.filter(
    (p) => filter === "all" || projectMeta[p.name].category === filter
  );
  const hoveredProject = visible.find((p) => p.name === hovered);

  /* Cursor follower: fixed-position preview/disc lerped toward the
     pointer so the View badge stays centered exactly on the cursor. */
  const cursor = useRef({ x: 0, y: 0, tx: 0, ty: 0, init: false });
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const c = cursor.current;
      c.x += (c.tx - c.x) * 0.16;
      c.y += (c.ty - c.y) * 0.16;
      const t = `translate(${c.x}px, ${c.y}px) translate(-50%, -50%)`;
      if (previewRef.current) previewRef.current.style.transform = t;
      if (discRef.current) discRef.current.style.transform = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMouseMove = (e: MouseEvent) => {
    const c = cursor.current;
    c.tx = e.clientX;
    c.ty = e.clientY;
    if (!c.init) {
      c.x = c.tx;
      c.y = c.ty;
      c.init = true;
    }
  };

  return (
    <section
      className="work-page"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setHovered(null)}
    >
      <h1 className="work-title">
        <LineReveal
          lines={[<>Building web &amp; mobile</>, <>products that ship</>]}
        />
      </h1>

      <div className="work-controls">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`work-filter ${filter === f.id ? "is-active" : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setHovered(null);
              }}
            >
              {f.label}
              <sup>{counts[f.id]}</sup>
            </button>
          ))}
        </div>

        <div className="work-view-toggle" role="group" aria-label="Change view">
          <button
            type="button"
            className={`work-view-btn ${view === "list" ? "is-active" : ""}`}
            aria-pressed={view === "list"}
            aria-label="List view"
            onClick={() => setView("list")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button
            type="button"
            className={`work-view-btn ${view === "grid" ? "is-active" : ""}`}
            aria-pressed={view === "grid"}
            aria-label="Grid view"
            onClick={() => setView("grid")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="4" width="7" height="7" />
              <rect x="13" y="4" width="7" height="7" />
              <rect x="4" y="13" width="7" height="7" />
              <rect x="13" y="13" width="7" height="7" />
            </svg>
          </button>
        </div>
      </div>

      {view === "list" ? (
        <div className="work-table" key={`list-${filter}`}>
          <div
            ref={previewRef}
            className={`work-preview ${hoveredProject ? "is-active" : ""}`}
            aria-hidden="true"
          >
            {hoveredProject && (
              <>
                <WorkVisual project={hoveredProject} />
                <span className="work-view-disc">View</span>
              </>
            )}
          </div>

          <div className="work-table-head" aria-hidden="true">
            <span>Project</span>
            <span>Location</span>
            <span>Services</span>
            <span>Year</span>
          </div>
          <ul className="work-rows" onMouseLeave={() => setHovered(null)}>
            {visible.map((project, i) => {
              const m = projectMeta[project.name];
              return (
                <li
                  key={project.name}
                  className={`work-table-row ${
                    hovered !== null && hovered !== project.name ? "is-dim" : ""
                  }`}
                  style={{ "--row-delay": `${i * 70}ms` } as CSSProperties}
                  onMouseEnter={() => setHovered(project.name)}
                >
                  <TransitionLink
                    to={`/work/${m.slug}`}
                    label={m.short}
                    className="work-table-link"
                    aria-label={`Open ${m.short} case study`}
                  >
                    <span className="work-table-name">{m.short}</span>
                    <span className="work-table-cell">{m.location}</span>
                    <span className="work-table-cell">{m.services}</span>
                    <span className="work-table-cell">—</span>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="work-grid-wrap" key={`grid-${filter}`}>
          <div
            ref={discRef}
            className={`work-grid-disc ${hoveredProject ? "is-active" : ""}`}
            aria-hidden="true"
          >
            View
          </div>
          <ul className="work-grid" onMouseLeave={() => setHovered(null)}>
            {visible.map((project, i) => {
              const m = projectMeta[project.name];
              return (
                <li
                  key={project.name}
                  className="work-card"
                  style={{ "--row-delay": `${i * 80}ms` } as CSSProperties}
                  onMouseEnter={() => setHovered(project.name)}
                >
                  <TransitionLink
                    to={`/work/${m.slug}`}
                    label={m.short}
                    className="work-card-link"
                    aria-label={`Open ${m.short} case study`}
                  >
                    <div
                      className="work-card-panel"
                      style={{ background: m.panel }}
                    >
                      <div className="work-card-inset">
                        <WorkVisual project={project} />
                      </div>
                    </div>
                    <h2 className="work-card-title">{m.short}</h2>
                    <div className="work-card-meta">
                      <span>{m.services}</span>
                      <span>—</span>
                    </div>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="work-end">
        <TransitionLink to="/contact" label="Contact" className="work-end-pill">
          <span>Start a project</span>
        </TransitionLink>
      </div>
    </section>
  );
}

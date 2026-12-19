import { useEffect, useRef, useState, type MouseEvent } from "react";
import { featured, projectMeta } from "./projectMeta.tsx";
import { HoverPreview, makeCursorFollower } from "./HoverPreview.tsx";
import { TransitionLink } from "../router.tsx";
import { Reveal } from "./ui.tsx";

/* Home section 3 of 4 — Dennis-style recent work on white. */
export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const follower = useRef(makeCursorFollower());

  useEffect(() => follower.current.start(() => previewRef.current), []);

  const onMouseMove = (e: MouseEvent) =>
    follower.current.move(e.clientX, e.clientY);

  return (
    <section className="section work home-work" id="work" onMouseMove={onMouseMove}>
      <HoverPreview
        ref={previewRef}
        projects={featured}
        activeIndex={hovered}
      />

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
              More work<sup>{featured.length}</sup>
            </span>
          </TransitionLink>
        </div>
      </Reveal>
    </section>
  );
}

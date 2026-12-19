import { forwardRef, useEffect, useState } from "react";
import type { Project } from "./ProjectsHelper.ts";
import { projectMeta } from "./projectMeta.tsx";

/**
 * Dennis-style hover preview: a fixed square window that follows the
 * cursor (parent sets the transform), with a vertical stack of project
 * panels inside. Moving between rows slides the stack up/down to the
 * active project — an inner scroll — instead of swapping one image.
 * Blue View badge sits dead-center of the window.
 */
export const HoverPreview = forwardRef<
  HTMLDivElement,
  { projects: Project[]; activeIndex: number | null }
>(function HoverPreview({ projects, activeIndex }, ref) {
  /* Keep the stack parked on the last project while fading out. */
  const [parked, setParked] = useState(0);
  useEffect(() => {
    if (activeIndex !== null) setParked(activeIndex);
  }, [activeIndex]);
  const shown = activeIndex ?? parked;
  return (
    <div
      ref={ref}
      className={`preview-window ${activeIndex !== null ? "is-active" : ""}`}
      aria-hidden="true"
    >
      <div
        className="preview-stack"
        style={{
          transform: `translateY(-${shown * 100}%)`,
        }}
      >
        {projects.map((project) => {
          const m = projectMeta[project.name];
          return (
            <div
              key={project.name}
              className="preview-panel"
              style={{ background: m.panel }}
            >
              <div className="preview-inset">
                {m.image ? (
                  <img src={m.image} alt="" loading="lazy" />
                ) : (
                  <>
                    <span className="preview-initial">{m.short.charAt(0)}</span>
                    <span className="preview-name">{m.short}</span>
                    <span className="preview-note">Screenshot coming soon</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <span className="preview-view">View</span>
    </div>
  );
});

/**
 * Cursor follower shared by home + /work list: lerps a fixed element
 * toward the pointer and adds a subtle tilt from horizontal velocity,
 * like Dennis's card leaning as it travels.
 */
export function makeCursorFollower() {
  const c = { x: 0, y: 0, tx: 0, ty: 0, tilt: 0, init: false };
  return {
    move(clientX: number, clientY: number) {
      c.tx = clientX;
      c.ty = clientY;
      if (!c.init) {
        c.x = clientX;
        c.y = clientY;
        c.init = true;
      }
    },
    start(el: () => HTMLElement | null) {
      let raf = 0;
      const tick = () => {
        const vx = c.tx - c.x;
        c.x += vx * 0.14;
        c.y += (c.ty - c.y) * 0.14;
        const targetTilt = Math.max(-4, Math.min(4, vx * 0.02));
        c.tilt += (targetTilt - c.tilt) * 0.08;
        const node = el();
        if (node) {
          node.style.transform = `translate(${c.x}px, ${c.y}px) translate(-50%, -50%) rotate(${c.tilt.toFixed(2)}deg)`;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    },
  };
}

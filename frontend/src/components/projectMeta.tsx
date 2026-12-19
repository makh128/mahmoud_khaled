import { ProjectsData, type Project } from "./ProjectsHelper.ts";

export interface ProjectMeta {
  slug: string;
  short: string;
  role: string;
  hue: string;
}

export const projectMeta: Record<string, ProjectMeta> = {
  "Hakeem (حكيم) - Mobile App": {
    slug: "hakeem",
    short: "Hakeem",
    role: "Mobile App — Expo",
    hue: "linear-gradient(135deg,#3a2f14,#141517 70%)",
  },
  ExpertEx: {
    slug: "expertex",
    short: "ExpertEx",
    role: "AI Platform — Web",
    hue: "linear-gradient(135deg,#2c2410,#141517 70%)",
  },
  Campanya: {
    slug: "campanya",
    short: "Campanya",
    role: "SaaS Dashboard — Web",
    hue: "linear-gradient(135deg,#33270f,#141517 70%)",
  },
  "ExpertEx Cut - Browser Video Editor": {
    slug: "expertex-cut",
    short: "ExpertEx Cut",
    role: "Browser Video Editor",
    hue: "linear-gradient(135deg,#26200f,#141517 70%)",
  },
};

/** The four strongest pieces, in presentation order. */
const featuredNames = Object.keys(projectMeta);

export const featured: Project[] = featuredNames
  .map((name) => ProjectsData.find((p) => p.name === name))
  .filter((p): p is Project => Boolean(p));

export function projectBySlug(slug: string): Project | undefined {
  return featured.find((p) => projectMeta[p.name].slug === slug);
}

export function nextProject(project: Project): Project {
  const i = featured.indexOf(project);
  return featured[(i + 1) % featured.length];
}

/** Labeled CSS placeholder until real screenshots are provided. */
export function ProjectVisual({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  const m = projectMeta[project.name];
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

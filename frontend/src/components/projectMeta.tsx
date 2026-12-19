import { ProjectsData, type Project } from "./ProjectsHelper.ts";

export interface ProjectMeta {
  slug: string;
  short: string;
  role: string;
  hue: string;
  category: "web" | "mobile";
  services: string;
  location: string;
  /** Calm panel colour for the white /work page. */
  panel: string;
  /** Real cover image (own assets) when available. */
  image?: string;
}

export const projectMeta: Record<string, ProjectMeta> = {
  ExpertEx: { slug: "expertex", short: "ExpertEx", role: "AI Platform — Web & Mobile", hue: "linear-gradient(135deg,#2c2410,#141517 70%)", category: "web", services: "Web Development", location: "Cairo, Egypt", panel: "#dfe3ea", image: "/images/expertex-hero.svg" },
  Esos: { slug: "esos", short: "Esos", role: "AI Business Platform — Web", hue: "linear-gradient(135deg,#33200f,#141517 70%)", category: "web", services: "Web Development", location: "Cairo, Egypt", panel: "#f0e2d8", image: "/images/esos-hero.svg" },
  Zimam: { slug: "zimam", short: "Zimam", role: "Web Design Company — Web", hue: "linear-gradient(135deg,#1d2a10,#141517 70%)", category: "web", services: "Web Development", location: "Cairo, Egypt", panel: "#e2ecd8", image: "/images/zimam-hero.svg" },
};

/** Same three projects as the CV, home + /work. */
const featuredNames = ["ExpertEx", "Esos", "Zimam"];

/** Every real project, in presentation order (/work page). */
const allNames = [...featuredNames];

export const featured: Project[] = featuredNames
  .map((name) => ProjectsData.find((p) => p.name === name))
  .filter((p): p is Project => Boolean(p));

export const allProjects: Project[] = allNames
  .map((name) => ProjectsData.find((p) => p.name === name))
  .filter((p): p is Project => Boolean(p));

export function projectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => projectMeta[p.name].slug === slug);
}

export function nextProject(project: Project): Project {
  const i = allProjects.indexOf(project);
  return allProjects[(i + 1) % allProjects.length];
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
  if (m.image) {
    return (
      <div className={`project-visual has-image ${large ? "is-large" : ""}`}>
        <img src={m.image} alt={`${m.short} website screenshot`} loading="lazy" />
      </div>
    );
  }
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

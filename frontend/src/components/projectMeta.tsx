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
  "Hakeem (حكيم) - Mobile App": {
    slug: "hakeem",
    short: "Hakeem",
    role: "Mobile App — Expo",
    hue: "linear-gradient(135deg,#3a2f14,#141517 70%)",
    category: "mobile",
    services: "Mobile Development",
    location: "Cairo, Egypt",
    panel: "#dfe8dd",
  },
  ExpertEx: {
    slug: "expertex",
    short: "ExpertEx",
    role: "AI Platform — Web",
    hue: "linear-gradient(135deg,#2c2410,#141517 70%)",
    category: "web",
    services: "Web Development",
    location: "Cairo, Egypt",
    panel: "#dfe3ea",
    image:
      "https://assets.expertex.ai/web-assets/landing/expertexagent/slider/01-product-grid-skincare.2d33fe8a.webp",
  },
  Campanya: {
    slug: "campanya",
    short: "Campanya",
    role: "SaaS Dashboard — Web",
    hue: "linear-gradient(135deg,#33270f,#141517 70%)",
    category: "web",
    services: "Web Development",
    location: "Cairo, Egypt",
    panel: "#f0e4d8",
  },
  "ExpertEx Cut - Browser Video Editor": {
    slug: "expertex-cut",
    short: "ExpertEx Cut",
    role: "Browser Video Editor",
    hue: "linear-gradient(135deg,#26200f,#141517 70%)",
    category: "web",
    services: "Web Development",
    location: "Cairo, Egypt",
    panel: "#e8dfe3",
  },
  Lintari: {
    slug: "lintari",
    short: "Lintari",
    role: "AI Brand Monitoring — Web",
    hue: "linear-gradient(135deg,#14262a,#141517 70%)",
    category: "web",
    services: "Web Development",
    location: "Cairo, Egypt",
    panel: "#dde8e6",
  },
  "ExpertEx Admin Dashboard": {
    slug: "expertex-admin",
    short: "ExpertEx Admin",
    role: "Admin Dashboard — Web",
    hue: "linear-gradient(135deg,#232323,#141517 70%)",
    category: "web",
    services: "Web Development",
    location: "Cairo, Egypt",
    panel: "#e6e6e2",
  },
};

/** The four strongest pieces, in presentation order (home page). */
const featuredNames = [
  "Hakeem (حكيم) - Mobile App",
  "ExpertEx",
  "Campanya",
  "ExpertEx Cut - Browser Video Editor",
];

/** Every real project, in presentation order (/work page). */
const allNames = [...featuredNames, "Lintari", "ExpertEx Admin Dashboard"];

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
        <img src={m.image} alt={`${m.short} — AI-generated product photography`} loading="lazy" />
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

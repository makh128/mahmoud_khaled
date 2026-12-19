import { useEffect, useRef } from "react";
import type { Project } from "./ProjectsHelper.ts";
import {
  allProjects,
  nextProject,
  projectMeta,
  ProjectVisual,
} from "./projectMeta.tsx";
import { TransitionLink } from "../router.tsx";
import { LineReveal, Magnetic, Reveal } from "./ui.tsx";

/**
 * Case-study page, Dennis /work/twice structure: giant title, meta row,
 * hero media with blue Live-site circle, pale sage media sections with
 * laptop mockups, full-bleed dark media, mobile cards, Next-case footer.
 * ExpertEx uses its real assets from expertex.ai; other projects keep
 * labeled placeholders until screenshots are provided.
 */

const A = "https://assets.expertex.ai/web-assets/landing";
const expertexMedia = {
  hero: `${A}/expertexagent/slider/01-product-grid-skincare.2d33fe8a.webp`,
  laptopVideo: `${A}/reelsection/compressed/tutorial-ugc.62c99295.mp4`,
  laptopPoster: `${A}/reelsection/tutorial-ugc.6094df2d.jpg`,
  dark: `${A}/expertexagent/slider/03-dramatic-editorial-bags.8dca21d2.webp`,
  fullBleed: `${A}/expertexagent/slider/07-lens-reflection-fragrance.dbf9ef0a.webp`,
  laptop2: `${A}/expertexagent/slider/02-lens-reflection-watches.2766e079.webp`,
  cards: [
    `${A}/ugc/video2.297ed2ea.jpg`,
    `${A}/ugc/video4.e021009c.jpg`,
    `${A}/ugc/video6.632bd20b.jpg`,
  ],
  cardVideo: `${A}/reelsection/selfie-testimonial.7c368425.mp4`,
  cardPoster: `${A}/reelsection/selfie-testimonial.e06ba7c7.jpg`,
};

const expertexInfo = {
  lede: "ExpertEx is an AI creative platform for online stores. Paste a Shopify, Amazon or Etsy product or store link — or upload a photo — and it generates product photography, try-ons, UGC videos, video ads and full campaigns, ready to publish.",
  features: [
    "Product photos & try-on from a link or upload",
    "UGC videos, reels and video ads with AI avatars",
    "Voiceovers in 50+ languages",
    "Expertex Agent — full campaigns from one product",
    "Storyboard studio, 100+ templates, 200+ hooks",
    "18 image apps, 11 video apps, 5 voice apps",
    "Team collaboration with brand consistency",
  ],
};

function Laptop({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <figure className="case-laptop" aria-label={label}>
      <div className="case-laptop-screen">{children}</div>
      <div className="case-laptop-base" aria-hidden="true" />
    </figure>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const m = projectMeta[project.name];
  const next = nextProject(project);
  const nextMeta = projectMeta[next.name];
  const isExpertEx = m.slug === "expertex";
  const stack = project.features.find((f) => f.title === "Tech Stack");
  const story = project.features.filter((f) => f.title !== "Tech Stack");
  const liveUrl = isExpertEx
    ? "https://expertex.ai"
    : m.slug === "lintari"
      ? undefined
      : project.url;
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = `${m.short} — Mahmoud Khaled`;
    return () => {
      document.title = "Mahmoud Khaled — Web & Mobile Developer";
    };
  }, [m.short]);

  /* Gentle parallax on hero + cards via a CSS variable. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--py", String(window.scrollY));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const media = (kind: string, alt: string) =>
    isExpertEx ? (
      <img
        src={expertexMedia[kind as keyof typeof expertexMedia] as string}
        alt={alt}
        loading="lazy"
      />
    ) : (
      <ProjectVisual project={project} large />
    );

  return (
    <article className="case-page" ref={rootRef}>
      <header className="case-hero">
        <h1 className="case-title">
          <LineReveal lines={[<>{m.short}</>]} />
        </h1>
        <Reveal delay={150}>
          <dl className="case-meta">
            <div>
              <dt>Role / Services</dt>
              <dd>
                {m.role}
                <br />
                {m.services}
              </dd>
            </div>
            <div>
              <dt>Credits / Stack</dt>
              <dd>
                {stack
                  ? stack.details[0].replace(/\.$/, "")
                  : "Design & development"}
              </dd>
            </div>
            <div>
              <dt>Location & Year</dt>
              <dd>{m.location}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={220}>
          <p className="case-lede">
            {isExpertEx ? expertexInfo.lede : project.description}
          </p>
        </Reveal>
      </header>

      <section className="case-hero-media">
        <div className="case-hero-frame">
          {media("hero", "ExpertEx — AI product photography grid")}
        </div>
        {liveUrl && (
          <div className="case-live"><Magnetic>
            <a
              className="case-live-circle"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live site ↗
            </a>
          </Magnetic></div>
        )}
      </section>

      <section className="case-sage">
        <Reveal>
          <Laptop label={`${m.short} in a laptop mockup`}>
            {isExpertEx ? (
              <video
                src={expertexMedia.laptopVideo}
                poster={expertexMedia.laptopPoster}
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              <ProjectVisual project={project} large />
            )}
          </Laptop>
        </Reveal>

        <Reveal>
          <div className="case-features">
            <h2>{isExpertEx ? "What it does" : "Highlights"}</h2>
            <ul>
              {(isExpertEx
                ? expertexInfo.features
                : story.map((f) => f.title)
              ).map((item, i) => (
                <li key={item}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
            {isExpertEx && (
              <p className="case-app-link">
                The product lives at{" "}
                <a href="https://expertex.ai" target="_blank" rel="noopener noreferrer">
                  expertex.ai
                </a>{" "}
                and the app at{" "}
                <a
                  href="https://www.app.expertex.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  app.expertex.ai
                </a>
                .
              </p>
            )}
          </div>
        </Reveal>

        <Reveal>
          <div className="case-dark-block">
            {media("dark", "ExpertEx — editorial product shot")}
          </div>
        </Reveal>
      </section>

      <section className="case-fullbleed">
        {media("fullBleed", "ExpertEx — fragrance campaign visual")}
      </section>

      <section className="case-sage">
        <Reveal>
          <Laptop label={`${m.short} campaign visual in a laptop mockup`}>
            {media("laptop2", "ExpertEx — watch product photography")}
          </Laptop>
        </Reveal>
        <div className="case-cards">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 120} className={`case-card case-card--${i}`}>
              {isExpertEx ? (
                i === 1 ? (
                  <video
                    src={expertexMedia.cardVideo}
                    poster={expertexMedia.cardPoster}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    src={expertexMedia.cards[i]}
                    alt="ExpertEx — UGC video still"
                    loading="lazy"
                  />
                )
              ) : (
                <ProjectVisual project={project} />
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="case-next">
        <p className="case-next-label">Next case</p>
        <TransitionLink
          to={`/work/${nextMeta.slug}`}
          label={nextMeta.short}
          className="case-next-link"
        >
          <span className="case-next-name">{nextMeta.short}</span>
          <span className="case-next-thumb">
            {nextMeta.image ? (
              <img src={nextMeta.image} alt="" loading="lazy" />
            ) : (
              <ProjectVisual project={next} />
            )}
          </span>
        </TransitionLink>
        <div className="case-next-rule" />
        <TransitionLink to="/work" label="Work" className="case-all-work">
          All work<sup>{allProjects.length}</sup>
        </TransitionLink>
        <div className="case-next-meta">
          <span>© 2026 Edition</span>
          <span>Cairo, Egypt</span>
          <span>
            <a href="https://github.com/makh128" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>{" "}
            ·{" "}
            <a
              href="https://www.linkedin.com/in/mahmoud-khaled-507mk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </span>
        </div>
      </footer>
    </article>
  );
}

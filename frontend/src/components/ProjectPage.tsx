import { useEffect, useRef, useState } from "react";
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
 * ExpertEx shows a scrolling video of expertex.ai plus real app.expertex.ai screenshots; other projects keep
 * labeled placeholders until screenshots are provided.
 */

const expertexMedia = {
  hero: "/images/expertex-hero.svg",
  laptop: "/images/expertex-ugc.svg",
  dark: "/images/expertex-app-storyboard.svg",
  fullBleed: "/images/expertex-app-create-video.svg",
  brandDna: "/images/expertex-app-brand-dna.svg",
  laptop2: "/images/expertex-app-reel.svg",
  cards: [
    "/images/expertex-mobile-1.svg",
    "/images/expertex-mobile-2.svg",
    "/images/expertex-mobile-3.svg",
  ],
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

/**
 * Scrolling video of expertex.ai itself, Dennis-style inside the laptop.
 * The mp4 ships base64-encoded as a static text file (binary files cannot
 * go through the GitHub snapshot push); it is fetched lazily on this page
 * only and played from a Blob URL.
 */
function ExpertExScrollVideo() {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let url: string | undefined;
    let cancelled = false;
    fetch("/videos/expertex-scroll.b64.txt")
      .then((r) => r.text())
      .then((b64) => {
        if (cancelled) return;
        const bin = atob(b64.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        url = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        setSrc(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, []);
  return (
    <video
      src={src}
      poster="/images/expertex-hero.svg"
      autoPlay
      muted
      loop
      playsInline
      aria-label="Video scrolling through the expertex.ai website"
    />
  );
}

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
              <dd>{m.services}</dd>
            </div>
            <div>
              <dt>Credits / Stack</dt>
              <dd>
                {stack
                  ? stack.details[0]
                      .replace(/\.$/, "")
                      .split(",")
                      .slice(0, 3)
                      .map((x) => x.trim())
                      .join(", ")
                  : "Design & development"}
              </dd>
            </div>
            <div>
              <dt>Location & Year</dt>
              <dd>{m.location}</dd>
            </div>
          </dl>
        </Reveal>
      </header>

      <section className="case-hero-media">
        <div className="case-hero-frame">
          {media("hero", "expertex.ai homepage screenshot")}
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
              <ExpertExScrollVideo />
            ) : (
              <ProjectVisual project={project} large />
            )}
          </Laptop>
        </Reveal>

        <Reveal>
          <div className="case-features">
            <h2>{isExpertEx ? "What it does" : "Highlights"}</h2>
            <p className="case-desc">
              {isExpertEx ? expertexInfo.lede : project.description}
            </p>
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
            {stack && (
              <p className="case-stack">
                <span>Stack</span>
                {stack.details[0].replace(/\.$/, "")}
              </p>
            )}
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
          {isExpertEx ? (
            <figure className="case-feature">
              <div className="case-browser"><div className="case-browser-bar"><i/><i/><i/><span>app.expertex.ai/storyboard-studio</span></div>{media("dark", "app.expertex.ai — Storyboard Studio screenshot")}</div>
              <figcaption>Storyboard Studio — one product photo into a full ad storyboard</figcaption>
            </figure>
          ) : (
            <div className="case-dark-block">{media("dark", "")}</div>
          )}
        </Reveal>
      </section>

      <section className={isExpertEx ? "case-fullbleed case-fullbleed--inset" : "case-fullbleed"}>
        {isExpertEx ? (
          <figure className="case-feature case-feature--dark">
            <div className="case-browser"><div className="case-browser-bar"><i/><i/><i/><span>app.expertex.ai/video/create-video</span></div>{media("fullBleed", "app.expertex.ai — Create Video screenshot")}</div>
            <figcaption>Create Video — references, prompt and model settings</figcaption>
          </figure>
        ) : (
          media("fullBleed", "")
        )}
      </section>

      <section className="case-sage">
        {isExpertEx && (
          <Reveal>
            <figure className="case-feature">
              <div className="case-browser"><div className="case-browser-bar"><i/><i/><i/><span>app.expertex.ai/brand-dna</span></div>{media("brandDna", "app.expertex.ai — Brand DNA screenshot")}</div>
              <figcaption>Brand DNA — your brand in every generation</figcaption>
            </figure>
          </Reveal>
        )}
        <Reveal>
          {isExpertEx ? (
            <figure className="case-feature">
              <div className="case-browser"><div className="case-browser-bar"><i/><i/><i/><span>app.expertex.ai/reel-studio</span></div>{media("laptop2", "app.expertex.ai — Reel & Short Studio screenshot")}</div>
              <figcaption>Reel &amp; Short Studio — video content that stops the scroll</figcaption>
            </figure>
          ) : (
            <Laptop label={`${m.short} campaign visual in a laptop mockup`}>
              {media("laptop2", "")}
            </Laptop>
          )}
        </Reveal>
        <div className="case-cards">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 120} className={`case-card case-card--${i}`}>
              {isExpertEx ? (
                <img
                  src={expertexMedia.cards[i]}
                  alt="expertex.ai responsive mobile view screenshot"
                  loading="lazy"
                />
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

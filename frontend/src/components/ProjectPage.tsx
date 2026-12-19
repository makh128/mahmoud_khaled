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

interface CaseFrame { src: string; bar: string; caption: string; alt: string; }
interface CaseConfig {
  hero: string; video: string; poster: string; videoLabel: string;
  lede: string; features: string[]; frames: CaseFrame[]; cards: string[];
  cardAlt: string; appNote?: React.ReactNode;
}
const caseConfig: Record<string, CaseConfig> = {
  expertex: {
    hero: "/images/expertex-hero.svg",
    video: "/videos/expertex-scroll.b64.txt", poster: "/images/expertex-hero.svg",
    videoLabel: "Video scrolling through the expertex.ai website",
    lede: "ExpertEx is an AI creative platform for online stores. Paste a Shopify, Amazon or Etsy product or store link — or upload a photo — and it generates product photography, try-ons, UGC videos, video ads and full campaigns, ready to publish.",
    features: ["Product photos & try-on from a link or upload","UGC videos, reels and video ads with AI avatars","Voiceovers in 50+ languages","Expertex Agent — full campaigns from one product","Storyboard studio, templates and hooks","Image, video and voice app suites","Team collaboration with brand consistency"],
    frames: [
      { src: "/images/expertex-app-brand-dna.svg", bar: "app.expertex.ai/brand-dna", caption: "Brand DNA — your brand, in every generation", alt: "app.expertex.ai — Brand DNA screenshot" },
      { src: "/images/expertex-app-create-video.svg", bar: "app.expertex.ai/video/create-video", caption: "Create Video — references, prompt and model settings", alt: "app.expertex.ai — Create Video screenshot" },
      { src: "/images/expertex-app-mcp.svg", bar: "app.expertex.ai/mcp", caption: "MCP — turn Claude into your creative studio", alt: "app.expertex.ai — MCP Claude connector screenshot" },
    ],
    cards: ["/images/expertex-mobile-1.svg","/images/expertex-mobile-2.svg","/images/expertex-mobile-3.svg"],
    cardAlt: "expertex.ai responsive mobile view screenshot",
  },
  esos: {
    hero: "/images/esos-hero.svg",
    video: "/videos/esos-scroll.b64.txt", poster: "/images/esos-hero.svg",
    videoLabel: "Video scrolling through the esos.ai website",
    lede: "Esos lets you vibe-code a physical AI business: prompt the device, the store and the whole business in one sentence, start from a ready template, and get paid through your own store.",
    features: ["Prompt a device, its store and the whole business","Store templates filled with real data, products and colours","Content edited via chat or Settings — never code","Only one store published live at a time","Three subscription plans with Stripe checkout","Subscription management inside Settings","Console and landing in one unified theme"],
    frames: [
      { src: "/images/esos-app-templates.svg", bar: "esos.ai — Templates", caption: "Templates — start from one, Esos builds your own copy", alt: "Esos templates screenshot" },
      { src: "/images/esos-app-plans.svg", bar: "esos.ai — Subscription plans", caption: "Subscription plans — Starter, Growth and Pro", alt: "Esos subscription plans screenshot" },
      { src: "/images/esos-app-home.svg", bar: "esos.ai — Agent", caption: "Agent home — describe a product, set a price, ask a question", alt: "Esos agent home screenshot" },
    ],
    cards: ["/images/esos-mobile-1.svg","/images/esos-mobile-2.svg","/images/esos-mobile-3.svg"],
    cardAlt: "esos.ai responsive mobile view screenshot",
  },
  zimam: {
    hero: "/images/zimam-hero.svg",
    video: "/videos/zimam-scroll.b64.txt", poster: "/images/zimam-hero.svg",
    videoLabel: "Video scrolling through the zimam.store website",
    lede: "Zimam is an Egyptian web design and development company. Clients see a free demo of their site before paying anything, then revisions, launch on their own domain and ongoing support.",
    features: ["Free demo before any payment","Company sites, e-commerce stores and landing pages","Hotel, clinic and restaurant sites with booking requests","Personal portfolios and website redesigns","Arabic RTL with an English toggle","Lead form that sends requests via WhatsApp","Full ownership of site, domain and content"],
    frames: [
      { src: "/images/zimam-section2.svg", bar: "zimam.store — Services", caption: "Services — any website you need, we build it", alt: "zimam.store services section screenshot" },
      { src: "/images/zimam-section3.svg", bar: "zimam.store — Free demo", caption: "Free demo in four steps, before anything is paid", alt: "zimam.store free demo section screenshot" },
      { src: "/images/zimam-section4.svg", bar: "zimam.store — Contact", caption: "Contact — request a free demo via WhatsApp", alt: "zimam.store contact section screenshot" },
    ],
    cards: ["/images/zimam-mobile-1.svg","/images/zimam-mobile-2.svg","/images/zimam-mobile-3.svg"],
    cardAlt: "zimam.store responsive mobile view screenshot",
  },
};

/**
 * Scrolling video of expertex.ai itself, Dennis-style inside the laptop.
 * The mp4 ships base64-encoded as a static text file (binary files cannot
 * go through the GitHub snapshot push); it is fetched lazily on this page
 * only and played from a Blob URL.
 */
function ScrollVideo({ cfg }: { cfg: CaseConfig }) {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let url: string | undefined;
    let cancelled = false;
    fetch(cfg.video)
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
  }, [cfg.video]);
  return (
    <video
      src={src}
      poster={cfg.poster}
      autoPlay
      muted
      loop
      playsInline
      aria-label={cfg.videoLabel}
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
  const index = allProjects.indexOf(project);
  const nextIndex = allProjects.indexOf(next);
  const cfg = caseConfig[m.slug];
  const stack = project.features.find((f) => f.title === "Tech Stack");
    const liveUrl = project.url;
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

  const darkBlock = (f: CaseFrame) => (
    <figure className="case-dark-block"><img src={f.src} alt={f.alt} loading="lazy" /></figure>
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
          <img src={cfg.hero} alt={`${m.short} homepage screenshot`} loading="lazy" />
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
<ScrollVideo cfg={cfg} />
          </Laptop>
        </Reveal>

        <Reveal>
          <div className="case-features">
            <h2>What it does</h2>
            <p className="case-desc">
              {cfg.lede}
            </p>
            <ul>
{cfg.features.map((item, i) => (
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
            <p className="case-app-link">
              Live at{" "}
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {project.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
              </a>
              .
            </p>
          </div>
        </Reveal>

        <Reveal>{darkBlock(cfg.frames[0])}</Reveal>

        <Reveal>
          <Laptop label={`${m.short} in a laptop mockup`}>
            <img src={cfg.frames[2].src} alt={cfg.frames[2].alt} loading="lazy" />
          </Laptop>
        </Reveal>
        <div className="case-cards">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 120} className={`case-card case-card--${i}`}>
<img src={cfg.cards[i]} alt={cfg.cardAlt} loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="case-next">
        <div className="case-next-top">
          <p className="case-next-label">next case</p>
          <p className="case-next-index" aria-label={`Project ${index + 1} of ${allProjects.length}, next is ${nextIndex + 1}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="case-next-track" aria-hidden="true">
              <i style={{ width: `${((index + 1) / allProjects.length) * 100}%` }} />
            </span>
            <span>{String(allProjects.length).padStart(2, "0")}</span>
          </p>
        </div>
        <Reveal className="case-next-reveal">
          <p className="case-next-cmd" aria-hidden="true">
            <span>$</span> git checkout <em>{nextMeta.slug}</em>
            <i className="case-next-caret" />
          </p>
          <TransitionLink
            to={`/work/${nextMeta.slug}`}
            label={nextMeta.short}
            className="case-next-link"
            aria-label={`Next case: ${nextMeta.short} — ${nextMeta.role}`}
          >
            <span className="case-next-name">{nextMeta.short}</span>
            <span className="case-next-thumb">
              {nextMeta.image ? (
                <img src={nextMeta.image} alt="" loading="lazy" />
              ) : (
                <ProjectVisual project={next} />
              )}
              <span className="case-next-thumb-foot" aria-hidden="true">
                ⎇ main · {nextMeta.slug}.tsx · Ln 1, Col 1
              </span>
            </span>
            <span className="case-next-arrow" aria-hidden="true">↗</span>
          </TransitionLink>
          <p className="case-next-role">
            {nextMeta.role}
            <span aria-hidden="true"> · </span>
            {nextMeta.services}
            <span aria-hidden="true"> · </span>
            {nextMeta.location}
          </p>
        </Reveal>
        <div className="case-next-rule" />
        <div className="case-next-ctas">
          <TransitionLink to="/work" label="Work" className="case-all-work">
            All work<sup>{allProjects.length}</sup>
          </TransitionLink>
          <TransitionLink to="/contact" label="Contact" className="case-next-contact">
            Start a project <span aria-hidden="true">↗</span>
          </TransitionLink>
        </div>
        <div className="case-next-meta">
          <span>© 2026 Mahmoud Khaled</span>
          <span className="case-next-meta-mid">Web &amp; Mobile Developer — Cairo, Egypt</span>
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

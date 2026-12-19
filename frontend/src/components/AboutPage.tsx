import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LineReveal, Reveal } from "./ui.tsx";

/** Editorial photo with a gentle scroll parallax inside its frame. */
function ParallaxPhoto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const frameRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  // Progressive enhancement: photos are visible by default. The clip
  // reveal is only armed from JS, and the clip lives on the <img>, never
  // on the observed <figure> — a fully clipped observed element reports
  // zero intersection in Chrome, so the reveal would never fire.
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px 12% 0px" }
    );
    io.observe(frame);
    // Fallback: never leave an on-screen photo hidden if IO doesn't fire.
    const fallback = window.setTimeout(() => {
      const rect = frame.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) setVisible(true);
    }, 1600);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.min(1, Math.max(0, progress));
      img.style.transform = `translateY(${(clamped - 0.5) * -8}%) scale(1.18)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <figure ref={frameRef} className={`about-photo ${armed ? "is-armed" : ""} ${visible ? "is-visible" : ""} ${className}`}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

/** White globe line-icon centred in the blue circle on the hero rule. */
function GlobeIcon() {
  return (
    <svg
      className="about-globe"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="26" />
      <ellipse cx="32" cy="32" rx="12" ry="26" />
      <path d="M6 32h52M10.5 18h43M10.5 46h43" />
    </svg>
  );
}

/** Two overlapping ovals, before the third service title. */
function OvalsIcon() {
  return (
    <svg
      className="about-ovals"
      viewBox="0 0 44 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <ellipse cx="15" cy="14" rx="13" ry="10" />
      <ellipse cx="29" cy="14" rx="13" ry="10" />
    </svg>
  );
}

const services = [
  {
    n: "01",
    title: "Web Development",
    text: "Next.js and React dashboards, SaaS platforms and marketing sites — design systems, auth, real-time data and Arabic RTL, built to ship and scale.",
  },
  {
    n: "02",
    title: "Mobile Development",
    text: "One Expo / React Native codebase for iOS and Android: role-based flows, push notifications, secure storage, maps and full localization.",
  },
  {
    n: "03",
    title: "The full package",
    text: "The whole delivery in one pair of hands — NestJS APIs, Stripe payments, auth, Docker and deployment, from the first screen to a live release.",
  },
];

const stack = [
  { key: "frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MUI", "Radix UI"] },
  { key: "mobile", items: ["Expo", "React Native"] },
  { key: "backend", items: ["NestJS", "Node.js", "SignalR"] },
  { key: "paymentsAndMonitoring", items: ["Stripe", "Sentry"] },
  { key: "toolingAndDelivery", items: ["Turborepo", "pnpm", "Playwright", "Docker", "Nginx", "CI/CD"] },
  { key: "localization", items: ["i18n", "Arabic RTL"] },
];

/**
 * Standalone About page rebuilt on Dennis Snellenberg's exact divisions:
 * white canvas, three nested zones (outer ~3vw, wide ~8.3vw, inner
 * ~16.4vw), 1px rules, blue only in the two large circles, three photos
 * total (hero, story, footer avatar). Nav (division 1) and the dark
 * footer (division 5) live in the shell components, switched to their
 * light/Dennis variants on this route.
 */
export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Division 2 — hero: heading in the inner container, rule with the
          blue globe circle, then arrow / narrow intro / tall photo. */}
      <header className="about-hero">
        <div className="about-inner">
          <h1 className="about-title">
            <LineReveal
              lines={[
                <>Building web &amp; mobile</>,
                <>products that ship.</>,
              ]}
            />
          </h1>
          <div className="about-rule" aria-hidden="true">
            <span className="about-blue-circle">
              <GlobeIcon />
            </span>
          </div>
        </div>

        <div className="about-intro">
          <span className="about-arrow" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M3 12h17M14 5l7 7-7 7" />
            </svg>
          </span>
          <div className="about-intro-text">
            <Reveal delay={150}>
            <p>
              I&apos;m Mahmoud Khaled, a web &amp; mobile developer based in
              Cairo, Egypt. For the past 3 years I&apos;ve been helping
              founders and teams turn ideas into fast, reliable products.
            </p>
            </Reveal>
            <Reveal delay={300}>
            <p className="about-muted">
              React, Next.js and Expo on the front, NestJS, Stripe and auth
              behind it — dashboards, SaaS platforms and mobile apps that
              make it to a real release, not just a demo.
            </p>
            </Reveal>
          </div>
          <ParallaxPhoto
            src="/images/about-1.svg"
            alt="Mahmoud Khaled walking on a modern city street"
            className="about-photo--hero"
          />
        </div>
      </header>

      {/* Division 3 — services in the wide container. */}
      <section className="about-services" aria-labelledby="about-services-h">
        <Reveal>
          <h2 id="about-services-h" className="about-services-title">
            I can help you with...
          </h2>
        </Reveal>
        <Reveal className="about-rule-reveal"><div className="about-services-rule" aria-hidden="true" /></Reveal>
        <div className="about-services-grid">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 110}>
              <article className="about-service">
                <span className="about-service-n">{s.n}</span>
                <h3>
                  {s.n === "03" && <OvalsIcon />}
                  {s.title}
                </h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Stack — IDE editor window, grouped by area (from CV/projects). */}
      <section className="about-stack" aria-labelledby="about-stack-h">
        <Reveal>
          <p className="about-stack-label">{"// stack"}</p>
          <h2 id="about-stack-h" className="about-stack-title">Tools I ship with</h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="stack-window">
            <div className="stack-window-head" aria-hidden="true">
              <span className="stack-dot stack-dot--on" /><span className="stack-dot" /><span className="stack-dot" />
              <span className="stack-tab">stack.ts</span>
            </div>
            <div className="stack-code">
              <p><span className="tok-kw">export const</span> <span className="tok-var">stack</span> = {"{"}</p>
              {stack.map((group) => (
                <div className="stack-group" key={group.key}>
                  <p className="stack-key">{group.key}: [</p>
                  <ul className="stack-chips">
                    {group.items.map((item) => (
                      <li key={item}><span className="tok-str">&quot;{item}&quot;</span>,</li>
                    ))}
                  </ul>
                  <p className="stack-close">],</p>
                </div>
              ))}
              <p>{"};"}</p>
            </div>
            <div className="stack-window-foot" aria-hidden="true">⎇ main · TypeScript · UTF-8</div>
          </div>
        </Reveal>
      </section>

      {/* Division 4 — story block in the inner container: portrait photo
          left, badge + heading + paragraph right, white space below. */}
      <section className="about-story" aria-labelledby="about-story-h">
        <ParallaxPhoto
          src="/images/about-2.svg"
          alt="Mahmoud Khaled working on a laptop at an outdoor café"
          className="about-photo--story"
        />
        <div className="about-story-text">
          <Reveal>
          <span className="about-badge">
            <strong>3</strong>
            <small>years building</small>
          </span>
          </Reveal>
          <Reveal delay={120}>
          <h2 id="about-story-h" className="about-story-title">
            From Cairo to
            <br />
            the world
          </h2>
          </Reveal>
          <Reveal delay={240}>
          <p>
            I build production web and mobile products from Cairo, Egypt —
            Next.js and React on the web, Expo and React Native on mobile,
            with NestJS APIs, Stripe payments and auth tying it together.
            Design, code and interaction in one pair of hands, with no
            shortcuts on the way to launch.
          </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

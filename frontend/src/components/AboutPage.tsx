import { useEffect, useRef, useState } from "react";
import { Counter, LineReveal, Reveal } from "./ui.tsx";
import Services from "./Services.tsx";
import Education from "./Education.tsx";
import Skills from "./Skills.tsx";

const greetings = ["Hello", "Bonjour", "Ciao", "أهلاً", "Hola"];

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
    <figure ref={frameRef} className={`about-photo ${className}`}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

/**
 * Standalone About page, Dennis-style: giant heading, a large natural
 * photo, intro, services, journey, skills, more photos — then the shared
 * dark "Let's work together" footer from the shell.
 */
export default function AboutPage() {
  const [greeting, setGreeting] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setGreeting((g) => (g + 1) % greetings.length),
      2200
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="about-page">
      <header className="about-hero">
        <Reveal>
          <p className="section-label">About</p>
        </Reveal>
        <h1 className="about-title">
          <LineReveal
            lines={[
              <>Building web &amp;</>,
              <>
                mobile products <em>that ship.</em>
              </>,
            ]}
          />
        </h1>
        <Reveal delay={150}>
          <p className="about-lede">
            I&apos;m Mahmoud Khaled, a web &amp; mobile developer based in
            Cairo, Egypt. I help founders and teams turn ideas into fast,
            reliable products — from the first screen to a deployed release.
          </p>
        </Reveal>
      </header>

      <div className="about-photo-wrap">
        <ParallaxPhoto
          src="/images/about-1.svg"
          alt="Mahmoud Khaled walking on a modern city street"
          className="about-photo--wide"
        />
      </div>

      <section className="section about-intro">
        <div className="intro-grid">
          <Reveal>
            <p className="intro-big">
              No shortcuts, always on the cutting edge —{" "}
              <em>design, code and interaction</em> in one pair of hands.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="intro-side">
              <p className="hero-greeting" aria-live="polite">
                <span key={greeting} className="greeting-word">
                  {greetings[greeting]}
                </span>
                <span className="greeting-comma">,</span> I build production
                React, Next.js and Expo applications: dashboards, SaaS
                platforms and mobile apps that ship.
              </p>
              <p>
                3.5 years of hands-on experience building scalable,
                production-grade applications with React, Next.js, React
                Native (Expo) and TypeScript — AI tooling, brand monitoring,
                ad management, medical booking and admin dashboards.
              </p>
              <p>
                Comfortable across the full delivery: NestJS APIs, Stripe
                payments, auth, real-time features, Arabic RTL, push
                notifications, Docker and deployment.
              </p>
              <div className="intro-stats">
                <div>
                  <strong>
                    <Counter value={3.5} decimals={1} />
                  </strong>
                  <span>years of experience</span>
                </div>
                <div>
                  <strong>
                    <Counter value={19} suffix="+" />
                  </strong>
                  <span>feature modules shipped on ExpertEx</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Services />

      <section className="section about-photos" aria-label="Photos">
        <Reveal className="about-photo-cell about-photo-cell--a">
          <ParallaxPhoto
            src="/images/about-2.svg"
            alt="Mahmoud Khaled working on a laptop at an outdoor café"
          />
          <p className="about-caption">Web &amp; mobile, from Cairo</p>
        </Reveal>
        <Reveal delay={140} className="about-photo-cell about-photo-cell--b">
          <ParallaxPhoto
            src="/images/about-3.svg"
            alt="Mahmoud Khaled standing by a modern building"
          />
          <p className="about-caption">Freelance web &amp; mobile developer</p>
        </Reveal>
      </section>

      <Education />
      <Skills />
    </div>
  );
}

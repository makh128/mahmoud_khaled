import { useEffect, useState } from "react";
import { LineReveal } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

const greetings = ["Hello", "Bonjour", "Ciao", "أهلاً", "Hola"];

function Globe() {
  return (
    <svg
      className="globe"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" className="globe-spin" />
      <path d="M3 12h18M4.5 7h15M4.5 17h15" />
    </svg>
  );
}

export default function Hero() {
  const [greeting, setGreeting] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setGreeting((g) => (g + 1) % greetings.length),
      2200
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-top">
        <div className="hero-intro">
          <p className="hero-greeting" aria-live="polite">
            <span key={greeting} className="greeting-word">
              {greetings[greeting]}
            </span>
            <span className="greeting-comma">,</span>
          </p>
          <h1 className="hero-title">
            <LineReveal
              lines={[
                <>I&apos;m Mahmoud —</>,
                <>
                  web &amp; mobile <em>developer</em>
                </>,
              ]}
            />
          </h1>
          <p className="hero-sub">
            I build production React, Next.js and Expo applications —
            dashboards, SaaS platforms and mobile apps that ship.
          </p>
          <div className="hero-actions">
            <TransitionLink to="/" label="Work" hash="#work" className="pill-btn pill-btn--gold">
              <span>See selected work</span>
            </TransitionLink>
            <TransitionLink to="/" label="Contact" hash="#contact" className="pill-btn">
              <span>Let&apos;s talk</span>
            </TransitionLink>
          </div>
        </div>

        <div className="hero-side">
          <div className="location-pill">
            <span>
              Located in
              <br />
              Cairo, Egypt
            </span>
            <Globe />
          </div>
          <figure className="portrait-arch">
            <img src="/images/MyPhoto5.webp" alt="Mahmoud Khaled" />
          </figure>
          <p className="hero-role">
            Freelance
            <br />
            Web &amp; Mobile Developer
            <span className="hero-role-arrow" aria-hidden="true">
              ↘
            </span>
          </p>
        </div>
      </div>

      <div className="name-marquee" aria-hidden="true">
        <div className="name-track">
          {[0, 1].map((copy) => (
            <span className="name-copy" key={copy}>
              Mahmoud Khaled&nbsp;—&nbsp;Mahmoud Khaled&nbsp;—&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

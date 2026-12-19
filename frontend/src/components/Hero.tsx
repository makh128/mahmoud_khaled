import { useEffect, useState } from "react";
import { LineReveal } from "./ui.tsx";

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
            <a className="pill-btn pill-btn--gold" href="#work">
              <span>See selected work</span>
            </a>
            <a className="pill-btn" href="#contact">
              <span>Let&apos;s talk</span>
            </a>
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
            Designer &amp; Developer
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

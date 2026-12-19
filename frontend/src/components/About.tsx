import { Magnetic, Reveal } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

/* Home section 2 of 4 — Dennis-style introduction on white. */
export default function About() {
  return (
    <section className="section intro home-intro" id="about">
      <div className="intro-grid">
        <Reveal>
          <p className="intro-big">
            Building web &amp; mobile products that ship. Together we turn
            ideas into fast, reliable releases. No shortcuts, always on the
            cutting edge.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="intro-side">
            <p>
              I&apos;m Mahmoud Khaled, a Cairo-based web &amp; mobile
              developer. 3.5 years building production React, Next.js and
              Expo apps that ship.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="intro-stripe">
        <p className="recent-work-label intro-recent-label">Recent work</p>
        <Magnetic>
          <TransitionLink
            to="/about"
            label="About"
            className="circle-cta home-about-cta"
            aria-label="About me"
          >
            <span>About me</span>
          </TransitionLink>
        </Magnetic>
      </div>
    </section>
  );
}

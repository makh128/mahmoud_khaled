import { Magnetic, Reveal } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

/* Home section 2 of 4 — Dennis-style introduction on white. */
export default function About() {
  return (
    <section className="section intro home-intro" id="about">
      <div className="intro-grid">
        <Reveal>
          <p className="intro-big">
            Building web &amp; mobile products that ship — helping founders
            and teams turn ideas into fast, reliable releases. No shortcuts,
            always on the cutting edge.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="intro-side">
            <p>
              I&apos;m Mahmoud Khaled, a web &amp; mobile developer based in
              Cairo, Egypt. For the past 3.5 years I&apos;ve been building
              production React, Next.js and Expo applications — dashboards,
              SaaS platforms and mobile apps.
            </p>
            <p>
              React, Next.js and Expo on the front, NestJS, Stripe and auth
              behind it — from the first screen to a real release, not just
              a demo.
            </p>
          </div>
        </Reveal>
      </div>
      <div className="intro-stripe">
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

import { Counter, Magnetic, Reveal } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

export default function About() {
  return (
    <section className="section intro" id="about">
      <Reveal>
        <p className="section-label">About</p>
      </Reveal>
      <div className="intro-grid">
        <Reveal>
          <p className="intro-big">
            Helping brands and founders turn ideas into{" "}
            <em>fast, reliable products</em> — from the first screen to a
            deployed release. Together we set a new standard: no shortcuts,
            always on the cutting edge.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="intro-side">
            <p>
              Web &amp; mobile developer with hands-on experience building
              scalable, production-grade applications with React, Next.js,
              React Native (Expo) and TypeScript — AI tooling, brand
              monitoring, ad management, medical booking and admin dashboards.
              Comfortable across the full delivery: architecture, monorepos,
              real-time features, Arabic RTL, push notifications, Docker and
              deployment.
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
      <div className="intro-stripe">
        <Magnetic>
          <TransitionLink to="/contact" label="Contact" className="circle-cta" aria-label="Contact">
            <span>Let&apos;s talk</span>
          </TransitionLink>
        </Magnetic>
      </div>
    </section>
  );
}

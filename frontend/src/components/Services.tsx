import { Reveal } from "./ui.tsx";

const services = [
  {
    n: "01",
    title: "Web apps & SaaS",
    text: "Next.js and React dashboards, marketing sites and full SaaS products — design systems, auth, real-time data and Arabic RTL included.",
    tags: ["Next.js", "React", "TypeScript", "MUI / Tailwind"],
  },
  {
    n: "02",
    title: "Mobile apps with Expo",
    text: "One React Native codebase for iOS and Android: role-based flows, push notifications, secure storage, maps and full localization.",
    tags: ["Expo", "React Native", "Firebase", "i18next"],
  },
  {
    n: "03",
    title: "Payments & auth",
    text: "Stripe subscriptions and checkout, OTP and Google sign-in, JWT sessions with refresh cookies and role-based access control.",
    tags: ["Stripe", "Auth", "RBAC", "Webhooks"],
  },
  {
    n: "04",
    title: "APIs & deployment",
    text: "NestJS backends, Docker and Nginx setups, CI/CD with GitHub Actions, domains, DNS and SSL — from development to production.",
    tags: ["NestJS", "Docker", "Nginx", "CI/CD"],
  },
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <Reveal>
        <p className="section-label">What I can do for you</p>
        <h2 className="section-title">
          Services<span className="gold">.</span>
        </h2>
      </Reveal>
      <div className="services-grid">
        {services.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <article className="service-card">
              <span className="service-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tag-list">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

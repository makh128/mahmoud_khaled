import { Reveal } from "./ui.tsx";

const journey = [
  {
    period: "Jan 2026 — Present",
    title: "Frontend Engineer — Skillizer LLC",
    text: "Leading development of the Lintari AI brand-monitoring platform. Agile (Scrum) with Jira and ClickUp, performance work via Azure Front Door and CDN, real-time messaging with Azure SignalR.",
  },
  {
    period: "May 2025 — Present",
    title: "Frontend Engineer — ExpertexAI",
    text: "Architected a high-performance React 19 + Vite SPA following DDD and Feature-First principles, led 19+ self-contained feature modules, integrated Azure SignalR for real-time updates and multi-region delivery.",
  },
  {
    period: "2022 — Present",
    title: "Relevant coursework",
    text: "JavaScript, React, HTML, CSS, Node.js and database management — the foundation under 3.5 years of web and mobile work.",
  },
  {
    period: "2021 — 2025",
    title: "Bachelor's Degree — College of Languages",
    text: "Graduated in 2025. Strong linguistic and communication skills and a deep understanding of cultural contexts — the reason Arabic RTL and English products feel native.",
  },
];

export default function Education() {
  return (
    <section className="section journey" id="journey">
      <Reveal>
        <p className="section-label">Experience &amp; education</p>
        <h2 className="section-title">
          The journey<span className="gold">.</span>
        </h2>
      </Reveal>
      <div className="journey-list">
        {journey.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <article className="journey-row">
              <span className="journey-period">{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

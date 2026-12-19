import { Reveal } from "./ui.tsx";

const groups = [
  {
    title: "Web",
    items: [
      "React 19",
      "Next.js (App Router)",
      "TypeScript",
      "TanStack Query",
      "Redux Toolkit",
      "MUI",
      "Tailwind CSS",
      "Radix UI",
      "Vite",
    ],
  },
  {
    title: "Mobile",
    items: [
      "React Native",
      "Expo",
      "React Navigation",
      "Firebase Cloud Messaging",
      "Secure Store & Keychain",
      "i18next (Arabic RTL)",
      "Zustand",
    ],
  },
  {
    title: "Backend & payments",
    items: [
      "NestJS",
      "Stripe",
      "JWT Auth & RBAC",
      "SignalR (real-time)",
      "PostgreSQL",
      "React Hook Form + Zod",
    ],
  },
  {
    title: "Delivery",
    items: [
      "pnpm & Turborepo",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Azure",
      "Vercel & Render",
      "Vitest",
      "Figma",
    ],
  },
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <Reveal>
        <p className="section-label">Tools of the trade</p>
        <h2 className="section-title">
          Skills<span className="gold">.</span>
        </h2>
      </Reveal>
      <div className="skills-grid">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 80}>
            <div className="skill-group">
              <h3>{g.title}</h3>
              <ul className="tag-list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="skills-languages">
          Arabic — native · English — proficient
        </p>
      </Reveal>
    </section>
  );
}

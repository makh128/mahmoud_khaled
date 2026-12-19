export interface ProjectFeature { title: string; details: string[]; }
export interface Project { name: string; description: string; url: string; features: ProjectFeature[]; }

/** Same three projects as the CV. */
export const ProjectsData: Project[] = [
  {
    name: "ExpertEx",
    description: "AI creative platform for online stores — web app, landing, admin dashboard, Cut video editor and mobile app.",
    url: "https://expertex.ai",
    features: [
      { title: "Web App & Landing", details: ["Product app at app.expertex.ai and marketing site at expertex.ai, with Text, Image and Video suites."] },
      { title: "Admin & Cut", details: ["Admin dashboard for platform management, plus ExpertEx Cut, a browser-based video editor."] },
      { title: "Mobile App", details: ["Companion mobile app alongside the web platform."] },
      { title: "Tech Stack", details: ["React 19, Next.js, Vite, TypeScript, SignalR, TanStack Query, Redux Toolkit, MUI, Turborepo."] },
    ],
  },
  {
    name: "Esos",
    description: "Platform to vibe-code a physical AI business: prompt a device, its store and the whole business, then get paid. Web app and landing at esos.ai.",
    url: "https://www.esos.ai",
    features: [
      { title: "Store Templates", details: ["Clients start from ready store templates filled with their real data, products and colours; content is edited via chat or Settings, never code."] },
      { title: "Subscription & Billing", details: ["Three plans (Starter, Growth, Pro) with Stripe checkout and subscription management in Settings."] },
      { title: "Console & Landing", details: ["Unified theme across the console and landing, help pages, and auth flows that keep signed-in users out of login and signup pages."] },
      { title: "Tech Stack", details: ["Next.js, React 19, TypeScript, Tailwind CSS, Radix UI, Stripe, Sentry, pnpm + Turborepo, Playwright."] },
    ],
  },
  {
    name: "Zimam",
    description: "Egyptian web design and development company site — Arabic RTL with an English toggle, built around a free demo before payment.",
    url: "https://zimam.store/",
    features: [
      { title: "Services", details: ["Company sites, e-commerce stores, landing pages, hotel/clinic/restaurant sites, portfolios and redesigns."] },
      { title: "Free Demo Flow", details: ["Four-step free-demo process explained on the page, with a lead form that sends requests via WhatsApp."] },
      { title: "Arabic RTL & English", details: ["Right-to-left Arabic layout in Egyptian dialect with a Switch to English option, FAQ and floating WhatsApp contact."] },
      { title: "Tech Stack", details: ["Web Development, Arabic RTL, English toggle, WhatsApp lead form."] },
    ],
  },
];

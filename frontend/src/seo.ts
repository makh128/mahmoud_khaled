/**
 * Per-route SEO: updates title/description/canonical/OG/Twitter on navigation.
 * Canonical and OG URLs are built from location.origin, so they are correct
 * on any domain; index.html keeps a YOUR-DOMAIN.example placeholder only for
 * crawlers that read the static HTML before JS runs.
 */
interface RouteSeo { title: string; description: string; }

const BASE = "Mahmoud Khaled — Web & Mobile Developer";
const ROUTES: Record<string, RouteSeo> = {
  "/": { title: BASE, description: "Mahmoud Khaled is a freelance web & mobile developer in Cairo, Egypt building production React, Next.js, TypeScript and Expo products — ExpertEx, Esos and Zimam." },
  "/work": { title: `Work — ${BASE}`, description: "Selected work by Mahmoud Khaled: ExpertEx, Esos and Zimam — production web products built with React, Next.js and TypeScript." },
  "/work/expertex": { title: `ExpertEx — ${BASE}`, description: "ExpertEx: AI creative platform for online stores — web app, landing, admin dashboard, video editor and mobile app." },
  "/work/esos": { title: `Esos — ${BASE}`, description: "Esos: store-template platform with subscription billing and Stripe checkout, built with Next.js, React 19 and TypeScript." },
  "/work/zimam": { title: `Zimam — ${BASE}`, description: "Zimam: Egyptian web design and development company website, Arabic RTL and English, with a free-demo lead form." },
  "/about": { title: `About — ${BASE}`, description: "About Mahmoud Khaled, a web & mobile developer in Cairo, Egypt building products that ship." },
  "/contact": { title: `Contact — ${BASE}`, description: "Start a project with Mahmoud Khaled — freelance web & mobile development from Cairo, Egypt." },
};

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

export function applySeo(path: string) {
  const seo = ROUTES[path] ?? ROUTES["/"];
  const url = `${window.location.origin}${path}`;
  const image = `${window.location.origin}/images/hero-id.svg`;
  document.title = seo.title;
  setMeta('meta[name="description"]', "content", seo.description);
  setMeta('link[rel="canonical"]', "href", url);
  setMeta('meta[property="og:title"]', "content", seo.title);
  setMeta('meta[property="og:description"]', "content", seo.description);
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[property="og:image"]', "content", image);
  setMeta('meta[name="twitter:title"]', "content", seo.title);
  setMeta('meta[name="twitter:description"]', "content", seo.description);
  setMeta('meta[name="twitter:image"]', "content", image);
}

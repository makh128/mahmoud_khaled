import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Projects from "./components/Projects.tsx";
import Footer from "./components/Footer.tsx";
import ProjectPage from "./components/ProjectPage.tsx";
import AboutPage from "./components/AboutPage.tsx";
import ContactPage from "./components/ContactPage.tsx";
import WorkPage from "./components/WorkPage.tsx";
import { projectBySlug } from "./components/projectMeta.tsx";
import { NavigationProvider, useNav } from "./router.tsx";
import Preloader from "./components/Preloader.tsx";
import IdeShell from "./components/IdeShell.tsx";
import { useEffect, useRef } from "react";
import { applySeo } from "./seo.ts";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
    </main>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      el.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      el.classList.add("is-on");
    };
    const leave = () => el.classList.remove("is-on");
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

function Shell() {
  const { route } = useNav();
  useEffect(() => { applySeo(route.path); }, [route.path]);
  const slug = route.path.startsWith("/work/")
    ? route.path.slice("/work/".length)
    : null;
  const project = slug ? projectBySlug(slug) : undefined;

  return (
    <IdeShell>
      <Navbar />
      {project ? (
        <main>
          <ProjectPage project={project} />
        </main>
      ) : route.path === "/work" ? (
        <main>
          <WorkPage />
        </main>
      ) : route.path === "/about" ? (
        <main>
          <AboutPage />
        </main>
      ) : route.path === "/contact" ? (
        <main>
          <ContactPage />
        </main>
      ) : (
        <HomePage />
      )}
      {/* Contact ends with its meta row only, no big footer (Dennis). */}
      {route.path !== "/contact" && !project && <Footer />}
    </IdeShell>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <Preloader />
      <CursorGlow />
      <Shell />
    </NavigationProvider>
  );
}

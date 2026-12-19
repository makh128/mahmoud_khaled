import { useEffect } from "react";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Projects from "./components/Projects.tsx";
import Services from "./components/Services.tsx";
import Education from "./components/Education.tsx";
import Skills from "./components/Skills.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";
import ProjectPage from "./components/ProjectPage.tsx";
import { projectBySlug } from "./components/projectMeta.tsx";
import { NavigationProvider, useNav } from "./router.tsx";

/**
 * Dennis-style structure: the home page is a single viewport screen with
 * no scroll. Everything else lives on its own page — /work, /about,
 * /contact and /work/:slug — reached through the transition curtain.
 */
function Shell() {
  const { route } = useNav();
  const path = route.path.replace(/\/+$/, "") || "/";
  const slug = path.startsWith("/work/") ? path.slice("/work/".length) : null;
  const project = slug ? projectBySlug(slug) : undefined;
  const isHome = path === "/";

  useEffect(() => {
    document.body.classList.toggle("is-home", isHome);
    return () => document.body.classList.remove("is-home");
  }, [isHome]);

  return (
    <>
      <Navbar />
      {isHome ? (
        <main>
          <Hero />
        </main>
      ) : project ? (
        <>
          <main>
            <ProjectPage project={project} />
          </main>
          <Footer />
        </>
      ) : path === "/work" ? (
        <>
          <main className="page">
            <Projects />
          </main>
          <Footer />
        </>
      ) : path === "/about" ? (
        <>
          <main className="page">
            <About />
            <Services />
            <Education />
            <Skills />
          </main>
          <Footer />
        </>
      ) : (
        <>
          <main className="page">
            <Contact />
          </main>
          <Footer hideCta />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <Shell />
    </NavigationProvider>
  );
}

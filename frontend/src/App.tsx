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
import AboutPage from "./components/AboutPage.tsx";
import ContactPage from "./components/ContactPage.tsx";
import WorkPage from "./components/WorkPage.tsx";
import { projectBySlug } from "./components/projectMeta.tsx";
import { NavigationProvider, useNav } from "./router.tsx";
import Preloader from "./components/Preloader.tsx";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Education />
      <Skills />
      <Contact />
    </main>
  );
}

function Shell() {
  const { route } = useNav();
  const slug = route.path.startsWith("/work/")
    ? route.path.slice("/work/".length)
    : null;
  const project = slug ? projectBySlug(slug) : undefined;

  return (
    <>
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
      {route.path !== "/contact" && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <Preloader />
      <Shell />
    </NavigationProvider>
  );
}

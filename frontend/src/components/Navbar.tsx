import { useEffect, useState } from "react";
import { Magnetic } from "./ui.tsx";
import { TransitionLink, useNav } from "../router.tsx";

const links = [
  { label: "Home", to: "/", hash: undefined },
  { label: "Work", to: "/work", hash: undefined },
  { label: "About", to: "/about", hash: undefined },
  { label: "Services", to: "/", hash: "#services" },
  { label: "Contact", to: "/contact", hash: undefined },
] as const;

/**
 * Dennis-style navigation: a minimal top bar that lives in the hero and
 * scrolls away with the page — no navbar bar ever appears on scroll.
 * The only thing that shows up while scrolling is the round floating
 * hamburger button (top right), which opens a slide-in menu panel.
 */
export default function Navbar() {
  const { route } = useNav();
  const isHome = route.path === "/";
  const isAbout = route.path === "/about";
  const isWork = route.path === "/work" || route.path.startsWith("/work/");
  const isLight = isAbout || isWork;
  const isContact = route.path === "/contact";
  const [showButton, setShowButton] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Home hero: old top nav items show, floating menu stays hidden
    // until scrolled past the hero. Other pages: menu always available.
    const onScroll = () =>
      setShowButton(
        !isHome || window.scrollY > window.innerHeight * 0.85,
      );
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`nav ${isHome ? "nav--home" : ""} ${isLight ? "nav--light" : ""}`}
      >
        <TransitionLink
          to="/"
          label="Home"
          className="nav-logo"
          aria-label="Mahmoud Khaled — home"
        >
          © Code by Mahmoud
        </TransitionLink>
        <nav className="nav-links" aria-label="Primary">
          {/* Dennis top bar: Work / About / Contact only.
              Services stays in the slide-in menu and on the page. */}
          {links
            .filter((link) => ["Work", "About", "Contact"].includes(link.label))
            .map((link) => (
            <Magnetic key={link.label}>
              <TransitionLink
                to={link.to}
                label={link.label}
                hash={link.hash}
                className={`nav-link ${
                  (isAbout && link.label === "About") ||
                  (isWork && link.label === "Work") ||
                  (isContact && link.label === "Contact")
                    ? "is-active"
                    : ""
                }`}
                aria-current={
                  (isAbout && link.label === "About") ||
                  (isWork && link.label === "Work") ||
                  (isContact && link.label === "Contact")
                    ? "page"
                    : undefined
                }
              >
                {link.label}
                <span className="nav-dot" aria-hidden="true" />
              </TransitionLink>
            </Magnetic>
          ))}
        </nav>
      </header>

      <button
        className={`menu-button ${isLight ? "menu-button--about" : ""} ${showButton || open ? "is-visible" : ""} ${
          open ? "is-open" : ""
        }`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>

      <div
        className={`menu-backdrop ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`menu-panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <p className="menu-label">Navigation</p>
        <nav className="menu-links" aria-label="Menu">
          {links.map((link) => (
            <TransitionLink
              key={link.label}
              to={link.to}
              label={link.label}
              hash={link.hash}
              className="menu-link"
              onNavigate={() => setOpen(false)}
            >
              <span className="menu-dot" aria-hidden="true" />
              {link.label}
            </TransitionLink>
          ))}
        </nav>
        <p className="menu-foot">Mahmoud Khaled — Cairo, Egypt</p>
      </aside>
    </>
  );
}

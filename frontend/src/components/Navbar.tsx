import { useEffect, useState } from "react";
import { Magnetic } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

const links = [
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Services", hash: "#services" },
  { label: "Contact", hash: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <TransitionLink
        to="/"
        label="Home"
        className="nav-logo"
        aria-label="Mahmoud Khaled — home"
        onNavigate={() => setOpen(false)}
      >
        © Code by Mahmoud
      </TransitionLink>
      <nav className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map((link) => (
          <Magnetic key={link.hash}>
            <TransitionLink
              to="/"
              label={link.label}
              hash={link.hash}
              className="nav-link"
              onNavigate={() => setOpen(false)}
            >
              {link.label}
              <span className="nav-dot" aria-hidden="true" />
            </TransitionLink>
          </Magnetic>
        ))}
      </nav>
      <button
        className="nav-burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

import { useEffect, useState } from "react";
import { Magnetic } from "./ui.tsx";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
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
      <a className="nav-logo" href="#top" aria-label="Mahmoud Khaled — home">
        © Code by Mahmoud
      </a>
      <nav className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map((link) => (
          <Magnetic key={link.href}>
            <a
              className="nav-link"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <span className="nav-dot" aria-hidden="true" />
            </a>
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

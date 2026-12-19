import { useEffect, useRef, useState } from "react";
import { LineReveal, Magnetic } from "./ui.tsx";
import { TransitionLink } from "../router.tsx";

function useCairoTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date())
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const socials = [
  { label: "GitHub", href: "https://github.com/makh128" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mahmoud-khaled128" },
];

/**
 * The one unified footer, identical on every page that has one (home,
 * about, work, project pages — not contact): dark charcoal, full
 * viewport, with a
 * shallow convex arc out of the white page, "Let's work together" in the
 * inner container indented by the circular third photo, a rule overlapped
 * by the blue "Get in touch" circle, pill contact buttons, then the meta
 * row at the outer padding.
 */
export default function Footer() {
  const time = useCairoTime();
  const footerRef = useRef<HTMLElement>(null);

  /* Dennis-style scroll reveal: as the footer enters, --fp goes 0 -> 1
     (lerped in rAF for smoothness). CSS uses it to flatten the arc from
     deep to shallow and to parallax/fade the content in staggered, so
     the dark fills the screen gradually. Reduced motion / no JS keeps
     the static filled state (--fp defaults to 1 in CSS). */
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--fp", "1");
      return;
    }
    let current = 0;
    let target = 0;
    let raf = 0;
    let running = false;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the footer top touches the viewport bottom,
      // 1 when it has travelled a full viewport (dark fills screen).
      target = Math.min(1, Math.max(0, (vh - rect.top) / vh));
    };
    const tick = () => {
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.001) {
        current = target;
        running = false;
      }
      el.style.setProperty("--fp", current.toFixed(4));
      if (running) raf = window.requestAnimationFrame(tick);
    };
    const kick = () => {
      measure();
      if (!running) {
        running = true;
        raf = window.requestAnimationFrame(tick);
      }
    };
    measure();
    current = target;
    el.style.setProperty("--fp", current.toFixed(4));
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.cancelAnimationFrame(raf);
    };
  }, []);
  const year = new Date().getFullYear();

  return (
    <footer className="footer footer--about" ref={footerRef}>
      <div className="footer-about-arc">
        <div className="footer-about-inner">
          <div className="footer-about-head">
            <h2 className="footer-about-title">
              <LineReveal
                lines={[
                  <>
                    <img
                      className="footer-about-avatar"
                      src="/images/about-3.svg"
                      alt="Mahmoud Khaled standing by a modern building"
                    />
                    Let&apos;s work
                  </>,
                  <>together</>,
                ]}
              />
            </h2>
            <svg
              className="footer-about-arrow"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M52 12L14 50M14 26v24h24" />
            </svg>
          </div>

          <div className="footer-about-rule">
            <div className="footer-about-cta-wrap">
              <Magnetic>
                <TransitionLink
                  to="/contact"
                  label="Contact"
                  className="footer-about-cta"
                >
                  Get in touch
                </TransitionLink>
              </Magnetic>
            </div>
          </div>

          <div className="footer-about-pills">
            <a className="footer-about-pill" href="mailto:mahmoud.mk507@gmail.com">
              mahmoud.mk507@gmail.com
            </a>
            <a className="footer-about-pill" href="tel:+201069030957">
              (+20) 106 903 0957
            </a>
          </div>
        </div>

        <div className="footer-about-meta">
          <div className="footer-about-meta-left">
            <p>
              <span className="footer-about-meta-label">Version</span>
              © {year} Edition
            </p>
            <p>
              <span className="footer-about-meta-label">Local time</span>
              <span className="footer-time">Cairo, Egypt — {time}</span>
            </p>
          </div>
          <div className="footer-about-meta-right">
            <span className="footer-about-meta-label">Socials</span>
            <nav className="footer-about-socials" aria-label="Socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}


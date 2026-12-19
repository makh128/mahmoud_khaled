import { useEffect, useState } from "react";
import { LineReveal, Magnetic } from "./ui.tsx";
import { TransitionLink, useNav } from "../router.tsx";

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
 * Division 5 of the About page, Dennis-style: dark charcoal footer with a
 * shallow convex arc out of the white page, "Let's work together" in the
 * inner container indented by the circular third photo, a rule overlapped
 * by the blue "Get in touch" circle, pill contact buttons, then the meta
 * row at the outer padding.
 */
function AboutFooter() {
  const time = useCairoTime();
  const year = new Date().getFullYear();

  return (
    <footer className="footer footer--about">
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

export default function Footer() {
  const { route } = useNav();
  const time = useCairoTime();
  const year = new Date().getFullYear();

  if (route.path === "/about" || route.path === "/work")
    return <AboutFooter />;

  return (
    <footer className="footer">
      <div className="footer-main">
        <figure className="footer-photo">
          <img src="/images/MyPhoto5.webp" alt="" />
        </figure>
        <h2 className="footer-title">
          <LineReveal lines={[<>Let&apos;s work</>, <>together</>]} />
        </h2>
        <Magnetic>
          <TransitionLink
            to="/contact"
            label="Contact"
            className="circle-cta circle-cta--gold"
          >
            <span>Get in touch</span>
          </TransitionLink>
        </Magnetic>
      </div>
      <div className="footer-bar">
        <span>© {year} Mahmoud Khaled</span>
        <span className="footer-time">Cairo, Egypt — {time}</span>
        <nav className="footer-socials">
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
          <TransitionLink to="/" label="Home">
            Back to top ↑
          </TransitionLink>
        </nav>
      </div>
    </footer>
  );
}

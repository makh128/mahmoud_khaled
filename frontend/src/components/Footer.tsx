import { useEffect, useState } from "react";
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

export default function Footer({ hideCta = false }: { hideCta?: boolean }) {
  const time = useCairoTime();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <figure className="footer-photo">
          <img src="/images/MyPhoto5.webp" alt="" />
        </figure>
        <h2 className="footer-title">
          <LineReveal
            lines={[<>Let&apos;s work</>, <>together</>]}
          />
        </h2>
        {!hideCta && (
          <Magnetic>
            <TransitionLink to="/contact" label="Contact" className="circle-cta circle-cta--gold">
              <span>Get in touch</span>
            </TransitionLink>
          </Magnetic>
        )}
      </div>
      <div className="footer-bar">
        <span>© {year} Mahmoud Khaled</span>
        <span className="footer-time">Cairo, Egypt — {time}</span>
        <nav className="footer-socials">
          <a
            href="https://github.com/makh128"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mahmoud-khaled128"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <TransitionLink to="/" label="Home">Home ↑</TransitionLink>
        </nav>
      </div>
    </footer>
  );
}

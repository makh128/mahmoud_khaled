import { useEffect, useState } from "react";
import { TransitionLink } from "../router.tsx";

const ROLES = [
  "Web & Mobile Developer",
  "React & Next.js Developer",
  "Expo Mobile Developer",
  "Freelance Developer",
];

function useTypedRole() {
  const [text, setText] = useState(ROLES[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let role = 0;
    let len = ROLES[0].length;
    let deleting = true;
    let timer: number;
    const tick = () => {
      const word = ROLES[role];
      if (deleting) {
        len -= 1;
        setText(word.slice(0, len));
        if (len === 0) {
          deleting = false;
          role = (role + 1) % ROLES.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, 34);
      } else {
        len += 1;
        setText(ROLES[role].slice(0, len));
        if (len === ROLES[role].length) {
          deleting = true;
          timer = window.setTimeout(tick, 2100);
          return;
        }
        timer = window.setTimeout(tick, 62);
      }
    };
    timer = window.setTimeout(tick, 2400);
    return () => window.clearTimeout(timer);
  }, []);
  return text;
}

const CODE_LINES: React.ReactNode[] = [
  <span className="cm">{"// who is this guy?"}</span>,
  <>
    <span className="k">const</span> <span className="v">mahmoud</span>{" "}
    <span className="p">= {"{"}</span>
  </>,
  <>
    {"  name"}
    <span className="p">:</span> <span className="s">"Mahmoud Khaled"</span>
    <span className="p">,</span>
  </>,
  <>
    {"  role"}
    <span className="p">:</span>{" "}
    <span className="s">"Web &amp; Mobile Developer"</span>
    <span className="p">,</span>
  </>,
  <>
    {"  base"}
    <span className="p">:</span> <span className="s">"Cairo, Egypt"</span>
    <span className="p">,</span>
  </>,
  <>
    {"  stack"}
    <span className="p">: [</span>
    <span className="s">"React"</span>
    <span className="p">,</span> <span className="s">"Next.js"</span>
    <span className="p">,</span>
  </>,
  <>
    {"          "}
    <span className="s">"TypeScript"</span>
    <span className="p">,</span> <span className="s">"Expo"</span>
    <span className="p">],</span>
  </>,
  <>
    {"  focus"}
    <span className="p">:</span>{" "}
    <span className="s">"clean UI, shipped products"</span>
    <span className="p">,</span>
  </>,
  <span className="p">{"};"}</span>,
  <>
    <span className="k">export default</span>{" "}
    <span className="v">mahmoud</span>
    <span className="p">;</span>
  </>,
];

/**
 * Hero option C — "Code window": Mahmoud's own fingerprint.
 * Warm charcoal grid canvas, typed roles, mahmoud.ts editor window
 * and a tilted cream ID card with the real portrait.
 */
export default function Hero() {
  const typed = useTypedRole();
  return (
    <section className="hero hero--code" id="top">
      <div className="hc-grid">
        <div className="hc-copy">
          <p className="hc-hello hc-rv">{"// hello, i'm"}</p>
          <h1 className="hc-name hc-rv" style={{ "--d": ".1s" } as React.CSSProperties}>
            Mahmoud
            <br />
            Khaled<span className="hc-cursor" aria-hidden="true" />
          </h1>
          <p className="hc-typed hc-rv" style={{ "--d": ".2s" } as React.CSSProperties}>
            <span className="hc-prompt">&gt;</span>{" "}
            <span aria-label="Web and Mobile Developer">{typed}</span>
            <span className="hc-caret" aria-hidden="true" />
          </p>
          <p className="hc-sub hc-rv" style={{ "--d": ".3s" } as React.CSSProperties}>
            Freelance developer in Cairo, Egypt. I turn ideas into clean,
            fast web and mobile products.
          </p>
          <div className="hc-chips hc-rv" style={{ "--d": ".38s" } as React.CSSProperties}>
            <span>react</span>
            <span>next.js</span>
            <span>typescript</span>
            <span>expo</span>
          </div>
          <div className="hc-ctas hc-rv" style={{ "--d": ".46s" } as React.CSSProperties}>
            <TransitionLink to="/work" label="Work" className="hc-cta hc-cta--solid">
              View work ↗
            </TransitionLink>
            <TransitionLink to="/contact" label="Contact" className="hc-cta hc-cta--ghost">
              Start a project
            </TransitionLink>
          </div>
        </div>

        <div className="hc-win-wrap hc-rv-r" style={{ "--d": ".2s" } as React.CSSProperties}>
          <div className="hc-win">
            <div className="hc-win-head">
              <i />
              <i />
              <i />
              <span className="hc-file">mahmoud.ts</span>
              <span className="hc-run">▶ run</span>
            </div>
            <div className="hc-code" aria-label="Code describing Mahmoud Khaled">
              {CODE_LINES.map((line, i) => (
                <span
                  className="hc-ln"
                  key={i}
                  style={{ animationDelay: `${0.35 + i * 0.13}s` }}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
          <div className="hc-id">
            <span className="hc-ava">
              <img src="/images/hero-id.svg" alt="Mahmoud Khaled" />
            </span>
            <span>
              <b>Mahmoud Khaled</b>
              <small>
                <span className="hc-dot-live" /> Freelance · Cairo, Egypt
              </small>
            </span>
          </div>
        </div>
      </div>

      <div className="hc-status hc-rv" style={{ "--d": ".55s" } as React.CSSProperties}>
        <span>
          <b>⎇</b> main
        </span>
        <span>TypeScript</span>
        <span>React</span>
        <span>Expo</span>
        <span>Cairo, EG</span>
        <span className="hc-status-scroll">scroll ↓</span>
      </div>
    </section>
  );
}

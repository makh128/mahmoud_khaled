import { useEffect, useRef, useState } from "react";

/**
 * Dennis-style welcome preloader: dark overlay, greeting words cycling in
 * the center, then the overlay sweeps up with a rounded bottom edge
 * revealing the hero. First load only — internal navigation uses the
 * transition curtain in router.tsx. Rendered by JS only, so no-JS/SEO
 * never sees it, and a safety timeout guarantees removal.
 */

const WORDS = ["Hello", "Bonjour", "Ciao", "أهلاً", "Hola", "こんにちは"];
const FIRST_MS = 450;
const WORD_MS = 200;
const SWEEP_MS = 700;
const SAFETY_MS = 4000;

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"show" | "leave" | "done">(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "show"
  );
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (phase === "done") return;
    document.body.classList.add("is-preloading");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.classList.remove("is-preloading");
      document.body.style.overflow = prevOverflow;
      setPhase("done");
    };

    WORDS.forEach((_, i) => {
      if (i === 0) return;
      timers.current.push(
        window.setTimeout(
          () => setIndex(i),
          FIRST_MS + (i - 1) * WORD_MS
        )
      );
    });
    const cycleMs = FIRST_MS + (WORDS.length - 1) * WORD_MS;
    timers.current.push(
      window.setTimeout(() => {
        setPhase("leave");
        document.body.classList.remove("is-preloading");
        document.body.style.overflow = prevOverflow;
      }, cycleMs)
    );
    timers.current.push(window.setTimeout(finish, cycleMs + SWEEP_MS));
    // Safety: never trap the page behind the overlay.
    timers.current.push(window.setTimeout(finish, SAFETY_MS));

    const saved = timers.current;
    return () => {
      saved.forEach((t) => window.clearTimeout(t));
      document.body.classList.remove("is-preloading");
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader${phase === "leave" ? " is-leaving" : ""}`}
      aria-hidden="true"
    >
      <p className="preloader-word" key={index}>
        <span className="preloader-dot" />
        {WORDS[index]}
      </p>
    </div>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

/**
 * Lightweight history routing + code-themed page transition.
 *
 * Clicking any internal link sweeps a black curtain (rounded top edge,
 * code visual) up over the screen, swaps the page underneath at the cover
 * point, finishes the loading visual (compile reaches 100% on variant d),
 * only then reveals the destination page name for a beat, and sweeps the
 * curtain away — about 3s in total. Reduced-motion users get an
 * instant swap with no curtain.
 *
 * The curtain visual is switchable at build time via VITE_TRANSITION:
 *   a = terminal compiling   b = import statement typing
 *   c = git checkout branch  d = code rain + compile % (default)
 * Set it in frontend/.env (see frontend/.env.example) and restart/rebuild.
 */

type TransitionVariant = "a" | "b" | "c" | "d";

const TRANSITION: TransitionVariant = ((): TransitionVariant => {
  const raw = String(import.meta.env.VITE_TRANSITION ?? "d")
    .trim()
    .toLowerCase();
  return raw === "a" || raw === "b" || raw === "c" || raw === "d"
    ? raw
    : "d";
})();

const RAIN_GLYPHS = "{}<>/=+*#$%&01;:()[]";
const RAIN_COLUMNS = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i / 30) * 100 + ((i * 37) % 10) / 10}%`,
  duration: `${0.9 + ((i * 53) % 70) / 100}s`,
  delay: `${-((i * 29) % 100) / 100}s`,
  text: Array.from(
    { length: 22 },
    (_, j) => RAIN_GLYPHS[(i * 7 + j * 11) % RAIN_GLYPHS.length]
  ).join("\n"),
}));

export interface Route {
  path: string;
  hash: string;
}

interface NavContextValue {
  route: Route;
  navigate: (path: string, label: string, hash?: string) => void;
}

const NavContext = createContext<NavContextValue>({
  route: { path: "/", hash: "" },
  navigate: () => {},
});

export const useNav = () => useContext(NavContext);

const COVER_MS = 750;
const HOLD_MS = 800;
const NAME_MS = 700;
const REVEAL_MS = 750;

function labelForPath(path: string): string {
  if (path === "/") return "Home";
  const slug = path.replace(/^\/(work\/)?/, "").replace(/-/g, " ");
  return slug.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => ({
    path: window.location.pathname,
    hash: window.location.hash,
  }));
  const [phase, setPhase] = useState<"idle" | "covering" | "named" | "revealing">(
    "idle"
  );
  const [label, setLabel] = useState("");
  const [run, setRun] = useState(0);
  const [compilePct, setCompilePct] = useState(0);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  const applyRoute = useCallback((path: string, hash: string) => {
    setRoute({ path, hash });
    if (hash) {
      // Let the new page paint, then jump to the section.
      requestAnimationFrame(() => {
        document
          .querySelector(hash)
          ?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const transitionTo = useCallback(
    (path: string, nextLabel: string, hash = "", push = true) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (push) window.history.pushState(null, "", path + hash);
      if (reduced || busy.current) {
        applyRoute(path, hash);
        return;
      }
      busy.current = true;
      setLabel(nextLabel);
      setRun((r) => r + 1);
      setCompilePct(0);
      setPhase("covering");
      timers.current.push(
        window.setTimeout(() => {
          // Screen fully covered: swap the page + reset scroll underneath.
          // The name stays hidden while the visual loads; only when loading
          // completes (100% on variant d) does the name reveal, hold a beat,
          // then the curtain lifts.
          applyRoute(path, hash);
          timers.current.push(
            window.setTimeout(() => {
              setCompilePct(100);
              setPhase("named");
              timers.current.push(
                window.setTimeout(() => {
              setPhase("revealing");
              timers.current.push(
                window.setTimeout(() => {
                  setPhase("idle");
                  busy.current = false;
                }, REVEAL_MS)
              );
                }, NAME_MS)
              );
            }, HOLD_MS)
          );
        }, COVER_MS)
      );
    },
    [applyRoute]
  );

  const navigate = useCallback(
    (path: string, nextLabel: string, hash = "") =>
      transitionTo(path, nextLabel, hash, true),
    [transitionTo]
  );

  // Variant D: compile counter 0 -> 100 across cover + hold.
  useEffect(() => {
    if (TRANSITION !== "d" || phase !== "covering") return;
    const start = performance.now();
    const total = COVER_MS + HOLD_MS;
    const id = window.setInterval(() => {
      const pct = Math.min(
        100,
        Math.round(((performance.now() - start) / total) * 100)
      );
      setCompilePct(pct);
      if (pct >= 100) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [phase, run]);

  useEffect(() => {
    const onPop = () => {
      const { pathname, hash } = window.location;
      transitionTo(pathname, labelForPath(pathname), hash, false);
    };
    window.addEventListener("popstate", onPop);
    const saved = timers.current;
    return () => {
      window.removeEventListener("popstate", onPop);
      saved.forEach((t) => window.clearTimeout(t));
    };
  }, [transitionTo]);

  return (
    <NavContext.Provider value={{ route, navigate }}>
      {children}
      <div
        className={`page-curtain is-${phase} curtain--${TRANSITION}`}
        aria-hidden="true"
        data-label={label}
      >
        {phase !== "idle" && (
          <CurtainVisual
            key={run}
            variant={TRANSITION}
            label={label}
            compilePct={compilePct}
          />
        )}
        <span className="curtain-label">{label}</span>
        <span className="curtain-dot" />
      </div>
    </NavContext.Provider>
  );
}

/** Code-themed curtain visual, chosen by VITE_TRANSITION (a|b|c|d). */
function CurtainVisual({
  variant,
  label,
  compilePct,
}: {
  variant: TransitionVariant;
  label: string;
  compilePct: number;
}) {
  const slug = label.toLowerCase().replace(/\s+/g, "-") || "home";
  const name = label.replace(/\s+/g, "") || "Home";

  if (variant === "a") {
    return (
      <div className="curtain-term">
        <div className="curtain-term-head">
          <i />
          <i />
          <i />
          <span>terminal — zsh</span>
        </div>
        <p className="curtain-line" style={{ animationDelay: "0.05s" }}>
          <b>$</b> npm run build -- --page {slug}
        </p>
        <p className="curtain-line" style={{ animationDelay: "0.45s" }}>
          <em>✓</em> compiling modules…
        </p>
        <p className="curtain-line" style={{ animationDelay: "0.85s" }}>
          <em>✓</em> bundling assets…
        </p>
        <p className="curtain-line" style={{ animationDelay: "1.2s" }}>
          <em>✓</em> built in 0.8s — rendering {slug}
        </p>
      </div>
    );
  }

  if (variant === "b") {
    return (
      <div className="curtain-import">
        <p className="curtain-import-line">
          <span className="tk-kw">import</span>{" "}
          <span className="tk-name">{name}</span>{" "}
          <span className="tk-kw">from</span>{" "}
          <span className="tk-str">"./pages/{slug}"</span>
          <span className="tk-p">;</span>
          <span className="curtain-caret" />
        </p>
        <p className="curtain-import-render">
          <span className="tk-kw">export default</span>{" "}
          <span className="tk-p">&lt;</span>
          <span className="tk-name">{name}</span>{" "}
          <span className="tk-p">/&gt;;</span>
        </p>
      </div>
    );
  }

  if (variant === "c") {
    return (
      <div className="curtain-git">
        <p className="curtain-line" style={{ animationDelay: "0.05s" }}>
          <b>$</b> git checkout {slug}
        </p>
        <div className="curtain-git-graph">
          <span className="curtain-git-node is-main" />
          <span className="curtain-git-branch" />
          <span className="curtain-git-node is-head" />
          <span className="curtain-git-tag">main</span>
          <span className="curtain-git-tag is-head-tag">
            HEAD → {slug}
          </span>
        </div>
        <p className="curtain-line" style={{ animationDelay: "0.95s" }}>
          Switched to branch <em>'{slug}'</em>
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="curtain-rain">
        {RAIN_COLUMNS.map((col, i) => (
          <span
            key={i}
            style={{
              left: col.left,
              animationDuration: col.duration,
              animationDelay: col.delay,
            }}
          >
            {col.text}
          </span>
        ))}
      </div>
      <div className="curtain-compile">
        <span className="curtain-compile-label">
          compiling {slug}.tsx
        </span>
        <span className="curtain-compile-pct">{compilePct}%</span>
        <span className="curtain-compile-bar">
          <i style={{ width: `${compilePct}%` }} />
        </span>
      </div>
    </>
  );
}

/** Internal link that plays the curtain transition before navigating. */
export function TransitionLink({
  to,
  label,
  hash = "",
  onNavigate,
  children,
  ...rest
}: {
  to: string;
  label: string;
  hash?: string;
  onNavigate?: () => void;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useNav();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate?.();
    navigate(to, label, hash);
  };
  return (
    <a href={to + hash} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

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
 * Lightweight history routing + Dennis-style page transition.
 *
 * Clicking any internal link sweeps a curtain (rounded top edge, page name
 * centered) up over the screen, holds the page name readable for a beat,
 * swaps the page underneath at the cover point, then sweeps the curtain
 * away — Dennis-style, about 2.3s in total. Reduced-motion users get an
 * instant swap with no curtain.
 */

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
  const [phase, setPhase] = useState<"idle" | "covering" | "revealing">(
    "idle"
  );
  const [label, setLabel] = useState("");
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
      setPhase("covering");
      timers.current.push(
        window.setTimeout(() => {
          // Screen fully covered: swap the page + reset scroll underneath,
          // then hold the page name readable before revealing.
          applyRoute(path, hash);
          timers.current.push(
            window.setTimeout(() => {
              setPhase("revealing");
              timers.current.push(
                window.setTimeout(() => {
                  setPhase("idle");
                  busy.current = false;
                }, REVEAL_MS)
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
        className={`page-curtain is-${phase}`}
        aria-hidden="true"
        data-label={label}
      >
        <span className="curtain-label">{label}</span>
        <span className="curtain-dot" />
      </div>
    </NavContext.Provider>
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

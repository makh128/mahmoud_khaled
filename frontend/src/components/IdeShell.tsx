import { useEffect, useState, type ReactNode } from "react";
import { TransitionLink, useNav } from "../router.tsx";

interface IdeFile {
  path: string;
  file: string;
  label: string;
  icon: string;
  color: string;
  depth: number;
}

const FILES: IdeFile[] = [
  { path: "/", file: "home.tsx", label: "Home", icon: "TS", color: "#4aa3ff", depth: 0 },
  { path: "/work", file: "work/index.tsx", label: "Work", icon: "TS", color: "#4aa3ff", depth: 0 },
  { path: "/work/expertex", file: "work/expertex.tsx", label: "ExpertEx", icon: "TS", color: "#ff9a5c", depth: 1 },
  { path: "/work/esos", file: "work/esos.tsx", label: "Esos", icon: "TS", color: "#e85d1f", depth: 1 },
  { path: "/work/zimam", file: "work/zimam.tsx", label: "Zimam", icon: "TS", color: "#9fd8a8", depth: 1 },
  { path: "/about", file: "about.md", label: "About", icon: "MD", color: "#ffd9ae", depth: 0 },
  { path: "/contact", file: "contact.ts", label: "Contact", icon: "TS", color: "#4aa3ff", depth: 0 },
];

function fileFor(path: string): IdeFile {
  return FILES.find((f) => f.path === path) ?? FILES[0];
}

export default function IdeShell({ children }: { children: ReactNode }) {
  const { route, navigate } = useNav();
  const active = fileFor(route.path);
  const [openTabs, setOpenTabs] = useState<string[]>(["/"]);
  const [clock, setClock] = useState("");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    setOpenTabs((tabs) =>
      tabs.includes(route.path) ? tabs : [...tabs, route.path]
    );
  }, [route.path]);

  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Cairo",
        }).format(new Date())
      );
    tick();
    const id = window.setInterval(tick, 30000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, [route.path]);

  const closeTab = (path: string) => {
    setOpenTabs((tabs) => {
      const next = tabs.filter((t) => t !== path);
      if (path === route.path) {
        const fallback = next[next.length - 1] ?? "/";
        navigate(fallback, fileFor(fallback).label);
        return next.length ? next : ["/"];
      }
      return next;
    });
  };

  const crumbs = ["mahmoud", ...active.file.split("/")];

  return (
    <div className="ide">



      <div className="ide-tabs" role="tablist" aria-label="Open files">
        {openTabs.map((path) => {
          const f = fileFor(path);
          return (
            <span
              key={path}
              role="tab"
              aria-selected={path === route.path}
              className={`ide-tab ${path === route.path ? "is-active" : ""}`}
            >
              <TransitionLink to={path} label={f.label}>
                <span style={{ color: f.color }}>{f.icon}</span> {f.file.split("/").pop()}
              </TransitionLink>
              <button aria-label={`Close ${f.file}`} onClick={() => closeTab(path)}>
                ✕
              </button>
            </span>
          );
        })}
      </div>

      <div className="ide-crumbs" aria-hidden="true">
        {crumbs.map((c, i) => (
          <span key={i}>
            {i > 0 && <em>›</em>} {c}
          </span>
        ))}
        <span className="ide-crumb-sym">ƒ {active.label}</span>
      </div>

      <div className="ide-minimap" aria-hidden="true" />
      <div className="ide-content">{children}</div>

      <footer className="ide-status">
        <span className="ide-status-branch">⎇ main*</span>
        <span>ⓧ 0 ⚠ 0</span>
        <span className="ide-status-mid">TypeScript React · Expo</span>
        <span>Ln {1 + scrollPct}, Col 1</span>
        <span>{scrollPct}%</span>
        <span>UTF-8</span>
        <span>Cairo, EG {clock}</span>
      </footer>
    </div>
  );
}

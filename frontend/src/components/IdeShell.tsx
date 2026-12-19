import type { ReactNode } from "react";

// IDE feel lives in the sections/media frames only - no header,
// bottom, left or right chrome around the page (Mo).
export default function IdeShell({ children }: { children: ReactNode }) {
  return <div className="ide"><div className="ide-content">{children}</div></div>;
}

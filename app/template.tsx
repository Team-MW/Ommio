import type { ReactNode } from "react";

/* Remonté à chaque changement de page : léger fondu d'entrée. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}

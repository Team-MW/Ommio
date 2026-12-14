import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({ titre, texte, children }: { titre: string; texte?: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <ol className="crumbs">
          <li><Link href="/">Accueil</Link></li>
          <li>{titre}</li>
        </ol>
        <h1>{titre}</h1>
        {texte && <p className="lead">{texte}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
    </section>
  );
}

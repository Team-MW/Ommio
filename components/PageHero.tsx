import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd, { filAriane } from "./JsonLd";

export default function PageHero({ titre, texte, chemin, children }: { titre: string; texte?: string; chemin?: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      {chemin && <JsonLd data={filAriane([{ nom: "Accueil", chemin: "/" }, { nom: titre, chemin }])} />}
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

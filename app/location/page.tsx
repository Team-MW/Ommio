import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ListingExplorer from "@/components/ListingExplorer";
import PageHero from "@/components/PageHero";
import { ANNONCES } from "@/lib/annonces";
import { SITE } from "@/lib/site";

const TEXTE = "Nos offres de location : appartements, maisons et locaux à Toulouse et dans le Sud toulousain.";

export const metadata: Metadata = { title: "Location", description: TEXTE };

export default function Page() {
  const annonces = ANNONCES.filter((a) => a.transaction === "location");
  return (
    <>
      <PageHero titre="Location" texte={TEXTE} />

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Suspense fallback={<div className="filters" aria-hidden="true" style={{ minHeight: 88 }} />}>
            <ListingExplorer annonces={annonces} transaction="location" />
          </Suspense>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band reveal">
            <div>
              <h2>Vous ne trouvez pas le logement idéal ?</h2>
              <p>Nous sommes là pour vous aider à trouver votre logement avec tous les critères que vous souhaitez.</p>
            </div>
            <div className="head-actions">
              <Link className="btn btn-dark" href="/#contact">Nous contacter</Link>
              <a className="btn btn-ghost" href={SITE.telephoneLien}>{SITE.telephone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

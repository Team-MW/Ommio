import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Faq from "@/components/Faq";
import ListingExplorer from "@/components/ListingExplorer";
import PageHero from "@/components/PageHero";
import { FAQ_VENTE } from "@/content/faq";
import { ANNONCES } from "@/lib/annonces";
import { SITE } from "@/lib/site";

const TEXTE = "Nos biens à vendre : OMMIO vous propose un large choix de biens immobiliers à l’achat, maison, appartement, terrain…";

export const metadata: Metadata = { title: "Biens à vendre : maisons, appartements, terrains", description: TEXTE, alternates: { canonical: "/vente" } };

export default function Page() {
  const annonces = ANNONCES.filter((a) => a.transaction === "vente");
  return (
    <>
      <PageHero titre="Vente" texte={TEXTE} chemin="/vente" />

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Suspense fallback={<div className="filters" aria-hidden="true" style={{ minHeight: 88 }} />}>
            <ListingExplorer annonces={annonces} transaction="vente" />
          </Suspense>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band reveal">
            <div>
              <h2>Vous souhaitez vendre un bien immobilier ?</h2>
              <p>Simplifiez-vous la vente de votre maison ou de votre bien, confiez-le à notre agence.</p>
            </div>
            <div className="head-actions">
              <Link className="btn btn-dark" href="/#contact">Nous contacter</Link>
              <a className="btn btn-ghost" href={SITE.telephoneLien}>{SITE.telephone}</a>
            </div>
          </div>
        </div>
      </section>

      <Faq questions={FAQ_VENTE} titre="Vos questions sur l’achat et la vente" blanc />
    </>
  );
}

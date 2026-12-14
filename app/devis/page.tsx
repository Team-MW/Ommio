import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import JotformEmbed from "@/components/JotformEmbed";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demande de devis",
  alternates: { canonical: "/devis" },
  description: "Demandez un devis à OMMIO Immobilier : gestion locative, syndic de copropriété, location et vente dans le Sud de Toulouse.",
};

export default function DevisPage() {
  return (
    <section className="section quote">
      <div className="wrap quote-layout">
        <div className="quote-intro">
          <ol className="crumbs quote-crumbs">
            <li>
              <Link href="/">Accueil</Link>
            </li>
            <li>Devis</li>
          </ol>
          <span className="eyebrow">Devis</span>
          <h1>
            Demandez votre <em>devis</em>
          </h1>
          <p>Décrivez votre besoin en quelques lignes : l’équipe d’OMMIO vous répond dans les meilleurs délais.</p>
          <ul className="quote-contacts">
            <li>
              <a href={SITE.telephoneLien}>
                <span className="quote-ico">
                  <Icon name="phone" />
                </span>
                <span>
                  <small>Par téléphone</small>
                  {SITE.telephone}
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <span className="quote-ico">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>Par e-mail</small>
                  {SITE.email}
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.itineraire} target="_blank" rel="noopener noreferrer">
                <span className="quote-ico">
                  <Icon name="pin" />
                </span>
                <span>
                  <small>À l’agence</small>
                  {SITE.adresse}, {SITE.ville}
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="quote-form">
          <JotformEmbed formId={SITE.devisFormId} titre="Formulaire de demande de devis" />
        </div>
      </div>
    </section>
  );
}

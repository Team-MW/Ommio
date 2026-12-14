import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SocialBand from "@/components/SocialBand";
import { FAQ_GESTION } from "@/content/faq";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gestion locative à Cugnaux et dans le Sud toulousain",
  alternates: { canonical: "/gestion" },
  description:
    "Gestion locative avec OMMIO : un interlocuteur unique, proche et réactif. Recherche des locataires, rédaction des baux, encaissement des loyers, suivi des travaux.",
};

const VALEURS = [
  { icon: "user", titre: "Interlocuteur unique" },
  { icon: "pin", titre: "Proximité" },
  { icon: "chat", titre: "Échange" },
  { icon: "bolt", titre: "Réactivité" },
  { icon: "clock", titre: "Disponibilité" },
];

const PRESTATIONS = [
  "Recherche des locataires",
  "Constitution du dossier avec rigueur",
  { texte: "Souscription garantie loyers impayés", note: "Option bailleur" },
  "Rédaction des baux",
  "Quittances de loyers",
  "Accès aux documents sur extranet",
  "Relevés de gestion mensuels",
  "État des lieux d’entrée et de sortie",
  "Encaissement des loyers",
  "Suivi rigoureux des impayés",
  "Suivi des travaux et sinistres",
];

export default function Gestion() {
  return (
    <>
      <PageHero titre="Gestion locative" chemin="/gestion" texte="OMMIO a développé son portefeuille clients sur la confiance et la fidélité.">
        <a className="btn btn-primary" href="#contact">Recevoir une proposition</a>
        <a className="btn btn-outline-light" href={SITE.telephoneLien}>
          <Icon name="phone" />
          {SITE.telephone}
        </a>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Notre approche</span>
            <h2>La gestion immobilière avec OMMIO, c’est :</h2>
          </div>
          <div className="pillars cols-5">
            {VALEURS.map((v) => (
              <div key={v.titre} className="pillar reveal">
                <div className="ico">
                  <Icon name={v.icon} />
                </div>
                <h3>{v.titre}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Nos prestations</span>
            <h2>Nous gérons vos biens immobiliers en vous garantissant professionnalisme et sérénité</h2>
          </div>
          <Checklist items={PRESTATIONS} />
        </div>
      </section>

      <Faq questions={FAQ_GESTION} titre="Vos questions sur la gestion locative" />

      <SocialBand />

      <ContactSection
        surtitre="Gestion locative"
        titre="Confiez-nous la gestion de votre bien"
        texte="Remplissez notre formulaire, nous serons heureux de vous faire une proposition."
      />
    </>
  );
}

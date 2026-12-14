import type { Metadata } from "next";
import Checklist from "@/components/Checklist";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SocialBand from "@/components/SocialBand";
import { FAQ_SYNDIC } from "@/content/faq";

export const metadata: Metadata = {
  title: "Syndic de copropriété à Cugnaux et Sud de Toulouse",
  alternates: { canonical: "/syndic" },
  description:
    "OMMIO gère votre copropriété en collaboration avec le conseil syndical dans le Sud de Toulouse : proximité, 25 ans d’expérience, transparence, réactivité.",
};

const PILIERS = [
  {
    icon: "pin",
    titre: "La proximité",
    texte: "OMMIO gère un ensemble de copropriétés dans le Sud de Toulouse (Cugnaux, Villeneuve-Tolosane, Frouzins, Seysses…) afin d’être réactif et disponible pour ses clients.",
  },
  {
    icon: "eye",
    titre: "Transparence",
    texte: "Des visites d’immeuble effectuées avec le conseil syndical avec compte-rendu, ainsi que les demandes de devis et le suivi des travaux.",
  },
  { icon: "bolt", titre: "Réactivité", texte: "Toute demande est traitée en temps et en heure afin de satisfaire nos clients." },
];

const MISSIONS = [
  "Administrer l’immeuble, assurer sa conservation, son entretien et, en cas d’urgence, faire exécuter les travaux nécessaires.",
  "Représenter le syndicat de copropriétaires en justice.",
  "Établir et mettre à jour le carnet d’entretien de l’immeuble.",
  "Informer les occupants de l’immeuble (propriétaires et locataires) des décisions prises en assemblée générale.",
  "Gérer les archives du syndicat de copropriétaires.",
  "Interlocuteur unique.",
  "Gestion financière de la copropriété.",
  "Réaliser et mettre à jour la fiche synthétique de la copropriété.",
  "Réaliser et mettre à jour la liste de tous les copropriétaires avec indication de leur lot, état civil, domicile et, s’ils ont donné leur accord, leur adresse électronique.",
  "Faire exécuter le règlement de copropriété et les décisions de l’assemblée générale (AG).",
  {
    texte: "Souscription d’un contrat d’assurance responsabilité civile du syndicat.",
    note: "En cas de refus, le syndic peut souscrire cette assurance pour le compte du syndicat.",
  },
  "Délégation à une entreprise spécialisée de la gestion des archives du syndicat des copropriétaires.",
  "Visites avec le conseil syndical sur la copropriété.",
  "Mise en place d’un accès en ligne aux documents.",
];

export default function Syndic() {
  return (
    <>
      <PageHero
        titre="Syndic de copropriété"
        chemin="/syndic"
        texte="OMMIO gère votre copropriété en collaboration avec le conseil syndical. Nous travaillons ensemble pour avancer."
      >
        <a className="btn btn-primary" href="#contact">Contacter notre équipe</a>
        <a className="btn btn-outline-light" href="#missions">Nos missions</a>
      </PageHero>

      <section className="section">
        <div className="wrap intro-split">
          <div className="reveal">
            <span className="eyebrow">Expérience</span>
            <div className="stat" style={{ marginTop: 18 }}>
              <b>25 ans</b>
              <span>d’expérience professionnelle</span>
            </div>
            <p>OMMIO est expert en copropriété. Nous gérons vos immeubles afin de vous faciliter la vie en copropriété.</p>
          </div>
          <blockquote className="big-quote reveal">OMMIO a développé son portefeuille clients sur la confiance et la fidélité&nbsp;!</blockquote>
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <div className="pillars cols-3">
            {PILIERS.map((p) => (
              <div key={p.titre} className="pillar reveal">
                <div className="ico">
                  <Icon name={p.icon} />
                </div>
                <h3>{p.titre}</h3>
                <p>{p.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white" id="missions">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Syndic</span>
            <h2>Nos missions</h2>
            <p>Nous travaillons ensemble pour avancer.</p>
          </div>
          <Checklist items={MISSIONS} colonnes={2} />
        </div>
      </section>

      <Faq questions={FAQ_SYNDIC} titre="Vos questions sur le syndic de copropriété" />

      <SocialBand />

      <ContactSection
        surtitre="Syndic"
        titre="Vous cherchez un syndic sérieux et disponible pour gérer votre copropriété ?"
        texte="Contactez notre équipe de professionnels."
      />
    </>
  );
}

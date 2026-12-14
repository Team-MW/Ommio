import AgencyMap from "./AgencyMap";
import Icon from "./Icon";
import JotformEmbed from "./JotformEmbed";
import { SITE } from "@/lib/site";

type Props = {
  surtitre: string;
  titre: string;
  texte: string;
  carte?: boolean;
};

export default function ContactSection({ surtitre, titre, texte, carte = false }: Props) {
  return (
    <section className="section section-dark" id="contact">
      <div className="wrap contact">
        <div className="reveal">
          <span className="eyebrow">{surtitre}</span>
          <h2>{titre}</h2>
          <p className="lead">{texte}</p>
          <div className="contact-list">
            <a href={SITE.telephoneLien}>
              <span className="ico"><Icon name="phone" /></span>
              <span><small>Téléphone</small>{SITE.telephone}</span>
            </a>
            <a href={`mailto:${SITE.email}`}>
              <span className="ico"><Icon name="mail" /></span>
              <span><small>E-mail</small>{SITE.email}</span>
            </a>
            <a href={SITE.itineraire} target="_blank" rel="noopener">
              <span className="ico"><Icon name="pin" /></span>
              <span><small>Agence · {SITE.complement}</small>{SITE.adresse}, {SITE.ville}</span>
            </a>
          </div>
          {carte && (
            <div className="map">
              <AgencyMap lat={43.53206} lng={1.3563055} titre="Plan d’accès à l’agence OMMIO, 62 rue de la Cressonnière à Cugnaux" />
            </div>
          )}
        </div>
        <div className="contact-embed reveal">
          <JotformEmbed formId={SITE.devisFormId} titre="Formulaire de contact" />
        </div>
      </div>
    </section>
  );
}

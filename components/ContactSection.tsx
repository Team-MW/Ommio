import ContactForm from "./ContactForm";
import Icon from "./Icon";
import { SITE } from "@/lib/site";

type Props = {
  surtitre: string;
  titre: string;
  texte: string;
  sujet: string;
  titreFormulaire?: string;
  carte?: boolean;
};

export default function ContactSection({ surtitre, titre, texte, sujet, titreFormulaire = "Contactez-nous", carte = false }: Props) {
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
          <div className="socials" aria-label="Nos réseaux sociaux">
            <a className="social" href={SITE.facebook} target="_blank" rel="noopener">
              <Icon name="facebook" />
              Facebook
            </a>
            <a className="social" href={SITE.instagram} target="_blank" rel="noopener">
              <Icon name="instagram" />
              Instagram
            </a>
          </div>
          {carte && (
            <div className="map">
              <iframe
                title="Plan d’accès à l’agence OMMIO, 62 rue de la Cressonnière à Cugnaux"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=1.3493%2C43.5290%2C1.3633%2C43.5351&layer=mapnik&marker=43.53206%2C1.3563055"
              />
            </div>
          )}
        </div>
        <div className="form-card reveal">
          <h3>{titreFormulaire}</h3>
          <p>Nous vous répondons dans les meilleurs délais.</p>
          <ContactForm sujet={sujet} />
        </div>
      </div>
    </section>
  );
}

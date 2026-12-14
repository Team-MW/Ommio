import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import HeroSearch from "@/components/HeroSearch";
import Icon from "@/components/Icon";
import ListingCard from "@/components/ListingCard";
import SocialBand from "@/components/SocialBand";
import { ANNONCES, type Annonce, capitale, disponiblesDabord, euro, getAnnonce, lieu } from "@/lib/annonces";
import { FAQ_ACCUEIL } from "@/content/faq";
import { SITE } from "@/lib/site";

/* Biens mis en avant dans le bandeau d'accueil (identifiants de lib/annonces.ts) */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const A_LA_UNE = ["maison-saint-agne", "local-saint-orens", "appartement-croix-de-pierre"];

const ENGAGEMENTS = [
  { icon: "heart", titre: "Accompagnement personnalisé" },
  { icon: "user", titre: "Interlocuteur unique" },
  { icon: "award", titre: "Professionnalisme" },
  { icon: "bolt", titre: "Réactivité" },
];

const SERVICES = [
  { titre: "Un logement adapté", texte: "Nous sommes là pour vous aider à trouver votre logement avec tous les critères que vous souhaitez.", lien: "Voir les locations", href: "/location" },
  { titre: "Vendre", texte: "Vous souhaitez vendre un bien immobilier ? Simplifiez-vous la vente de votre maison ou de votre bien, confiez-le à notre agence.", lien: "Confier mon bien", href: "/#contact" },
  { titre: "Acheter", texte: "Vous souhaitez acheter un bien immobilier ? OMMIO vous propose un large choix de biens immobiliers à l’achat : maison, appartement, terrain…", lien: "Voir les biens à vendre", href: "/vente" },
  { titre: "Experts en immobilier", texte: "Faire appel à OMMIO vous garantira un accompagnement de qualité et personnalisé.", lien: "Parler à un conseiller", href: "/#contact" },
  { titre: "Faire gérer", texte: "Nous gérons vos biens immobiliers en vous garantissant professionnalisme et sérénité !", lien: "La gestion locative", href: "/gestion" },
  { titre: "Syndic", texte: "OMMIO est expert en copropriété. Nous gérons vos immeubles afin de vous faciliter la vie en copropriété.", lien: "Nos missions de syndic", href: "/syndic" },
];

const uniq = (values: string[]) => Array.from(new Set(values.filter(Boolean))).sort();
const optionsDe = (list: Annonce[]) => ({ types: uniq(list.map((a) => a.type)), villes: uniq(list.map((a) => capitale(a.ville))) });

export default function Accueil() {
  const aLaUne = A_LA_UNE.map(getAnnonce).filter((a): a is Annonce => Boolean(a));
  const derniers = disponiblesDabord(ANNONCES).slice(0, 6);
  const options = {
    location: optionsDe(ANNONCES.filter((a) => a.transaction === "location")),
    vente: optionsDe(ANNONCES.filter((a) => a.transaction === "vente")),
  };

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <span className="eyebrow">OMMIO Immobilier · Cugnaux</span>
            <h1>
              Votre agence immobilière <em>proche de ses clients</em>, près de chez vous.
            </h1>
            <p className="hero-lead">
              OMMIO est ravie de vous accueillir au sein de son agence située{" "}
              <a href={SITE.itineraire} target="_blank" rel="noopener">
                {SITE.adresse}, {SITE.ville}
              </a>{" "}
              ({SITE.complement}).
            </p>
          </div>
          <div className="hero-visual" aria-label="Biens à la une">
            {aLaUne.map((a, i) => (
              <Link key={a.id} href={`/annonces/${a.id}`}>
                <Image src={a.photos[0]} alt={a.titre} fill priority={i === 0} sizes={i === 0 ? "(max-width: 960px) 60vw, 330px" : "(max-width: 960px) 40vw, 260px"} />
                <span className="tag">
                  <span>
                    {a.type} · {lieu(a)}
                  </span>
                  <b>
                    {euro(a.prix)}
                    {a.transaction === "location" ? "/mois" : ""}
                  </b>
                </span>
              </Link>
            ))}
          </div>
          <HeroSearch options={options} />
        </div>
        <div className="services-strip">
          <div className="wrap">
            <p>OMMIO vous propose différents services :</p>
            <div className="chips">
              <Link className="chip" href="/syndic">Syndic</Link>
              <Link className="chip" href="/gestion">Gestion locative</Link>
              <Link className="chip" href="/location">Location</Link>
              <Link className="chip" href="/vente">Achat</Link>
              <Link className="chip" href="/vente">Vente</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white" id="biens">
        <div className="wrap">
          <div className="head-row reveal">
            <div className="section-head">
              <span className="eyebrow">Nos dernières offres</span>
              <h2>Découvrez les derniers logements adaptés à vos besoins</h2>
            </div>
            <div className="head-actions">
              <Link className="btn btn-dark" href="/location">Toutes les locations</Link>
              <Link className="btn btn-ghost" href="/vente">Toutes les ventes</Link>
            </div>
          </div>
          <div className="listing-grid">
            {derniers.map((a) => (
              <ListingCard key={a.id} annonce={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark commit">
        <div className="wrap commit-layout">
          <div className="commit-intro reveal">
            <span className="eyebrow">Nos engagements</span>
            <h2>
              OMMIO met en avant des <em>points essentiels</em> pour chaque client
            </h2>
            <p>Forte de son expérience en immobilier, l’équipe d’OMMIO saura vous conseiller dans vos différents projets immobiliers.</p>
            <div className="head-actions">
              <Link className="btn btn-primary" href="/#contact">
                Parler de mon projet
              </Link>
              <a className="btn btn-outline-light" href={SITE.telephoneLien}>
                <Icon name="phone" />
                {SITE.telephone}
              </a>
            </div>
          </div>
          <ol className="commit-list">
            {ENGAGEMENTS.map((e, i) => (
              <li key={e.titre} className="reveal">
                <span className="commit-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{e.titre}</h3>
                <span className="commit-ico">
                  <Icon name={e.icon} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-white">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Nos services</span>
            <h2>Une équipe disponible, réactive et à l’écoute vous accompagne et vous propose :</h2>
          </div>
          <div className="offers">
            {SERVICES.map((s, i) => (
              <Link key={s.titre} className="offer reveal" href={s.href}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
                <span className="link-arrow">
                  {s.lien} <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq questions={FAQ_ACCUEIL} />

      <SocialBand />

      <ContactSection
        surtitre="Contact"
        titre="Nous vous aidons à acheter ou vendre votre bien en toute sérénité"
        texte="Engagez-vous avec nos agents immobiliers professionnels pour vendre, acheter ou louer votre maison."
        carte
      />
    </>
  );
}

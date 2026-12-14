import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import EnergyScale from "@/components/EnergyScale";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import JsonLd, { filAriane } from "@/components/JsonLd";
import ListingCard from "@/components/ListingCard";
import { ANNONCES, capitale, codePostal, disponiblesDabord, euro, getAnnonce, lieu } from "@/lib/annonces";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return ANNONCES.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: PageProps<"/annonces/[id]">): Promise<Metadata> {
  const { id } = await params;
  const a = getAnnonce(id);
  if (!a) return { title: "Annonce introuvable" };
  const isLoc = a.transaction === "location";
  const description = `${isLoc ? "À louer" : "À vendre"} : ${a.titre} — ${euro(a.prix)}${isLoc ? " / mois" : ""}. OMMIO Immobilier, Cugnaux.`;
  const titre = `${capitale(a.titre)} ${isLoc ? "à louer" : "à vendre"} — ${lieu(a)}`;
  return {
    title: titre,
    description,
    alternates: { canonical: `/annonces/${a.id}` },
    openGraph: { type: "website", siteName: SITE.nom, locale: "fr_FR", title: titre, description, images: [a.photos[0]] },
  };
}

/* La fiche lit l'identifiant dans l'adresse : elle est rendue dans un
   <Suspense> pour que la navigation vers une annonce reste immédiate. */
export default function AnnoncePage({ params }: PageProps<"/annonces/[id]">) {
  return (
    <Suspense fallback={<div className="wrap" style={{ minHeight: "70vh" }} aria-busy="true" />}>
      <Fiche params={params} />
    </Suspense>
  );
}

async function Fiche({ params }: Pick<PageProps<"/annonces/[id]">, "params">) {
  const { id } = await params;
  const a = getAnnonce(id);
  if (!a) notFound();

  const isLoc = a.transaction === "location";
  const liste = isLoc ? "/location" : "/vente";
  const cp = codePostal(a);
  const rue = capitale(a.adresse.replace(/\b\d{5}\b/, "").trim());
  const sujet = `Demande d'information — ${a.titre} (réf. ${a.ref})`;
  const pluriel = (v: string) => (Number(v) > 1 ? "s" : "");

  const faits = [
    { icon: "area", valeur: a.surface && `${a.surface} m²`, label: "Surface habitable" },
    { icon: "land", valeur: a.terrain && `${a.terrain} m²`, label: "Terrain" },
    { icon: "rooms", valeur: a.pieces, label: `Pièce${pluriel(a.pieces)}` },
    { icon: "bed", valeur: a.chambres, label: `Chambre${pluriel(a.chambres)}` },
    { icon: "bath", valeur: a.sdb, label: `Salle${pluriel(a.sdb)} de bain` },
    { icon: "calendar", valeur: a.annee, label: "Année de construction" },
  ].filter((f) => f.valeur);

  const details = [
    ["Référence", a.ref],
    ["Type de bien", a.type],
    ["Transaction", isLoc ? "Location" : "Vente"],
    [isLoc ? "Loyer charges comprises" : "Prix", euro(a.prix) + (isLoc ? " / mois" : "")],
    ["Adresse", rue + (cp ? `, ${cp}` : "")],
    ["Ville", capitale(a.ville)],
    ["Garage", capitale(a.garages)],
    ["Étages de l’immeuble", a.etages],
    ["Structure", a.structure],
  ].filter(([, v]) => v);

  const similaires = disponiblesDabord(ANNONCES.filter((x) => x.id !== a.id && x.transaction === a.transaction)).slice(0, 3);

  return (
    <>
      <JsonLd data={filAriane([{ nom: "Accueil", chemin: "/" }, { nom: isLoc ? "Location" : "Vente", chemin: liste }, { nom: a.titre, chemin: `/annonces/${a.id}` }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name: a.titre,
          url: `${SITE.url}/annonces/${a.id}`,
          image: a.photos.slice(0, 6).map((p) => SITE.url + p),
          offers: {
            "@type": "Offer",
            price: a.prix,
            priceCurrency: "EUR",
            availability: a.statut ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
            businessFunction: isLoc ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
            seller: { "@id": `${SITE.url}/#agence` },
          },
        }}
      />
      <div className="wrap">
        <ol className="crumbs crumbs-light">
          <li><Link href="/">Accueil</Link></li>
          <li><Link href={liste}>{isLoc ? "Location" : "Vente"}</Link></li>
          <li>{a.type}</li>
        </ol>

        <div className="detail-head">
          <div>
            <div className="badges">
              {a.statut ? (
                <span className="badge badge-accent">{a.statut}</span>
              ) : (
                <>
                  <span className="badge">{isLoc ? "À louer" : "À vendre"}</span>
                  {a.labels.map((l) => (
                    <span key={l} className={"badge " + (/exclu/i.test(l) ? "badge-accent" : "badge-light")} style={{ border: "1px solid var(--line)" }}>
                      {l}
                    </span>
                  ))}
                </>
              )}
            </div>
            <h1>{a.titre}</h1>
            <p className="card-loc">
              <Icon name="pin" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.adresse} ${a.ville} France`)}`}
                target="_blank"
                rel="noopener"
              >
                {capitale(a.adresse)}
                {a.ville ? ` · ${capitale(a.ville)}` : ""}
              </a>
            </p>
          </div>
          <div className="detail-price">
            <b>{euro(a.prix)}</b>
            <span>{isLoc ? "par mois, charges comprises" : "prix de vente"}</span>
          </div>
        </div>

        <Gallery photos={a.photos} titre={a.titre} />

        <div className="detail-layout">
          <div>
            <div className="facts">
              {faits.map((f) => (
                <div key={f.label} className="fact">
                  <Icon name={f.icon} />
                  <b>{f.valeur}</b>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>

            <section className="block">
              <h2>Description</h2>
              <div className="prose" dangerouslySetInnerHTML={{ __html: a.description }} />
            </section>

            <section className="block">
              <h2>Détails du bien</h2>
              <dl className="spec">
                {details.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {(a.dpe || a.ges || a.energie) && (
              <section className="block">
                <h2>Performance énergétique</h2>
                <div className="energy">
                  {a.dpe && <EnergyScale titre="Consommation d’énergie (DPE)" classe={a.dpe} detail={a.energie} />}
                  {a.ges && <EnergyScale titre="Gaz à effet de serre (GES)" classe={a.ges} variante="ges" />}
                  {!a.dpe && a.energie && <p>Consommation : {a.energie}</p>}
                </div>
              </section>
            )}

            {a.equipements.length > 0 && (
              <section className="block">
                <h2>Équipements</h2>
                <ul className="tags">
                  {a.equipements.map((e) => (
                    <li key={e} className="tag-pill">
                      <Icon name="check" />
                      {e}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="aside-card">
            <div className="agent">
              <Image src="/victor-gregorio.png" alt="" width={62} height={62} />
              <div>
                <b>{SITE.agent}</b>
                <span>{SITE.nom}</span>
              </div>
            </div>
            <div className="aside-actions">
              <a className="btn btn-primary btn-block" href={SITE.telephoneLien}>
                Appeler le {SITE.telephone}
              </a>
              <a className="btn btn-ghost btn-block" href={`mailto:${SITE.email}?subject=${encodeURIComponent(sujet)}`}>
                Écrire un e-mail
              </a>
            </div>
            <h2>Ce bien vous intéresse ?</h2>
            <ContactForm
              compact
              sujet={sujet}
              bouton="Envoyer ma demande"
              boutonClasse="btn-dark"
              messageInitial={`Bonjour, je souhaite avoir plus d'informations ou organiser une visite pour ce bien (réf. ${a.ref}).`}
            />
          </aside>
        </div>
      </div>

      {similaires.length > 0 && (
        <section className="section section-white">
          <div className="wrap">
            <div className="head-row">
              <div className="section-head">
                <span className="eyebrow">À découvrir aussi</span>
                <h2>Biens similaires</h2>
              </div>
              <Link className="btn btn-ghost" href={liste}>
                Toutes les {isLoc ? "locations" : "ventes"}
              </Link>
            </div>
            <div className="listing-grid">
              {similaires.map((s) => (
                <ListingCard key={s.id} annonce={s} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

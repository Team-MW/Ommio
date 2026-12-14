import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { type Annonce, euro, lieu } from "@/lib/annonces";

export default function ListingCard({ annonce: a }: { annonce: Annonce }) {
  const pieces = Number(a.pieces);
  return (
    <article className="card">
      <div className="card-media">
        <div className="badges">
          {a.statut ? (
            <span className="badge badge-accent">{a.statut}</span>
          ) : (
            <>
              <span className="badge badge-light">{a.transaction === "location" ? "À louer" : "À vendre"}</span>
              {a.labels.map((l) => (
                <span key={l} className={"badge" + (/exclu/i.test(l) ? " badge-accent" : "")}>
                  {l}
                </span>
              ))}
            </>
          )}
        </div>
        <Image src={a.photos[0]} alt="" fill sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 400px" />
        <span className="photo-count">
          <Icon name="camera" />
          {a.photos.length}
        </span>
      </div>
      <div className="card-body">
        <p className="card-price">
          {euro(a.prix)}
          {a.transaction === "location" && <small> / mois</small>}
        </p>
        <h3 className="card-title">
          <Link href={`/annonces/${a.id}`}>{a.titre}</Link>
        </h3>
        <p className="card-loc">
          <Icon name="pin" />
          {a.type} · {lieu(a)}
        </p>
        <ul className="card-facts">
          {a.surface && (
            <li>
              <Icon name="area" />
              {a.surface} m²
            </li>
          )}
          {a.pieces && (
            <li>
              <Icon name="rooms" />
              {a.pieces} pièce{pieces > 1 ? "s" : ""}
            </li>
          )}
          {a.chambres && (
            <li>
              <Icon name="bed" />
              {a.chambres} ch.
            </li>
          )}
          {a.sdb && (
            <li>
              <Icon name="bath" />
              {a.sdb} sdb
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: "80px 0 100px" }}>
      <div className="empty">
        <strong>Cette page n’existe pas ou n’est plus disponible.</strong>
        S’il s’agissait d’une annonce, le bien a peut-être déjà trouvé preneur. Découvrez nos autres offres.
        <br />
        <Link className="btn btn-dark" href="/location">Voir les locations</Link>{" "}
        <Link className="btn btn-ghost" href="/vente">Voir les ventes</Link>
      </div>
    </div>
  );
}

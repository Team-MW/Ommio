"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Icon from "./Icon";
import ListingCard from "./ListingCard";
import ListingMap from "./ListingMap";
import { type Annonce, capitale, disponiblesDabord, euro } from "@/lib/annonces";

type Props = { annonces: Annonce[]; transaction: "location" | "vente" };

const uniq = (values: string[]) => Array.from(new Set(values.filter(Boolean))).sort();

export default function ListingExplorer({ annonces, transaction }: Props) {
  const params = useSearchParams();
  const types = useMemo(() => uniq(annonces.map((a) => a.type)), [annonces]);
  const villes = useMemo(() => uniq(annonces.map((a) => capitale(a.ville))), [annonces]);
  const budgets = transaction === "location" ? [600, 800, 1000, 1500, 2000] : [150000, 200000, 250000, 300000, 400000, 600000];

  const initial = (key: string, allowed: string[]) => {
    const v = params.get(key) || "";
    return allowed.includes(v) ? v : "";
  };
  const [type, setType] = useState(() => initial("type", types));
  const [ville, setVille] = useState(() => initial("ville", villes));
  const [budget, setBudget] = useState(() => initial("budget", budgets.map(String)));
  const [tri, setTri] = useState("");
  const [vue, setVue] = useState<"liste" | "carte">(() => (params.get("vue") === "carte" ? "carte" : "liste"));
  const [survol, setSurvol] = useState<string | null>(null);

  const list = useMemo(() => {
    let l = annonces.filter(
      (a) => (!type || a.type === type) && (!ville || capitale(a.ville) === ville) && (!budget || a.prix <= Number(budget)),
    );
    if (tri === "prix-asc") l = [...l].sort((a, b) => a.prix - b.prix);
    else if (tri === "prix-desc") l = [...l].sort((a, b) => b.prix - a.prix);
    else if (tri === "surface") l = [...l].sort((a, b) => Number(b.surface) - Number(a.surface));
    else l = disponiblesDabord(l);
    return l;
  }, [annonces, type, ville, budget, tri]);

  const filtered = Boolean(type || ville || budget);
  const reset = () => {
    setType("");
    setVille("");
    setBudget("");
    setTri("");
  };

  return (
    <>
      <form className="filters" aria-label="Filtrer les biens" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="f-type">Type de bien</label>
          <select id="f-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Tous les biens</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-ville">Ville</label>
          <select id="f-ville" value={ville} onChange={(e) => setVille(e.target.value)}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-budget">Budget maximum</label>
          <select id="f-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Sans limite</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {euro(b)}
                {transaction === "location" ? " / mois" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-tri">Trier par</label>
          <select id="f-tri" value={tri} onChange={(e) => setTri(e.target.value)}>
            <option value="">Plus récents</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="surface">Surface</option>
          </select>
        </div>
      </form>

      <div className="results-bar" aria-live="polite">
        <span>
          <strong>{list.length}</strong> bien{list.length > 1 ? "s" : ""} {transaction === "location" ? "à louer" : "à vendre"}
          {filtered && (
            <>
              {" · "}
              <button type="button" onClick={reset}>
                Effacer les filtres
              </button>
            </>
          )}
        </span>
        <div className="view-toggle" role="group" aria-label="Affichage">
          <button type="button" aria-pressed={vue === "liste"} onClick={() => setVue("liste")}>
            <Icon name="grid" />
            Liste
          </button>
          <button type="button" aria-pressed={vue === "carte"} onClick={() => setVue("carte")}>
            <Icon name="map" />
            Carte
          </button>
        </div>
      </div>

      <div className={vue === "carte" ? "map-layout" : undefined}>
        <div className="listing-grid">
          {list.length ? (
            list.map((a) => (
              <div key={a.id} className="card-slot" onMouseEnter={() => setSurvol(a.id)} onMouseLeave={() => setSurvol(null)}>
                <ListingCard annonce={a} />
              </div>
            ))
          ) : (
            <div className="empty">
              <strong>Aucun bien ne correspond à ces critères pour le moment.</strong>
              Élargissez votre recherche ou contactez-nous : nous vous prévenons dès qu’un bien correspond.
              <br />
              <Link className="btn btn-dark" href="/#contact">
                Nous contacter
              </Link>
            </div>
          )}
        </div>
        {vue === "carte" && (
          <div className="map-pane">
            <ListingMap annonces={list} actif={survol} />
          </div>
        )}
      </div>
    </>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { euro } from "@/lib/annonces";

const BUDGETS = {
  location: [600, 800, 1000, 1500, 2000],
  vente: [150000, 200000, 250000, 300000, 400000, 600000],
};

type Options = Record<"location" | "vente", { types: string[]; villes: string[] }>;

export default function HeroSearch({ options }: { options: Options }) {
  const router = useRouter();
  const [transaction, setTransaction] = useState<"location" | "vente">("location");
  const [type, setType] = useState("");
  const [ville, setVille] = useState("");
  const [budget, setBudget] = useState("");
  const { types, villes } = options[transaction];

  const change = (t: "location" | "vente") => {
    setTransaction(t);
    if (!options[t].types.includes(type)) setType("");
    if (!options[t].villes.includes(ville)) setVille("");
    setBudget("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (type) q.set("type", type);
    if (ville) q.set("ville", ville);
    if (budget) q.set("budget", budget);
    const qs = q.toString();
    router.push(`/${transaction}${qs ? `?${qs}` : ""}`);
  };

  return (
    <form className="search" role="search" aria-label="Rechercher un bien" onSubmit={submit}>
      <div className="seg" role="radiogroup" aria-label="Type de projet">
        <label>
          <input type="radio" name="transaction" checked={transaction === "location"} onChange={() => change("location")} />
          <span>Louer</span>
        </label>
        <label>
          <input type="radio" name="transaction" checked={transaction === "vente"} onChange={() => change("vente")} />
          <span>Acheter</span>
        </label>
      </div>
      <div className="search-row">
        <div className="field">
          <label htmlFor="s-type">Type de bien</label>
          <select id="s-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Tous les biens</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="s-ville">Ville</label>
          <select id="s-ville" value={ville} onChange={(e) => setVille(e.target.value)}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="s-budget">Budget maximum</label>
          <select id="s-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Sans limite</option>
            {BUDGETS[transaction].map((b) => (
              <option key={b} value={b}>
                {euro(b)}
                {transaction === "location" ? " / mois" : ""}
              </option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary" type="submit">
          <Icon name="search" />
          Rechercher
        </button>
      </div>
    </form>
  );
}

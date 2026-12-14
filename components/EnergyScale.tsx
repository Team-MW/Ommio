const CLASSES = ["A", "B", "C", "D", "E", "F", "G"];

type Props = { titre: string; classe: string; detail?: string; variante?: "dpe" | "ges" };

/** Échelle A → G avec la classe du bien mise en évidence */
export default function EnergyScale({ titre, classe, detail, variante = "dpe" }: Props) {
  const actuelle = classe.trim().toUpperCase();
  return (
    <div className={`energy-scale energy-${variante}`}>
      <p className="energy-title">
        {titre} : <strong>classe {actuelle}</strong>
        {detail ? ` · ${detail}` : ""}
      </p>
      <ol aria-hidden="true">
        {CLASSES.map((c) => (
          <li key={c} data-classe={c} className={c === actuelle ? "active" : undefined}>
            {c}
          </li>
        ))}
      </ol>
    </div>
  );
}

import Icon from "./Icon";

export type ChecklistItem = string | { texte: string; note: string };

export default function Checklist({ items, colonnes = 3 }: { items: ChecklistItem[]; colonnes?: 2 | 3 }) {
  return (
    <ul className={"checklist" + (colonnes === 2 ? " cols-2" : "")}>
      {items.map((item) => {
        const texte = typeof item === "string" ? item : item.texte;
        return (
          <li key={texte} className="reveal">
            <Icon name="check" />
            <span>
              {texte}
              {typeof item !== "string" && <small>{item.note}</small>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

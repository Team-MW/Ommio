"use client";

import { useEffect, useState } from "react";

type Props = { formId: string; titre: string; hauteurInitiale?: number };

/* Formulaire Jotform intégré. Jotform envoie sa hauteur à la page
   (message « setHeight:<px>:<identifiant> ») : on ajuste le cadre pour
   qu'il n'y ait jamais de barre de défilement à l'intérieur. */
export default function JotformEmbed({ formId, titre, hauteurInitiale = 900 }: Props) {
  const [hauteur, setHauteur] = useState(hauteurInitiale);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!/^https:\/\/([a-z0-9-]+\.)*jotform\.com$/.test(e.origin)) return;
      if (typeof e.data !== "string") return;
      const [commande, valeur, id] = e.data.split(":");
      if (commande !== "setHeight" || (id && id !== formId)) return;
      const px = parseInt(valeur, 10);
      if (px > 0) setHauteur(px);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [formId]);

  return (
    <iframe
      id={`JotFormIFrame-${formId}`}
      className="jotform-frame"
      title={titre}
      src={`https://form.jotform.com/${formId}`}
      style={{ height: hauteur }}
      scrolling="no"
      loading="lazy"
    />
  );
}

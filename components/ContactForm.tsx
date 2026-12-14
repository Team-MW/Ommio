"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { FORM_ENDPOINT, SITE } from "@/lib/site";

type Props = {
  sujet: string;
  messageInitial?: string;
  bouton?: string;
  boutonClasse?: string;
  /** une seule colonne (colonne latérale des annonces) */
  compact?: boolean;
};

export default function ContactForm({ sujet, messageInitial = "", bouton = "Envoyer le message", boutonClasse = "btn-primary", compact = false }: Props) {
  const id = useId();
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setNote("Merci de compléter les champs obligatoires et d’accepter l’utilisation de vos données.");
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }
    const data = new FormData(form);
    const d = {
      nom: String(data.get("nom") || "").trim(),
      email: String(data.get("email") || "").trim(),
      telephone: String(data.get("telephone") || "").trim(),
      message: String(data.get("message") || "").trim(),
      sujet,
    };

    if (FORM_ENDPOINT) {
      setSending(true);
      try {
        const r = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(d),
        });
        if (!r.ok) throw new Error();
        form.reset();
        setNote("Merci ! Votre message a bien été envoyé, nous vous répondons rapidement.");
      } catch {
        setNote(`L’envoi n’a pas abouti. Vous pouvez nous joindre au ${SITE.telephone} ou à ${SITE.email}.`);
      } finally {
        setSending(false);
      }
      return;
    }

    const body = `${d.message}\n\n—\n${d.nom}\n${d.email}${d.telephone ? `\n${d.telephone}` : ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(body)}`;
    setNote(`Votre messagerie s’ouvre avec le message pré-rempli : il ne reste qu’à l’envoyer. Rien ne s’ouvre ? Écrivez-nous à ${SITE.email}.`);
  };

  const nom = (
    <div>
      <label htmlFor={`${id}-nom`}>Votre nom</label>
      <input id={`${id}-nom`} name="nom" type="text" autoComplete="name" required />
    </div>
  );
  const tel = (
    <div>
      <label htmlFor={`${id}-tel`}>Votre téléphone</label>
      <input id={`${id}-tel`} name="telephone" type="tel" autoComplete="tel" />
    </div>
  );
  const email = (
    <div>
      <label htmlFor={`${id}-email`}>Votre e-mail</label>
      <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
    </div>
  );

  return (
    <form className="form" noValidate onSubmit={submit}>
      {compact ? (
        <>
          {nom}
          {email}
          {tel}
        </>
      ) : (
        <>
          <div className="row">
            {nom}
            {tel}
          </div>
          {email}
        </>
      )}
      <div>
        <label htmlFor={`${id}-msg`}>Votre message</label>
        <textarea id={`${id}-msg`} name="message" required defaultValue={messageInitial} />
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          J’accepte que mes données soient utilisées pour traiter ma demande, conformément aux{" "}
          <Link href="/conditions-generales">conditions d’utilisation</Link>.
        </span>
      </label>
      {note && (
        <p className="form-note" role="status">
          {note}
        </p>
      )}
      <button className={`btn ${boutonClasse} btn-block`} type="submit" disabled={sending}>
        {sending ? "Envoi…" : bouton}
      </button>
    </form>
  );
}

export const SITE = {
  nom: "OMMIO Immobilier",
  url: "https://ommio.fr",
  email: "ommio31270@gmail.com",
  telephone: "06 50 62 31 22",
  telephoneLien: "tel:+33650623122",
  adresse: "62 rue de la Cressonnière",
  ville: "31270 Cugnaux",
  complement: "Bâtiment A, Porte 9",
  itineraire: "https://www.google.com/maps/dir//62+Rue+de+la+Cressonni%C3%A8re,+31270+Cugnaux/",
  facebook: "https://www.facebook.com/profile.php?id=100087157290021",
  instagram: "https://www.instagram.com/ommio_immobilier/",
  agent: "Victor Gregorio",
  /* Identifiant du formulaire Jotform affiché sur la page /devis
     (https://form.jotform.com/<identifiant>). */
  devisFormId: "263472891866372",
} as const;

/* Si vous branchez un service d'envoi (route API, Formspree, etc.), mettez son
   adresse dans la variable d'environnement NEXT_PUBLIC_FORM_ENDPOINT : les
   formulaires y seront envoyés en POST (JSON). Sans elle, le formulaire ouvre
   la messagerie du visiteur avec le message pré-rempli. */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/location", label: "Location" },
  { href: "/vente", label: "Vente" },
  { href: "/gestion", label: "Gestion locative" },
  { href: "/syndic", label: "Syndic" },
  { href: "/devis", label: "Devis" },
] as const;

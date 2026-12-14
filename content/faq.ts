import { SITE } from "@/lib/site";

export type QuestionReponse = { question: string; reponse: string };

/* Les réponses reprennent uniquement ce qui est déjà affirmé ailleurs sur le
   site. Avant d'ajouter une question, vérifier l'information avec l'agence. */

export const FAQ_ACCUEIL: QuestionReponse[] = [
  {
    question: "Quels services propose OMMIO Immobilier ?",
    reponse: "OMMIO Immobilier est une agence immobilière qui propose le syndic de copropriété, la gestion locative, la location, l’achat et la vente de biens immobiliers.",
  },
  {
    question: "Où se trouve l’agence OMMIO ?",
    reponse: `L’agence se situe au ${SITE.adresse}, ${SITE.complement}, ${SITE.ville}.`,
  },
  {
    question: "Dans quel secteur OMMIO intervient-il ?",
    reponse: "OMMIO intervient à Toulouse et dans le Sud toulousain, notamment à Cugnaux, Villeneuve-Tolosane, Frouzins et Seysses.",
  },
  {
    question: "Comment contacter l’agence ?",
    reponse: `Par téléphone au ${SITE.telephone}, par e-mail à ${SITE.email}, ou en remplissant le formulaire de contact du site. Nous vous répondons dans les meilleurs délais.`,
  },
];

export const FAQ_GESTION: QuestionReponse[] = [
  {
    question: "Que comprend la gestion locative avec OMMIO ?",
    reponse:
      "OMMIO prend en charge la recherche des locataires, la constitution du dossier, la rédaction des baux, les états des lieux d’entrée et de sortie, l’encaissement des loyers, les quittances, les relevés de gestion mensuels, le suivi des impayés ainsi que le suivi des travaux et des sinistres.",
  },
  {
    question: "Puis-je me protéger contre les loyers impayés ?",
    reponse: "Oui. La souscription d’une garantie loyers impayés est proposée en option au bailleur. OMMIO assure par ailleurs un suivi rigoureux des impayés.",
  },
  {
    question: "Comment suivre la gestion de mon bien ?",
    reponse: "Vous recevez des relevés de gestion mensuels et vous avez accès à vos documents sur un extranet.",
  },
  {
    question: "Qui sera mon interlocuteur ?",
    reponse: "Vous avez un interlocuteur unique. La gestion immobilière avec OMMIO repose sur la proximité, l’échange, la réactivité et la disponibilité.",
  },
  {
    question: "Comment obtenir une proposition de gestion ?",
    reponse: `Remplissez le formulaire en bas de cette page ou appelez-nous au ${SITE.telephone} : nous serons heureux de vous faire une proposition.`,
  },
];

export const FAQ_SYNDIC: QuestionReponse[] = [
  {
    question: "Quel est le rôle du syndic de copropriété ?",
    reponse:
      "Le syndic administre l’immeuble, assure sa conservation et son entretien, fait exécuter le règlement de copropriété et les décisions de l’assemblée générale, assure la gestion financière de la copropriété et représente le syndicat de copropriétaires.",
  },
  {
    question: "Dans quelles communes OMMIO gère-t-il des copropriétés ?",
    reponse: "OMMIO gère un ensemble de copropriétés dans le Sud de Toulouse (Cugnaux, Villeneuve-Tolosane, Frouzins, Seysses…) afin d’être réactif et disponible pour ses clients.",
  },
  {
    question: "Comment OMMIO travaille-t-il avec le conseil syndical ?",
    reponse: "OMMIO gère la copropriété en collaboration avec le conseil syndical : visites d’immeuble avec compte-rendu, demandes de devis et suivi des travaux.",
  },
  {
    question: "Les copropriétaires ont-ils accès aux documents en ligne ?",
    reponse: "Oui, OMMIO met en place un accès en ligne aux documents de la copropriété.",
  },
  {
    question: "Comment demander une proposition pour ma copropriété ?",
    reponse: `Contactez notre équipe avec le formulaire en bas de cette page ou au ${SITE.telephone}.`,
  },
];

const DPE: QuestionReponse = {
  question: "Que signifie la performance énergétique affichée sur une annonce ?",
  reponse:
    "Le diagnostic de performance énergétique (DPE) classe un logement de A à G selon sa consommation d’énergie, A étant la meilleure classe. La classe GES indique de la même façon ses émissions de gaz à effet de serre.",
};

export const FAQ_LOCATION: QuestionReponse[] = [
  {
    question: "Comment visiter un bien à louer ?",
    reponse: `Ouvrez l’annonce qui vous intéresse et utilisez son formulaire de contact, ou appelez l’agence au ${SITE.telephone}.`,
  },
  {
    question: "Que signifie la mention « Loué » sur une annonce ?",
    reponse: "Le bien a déjà trouvé son locataire et n’est plus disponible. Contactez-nous pour connaître les biens similaires.",
  },
  DPE,
  {
    question: "Je ne trouve pas le logement que je cherche, que faire ?",
    reponse: "Contactez-nous : nous sommes là pour vous aider à trouver votre logement avec tous les critères que vous souhaitez.",
  },
  {
    question: "Dans quel secteur se trouvent les locations proposées ?",
    reponse: "Nos offres de location se situent à Toulouse et dans le Sud toulousain.",
  },
];

export const FAQ_VENTE: QuestionReponse[] = [
  {
    question: "Comment visiter un bien à vendre ?",
    reponse: `Ouvrez l’annonce qui vous intéresse et utilisez son formulaire de contact, ou appelez l’agence au ${SITE.telephone}.`,
  },
  {
    question: "Je souhaite vendre mon bien, OMMIO peut-il s’en charger ?",
    reponse: "Oui. Simplifiez-vous la vente de votre maison ou de votre bien en le confiant à notre agence : contactez-nous pour en parler.",
  },
  {
    question: "Quels types de biens OMMIO propose-t-il à l’achat ?",
    reponse: "OMMIO propose un large choix de biens immobiliers à l’achat : maison, appartement, terrain…",
  },
  DPE,
];

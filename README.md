# OMMIO Immobilier

Site de l'agence OMMIO Immobilier (Cugnaux), en Next.js 16 (App Router, TypeScript).

## Lancer le site

```bash
npm install     # une seule fois
npm run dev     # développement : http://localhost:3000
npm run build   # version de production
npm start       # sert la version de production
```

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Ajouter, modifier, retirer un bien | `lib/annonces.ts` (mode d'emploi en tête du fichier) |
| Photos des biens | `public/annonces/<id>/` |
| Téléphone, e-mail, adresse, réseaux sociaux | `lib/site.ts` |
| Textes des pages | `app/page.tsx`, `app/gestion/page.tsx`, `app/syndic/page.tsx` |
| Mentions légales et CGU | `content/legal.ts` |
| Couleurs, typographie, mise en page | `app/globals.css` |
| Redirections des anciennes adresses WordPress | `next.config.ts` |

## Formulaire de contact

Sans configuration, le formulaire ouvre la messagerie du visiteur avec le message
pré-rempli. Pour un envoi direct, définir `NEXT_PUBLIC_FORM_ENDPOINT` (adresse d'un
service ou d'une route API qui accepte un POST JSON : `nom`, `email`, `telephone`,
`message`, `sujet`).
# Ommio

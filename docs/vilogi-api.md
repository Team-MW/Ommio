# Connecter le site OMMIO au logiciel VILOGI

Note de cadrage, rédigée le 14 décembre 2026. Rien n'est encore développé : ce document sert à reprendre le sujet le jour où on décide de le faire.

## En bref

Oui, c'est possible sur le principe. VILOGI annonce une API REST qui renvoie du JSON et qui fonctionne dans les deux sens (lire et écrire), pour le syndic comme pour la gestion locative.

En revanche, on ne peut rien coder aujourd'hui : la page de VILOGI est une page commerciale. Elle ne donne ni l'adresse de l'API, ni la méthode de connexion, ni la liste des fonctions, ni le prix. La documentation est réservée aux clients.

Trois choses sont donc à obtenir de VILOGI avant d'écrire une ligne de code : l'accès API activé sur le compte OMMIO, la documentation technique, et des identifiants.

## Ce que VILOGI annonce

Source : https://www.vilogi.com/api-gestion-syndic-de-copropriete-pour-developper-vos-propres-applications-metier-issues-du-logiciel-syndic-vilogi/api-syndic-de-copropriete-et-gestion_1-9-1271-149-1-1.php

| Sujet | Ce que dit la page |
|---|---|
| Format | API « RESTful », flux JSON |
| Sens | Lecture et écriture, « en temps réel » |
| Données | Lots, copropriétaires, clés, bailleurs, locataires, quittancement, appels de fonds, mouvements comptables, assemblées générales, visites techniques, archives |
| Fonctions | Recherche, extraction, recherches sauvegardées, dossiers |
| Documentation | « Les API VILOGI sont documentées » (non publique) |
| Public visé | Cabinets d'une certaine taille, « eu égard aux coûts de développement » |

Exemples d'usage cités par VILOGI : extranet personnalisé, application mobile, synchronisation avec un CRM, outil d'assemblée générale ou de visite, contrôle des mouvements financiers.

## Ce qu'on ne sait pas encore

- L'adresse de base de l'API et la liste des points d'accès.
- La méthode d'authentification (clé, jeton, OAuth…) et sa durée de validité.
- Si l'API est comprise dans l'abonnement d'OMMIO ou facturée en plus.
- Les limites d'appels (nombre de requêtes par minute ou par jour).
- S'il existe un environnement de test séparé des vraies données.
- Si les annonces de location et de vente sont exposées. La page parle de « diffusion de vos annonces » côté gestion locative, mais ne les cite pas dans les données de l'API.
- Si l'API permet d'identifier un copropriétaire ou un locataire (connexion à un extranet), ou seulement de lire les données avec un compte du cabinet.

## Étape 1 : ce qu'il faut demander à VILOGI

C'est OMMIO (le client de VILOGI) qui doit faire la demande, pas le développeur.

Contact : formulaire « Demander une démo » ou « Contact » sur vilogi.com. Lors d'une première recherche, le numéro 01 55 28 32 35 était indiqué ; à revérifier sur le site.

Questions à poser :

1. L'API est-elle disponible avec notre abonnement actuel ? Sinon, à quel prix ?
2. Pouvez-vous nous envoyer la documentation technique complète ?
3. Comment obtient-on des identifiants, et peut-on en avoir un jeu limité en lecture seule ?
4. Existe-t-il un environnement de test ?
5. Quelles sont les limites d'appels ?
6. Les annonces (location, vente) sont-elles accessibles par l'API ?
7. Peut-on restreindre un accès aux seules données d'un copropriétaire ou d'un locataire ?
8. Un contrat ou un avenant RGPD est-il nécessaire pour exposer ces données sur notre site ?

## Étape 2 : décider quoi construire

L'API sert à des choses très différentes ; le travail n'est pas le même selon le choix.

| Projet | Intérêt | Difficulté | Dépend de |
|---|---|---|---|
| Annonces du site alimentées par VILOGI | Plus de double saisie, les biens loués disparaissent seuls | Faible à moyenne | Réponse à la question 6 |
| Envoi des demandes de contact vers VILOGI | Les demandes arrivent dans le logiciel | Faible | Existence d'une fonction d'écriture adaptée |
| Espace copropriétaire (appels de fonds, documents, AG) | Vrai service en plus pour les clients du syndic | Élevée | Connexion des utilisateurs, RGPD |
| Espace locataire ou bailleur (quittances, comptes) | Idem pour la gestion locative | Élevée | Connexion des utilisateurs, RGPD |

Conseil : commencer par les annonces si l'API les expose. C'est le seul projet sans donnée personnelle ni compte utilisateur, donc le moins risqué et le plus rapide à montrer.

À savoir : VILOGI vend déjà ses propres extranets et l'application « VILOGI and ME » pour les copropriétaires. Avant de développer un espace client sur mesure, vérifier si un simple lien vers l'extranet VILOGI depuis le site ne suffit pas.

## Étape 3 : comment ça se brancherait dans le site

Le site est en Next.js (App Router). Avant de coder, lire les guides fournis dans `node_modules/next/dist/docs/`, comme le demande `AGENTS.md` : cette version de Next a des conventions différentes des précédentes.

Règles à respecter quel que soit le projet :

- **Les identifiants VILOGI ne quittent jamais le serveur.** Ils vont dans des variables d'environnement sans le préfixe `NEXT_PUBLIC_`, par exemple `VILOGI_API_URL` et `VILOGI_API_KEY`, dans `.env.local` (non versionné) et dans les réglages de l'hébergeur.
- **Le navigateur ne parle jamais à VILOGI directement.** Tous les appels passent par le serveur du site.
- **Un seul fichier fait les appels.** Créer `lib/vilogi.ts` : une fonction par besoin (par exemple « lister les annonces »), qui appelle l'API et convertit la réponse vers les types du site.

### Cas des annonces

Aujourd'hui les annonces sont écrites à la main dans `lib/annonces.ts` (type `Annonce`, tableau `ANNONCES`) et les photos sont dans `public/annonces/`.

Le branchement consisterait à :

1. Écrire dans `lib/vilogi.ts` la conversion d'un bien VILOGI vers le type `Annonce` existant, pour ne pas toucher aux pages.
2. Remplacer la lecture du tableau `ANNONCES` par cet appel, avec une mise en cache (rafraîchissement toutes les heures, par exemple) pour ne pas dépendre de VILOGI à chaque visite.
3. Garder le tableau actuel comme solution de repli si l'API ne répond pas.
4. Gérer les photos : soit les charger depuis VILOGI (déclarer le domaine dans `next.config.ts` pour `next/image`), soit les copier.
5. Vérifier les champs que VILOGI ne fournit peut-être pas : coordonnées pour la carte, classes DPE et GES, statut « loué ».

### Cas d'un espace client

Il faut en plus :

- Un système de connexion pour les copropriétaires ou locataires (le site n'en a aucun aujourd'hui).
- Un lien fiable entre un compte du site et une fiche VILOGI.
- Un contrôle, côté serveur et à chaque requête, que la personne connectée ne voit que ses propres lots et ses propres documents.
- Aucune mise en cache partagée de données personnelles.

## RGPD et sécurité

Les données de VILOGI sont personnelles et financières (noms, adresses, impayés, comptes). Dès qu'elles sortent du logiciel :

- OMMIO reste responsable du traitement ; le développeur et l'hébergeur deviennent sous-traitants.
- Les mentions légales et la politique de confidentialité du site sont à mettre à jour.
- Demander à VILOGI des identifiants limités au strict nécessaire, en lecture seule tant que l'écriture n'est pas indispensable.
- Ne jamais écrire de données personnelles dans les journaux du serveur.
- Prévoir comment révoquer les identifiants s'ils fuient.

## État au 14 décembre 2026

- Aucun code lié à VILOGI dans le projet.
- Aucun échange avec VILOGI n'a encore eu lieu à notre connaissance.
- Le site utilise des annonces saisies à la main et un formulaire Jotform pour les demandes (page `/devis` et section Contact).

Prochaine action : OMMIO contacte VILOGI avec les questions de l'étape 1. Une fois la documentation et les identifiants reçus, reprendre ce document à l'étape 2.

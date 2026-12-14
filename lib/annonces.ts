/* ==========================================================================
   OMMIO IMMOBILIER — Annonces
   Pour ajouter un bien : copier un bloc { ... }, changer "id" (unique, sans
   espace ni accent : il sert d’adresse à la page /annonces/<id>), déposer les
   photos dans public/annonces/<id>/ et lister leurs chemins dans "photos".
   "transaction" vaut "location" ou "vente".
   Ajouter statut: "loué" (ou "vendu") affiche un bandeau sur le bien ;
   pour retirer un bien du site, supprimer son bloc.
   Les biens sont affichés dans l’ordre du fichier (le plus récent en premier).
   ========================================================================== */

export type Annonce = {
  id: string;
  statut?: string;
  ref: string;
  transaction: "location" | "vente";
  type: string;
  titre: string;
  prix: number;
  adresse: string;
  ville: string;
  /** position sur la carte (facultatif) : clic droit sur Google Maps > copier les coordonnées */
  lat?: number;
  lng?: number;
  surface: string;
  terrain: string;
  pieces: string;
  chambres: string;
  sdb: string;
  annee: string;
  garages: string;
  energie: string;
  /** classe énergie (DPE) et climat (GES), de "A" à "G" — facultatif */
  dpe?: string;
  ges?: string;
  etages: string;
  structure: string;
  labels: string[];
  equipements: string[];
  photos: string[];
  /** HTML simple : <h3>, <p>, <ul>, <li>, <strong> */
  description: string;
};

export const ANNONCES: Annonce[] = [
  {
    "id": "maison-saint-agne",
    "ref": "22653",
    "transaction": "vente",
    "type": "Maison",
    "titre": "MAISON ST AGNE",
    "prix": 525000,
    "adresse": "impasse moulive",
    "ville": "Toulouse",
    "lat": 43.5798392,
    "lng": 1.4508039,
    "surface": "115",
    "terrain": "150",
    "pieces": "3",
    "chambres": "2",
    "sdb": "1",
    "annee": "",
    "garages": "",
    "energie": "",
    "etages": "",
    "structure": "",
    "labels": [
      "Exclusivité",
      "nouvelle offre"
    ],
    "equipements": [
      "Jardin"
    ],
    "photos": [
      "/annonces/maison-saint-agne/01.jpg",
      "/annonces/maison-saint-agne/02.jpg",
      "/annonces/maison-saint-agne/03.jpg",
      "/annonces/maison-saint-agne/04.jpg",
      "/annonces/maison-saint-agne/05.jpg",
      "/annonces/maison-saint-agne/06.jpg",
      "/annonces/maison-saint-agne/07.jpg",
      "/annonces/maison-saint-agne/08.jpg",
      "/annonces/maison-saint-agne/09.jpg",
      "/annonces/maison-saint-agne/10.jpg",
      "/annonces/maison-saint-agne/11.jpg",
      "/annonces/maison-saint-agne/12.jpg",
      "/annonces/maison-saint-agne/13.jpg",
      "/annonces/maison-saint-agne/14.jpg"
    ],
    "description": "<h3>À VENDRE – Maison d’environ 115 m² avec jardin – Toulouse Saint-Agne</h3> <p><strong>Une maison lumineuse avec jardin, climatisation et puits, à deux pas de la gare et du métro B Saint-Agne !</strong></p> <p>Située impasse Moulive, dans le quartier recherché de Saint-Agne à Toulouse, cette maison d’environ <strong>115 m²</strong> offre un cadre de vie agréable, alliant beaux volumes, luminosité et proximité des transports et des commodités.</p> <p>Dès l’entrée, vous découvrirez une maison aux espaces généreux, où chacun pourra trouver sa place et profiter d’un environnement propice à une vie quotidienne confortable.</p> <p><strong>Au rez-de-chaussée</strong>, un hall d’entrée avec placard vous accueille et dessert les différents espaces de vie. Vous serez séduit par un grand séjour/salle à manger baigné de lumière, offrant un bel espace de réception et de convivialité. Ouvert sur le jardin, il invite à partager de beaux moments en famille ou entre amis, dans une atmosphère chaleureuse.</p> <p>La cuisine, agrémentée de belles baies vitrées, bénéficie d’une agréable luminosité et d’une ouverture sur l’extérieur, créant une belle continuité entre les espaces intérieurs et le jardin.</p> <p>Un WC indépendant avec espace buanderie vient compléter ce niveau et apporter un véritable confort au quotidien.</p> <p><strong>À l’étage</strong>, l’espace nuit se compose de deux chambres, dont l’une dispose d’une mezzanine offrant un volume supplémentaire plein de potentiel : espace bureau, coin lecture ou couchage d’appoint, selon vos envies. Une salle de bain complète cet étage.</p> <p><strong>Un extérieur agréable et des équipements appréciables</strong></p> <p>Le jardin constitue un véritable atout pour profiter des beaux jours, organiser des repas en plein air ou simplement savourer des moments de détente.</p> <p>La présence d’un <strong>puits avec système d’arrosage intégré</strong> représente un avantage appréciable pour l’entretien du jardin et l’arrosage des espaces extérieurs.</p> <p>Côté confort, la maison dispose d’un <strong>chauffage au gaz ainsi que de la climatisation</strong>, pour un cadre de vie agréable au fil des saisons.</p> <p><strong>Un emplacement privilégié au cœur de Toulouse</strong></p> <p>Située à deux pas de la gare de Saint-Agne et de la station de métro B, la maison bénéficie d’une situation idéale pour faciliter les déplacements quotidiens et rejoindre aisément le centre-ville toulousain.</p> <p>Les commerces, services et commodités du quartier sont également accessibles à proximité, permettant de profiter pleinement de la vie citadine tout en bénéficiant d’un environnement résidentiel.</p> <p><strong>Les atouts de cette maison :</strong></p> <ul> <li>Environ 115 m² de surface habitable</li> <li>Grand séjour/salle à manger lumineux</li> <li>Cuisine avec belles baies vitrées</li> <li>Deux chambres, dont une avec mezzanine</li> <li>Jardin agréable</li> <li>Puits et arrosage intégré</li> <li>Chauffage au gaz</li> <li>Climatisation</li> <li>Gare de Saint-Agne et métro B à deux pas</li> </ul> <p>Une maison qui réunit espace, luminosité, confort et emplacement stratégique, idéale pour celles et ceux qui souhaitent profiter de Toulouse au quotidien tout en bénéficiant d’un agréable espace extérieur.</p> <p>Des propositions d’aménagement ont été réalisées à titre indicatif et sont présentées en photos jointes à l’annonce, afin de vous permettre de mieux vous projeter dans les espaces et d’imaginer tout le potentiel de cette maison.</p> <p><strong>Une belle opportunité à Toulouse 31400 !</strong></p> <p>Pour plus d’informations ou pour organiser une visite, n’hésitez pas à nous contacter.</p> <h3></h3>"
  },
  {
    "id": "appartement-croix-de-pierre",
    "ref": "22632",
    "transaction": "vente",
    "type": "Appartement",
    "titre": "APPARTEMENT CROIX DE PIERRE",
    "prix": 246100,
    "adresse": "10 RUE ETIENNE BACQUIE",
    "ville": "",
    "lat": 43.5720664,
    "lng": 1.4237031,
    "surface": "100",
    "terrain": "",
    "pieces": "5",
    "chambres": "4",
    "sdb": "2",
    "annee": "1960",
    "garages": "1 GARAGE",
    "energie": "156 kWh/m²a",
    "dpe": "C",
    "etages": "4",
    "structure": "Brique",
    "labels": [
      "Exclusivité",
      "nouvelle offre"
    ],
    "equipements": [
      "Chauffage",
      "Balcon",
      "Cellier",
      "Climatiseur",
      "Garage"
    ],
    "photos": [
      "/annonces/appartement-croix-de-pierre/01.jpg",
      "/annonces/appartement-croix-de-pierre/02.jpg",
      "/annonces/appartement-croix-de-pierre/03.jpg",
      "/annonces/appartement-croix-de-pierre/04.jpg",
      "/annonces/appartement-croix-de-pierre/05.jpg",
      "/annonces/appartement-croix-de-pierre/06.jpg",
      "/annonces/appartement-croix-de-pierre/07.jpg",
      "/annonces/appartement-croix-de-pierre/08.jpg",
      "/annonces/appartement-croix-de-pierre/09.jpg",
      "/annonces/appartement-croix-de-pierre/10.jpg",
      "/annonces/appartement-croix-de-pierre/11.jpg",
      "/annonces/appartement-croix-de-pierre/12.jpg",
      "/annonces/appartement-croix-de-pierre/13.jpg",
      "/annonces/appartement-croix-de-pierre/14.jpg",
      "/annonces/appartement-croix-de-pierre/15.jpg",
      "/annonces/appartement-croix-de-pierre/16.jpg",
      "/annonces/appartement-croix-de-pierre/17.jpg",
      "/annonces/appartement-croix-de-pierre/18.jpg"
    ],
    "description": "<h3>À VENDRE – Appartement en duplex d’environ 100 m² avec garage fermé et balcons</h3> <p><strong>Un bel espace de vie, idéal pour une famille !</strong></p> <p>Découvrez cet appartement d’environ 100 m², réparti sur deux niveaux, situé au sein d’une résidence fermée et sécurisée avec jardin.</p> <p><strong>Au rez-de-chaussée</strong>, vous trouverez une cuisine équipée avec un cellier et un accès balcon, ainsi qu’un agréable séjour avec espace salle à manger donnant sur un balcon. Ce niveau comprend également deux chambres, une salle de bains et un WC indépendant.</p> <p><strong>À l’étage</strong>, l’espace nuit se compose de deux chambres supplémentaires, d’une salle d’eau, d’un WC indépendant et d’un petit séjour pouvant être aménagé selon vos besoins : espace détente, bureau ou coin lecture.</p> <p>Un <strong>garage fermé</strong> vient compléter ce bien, offrant un véritable confort au quotidien.</p> <p>DPE : C</p> <p>Chauffage individuel au gaz</p> <p><strong>Les atouts de cet appartement :</strong></p> <ul> <li>Environ 100 m² habitables répartis sur deux niveaux</li> <li>4 chambres</li> <li>Deux espaces extérieurs avec balcons</li> <li>Cuisine équipée avec cellier</li> <li>Deux pièces d’eau et deux WC</li> <li>Garage fermé</li> <li>Résidence fermée et sécurisée avec jardin</li> <li>Proximité des commerces, de la gare et du tramway</li> <li>Climatisation</li> </ul> <p>Un bien fonctionnel et agréable à vivre, bénéficiant d’un emplacement pratique et de beaux volumes, idéal pour une famille ou pour toute personne recherchant un logement avec plusieurs espaces de vie.</p> <p><strong>N’attendez plus pour venir le découvrir !</strong></p>"
  },
  {
    "id": "t2-meuble-minimes",
    "statut": "loué",
    "ref": "22606",
    "transaction": "location",
    "type": "Appartement",
    "titre": "T2 MEUBLE MINIMES",
    "prix": 762,
    "adresse": "20 chemin linières 31200",
    "ville": "Minimes",
    "lat": 43.6196186,
    "lng": 1.4451917,
    "surface": "51",
    "terrain": "",
    "pieces": "2",
    "chambres": "1",
    "sdb": "1",
    "annee": "",
    "garages": "",
    "energie": "",
    "dpe": "C",
    "ges": "D",
    "etages": "",
    "structure": "",
    "labels": [],
    "equipements": [],
    "photos": [
      "/annonces/t2-meuble-minimes/01.jpg",
      "/annonces/t2-meuble-minimes/02.jpg",
      "/annonces/t2-meuble-minimes/03.jpg",
      "/annonces/t2-meuble-minimes/04.jpg",
      "/annonces/t2-meuble-minimes/05.jpg",
      "/annonces/t2-meuble-minimes/06.jpg",
      "/annonces/t2-meuble-minimes/07.jpg",
      "/annonces/t2-meuble-minimes/08.jpg",
      "/annonces/t2-meuble-minimes/09.jpg",
      "/annonces/t2-meuble-minimes/10.jpg"
    ],
    "description": "<h3>🏡 À LOUER – Appartement meublé 51 m² avec balcon, parking et cave</h3> <p><strong>Disponible immédiatement</strong></p> <p>Dans une <strong>copropriété sécurisée avec portail</strong>, découvrez ce bel appartement <strong>meublé de 51 m²</strong>, situé au <strong>1er étage</strong>.</p> <p>L’appartement se compose de :</p> <ul> <li>🍳 <strong>Une cuisine équipée</strong> : four, réfrigérateur, plaques de cuisson, hotte et machine à laver</li> <li>🛋️ <strong>Un séjour meublé avec TV</strong>, lumineux et agréable</li> <li>🛏️ <strong>Une chambre avec placard</strong></li> <li>🚿 <strong>Une salle d’eau avec douche et WC</strong></li> <li>🌿 <strong>Un balcon</strong> accessible depuis la cuisine et le séjour</li> <li>🚗 <strong>Une place de parking privative</strong></li> <li>📦 <strong>Une cave</strong></li> </ul> <p><strong>Performance énergétique :</strong></p> <ul> <li>DPE : <strong>C</strong></li> <li>GES : <strong>D</strong></li> </ul> <h3>📍 Emplacement idéal</h3> <p>Le logement bénéficie d’une situation pratique, à proximité immédiate des commerces et transports :</p> <ul> <li>🚶 <strong>18 min à pied de la gare et de la station A Marengo</strong></li> <li>🚇 <strong>15 min à pied du métro Minimes – ligne B</strong></li> <li>🛍️ Commodités accessibles facilement à pied</li> </ul> <h3>💰 Conditions financières</h3> <ul> <li><strong>Loyer : 700 € / mois</strong></li> <li><strong>Charges : 62 € / mois</strong></li> <li><strong>Loyer charges comprises : 762 € / mois</strong></li> <li><strong>Dépôt de garantie : 1 400 €</strong></li> <li><strong>Frais d’agence : 663 €</strong></li> </ul> <p>📅 <strong>Disponible immédiatement</strong></p> <p>Un appartement fonctionnel et entièrement meublé, idéal pour une personne seule ou un couple souhaitant s’installer rapidement dans un secteur bien desservi.</p>"
  },
  {
    "id": "t3-meuble-minimes",
    "statut": "loué",
    "ref": "22570",
    "transaction": "location",
    "type": "Appartement",
    "titre": "Toulouse — Quartier Minimes : T3 meublé de 67 m² avec balcon et parking",
    "prix": 880,
    "adresse": "14 chemin linieres 31200",
    "ville": "Minimes",
    "lat": 43.6193933,
    "lng": 1.4459894,
    "surface": "67",
    "terrain": "",
    "pieces": "3",
    "chambres": "",
    "sdb": "1",
    "annee": "",
    "garages": "",
    "energie": "",
    "dpe": "E",
    "ges": "E",
    "etages": "",
    "structure": "",
    "labels": [
      "nouvelle offre"
    ],
    "equipements": [
      "Balcon",
      "Parking"
    ],
    "photos": [
      "/annonces/t3-meuble-minimes/01.jpg",
      "/annonces/t3-meuble-minimes/02.jpg",
      "/annonces/t3-meuble-minimes/03.jpg",
      "/annonces/t3-meuble-minimes/04.jpg",
      "/annonces/t3-meuble-minimes/05.jpg",
      "/annonces/t3-meuble-minimes/06.jpg",
      "/annonces/t3-meuble-minimes/07.jpg"
    ],
    "description": "<h3><strong>Toulouse — Quartier Minimes : T3 meublé de 67 m² avec balcon et parking</strong></h3> <p>Au cœur d’une résidence sécurisée avec portail, découvrez ce bel appartement T3 meublé de <strong>67 m²</strong>, situé à <strong>15 minutes à pied de la station de métro Minimes</strong>.</p> <h3><strong>Agencement du logement</strong></h3> <ul> <li> <p><strong>Entrée :</strong> Hall d’accueil disposant d’un grand placard de rangement.</p> </li> <li> <p><strong>Pièces de vie :</strong> Séjour lumineux ouvrant sur un <strong>balcon</strong>, et une <strong>cuisine séparée</strong> équipée.</p> </li> <li> <p><strong>Espace nuit :</strong> Deux chambres avec placards intégrés.</p> </li> <li> <p><strong>Sanitaires :</strong> Salle de bain et WC séparés.</p> </li> <li> <p><strong>Stationnement :</strong> Une <strong>place de parking</strong> privative au sein de la résidence.</p> </li> </ul> <h3><strong>Informations financières et bilan énergétique</strong></h3> <ul> <li> <p><strong>Loyer hors charges :</strong> 820 € / mois</p> </li> <li> <p><strong>Charges :</strong> 60 € / mois</p> </li> <li> <p><strong>Dépôt de garantie :</strong> 820 €</p> </li> <li> <p><strong>Honoraires d’agence :</strong> 871 €</p> </li> <li> <p><strong>DPE / GES :</strong> Classe <strong>E</strong> / Classe <strong>E</strong></p> </li> </ul> <p>Disponible immédiatement. Merci de me contacter par message en précisant votre situation pour programmer une visite (dossier complet demandé).</p>"
  },
  {
    "id": "appartement-jardin-villeneuve-tolosane",
    "statut": "loué",
    "ref": "22559",
    "transaction": "location",
    "type": "Appartement",
    "titre": "APPARTEMENT AVEC JARDIN VILLENEUVE TOLOSANE",
    "prix": 984,
    "adresse": "17 CHEMIN DU BLANQUET 31270",
    "ville": "VILLENEUVE TOLOSANE",
    "lat": 43.525176,
    "lng": 1.347533,
    "surface": "124",
    "terrain": "",
    "pieces": "5",
    "chambres": "3",
    "sdb": "1",
    "annee": "",
    "garages": "",
    "energie": "",
    "dpe": "C",
    "etages": "",
    "structure": "",
    "labels": [
      "nouvelle offre"
    ],
    "equipements": [],
    "photos": [
      "/annonces/appartement-jardin-villeneuve-tolosane/01.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/02.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/03.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/04.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/05.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/06.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/07.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/08.jpg",
      "/annonces/appartement-jardin-villeneuve-tolosane/09.jpg"
    ],
    "description": "<h3><strong>À LOUER – Grand appartement T4 de 125 m² avec jardin, balcon et 3 places de parking – Villeneuve-Tolosane</strong></h3> <p>Situé au sein d’une <strong>maison divisée en deux appartements</strong>, découvrez ce <strong>spacieux appartement de 125 m²</strong>, offrant de beaux volumes et un cadre de vie agréable.</p> <p>Il se compose de :</p> <ul> <li>Une <strong>entrée</strong>.</li> <li>Un <strong>grand séjour lumineux</strong>.</li> <li>Une <strong>cuisine indépendante</strong>.</li> <li><strong>Trois chambres</strong>, toutes équipées de placards.</li> <li>Une <strong>salle de bains</strong>.</li> <li>Un <strong>WC indépendant</strong>.</li> <li>Un <strong>balcon</strong>.</li> <li>Un <strong>jardin privatif</strong>, idéal pour profiter des beaux jours.</li> <li><strong>Trois places de stationnement privatives</strong>.</li> </ul> <p>Le logement bénéficie d’un emplacement privilégié à <strong>Villeneuve-Tolosane</strong>, à proximité immédiate de <strong>l’école primaire</strong>, des <strong>arrêts de bus</strong> et des commodités, offrant un cadre de vie pratique et familial.</p> <p><strong>Diagnostic de Performance Énergétique (DPE) : C</strong></p> <h3>Informations financières</h3> <ul> <li><strong>Loyer mensuel :</strong> 964 €</li> <li><strong>Provisions sur charges :</strong> 20 €</li> <li><strong>Loyer charges comprises :</strong> 984 €</li> <li><strong>Dépôt de garantie :</strong> 964 €</li> <li><strong>Honoraires de location :</strong> 1 625 €</li> </ul> <p>Les atouts de ce logement :</p> <ul> <li>Appartement de <strong>125 m²</strong>.</li> <li>Maison composée de seulement <strong>deux logements</strong>.</li> <li>Jardin privatif.</li> <li>Balcon.</li> <li>Trois chambres avec placards.</li> <li>Trois places de parking privatives.</li> <li>Proximité des écoles, des transports et des commerces.</li> </ul> <p>N’hésitez pas à nous contacter pour obtenir davantage d’informations ou organiser une visite !</p>"
  },
  {
    "id": "maison-muret",
    "ref": "22395",
    "transaction": "vente",
    "type": "Maison",
    "titre": "MAISON MURET 121M2",
    "prix": 243800,
    "adresse": "22 CHEMIN DE BOURDAYA",
    "ville": "MURET",
    "lat": 43.4590724,
    "lng": 1.3325184,
    "surface": "110",
    "terrain": "",
    "pieces": "7",
    "chambres": "3",
    "sdb": "1",
    "annee": "",
    "garages": "",
    "energie": "",
    "dpe": "C",
    "etages": "",
    "structure": "",
    "labels": [
      "Exclusivité",
      "nouvelle offre"
    ],
    "equipements": [],
    "photos": [
      "/annonces/maison-muret/01.jpg",
      "/annonces/maison-muret/02.jpg",
      "/annonces/maison-muret/03.jpg",
      "/annonces/maison-muret/04.jpg",
      "/annonces/maison-muret/05.jpg",
      "/annonces/maison-muret/06.jpg",
      "/annonces/maison-muret/07.jpg"
    ],
    "description": "<p>📍 <strong>À vendre – Maison de plain-pied de 121 m² – Muret</strong></p> <p>Située sur la commune de <strong>Muret</strong>, cette <strong>maison de plain-pied de 121 m²</strong> offre de beaux volumes et de nombreuses possibilités d’aménagement.</p> <p>Elle se compose comme suit :</p> <h3>🏠 <strong>Partie habitation :</strong></h3> <ul> <li> <p>une <strong>véranda</strong> apportant luminosité et espace supplémentaire,</p> </li> <li> <p>un <strong>hall d’entrée</strong>,</p> </li> <li> <p>une <strong>cuisine indépendante</strong>,</p> </li> <li> <p>un <strong>séjour spacieux</strong>,</p> </li> <li> <p><strong>trois chambres</strong>, dont une avec <strong>placard intégré</strong>,</p> </li> <li> <p>une <strong>salle d’eau</strong>,</p> </li> <li> <p>un <strong>WC indépendant</strong>,</p> </li> <li> <p>une <strong>buanderie</strong>,</p> </li> <li> <p>une <strong>pièce de stockage</strong>.</p> </li> </ul> <h3>🚗 <strong>Dépendances :</strong></h3> <ul> <li> <p>un <strong>garage</strong>,</p> </li> <li> <p>une <strong>grange</strong>, offrant un fort potentiel (atelier, stockage, aménagement complémentaire selon projet).</p> </li> </ul> <p>🌳 <strong>Terrain</strong>, idéal pour profiter des extérieurs.</p> <p>Cette maison conviendra parfaitement à une famille ou à un projet de rénovation/aménagement, avec de belles possibilités d’optimisation.</p> <p>DPE : C</p> <p>PRIX : 243800€</p> <p>📞 Pour plus d’informations ou pour organiser une visite, n’hésitez pas à nous contacter.</p>"
  },
  {
    "id": "local-saint-orens",
    "ref": "22281",
    "transaction": "location",
    "type": "Local",
    "titre": "LOCAL ST ORENS",
    "prix": 865,
    "adresse": "saint orens de gameville",
    "ville": "SAINT ORENS",
    "lat": 43.5546482,
    "lng": 1.5325474,
    "surface": "68",
    "terrain": "",
    "pieces": "4",
    "chambres": "",
    "sdb": "",
    "annee": "",
    "garages": "",
    "energie": "",
    "etages": "",
    "structure": "",
    "labels": [
      "Exclusivité",
      "nouvelle offre"
    ],
    "equipements": [
      "Ascenseur",
      "Balcon"
    ],
    "photos": [
      "/annonces/local-saint-orens/01.jpg",
      "/annonces/local-saint-orens/02.jpg",
      "/annonces/local-saint-orens/03.jpg",
      "/annonces/local-saint-orens/04.jpg",
      "/annonces/local-saint-orens/05.jpg"
    ],
    "description": "<p><strong>EMPLACEMENT PREMIUM</strong> sur <strong>avenue principale</strong>, au cœur d’un <strong>petit centre commercial dynamique</strong> comprenant: Pharmacie – Boulangerie – Dentiste – Prothésiste – Notaire – Opticien…</p> <p><strong>Parking clients dédié</strong> + <strong>à 2 pas de tous les commerces</strong> de la commune.</p> <h3>🔹 AGENCEMENT IDÉAL :</h3> <ul> <li><strong>Entrée avec comptoir d’accueil</strong> (réception clients)</li> <li><strong>3 pièces</strong> pour activités ou bureaux (dont deux donnant sur un balcon)</li> <li><strong>1 pièce avec coin cuisine</strong> (équipé)</li> <li><strong>68 m²</strong> parfaitement agencés</li> </ul> <h3>🔹 CONDITIONS :</h3> <ul> <li><strong>Loyer</strong> : 840<strong>€ HC/mois (TVA comprise)</strong></li> <li><strong>Charges</strong> : <strong>25 €/mois</strong></li> <li><strong>Taxe foncière</strong> : <strong>1100 €/an</strong></li> <li><strong>Disponibilité</strong> : <strong>IMMEDIATE</strong></li> </ul> <p><strong>Parfait</strong> pour profession libérale, cabinet paramédical, boutique ou service de proximité.</p> <p>📞 <strong>VISITE IMMÉDIATE – Contactez-nous !</strong></p> <p>💡 <strong>Opportunité rare</strong> : local <strong>prêt à l’emploi</strong>, <strong>flux clients garanti</strong> !</p>"
  }
];

/* ---------------------------------------------------------------- Outils */

/** 525000 -> "525 000 €" (même résultat côté serveur et navigateur) */
export function euro(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " €";
}

export function capitale(s: string): string {
  return (s || "").toLowerCase().replace(/(^|[\s-])([a-zà-ÿ])/g, (_m, p: string, c: string) => p + c.toUpperCase());
}

export function codePostal(a: Annonce): string {
  return (a.adresse.match(/\b\d{5}\b/) || [""])[0];
}

/** "Minimes (31200)" ou, sans ville renseignée, l’adresse */
export function lieu(a: Annonce): string {
  const v = capitale(a.ville);
  const cp = codePostal(a);
  if (v) return v + (cp ? ` (${cp})` : "");
  return capitale(a.adresse);
}

export function getAnnonce(id: string): Annonce | undefined {
  return ANNONCES.find((a) => a.id === id);
}

/** Les biens encore disponibles d’abord, puis les biens loués / vendus */
export function disponiblesDabord(list: Annonce[]): Annonce[] {
  return [...list.filter((a) => !a.statut), ...list.filter((a) => a.statut)];
}

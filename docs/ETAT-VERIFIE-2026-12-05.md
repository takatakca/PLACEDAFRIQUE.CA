# État vérifié — Place Afrique — 2026-12-05

Signé : Taktak — 2026-12-05 (heure de Toronto, soir).

Sources lues ce jour : dépôt (README, COMPANY-INFORMATION.md v3, historique : 1 commit, 0 PR, 0 issue, 1 branche `main`), Drive (liste officielle des 18, fiche d'existence DoorDash Place Afrique, Blocages et décisions, fiches d'annuaires NDG / Saint-Léonard / Hochelaga, journal de déploiements séquentiels 2026-11-07, fichier maître 00 modifié le 2026-12-05).

## Ce qui est vérifié

- Le dépôt est documentaire : aucun code applicatif, aucun déploiement. Le journal de déploiements du 2026-11-07 le confirme (« aucune fusion en attente, dépôt documentaire/référence »).
- Le domaine **placeafrique.ca n'a jamais été commandé** (fichier maître 00, liste des 18 : paiement = geste de Matt seulement). Aucun achat n'est fait ici.
- Courriel de marque : placeafrique.ca@gmail.com (fourni par Matt). Téléphone 450-999-4999.
- DoorDash : entreprise « Place Afrique », Business ID 13838349 ; magasins 32504033 (NDG, 6284 Somerled), 33597315 (Hochelaga, adresse en pause), 41946401 (NDG, 6280 Somerled, onboarding bloqué : vérification d'entreprise/bancaire). Tous inactifs au dernier recensement (2026-10-26) ; aucun magasin au 5839.
- Revenu Québec : inscriptions de succursale transmises le 2026-11-03 (NDG réf. 000519989, Saint-Léonard réf. 000529984).
- Aucun profil Google, Facebook ou Instagram confirmé au dernier recensement (2026-10-26) ; ce point n'a pas été revérifié en direct aujourd'hui (voir « Non vérifié »).

## Conflits ouverts — STOP, décision de Matt requise

Règle du fichier maître : en cas de conflit, ne rien saisir et demander à Matt. Rien ci-dessous n'a été tranché par cette branche.

| # | Sujet | Source A | Source B | Effet |
|---|---|---|---|---|
| C1 | Code postal Hochelaga (3583 rue Sainte-Catherine E) | COMPANY-INFORMATION v3 : H1W 2E6 ; fiche d'annuaire Hochelaga : H1W 2E6 | README du dépôt : H1W 3E4 ; INDEX B du fichier maître 00 : H1W 3E4 | Conflit déjà signalé « non tranché » le 2026-10-31. Le README n'est PAS modifié ; Hochelaga n'est pas publié sur le site. |
| C2 | Statut de l'emplacement Hochelaga | Blocages et décisions : « 3583 en PAUSE », déménagement vers 5839 | README et COMPANY-INFORMATION : Hochelaga listé comme emplacement | Hochelaga non publié sur le site. |
| C3 | Horaire Place Afrique NDG | Fiche d'annuaire NDG : 16:00–03:00 | COMPANY-INFORMATION v3 : 11:00–23:00 partout ; l'exception 16:00–03:00 vaut pour PPP NDG seulement | Aucun horaire par emplacement publié ; le site n'affiche pas d'heures tant que Matt n'a pas tranché. |
| C4 | Horaire Place Afrique Saint-Léonard | Fiche d'annuaire : 10:00–23:00 | COMPANY-INFORMATION v3 : 11:00–23:00 | Idem C3. |
| C5 | Courriel de contact des fiches d'annuaire | Fiches : boloncafe.ca@gmail.com et site placeafrique.bolon.ca | COMPANY-INFORMATION : placeafrique.ca@gmail.com | Le site utilise uniquement le courriel de marque canonique. |
| C6 | Orthographe du domaine | README et COMPANY-INFORMATION : placeafrique.ca | Lettre Quadro (2024) et nom du dépôt : placedafrique | Aucun domaine configuré tant que Matt n'a pas confirmé laquelle commander. |
| C7 | Nom public | Trois variantes en portail DoorDash : « PLACE AFRIQUE », « Place D'Afrique », « PlaceAfrique » | Proposition de la fiche d'existence : « Place Afrique » partout | Le site utilise « Place Afrique » (aussi connu : Place d'Afrique). |
| C8 | Siège | COMPANY-INFORMATION : 5837 rue Jean-Talon E | Lettre Quadro (2024) : 5839 | Non utilisé sur le site (adresses de restaurants seulement). |

## Non vérifié aujourd'hui

- État en direct de Google Business, Facebook, Instagram, DoorDash et Uber Eats pour Place Afrique : aucune connexion à ces portails dans cette session.
- Issue nº 1 « brief de construction » mentionnée dans le fichier maître 00 (déposée le 2026-10-31) : elle n'existe pas dans ce dépôt (0 issue lue via l'API REST).
- DNS et résolution de placeafrique.ca / placedafrique.ca : non testés (réseau restreint).

## Ce que cette branche ajoute

- `site/` : site statique d'une page (HTML + CSS, sans JavaScript, sans WordPress, sans base de données). Contenu limité aux faits canoniques non contestés : nom, téléphone, courriel de marque, adresses NDG et Saint-Léonard. Pas d'horaires, pas de prix, pas de menu, pas de commande (le menu doit venir du catalogue maître v3 ; aucun lien de commande confirmé pour Place Afrique).
- Aucun déploiement : pas de domaine, pas d'application Coolify liée à ce dépôt.

## Suite (par ordre, chacun attend un geste de Matt)

1. Trancher C1–C8 (surtout C1/C2 Hochelaga, C3/C4 horaires, C6 orthographe du domaine).
2. Commander le domaine (paiement de Matt). Aucun achat ne sera fait par un agent.
3. Après le oui de Matt : lier le dépôt à une application Coolify statique et déployer en LIVE.
4. Ajouter le menu (catalogue maître v3) et le lien de commande une fois confirmés ; ajouter le snippet « alerte fraude appel en cours » de Place Afrique (déjà prêt dans le paquet alerte-fraude-appel-tous-sites, hors de ce dépôt).
5. Aucune base de données n'est nécessaire à ce stade ; si une est requise plus tard : PostgreSQL sur Coolify seulement (MongoDB interdit).

## Mise à jour 2026-12-06 — directive de Matt (site = copie conforme de PPPMTL.COM)

Le dépôt contient maintenant l'application complète clonée de `takatakca/pppmtl` (TanStack Start, PostgreSQL, Clover Hosted Checkout), rebrandée Place Afrique : nom partout, téléphone 450-999-4999, adresses 6280 Somerled (NDG) et 5839 Jean-Talon E (Saint-Léonard), heures 11 h–23 h, menu restreint aux 10 plats de la marque, « breuvage » (jamais « boisson »), numéro de commande `PA-XXXXX`. Pages : accueil, menu, offres, rewards, commande, contact, suivi, cartes-cadeaux, compte. Retirés : /marques, /franchise, histoire PPP, logo PPP. Voir `docs/BLOCKERS.md` pour tout ce qui reste ouvert. Le site statique `site/` reste comme repli minimal.

**Décision de Matt 2026-12-06 14:39 — conflit domaine tranché :** domaine officiel `placeafrique.on2go.ca` (sous-domaine du groupe, aucun achat). Les mentions « placeafrique.ca / placedafrique.ca » ci-dessus sont historiques.

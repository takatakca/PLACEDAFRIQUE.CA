# Blocages et décisions ouvertes — Place Afrique

Signé Taktak · 2026-12-06 · branche `taktak/etat-verifie-site-statique` (PR #1, brouillon).
Règle de travail : un blocage est noté ici et le travail continue sur le reste.

## À décider par Matt (rien n'est envoyé ni déployé sans son « oui » par item)

| # | Sujet | État / ce qui manque |
|---|-------|----------------------|
| B1 | **Logo** | Aucun fichier de logo de la marque trouvé (dépôt, Drive). Le site affiche une marque texte (`brand-mark.ts`). Le logo, le favicon et les icônes PWA de PPP ont été retirés (`public/brand`, `public/icons`, `favicon.png`). Envoyer le vrai logo. |
| B2 | **Photos réelles** | Les images de `src/assets` (accueil, à-propos, pop-up) sont des photos de PPP, pas de Place Afrique. Les photos des 10 plats viennent de Clover (`public/menu/clover`). Il faut les photos réelles de Place Afrique pour remplacer les images PPP restantes (règle : photos réelles seulement). |
| B3 | **Menu maître v3** | Les prix affichés sont ceux de l'inventaire Clover NDG (non vérifiés contre le catalogue maître v3 : ×1,20 livraison, ×1,15 ramassage, DUO +2,50 $ breuvage seulement, TRIO +5 $, COMBO +7 $ plats principaux seulement). À vérifier avant toute mise en ligne. Les groupes d'options Clover de ces 10 plats viennent aussi de l'inventaire partagé. |
| B4 | **Clover partagé** | `https://www.clover.com/online-ordering/6280` est partagé avec d'autres marques de NDG ; on ignore s'il liste les plats de Place Afrique. Le site filtre son menu aux 10 plats de la marque (`src/data/menu.ts`). Saint-Léonard : aucune commande en ligne confirmée (liens `null`). |
| B5 | **Conflits C1–C8** | **C5 (domaine) TRANCHÉ par Matt le 2026-12-06 14:39 : aucun achat ; domaine officiel = sous-domaine `placeafrique.on2go.ca` (on2go.ca appartient déjà au groupe) ; ni placeafrique.ca ni placedafrique.ca.** Hypothèses prises sans réponse de Matt (à corriger au besoin) : aucun courriel affiché publiquement hors celui fourni dans `business.ts`, Hochelaga retiré du site, paiement Clover LIVE seulement (aucun mode test, activation sur « oui » + clés du marchand). Reste :  `docs/ETAT-VERIFIE-2026-12-05.md` : code postal / statut Hochelaga, heures des fiches vs canoniques, courriel (boloncafe.ca vs placeafrique.ca), orthographe du domaine (placeafrique vs placedafrique), noms DoorDash, siège 5837 vs 5839. Règle maître : en cas de conflit, ARRÊTER et demander à Matt. Code postal Saint-Léonard H1S 1M4 : repris tel quel, à confirmer. |
| B6 | **Offres et fidélité** | `/offers` et `/rewards` sont clonés de PPP. Les règles propres à Place Afrique (offres réelles, programme de fidélité) ne sont pas fournies : aucune offre ni récompense inventée. |
| B7 | **Textes de marque** | Seuls les textes issus des documents de la marque (plats, adresses, téléphone, heures) sont utilisés. Histoire, équipe, carrières et franchise de PPP ont été retirées ou neutralisées ; la page « À propos » est volontairement courte. |
| B8 | **Un seul code ou une copie** | `docs/DECISIONS.md` de pppmtl prévoit une base de code multi-marques. Ce dépôt est une copie à marque unique, comme demandé. À trancher : garder la copie ou revenir à la marque `placeafrique` dans pppmtl. |
| B9 | **Réseaux, avis, Google, TripAdvisor** | Tout ce qui n'est pas confirmé est `null` (jamais copié de PPP). Le téléphone 450-999-4999 est partout sauf TripAdvisor (non configuré). |

## Hors périmètre sans « oui » de Matt
Achat (domaine, hébergement), déploiement Coolify, envoi de courriels/messages, publication sur les réseaux, commandes réelles Clover. PostgreSQL sur Coolify seulement ; MongoDB et WordPress exclus ; mode LIVE seulement.

— Taktak

## Mise à jour 2026-12-09 — liste exacte de ce qui reste bloqué (rien de plus ne peut avancer sans Matt)

Matt doit **fournir** : (1) logo officiel ; (2) photos réelles de Place Afrique (remplacer les images PPP de `src/assets`) ; (3) clés LIVE du marchand Clover NDG et confirmation que sa page de commande liste bien les plats de Place Afrique ; (4) règles réelles des offres et du programme rewards ; (5) code postal confirmé de Saint-Léonard (H1S 1M4 repris tel quel) ; (6) descriptions/allergènes des plats et statut halal (B10, issu de l'analyse concurrent).

Matt doit **décider/vérifier** : (7) vérification des prix contre le menu maître v3 (×1,20 livraison, ×1,15 ramassage, DUO +2,50 $, TRIO +5 $, COMBO +7 $) ; (8) noms DoorDash ; (9) copie à marque unique ou retour à la base multi-marques de pppmtl ; (10) courriel public (hypothèse : aucun de plus) ; (11) Hochelaga (hypothèse : retiré).

Tranché : domaine `placeafrique.on2go.ca` (2026-12-06). Paiement : LIVE seulement, aucun mode test ; l'« application Clover de test » mentionnée n'est pas utilisée.

Analyse concurrent : `docs/ANALYSE-CONCURRENT-2026-12-09.md`.

## Mise à jour 2026-12-10 (Taktak) — audit du site construit

- **CI :** la tête `170944c` était rouge à cause de 3 erreurs prettier de mon renommage de domaine (corrigées dans le commit suivant). Le job PostgreSQL était vert.
- **Audit (build node-server, 19 pages explorées depuis `/`) :** toutes répondent 200 ; aucune trace PPP, pppmtl, pizza, poutine, Hochelaga, « boisson » ni texte de remplissage dans le HTML rendu.
- **Fuites corrigées :** retrait de `public/.well-known/assetlinks.json` (déclarait l'app Android PPP `com.pppmtl.montrealhub` sur le domaine de Place Afrique) et des pages `public/privacy.html` et `public/data-deletion.html` (textes de l'app MontrealHub / Quadro Holdings, pas de Place Afrique). Aucune politique de remplacement n'a été inventée.
- **Nouveau blocage B12 — pages légales :** Place Afrique n'a ni politique de confidentialité ni conditions. Matt doit fournir ou approuver les textes (`/privacy`, `/terms` renvoient 404). Le point d'API mobile `mobile-api.server.ts` (app PPP, non offerte) référence encore `/privacy.html` et `/data-deletion.html` : sans effet tant qu'aucune app n'existe.
- **Nouveau conflit C9 — horaires :** la fiche publique `on2go.ca/restaurants/place-afrique/` annonce NDG 16 h 30–3 h 15 et Saint-Léonard 9 h–23 h (relevé par la reprise du 2026-12-10), alors que la directive de Matt et le code disent 11 h–23 h. Le code suit la directive ; la fiche ON2GO est à corriger ou la directive à confirmer par Matt. Rien n'a été changé.
- **Non vérifié :** la disponibilité HTTP réelle de `placeafrique.on2go.ca` (aucun déploiement, aucun accès depuis cet environnement).


## Mise à jour 2026-12-10 — brouillons légaux et validation du menu

- Brouillon des deux pages légales créé dans [docs/drafts/B12-LEGAL-PAGES-DRAFT.md](drafts/B12-LEGAL-PAGES-DRAFT.md). Il prépare `/privacy` et `/terms`, inventorie les flux de données visibles dans le code et liste les éléments à confirmer par le propriétaire et un juriste. **Non approuvé, non publié, routes non créées.** Les champs du responsable vie privée, fournisseurs, régions de traitement, durées de conservation, processus d’incident et conditions commerciales restent à compléter.
- Fiche de rapprochement créée dans [docs/drafts/MENU-VALIDATION-2026-12-10.md](drafts/MENU-VALIDATION-2026-12-10.md). Elle reprend les 10 identifiants et les prix de base v3/Clover rapportés, les cinq écarts ON2GO et les contrôles de prix par canal/modificateurs. Le fichier maître privé v3 complet n’a pas été relu dans cette session; aucun prix n’a été modifié.
- Capture publique ON2GO la plus récente consultée le 10 décembre : NDG 16 h–3 h, Saint-Léonard 9 h–21 h; la fiche annonce que les horaires et prix sont un instantané à confirmer. Le code garde 11 h–23 h aux deux cuisines. Conflit toujours ouvert, pas de correction sans Matt. La fiche montre le lien Clover /6280; l’application Clover exige JavaScript et son contenu marchand n’a pas pu être contrôlé par la lecture web.
- Le domaine propre `placeafrique.on2go.ca` demeure inaccessible à la lecture web sur les six chemins `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml` et `/healthz`. Cette observation ne fournit pas de code HTTP ni de SHA de production; le dernier contrôle technique consigné à 18 h 41 signalait un défaut TLS. Coolify n’a pas été reconfiguré.
- CI : run #26 `48675360124` a échoué au lint sur le merge SHA `cfe16943555c857d5327c5de4e52ed8bd48ed236`, qui intégrait encore l’ancienne ligne `waitForFunction` non formatée de `scripts/check-storefront.mjs`. La version de ce fichier sur la branche courante est différente (attente explicite du statut de caisse); il faut un run CI sur le nouveau HEAD pour confirmer la correction. Le job Docker et le job PostgreSQL du run #25 `48674073556` ont réussi; son job qualité n’est pas une preuve verte de la branche actuelle.
- Drive : indisponible sur le forfait/session actuel; aucune lecture ou écriture Drive prétendue. Les notes GitHub sont les seuls fichiers mis à jour.
- Aucune fusion, publication, configuration de service, transaction, achat ou paiement.

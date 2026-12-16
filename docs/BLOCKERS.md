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


## Mise à jour 2026-12-11 — preuve LIVE exacte et blocages opérateur

### État CI / PR
- PR #1 ouverte, brouillon, non fusionnée, aucune review; HEAD `99e5bec75510960681726654a7aa88636b839175`, base `main` `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`, 45 commits ahead / 0 behind.
- CI #36 / run `48816943157` : SUCCESS, trois jobs verts (PostgreSQL/tenant isolation, typecheck-lint-tests-build, image Docker). Les sondes publiques du workflow sont informatives et n'échouent pas la CI sur mismatch.

### État LIVE — le domaine répond, la mauvaise application est servie
- Depuis le runner GitHub le 11 décembre 2026 à 15:46 UTC : DNS `placeafrique.on2go.ca` vers `209.145.49.63`; six routes `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` = HTTP 200, validation TLS curl `0`; certificat Let's Encrypt valide pour le bon SAN/CN.
- `/healthz` = `status=ok`, **`service=bmbd`**, SHA **`0a6e474638ca4d4496ffa8e75adc63cdca684f20`**. `docs/DEPLOYMENT.md` Place Afrique attend une ressource dédiée, `service=place-afrique`, port 3000 et SHA exact de la livraison. La réponse LIVE ne satisfait pas ce contrat.
- Rendu navigateur public : accueil 192 articles avec 10 mentions BMBD; menu 17 catégories / 195 produits avec pizza/poutine/sous-marins et une mention BMBD; /order HTTP 200 mais aucun lien externe de commande détecté dans les liens observés; Rewards en préparation; cartes-cadeaux non confirmées. Périmètre attendu Place Afrique de 10 plats non reflété. Ce diagnostic est lecture seule, sans login, formulaire, commande ni API marchande.
- Conclusion : **DNS/TLS et HTTP fonctionnent, mais le domaine sert du contenu BMBD et pas le service/SHA Place Afrique. Ce n'est PAS 100 % LIVE.**

### Blocage opérateur immédiat
1. Dans Coolify, relever sans modification la ressource exacte recevant `placeafrique.on2go.ca`, son dépôt/branche/SHA, port, health check, proxy et domaines. Comparer au contrat Place Afrique dédié de `docs/DEPLOYMENT.md`.
2. Matt doit décider si le sous-domaine doit viser une ressource Place Afrique dédiée (attendu par le dépôt) ou un alias multi-marque BMBD. Aucun changement de proxy ni ressource avant cette décision explicite.
3. Dépôt BMBD distinct : main observé `df6cd5141c1e9c1638346bc9032e345308d1d40c`; CI `48824186248` verte, mais déploiement `48824340045` échoué à cause du secret Actions manquant `BMBD_COOLIFY_API_TOKEN` (ou l'un des alias acceptés `COOLIFY_TOKEN` / `COOLIFY_API_TOKEN`). Le contrôle exact-SHA a encore reçu `0a6e474...` au lieu de `df6cd514...`. Le propriétaire/opérateur BMBD doit restaurer le secret dans les paramètres Actions (valeur jamais copiée dans les notes) puis relancer la livraison **uniquement si** l'architecture BMBD partagée a été approuvée. Ce déploiement BMBD est distinct de la PR Place Afrique.
4. Après routage/déploiement autorisé : vérifier `/healthz` = `status=ok`, `service=place-afrique`, commit exact; six routes HTTP 200/TLS valide; rendu mobile; dix articles approuvés; absence de contenu BMBD/PPP; lien de commande par succursale sans soumettre de commande.

### Blocages Matt (aucune résolution autonome)
- Décision d'architecture dédiée vs alias BMBD; approbation PR #1 et livraison.
- Confirmer menu maître v3, les cinq écarts de prix, prix par canal, heures, marchand Clover et 6280 vs 6284 / destination d'impression, commande Saint-Léonard.
- Logo/photos, offres/rewards/gift-cards, allergènes/ingrédients/statut halal, plateformes, identité légale et tous champs B12 doivent être fournis/approuvés.
- Aucune fusion, publication, commande ou paiement sans approbation explicite.

### Drive et garde-fous
- Google Drive toujours indisponible dans cette session (`DISABLED_BY_ADMIN` précédemment signalé; aucun connecteur Drive exposé). Non synchronisé.
- Aucun secret ni donnée personnelle ajouté; aucun changement Coolify/DNS/proxy, merge, déploiement, achat, paiement, commande ou courriel.
- Rapport détaillé : `suivi/PREUVE-LIVE-2026-12-11.md`.


## Contrôle 2026-12-11 12:25 HNE — correction d'architecture et nouveaux blocages exacts

Cette section remplace les conclusions antérieures qui qualifiaient automatiquement `service=bmbd` de mauvais service. La note propriétaire BMBD `docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` (décision Matt du 11 décembre, 01:31 EST) décrit explicitement `placeafrique.on2go.ca` comme l'un des 17 alias d'une application Coolify partagée BMBD. Dans cette architecture, `service=bmbd` est attendu.

**Conflit à arbitrer par Matt :**
- `docs/DEPLOYMENT.md` Place Afrique décrit encore une ressource dédiée et exige `service=place-afrique`.
- La note propriétaire BMBD décrit l'app partagée avec menu/prix/Clover communs.
- Le corps de la PR Place Afrique #1 annonce un menu limité à dix plats.
Ne pas modifier FQDN, proxy, service, menu ou prix avant que Matt ait confirmé la référence canonique; le rapport détaillé `suivi/CONTROLE-2026-12-11-1225-HNE.md` garde les deux sources et ce conflit.

**Nouvelles preuves :**
- Place Afrique PR #1 head `7db52c0...`, OPEN/DRAFT, 49 commits, 453 fichiers; CI #37 `48825338675` success 3/3 jobs.
- Sonde alias directe incluse à la CI #37 (16:30 UTC) : DNS `209.145.49.63`, six routes HTTP 200, TLS validé, /healthz `service=bmbd`, SHA `df6cd514...`. Rendu : 192 articles accueil, 17 catégories / 195 produits menu, BMBD mention et sélecteur/copy « BMBD NDG » résiduel.
- BMBD main `c79dcb9...`; les merges applicatifs PR #43 et #44 portent l'app au SHA `007932617...`. Le CD #48830291973 a échoué car secret Coolify manquant; sa preuve sur `bmbd.ca` apex a trouvé SHA `f5b7aa2...`, pas `007932...`. Ne pas présenter cette preuve apex comme un contrôle postérieur direct de l'alias Place Afrique.
- BMBD PR #42 : OPEN/DRAFT, head actuel `dab609f3...`, base c79dcb9, aucune review; CI #48835739368 verte 2/2. Correctif du sélecteur de succursale qui affichait les données héritées BMBD; non fusionné/non déployé.

**Blocages et actions exactes :**
1. Administrateur GitHub BMBD : ajouter repository Actions secret `BMBD_COOLIFY_API_TOKEN` (ou `COOLIFY_TOKEN` / `COOLIFY_API_TOKEN` acceptés), jeton Coolify minimal pour l'application BMBD `td7hwku7bjyfq5gb82fotapc`. Ne pas afficher sa valeur.
2. Matt : revoir/approuver ou refuser PR BMBD #42, décider explicitement quand la branche peut quitter Draft et être fusionnée; aucune review/merge automatique.
3. Matt : arbitrer le conflit du menu partagé vs menu Place Afrique limité à dix plats et du runbook dédié vs alias BMBD partagé; aligner les notes avant livraison.
4. Opérateur Coolify : après disponibilité du secret et approbations/merge autorisés, relancer le CD sur le SHA courant; vérifier sur `placeafrique.on2go.ca` le SHA exact, DNS/TLS, six routes, rendu de marque, sélection cuisine et liens par succursale. Ne pas tester commande/paiement.
5. Clover : notes BMBD récentes signalent encore un feed public HTTP 503; aucun HTTP 200 Clover frais et concordant n'est certifié ici. Vérifier lecture seule après déploiement autorisé.
6. Matt/conformité : livrer et approuver les pièces B12, menu/prix/horaires, marchand Clover et 6280 vs 6284 avant certification.

Google Drive : dernière note BMBD confirme `google-drive=DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucune synchronisation effectuée.
Statut : **NON FINALISÉ / pas de preuve 100 % LIVE certifiée**. Aucun merge, approbation, déploiement, transaction ou courriel.


## Preuve alias fraîche — 11 décembre 2026, 17:31 UTC

- Place Afrique CI run #38 `48836794031` success 3/3. Son contrôle read-only sur le vrai alias `placeafrique.on2go.ca` a obtenu six HTTP 200, DNS `209.145.49.63`, TLS verify 0; `/healthz` = `service=bmbd`, SHA `007932617ff5f6e41cd911555f3f80ed35316796`.
- La note propriétaire BMBD confirme que l'alias partage l'app BMBD : cette valeur de service est conforme. Le SHA correspond au dernier commit applicatif sur BMBD main (c79dcb9 suivant = doc seulement).
- Rendu public : accueil 192 articles/1 mention BMBD; menu 17 catégories/195 produits/1 mention BMBD; order 0 mention BMBD mais aucun lien marchand externe détecté; Rewards "en préparation"; Gift Cards conditions non confirmées.
- PR BMBD #42 reste OPEN/DRAFT, head `dab609f3...`, CI 48835739368 success 2/2. Aucun review/merge; elle corrige le sélecteur de cuisine hérité.
- BMBD feed Clover : aucun résultat HTTP 200 frais; note BMBD récente signale HTTP 503. Pas de certification de transaction/commande.
- PR Place Afrique #1 head `707af28...`; CI #40 `48837110377` était en cours à 17:32 UTC sur le HEAD final. Run #38 sur le head antérieur est vert.
- **Blocage propriétaire :** confirmer conflit menu partagé 195 vs scope dix plats du PR #1; approuver ou refuser la PR BMBD #42; fournir/approuver B12 et détails Clover/prix/horaires.
- **Blocage opérateur/admin :** secret Actions `BMBD_COOLIFY_API_TOKEN` ou alias `COOLIFY_TOKEN`/`COOLIFY_API_TOKEN` absent; après autorisation, admin GitHub l'ajoute avec portée minimale app BMBD `td7hwku7bjyfq5gb82fotapc`, puis opérateur vérifie CD exact SHA et Clover en lecture seule.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, aucune synchronisation.
- Détails : `suivi/CONTROLE-2026-12-11-1225-HNE.md`. Aucun merge, déploiement, changement Coolify, achat, paiement, commande ou courriel.


## Mise à jour finale — 11 décembre 2026, 12 h 35 HNE

- PR Place Afrique #1 head `ab72d3d...`, OPEN/DRAFT, CI #42 `48837581017` pending sur le dernier SHA; CI #40 `48837110377` success 3/3 sur le head précédent.
- Sonde publique alias Place Afrique run #40, 17:34 UTC : six HTTP 200, TLS validé, `/healthz` = `service=bmbd`, SHA `007932617...` (dernier SHA applicatif BMBD). Architecture alias partagée confirmée dans la note Matt; service=bmbd est attendu.
- Résidus d'identité rendus : 1 mention BMBD accueil et 1 menu, 0 /order; le sélecteur cuisine reste l'objet de BMBD PR #42, actuellement OPEN/DRAFT head `72a6353...`, base `ff8723b...`, CI #232 `48836984984` success 2/2, aucun review/merge.
- Décision propriétaire requise : conflit menu commun 195 produits/17 catégories (instruction multi-marque) vs scope dix plats de PR #1. Matt doit confirmer la référence avant ajuster catalogue ou docs.
- Opérateur : comparer directement apex `bmbd.ca`, `www.bmbd.ca` et alias Place Afrique. Une ancienne note BMBD indique apex SHA f5b7; l'alias Place Afrique a été mesuré à 007932. Ne pas supposer l'égalité des runtimes sans nouvelle sonde.
- Administrateur GitHub BMBD : secret Actions `BMBD_COOLIFY_API_TOKEN` (ou alias) à portée minimale pour l'app `td7hwku7bjyfq5gb82fotapc`; nécessaire aux prochains déploiements contrôlés.
- Clover : pas de HTTP 200 frais certifié pour le feed, derniers notes historiques signalent 503; vérifier ensuite en lecture seule. B12, prix, heures et marchand Clover restent soumis aux confirmations propriétaire.
- Google Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, non synchronisé.
- Détails : `suivi/CONTROLE-2026-12-11-1225-HNE.md`. Aucun merge, review, déploiement, paiement, commande ou courriel.


## Actualisation 2026-12-11 17:39–17:48 UTC — statut et actions non levées

- **CI Place Afrique** : PR #1 HEAD 94680fa92401e6a0000c5b409277c152e46357ee, OPEN/DRAFT, aucune review; run #43 48838161157 success 3/3.
- **LIVE alias** : placeafrique.on2go.ca DNS 209.145.49.63; six routes de diagnostic HTTP 200; certificat Let's Encrypt exact CN/SAN et validation TLS réussie; health SHA 007932617ff5f6e41cd911555f3f80ed35316796, service=bmbd conforme à l'alias partagé.
- **Brand/menu** : une mention BMBD demeure sur accueil/menu; menu 17 catégories / 195 produits, en conflit documentaire avec le scope 10 plats du PR #1. Matt doit choisir la source de vérité avant changement menu/prix/routage.
- **BMBD PR #42** : OPEN/DRAFT, HEAD e09f96d252f7207a8e899230044cda4628fd932a, CI 48840160979 success 2/2, aucune review; owner/maintainer doit relire et actualiser la description de PR qui conserve un ancien HEAD/run.
- **CD** : derniers runs documentaires n'ont pas déployé (étapes Coolify/LIVE skipped ou run skipped). Le dernier CD applicatif relu 48830291973 a échoué sur l'absence du secret accepté par le workflow; admin GitHub doit vérifier/créer BMBD_COOLIFY_API_TOKEN ou alias, à portée minimale de l'app BMBD seulement. L'état actuel du secret n'est pas revalidé.
- **Clover/commerce** : aucun HTTP 200 feed fraîchement prouvé, aucun lien de commande externe observé dans le rendu testé; opérateur doit valider endpoint/inventaire et le parcours sans soumettre de commande/paiement.
- **Conformité et données** : Matt/Pierre doivent fournir approbations B12/Loi 25, conditions, horaires/prix/infos de succursale.
- **DNS apex/www** : non recontrôlés dans cette passe; opérateur doit comparer les SHA apex, www et alias.
- **Google Drive** : toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; non synchronisé, attente administrateur d'intégration.

Détail de la sonde, états, owners et ordre des actions : suivi/CONTROLE-2026-12-11-1225-HNE.md. Aucun merge, review, déploiement, achat, paiement, commande, email ou partage de données personnelles effectué.


## Dernier contrôle — 2026-12-11 17:54 UTC

- Place Afrique CI #44 48840939333 : completed/success 3/3 sur le HEAD de PR #1 59b3ff2c12f98057f54eed5c5fb9560740ea22d7. PR #1 reste OPEN/DRAFT, sans review.
- Alias LIVE : six GET HTTP 200; DNS 209.145.49.63; TLS validé/certificat exact; health SHA applicatif 007932617ff5f6e41cd911555f3f80ed35316796, service=bmbd attendu selon le modèle des 17 alias.
- Rendu même preuve : 192 articles accueil, 17 catégories/195 produits menu; une mention BMBD accueil/menu; Rewards préparation; Gift Cards non confirmées.
- Les blocages déjà décrits ne sont pas levés : Matt doit arbitrer 10 plats vs menu partagé, PR BMBD #42 nécessite revue propriétaire, feed Clover 200 non prouvé, données B12/Loi 25 et prix/heures en attente, apex/www pas comparés dans cette passe.
- CD BMBD documentaire et skipped : aucun nouveau déploiement applicatif démontré. Google Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, donc non synchronisé.


## Confirmation CI #45 — 2026-12-11 18:09 UTC

- Place Afrique PR #1 HEAD 5f38cbe78b804c70af4b0ef585b4090b67f2786d; CI run 48843802439 success 3/3.
- Alias proof read-only : DNS 209.145.49.63, six routes HTTP 200, TLS validé, certificat exact CN/SAN; health service=bmbd, SHA 007932617ff5f6e41cd911555f3f80ed35316796.
- Rendu 192 articles accueil; 17 catégories/195 produits menu; une mention BMBD résiduelle accueil/menu; Rewards en préparation et Gift Cards non confirmées.
- Blocages inchangés : Matt arbitrage menu partagé vs dix plats; revue propriétaire PR BMBD #42; Clover feed HTTP 200 non prouvé; apex/www exact-SHA pas recontrôlés; B12/Loi 25/conditions et prix/heures à approuver.
- Google Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation.


## Actualisation 2026-12-11 18:12–18:32 UTC

- PR Place Afrique #1 : OPEN/DRAFT, HEAD 7fe112c95bc1e44696b473f8127886911b82c27f, base main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; CI #46 48844390072 success 3/3; zéro review.
- Alias Place Afrique : contrôle GET-only 18:12:52–18:13:01 UTC. DNS 209.145.49.63; /, /menu, /order, /robots.txt, /sitemap.xml, /healthz tous HTTP 200; TLS validé et certificat exact CN/SAN jusqu'au 11 mars 2027; health ok / bmbd / SHA 007932617ff5f6e41cd911555f3f80ed35316796.
- Rendu : accueil 192 articles; menu 17 catégories / 195 produits; une mention BMBD sur chacun; Order sans lien marchand externe dans l'échantillon; Rewards en préparation; Gift Cards non confirmées.
- BMBD courant : main 1096275259d0ac5ce1e7757a3088bfd9c37c561e; PR #42 HEAD 3dd6aac72e2254d2e286ff76855ae61850703dc9, base main, CI 48848099562 success 2/2, aucune review.
- CD BMBD 48848178963 = documentation-only; credential, sync, queue, observation et preuve exact LIVE skipped. CD 48848277806 skipped. Aucun déploiement applicatif récent établi.
- Bloqueurs précis : Matt doit arbitrer menu dix plats vs catalogue partagé 195 et confirmer architecture; Matt/mainteneur doit revoir PR #42; admin GitHub doit vérifier/configurer secret Coolify scoped BMBD (dernier échec secret connu à 48830291973; état actuel non revalidé); opérateur doit faire exact-SHA apex/www et Clover HTTP 200 + parité après autorisation; Matt/Pierre doivent fournir B12/Loi25/EFVP/termes/prix/heures approuvés; admin intégrations doit réactiver Drive.
- Google Drive : DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation.


## Actualisation des blocages — 2026-12-11, 17 h 55 HNE (UTC 22:55)



- 2026-12-11, 17 h 55 HNE (UTC 22:55) | ChatGPT | PR #1 / `taktak/etat-verifie-site-statique` | EN COURS — NON FINALISÉ. HEAD `730a2bb87c90f5488725866b18121ca5876dddf0`, base main `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`, OPEN/DRAFT/non fusionnée, 65 commits/454 fichiers, zéro review. CI Place Afrique #47 / `48848734527` : completed/success, 3/3 jobs. La preuve publique du runner (18:36:18–18:36:27 UTC) a confirmé DNS `placeafrique.on2go.ca → 209.145.49.63`, GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` = HTTP 200, TLS validé (`tls_verify=0`), certificat SAN exact `placeafrique.on2go.ca`, health `service=bmbd`, SHA `007932617ff5f6e41cd911555f3f80ed35316796`. Le navigateur a vu accueil 192 articles/1 mention BMBD; menu 17 catégories/195 produits/1 mention BMBD, présence de contenu générique (poulet frit, poutine, pizza, sous-marins); /order « Commander NDG », aucun href Clover/UberEats/DoorDash/Skip dans l'échantillon; Rewards « s'en viennent »; Gift Cards disponibilité/conditions non confirmées. Preuve historique du 11 déc. 18:36 UTC, pas une nouvelle sonde faite à 17:55 HNE. Depuis cet environnement, curl ne résout pas les hôtes et le lecteur web refuse leur ouverture : aucune prétention de disponibilité LIVE fraîche.
- BMBD actuel : main `8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8` (code principal `984c7112f540485da55dc3e36093246f57b04954`), CI main #259 / `48893757012` success 2/2. Le code source inclut deux évolutions récentes : catalogue avec traiteur NOEL Clover (434,88 $; ID `7X4NWSHNHSJTM`) et alias de domaines .ca pour les marques, dont Place Afrique; elles ne doivent pas être présumées déployées sur l'alias Place Afrique. CD #188 / `48885495194` failed : credential gate exact `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`; Coolify sync/queue/observe skipped; health lu sur bmbd.ca à 22:05 UTC = SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, et non `984c7112f540485da55dc3e36093246f57b04954`. CD #189 / `48893844841` est success documentaire uniquement : credential, sync, deploy, observe et preuve LIVE tous skipped. L'ancien health alias Place Afrique au run #47 était `007932...`; aucun contrôle direct plus récent n'est lisible ici.
- BMBD PR #42 : branche remise à niveau sur le main `8049b3d...` par merge commit `d751f9b717c26bae0230aca8e2069b0569c7fc3f`. Le compare direct main → branche donne 38 commits en avance, 0 en retard et 12 chemins de code modifiés (diff de la PR préservé; aucun chevauchement de fichiers avec les deux commits de code main intégrés). CI #260 / `48893833248` était encore en cours au moment de cette note; PR toujours OPEN/DRAFT/non fusionnée, zéro review. Le payload PR conserve des métadonnées/base et une description anciennes (HEAD `e4b3bdb...`, base `aba55e...`, 24 fichiers) alors que compare sur le main courant montre 12; le mainteneur doit rafraîchir la description et vérifier le rendu GitHub avant review.
- Drive : Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; notes miroir non écrites et non relues. Réactivation par un administrateur requise.
- Décision Matt requise : PR Place Afrique décrit un menu propre de 10 plats, mais la décision d'alias ON2GO partagée indique menu/prix/Clover communs (le catalogue principal a été actualisé). Matt doit confirmer par écrit 10 plats vs catalogue partagé et valider mapping Clover/prix/canaux avant tout changement. Restent aussi logo/photos authentiques, adresses/heures et données de succursales approuvées, liens marchands exacts, pages légales et conformité.
- Actions précises : administrateur GitHub provisionne le secret Actions `BMBD_COOLIFY_API_TOKEN` avec un jeton Coolify à portée minimale sur l'app `td7hwku7bjyfq5gb82fotapc`; opérateur exécute un CD contrôlé après approbation, puis prouve SHA exact sur `bmbd.ca`, `www.bmbd.ca` et chaque alias approuvé; opérateur autorisé vérifie le feed Clover HTTP 200 et les IDs/inventaire (GET uniquement); Matt/mainteneur relit PR #42 et PR #1, actualise #42 et décide du statut des brouillons; Matt fournit données de marque, menu/prix/canaux; Matt/Pierre fournissent délégation Loi 25, inventaire de collecte/tiers, EFVP et conditions FR/EN; admin intégrations réactive Drive avant miroir; provisioning PR #34 incomplet, PR #36 demeure NE PAS FUSIONNER / NE PAS DÉPLOYER.
- Aucun merge de PR, review/approbation, déploiement applicatif, modification DNS/Coolify/Clover, migration, commande, achat, paiement, email/brouillon ou partage de données personnelles effectué.


## Reprise LIVE du 12 décembre 2026 — vérification publique indépendante #274

- La PR Place Afrique #1 reste OPEN/DRAFT, head 3449615b9d439021109cac0d125977f8d3270b1e, non fusionnée. La CI Place Afrique #48 / 48894085576 (11 déc. 23:02 UTC) demeure la dernière CI propre à ce dépôt et était success 3/3.
- Nouvelle preuve indépendante depuis BMBD.CA PR #50, CI #274 / run 49012971726, horodatée 2026-12-12T18:56:49.900Z. Elle n'effectue que des GET HTTPS et résolutions DNS; aucune écriture, commande, paiement, login ou secret.
- placeafrique.on2go.ca/healthz : HTTP 200, status=ok, service=bmbd, SHA servi 2d547be0f50e200a4da926d0d208ee5696ef772a. C'est un service vivant, mais il ne prouve pas le candidat app BMBD 018b120dbccfb715d2624807d9859f2361b704ff.
- placeafrique.on2go.ca/menu : HTTP 200, mais la sonde a retourné leaksBmbdLabel=true. La suppression complète des libellés BMBD reste donc un blocage réel. L'audit précédent du run #48 signalait déjà un hit BMBD sur home et menu; ce contrôle le confirme spécifiquement sur /menu.
- Le même audit BMBD a relevé : Clover feed public HTTP 503; catalogue mobile 200 (193 items, 17 catégories) avec onlineOrdering=false, card=false, interac=false; /terms HTTP 404. Ces observations concernent les endpoints BMBD partagés, pas une commande Place Afrique.
- DNS placeafrique.ca et www.placeafrique.ca : ENOTFOUND. La présence de l'alias on2go.ca ne signifie pas que le domaine .ca fonctionne. Le test a aussi constaté ENOTFOUND sur boloncafe.ca, nutritionshake.ca, dejeunermontreal.ca, pitalibanais.ca, mythosgo.ca, pizzaalgerie.ca et pouletexpress.ca.
- Le PR description Place Afrique #1 dit toujours « menu limité aux 10 plats » alors que les notes de directive ON2GO partagée indiquent le menu/prix/Clover communs. Matt doit confirmer explicitement le modèle et valider mapping/prix/photos/liens avant toute modification commerciale; ne pas modifier le catalogue à l'aveugle.
- Dans BMBD.CA, les correctifs #42/#45/#47 ont été fusionnés et #51 Po Poulet aussi; le candidat app est 018b120. Son CD #207 a échoué sur le secret Coolify; le LIVE sert encore 2d547. Le CD #208 était documentaire seulement.
- Google Drive reste DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false / not_installed; aucune copie miroir n'est écrite ni relue.
- inntime.ca et Délices d'Aden restent exclus du périmètre; aucune vérification ni modification les concernant.
- Actions exactes : (1) admin GitHub fournit le secret BMBD_COOLIFY_API_TOKEN app-scoped Coolify; (2) opérateur autorisé publie ensuite le SHA attendu et vérifie health exact-SHA sur tous les domaines; (3) admin DNS résout placeafrique.ca/www et les autres alias .ca vers l'hôte approuvé en préservant MX/SPF; (4) propriétaire retire le résidu BMBD du menu et confirme le scope 10 plats vs catalogue partagé; (5) Clover HTTP 200/parité, /terms 200 approuvé, checkout opérationnel et validations Loi 25/EFVP restent requis; (6) admin réactive Drive.
 
**Statut : PLACE AFRIQUE NON FINALISÉE 100 % LIVE.** HTTP 200 du sous-domaine on2go.ca seul ne vaut pas certitude de publication exacte-SHA, DNS du .ca, menu validé, Clover, checkout et conformité.

**Signé : Taktak — opérateur, contrôle technique assisté ChatGPT, sous l'autorité permanente de Matt déclarée par le demandeur. Signature textuelle de suivi non cryptographique; aucune signature personnelle ou approbation de Matt n'est affirmée.**


## Mise à jour de preuve publique — CI #49, 12 décembre 2026, 20:37:42 UTC

- Head de cette branche : `2b41d9df40ba7133edbd401a05aa8e192bcc4b9f`; PR #1 reste OPEN/DRAFT. CI #49 / run `49023170024` completed/success 3/3.
- DNS `placeafrique.on2go.ca` = `209.145.49.63`. GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` = HTTP 200, TLS vérifié, certificat Let's Encrypt valide jusqu'au 11 mars 2027.
- Health = status ok / service bmbd / commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le candidat applicatif BMBD `018b120dbccfb715d2624807d9859f2361b704ff`.
- Rendu Playwright GET-only des pages `/`, `/menu`, `/order`, `/rewards`, `/gift-cards` = HTTP 200 / FR-CA; zéro erreur JS, zéro débordement; aucune chaîne PPP Pizzeria/PPP Direct. Une mention textuelle BMBD est encore présente sur accueil et menu.
- Accueil 193 articles; menu 17 catégories / 196 produits. /order titre Commander NDG; aucun href externe Clover/Uber Eats/DoorDash/Skip dans le DOM échantillonné. Rewards non activé (« les récompenses s'en viennent »); cartes-cadeaux : disponibilité/conditions non confirmées.
- Cette preuve concerne uniquement le sous-domaine on2go.ca. Elle ne prouve pas les domaines .ca; placeafrique.ca était encore ENOTFOUND dans la sonde BMBD #274 à 18:56:49Z. Le feed Clover partagé était HTTP 503, les flags de checkout online/card/interac étaient false et /terms HTTP 404 lors de #274.
- La description PR #1 doit encore être harmonisée : elle dit « menu limité aux 10 plats », tandis que le dossier de directive d'alias indique menu/prix/Clover partagés. Matt doit confirmer avant toute modification commerciale.
- **Signé : Taktak — opérateur, contrôle technique assisté ChatGPT, sous l'autorité Matt déclarée par le demandeur. Signature textuelle non cryptographique, aucune signature personnelle de Matt n'est affirmée.**


## Dernière preuve publique — CI #50, 12 décembre 2026, 20:42:13 UTC

- PR #1 head `53aabe6f353d90fa43c3507f3a5cb600c211e2ec`; CI #50 / run `49023611561` completed/success 3/3. Commit de suivi seulement, aucun déploiement.
- DNS `placeafrique.on2go.ca` = `209.145.49.63`; GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` = HTTP 200; TLS vérifié, certificat Let's Encrypt jusqu'au 11 mars 2027.
- Health = ok / bmbd / SHA servi `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas `018b120dbccfb715d2624807d9859f2361b704ff`.
- Rendu Playwright GET-only `/`, `/menu`, `/order`, `/rewards`, `/gift-cards` : HTTP 200 / FR-CA, sans JS errors ni overflow, aucun PPP Pizzeria/PPP Direct. Une occurrence BMBD demeure dans le texte accueil et menu.
- Accueil 193 articles; menu 17 catégories / 196 produits. /order n'affiche aucun lien externe Clover/UberEats/DoorDash/Skip dans l'échantillon; rewards non activés et cartes-cadeaux non confirmées.
- Résultat identique au run #49, preuve bornée à `placeafrique.on2go.ca`. Le domaine .ca est toujours non certifié; l'audit BMBD #274 avait trouvé `placeafrique.ca` ENOTFOUND, Clover 503, checkout flags false et /terms 404.
- Le menu reste en conflit documentaire : cette PR indique toujours 10 plats, alors que la consigne d'alias partagée décrit menu/prix/Clover communs. Confirmation Matt requise avant toute décision catalogue.
- **Signé : Taktak — opérateur, contrôle technique assisté ChatGPT, sous l'autorité Matt déclarée par le demandeur. Signature textuelle non cryptographique; aucune signature personnelle de Matt n'est affirmée.**


## Actualisation — 14 décembre 2026, 02 h 00 HNE

### État prouvé

- Place Afrique PR #1 : OPEN/DRAFT, HEAD `27ccb77cab1156ec20c2dd0a041009b0041ef62f`, base main `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`, 69 commits ahead / 0 behind, 454 fichiers, zéro review. CI #51 `49023996906` success 3/3. 285 tests passed / 14 skipped dans le job qualité.
- Dernière preuve publique propre à ce dépôt : runner #51, 13 décembre 22:29 UTC. DNS `placeafrique.on2go.ca=209.145.49.63`; `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` tous HTTP 200 et TLS validé; health `status=ok service=bmbd commit=2d547be0f50e200a4da926d0d208ee5696ef772a`. L'alias répond mais le SHA n'est pas le HEAD de cette PR.
- Rendu: accueil 193 articles / 1 mention BMBD; menu 17 catégories / 196 produits / 1 mention BMBD; /order « Commander NDG », aucun href externe marchand détecté; Rewards non activé; Gift Cards non confirmées.
- Le code candidat de cette PR filtre le menu de production aux 10 IDs configurés dans `src/config/brands.ts`. Le menu entier n'est disponible que dans les tests. Le runtime alias public sert au contraire 196 produits / 17 catégories via `service=bmbd`.
- Ce dépôt n'a qu'un workflow CI (`.github/workflows/ci.yml`), pas de workflow CD.

### Bloqueurs sans contournement

1. **Arbitrage propriétaire architecture/menu :** le candidat dédié 10 IDs, le runbook de ressource Coolify dédiée et la décision d'alias partagé BMBD (même menu/prix/Clover) sont incompatibles en l'état. Matt doit désigner le modèle et le dépôt/ressource faisant autorité. Ne pas déployer, créer une ressource, changer proxy/FQDN/DNS ou modifier le menu sans cela.
2. **Écart LIVE :** l'alias on2go.ca sert le SHA `2d547be...` (13 décembre), pas le HEAD PR Place Afrique `27ccb77...`; cette PR n'est pas démontrée déployée. Health `service=bmbd` est cohérent avec le modèle alias partagé, mais contredit le runbook dédié demandant `place-afrique`.
3. **Résidu de marque et commande :** une mention BMBD demeure sur accueil/menu; /order est « Commander NDG »; aucun lien Clover/UberEats/DoorDash/Skip visible dans l'échantillon #51.
4. **Domaine .ca conditionnel :** le dernier audit partagé du 12 décembre #274 a signalé `ENOTFOUND` pour `placeafrique.ca` et `www.placeafrique.ca`. Ce n'est pas revalidé le 14; domaine officiel de ce dépôt demeure l'alias on2go.ca. Admin DNS uniquement après confirmation que .ca est requis.
5. **Clover et prix :** dernier audit partagé #274 = feed public HTTP 503, catalogue mobile 193 items et checkout flags false. La fiche de validation du 10 décembre liste 5 divergences ON2GO vs prix v3/Clover, adresse NDG 6280/6284 et horaires code 11–23 contre capture publique NDG 16–3 et Saint-Léonard 9–21. Source maître v3 complète et feed API live non relus; ne pas corriger à l'aveugle.
6. **Légal et informations métier :** B12 est brouillon non approuvé, placeholders ouverts pour entité légale, responsable, fournisseurs, pays, rétention et politiques. Données d'ingrédients/allergènes/halal et photos réelles manquantes ou à confirmer. Rewards/Gift Cards pas validés.
7. **Drive :** `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; admin doit réactiver avant miroir.

### Actions attendues

- Matt : confirmer 10 IDs dédiés vs catalogue partagé et la ressource/révision faisant autorité; confirmer heures, adresse Clover de NDG, boutique Saint-Léonard, prix, canaux, photos, contenu et données alimentaires.
- Mainteneur : après décision, actualiser la description PR #1 et la garder en DRAFT tant qu'aucune revue/approbation ne l'autorise.
- Admin Coolify/opérateur : après décision écrite, inspecter la ressource actuelle; seulement ensuite livrer le SHA autorisé et faire preuve exact-SHA. Aucun CD Place Afrique dans le dépôt actuel.
- Admin DNS : si .ca fait partie du domaine approuvé, vérifier et configurer seulement les records autorisés; préserver MX/SPF.
- Opérateur Clover : GET feed, inventory, IDs, variants, prices, availability et destination de cuisine; aucune commande/paiement.
- Matt/Pierre/juriste : fournir pièces et textes B12/Loi 25/ÉFVP/conditions FR-EN validés.
- Admin intégrations : réactiver Drive.

La note chronologique complète, les timestamps et preuves sont dans `suivi/REPRISE-2026-12-14.md`. Aucun code, prix, Clover, DNS, Coolify, secret ou production n'a été modifié dans cette reprise.


## Cycle 2 — état revérifié après CI #56 — 14 décembre 2026, 03 h 28 HNE

### CI et état PR

- PR #1 reste OPEN / DRAFT / non fusionnée; branche taktak/etat-verifie-site-statique, HEAD ab2bfa4a97ff45b47832d901c18f1d152832ddea; main = 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; 74 commits / 455 fichiers, aucune review GitHub recensée.
- CI #56, run 49243845633, COMPLETED / SUCCESS, 3/3 jobs sur le HEAD exact. Image Docker locale avec réseau externe désactivé et système de fichiers read-only, qualité (build, TypeScript, lint, tests, storefront local), PostgreSQL/migrations/isolation et commandes durables réussis. https://github.com/takatakca/PLACEDAFRIQUE.CA/actions/runs/49243845633
- Comparaison documentaire du commit précédent 90b8326 au HEAD courant: un seul fichier modifié, WORKLOG.md; aucun changement d'application ajouté au cycle précédent.
- Le dossier .github/workflows contient seulement ci.yml. Aucun workflow CD / publication n'est défini dans ce dépôt; ne pas confondre cette CI, même verte, avec une mise en production.
- Lecture web indépendante de ce contexte sur les quatre URL a renvoyé exactement: "URL https://placeafrique.on2go.ca/healthz is not accessible via this tool.", "URL https://placeafrique.on2go.ca/ is not accessible via this tool.", "URL https://placeafrique.ca/ is not accessible via this tool.", "URL https://www.placeafrique.ca/ is not accessible via this tool.". Ces erreurs décrivent le lecteur web, pas un statut HTTP ni une preuve DNS.

### Preuve publique issue du job read-only de #56

- Le 14 décembre 2026, 08:27:43–08:27:45 UTC, DNS placeafrique.on2go.ca → 209.145.49.63; les six GET HTTPS /, /menu, /order, /robots.txt, /sitemap.xml, /healthz = HTTP 200, curl_exit=0, tls_verify=0.
- /healthz: status=ok, service=bmbd, commit servi 2d547be0f50e200a4da926d0d208ee5696ef772a, toujours différent du HEAD PR ab2bfa4...
- Rendu GET-only: accueil 193 articles / une mention BMBD; menu 17 catégories / 196 produits / une mention BMBD / titre anglais "Full menu | Place Afrique Montréal"; /order titre "Order online | Place Afrique — Pickup & Delivery", H1 "Commander NDG", aucun lien marchand externe dans l'échantillon; Rewards en préparation; Gift Cards non confirmées. Cinq pages HTTP 200, FR-CA, aucune erreur JS, aucun débordement horizontal. Aucun ordre/compte/formulaire/transaction soumis.
- Le statut service=bmbd est compatible avec l'architecture alias partagée décrite dans le dossier propriétaire, mais ne prouve pas que le candidat de cette PR est servi. Le décalage exact SHA et le catalogue 10 IDs du code vs 196 produits du runtime restent ouverts.

### Arbitrage non reçu — arrêt des mutations

- Le dernier commentaire de continuité PR retrouvé est daté du 13 décembre 2026 à 22:30:22 UTC; aucune décision propriétaire plus récente n'apparaît dans la discussion PR relue. Aucune review/approbation n'est enregistrée.
- Décision écrite de Matt toujours requise: soit le site/menu Place Afrique dédié aux 10 IDs Clover de ce dépôt, soit l'alias BMBD partagé (même catalogue/prix/Clover et branding par alias); identifier explicitement le dépôt et la ressource Coolify faisant autorité.
- Les autres décisions non résolues restent les prix par canal et les 5 écarts ON2GO, 6280 vs 6284 et destination de cuisine NDG, marchand Saint-Léonard, horaires des deux cuisines, photos/ingrédients/allergènes/halal, rewards/cartes-cadeaux, B12/Loi 25/EFVP et textes légaux approuvés.
- Ne pas sortir du Draft, fusionner, créer/configurer une ressource, changer DNS/FQDN/proxy/Coolify, secret, Clover, catalogue, prix, horaire ou production sans approbation explicite. Pas d'email, achat, commande, transaction ni paiement.

Verdict inchangé : PLACE AFRIQUE NON FINALISÉ 100 % LIVE. CI #56 valide le commit de PR en environnement isolé; elle ne prouve ni sa publication ni le bon choix du modèle commercial / architecture.

Signé textuellement : TAKATAK — suivi technique assisté ChatGPT, signature non cryptographique, aucune approbation personnelle de Matt affirmée.


## Cycle 5 — preuve source du périmètre Clover, sans écriture métier — 14 décembre 2026, 03 h 37 HNE

### CI / état PR / LIVE

- CI #59 / run 49245421244 = COMPLETED / SUCCESS, 3/3 jobs sur HEAD exact 4df9303616a2a6ef432d3f32646f2f4ca041698f; qualité 14/14 étapes, PostgreSQL 15/15, image Docker 7/7. https://github.com/takatakca/PLACEDAFRIQUE.CA/actions/runs/49245421244
- PR #1 reste OPEN / DRAFT / non fusionnée; 77 commits / 455 fichiers; aucun avis ou review nouvellement publié. Le dernier commentaire de la discussion PR relue demeure celui du 13 décembre 2026 à 22:30:22 UTC; pas d'arbitrage écrit de Matt trouvé dans cette discussion.
- Sonde publique #59 à 08:36:57–08:36:58 UTC: DNS alias 209.145.49.63; six GET HTTPS /, /menu, /order, /robots.txt, /sitemap.xml, /healthz HTTP 200 / TLS vérifié; healthz = status=ok, service=bmbd, SHA 2d547be0f50e200a4da926d0d208ee5696ef772a, différent du HEAD PR.

### Vérification directe du code source (branche PR)

- src/config/brands.ts : une marque Place Afrique, avec précisément 3 identifiants dans « Bouchées » et 7 dans « Grillades et à-côtés », soit 10 IDs Clover distincts.
- Les dix valeurs se retrouvent également dans src/config/clover-item-map.ts : RGHG7YHPHPY1A, 0WJWVRF0E30HY, GRY1026TH1T6M, H5QAG8XDM7KC0, D74FME072WNFE, 93A61ZY15KTWY, DMC178ED7GTPC, YR956YC5NHQQG, N27C2RAXVV4Y8 et Z98BT09DS5GRT. Contrôle explicite de présence dans les deux fichiers effectué pour chacune des dix valeurs.
- src/data/menu.ts forme brandCloverIds depuis les sections de BRANDS, traduit vers les ids site via cloverItemMap, puis filtre generatedItems sur brandSiteIds en production. Le commutateur PA_MENU_SCOPE=all n'est actif que si NODE_ENV n'est pas production; il ne désactive donc pas le filtre en production.
- Cette preuve confirme la portée déclarée du code candidat. Elle n'établit PAS que ce menu est le menu commercial approuvé, que Clover live expose ces produits dans la bonne succursale ou que le code candidat est déployé. Le runtime alias continue d'afficher 196 produits / 17 catégories et sert le SHA BMBD 2d547be..., non le HEAD PR.

### Décision encore requise

Matt doit confirmer par écrit lequel de ces modèles est canonique: 10 articles Place Afrique sur ressource dédiée, ou catalogue BMBD partagé et branding par alias. Il doit désigner le dépôt, la ressource Coolify et la source tarifaire faisant autorité. En attendant, pas de changement de menu, prix, heures, liens Clover, branche, statut Draft, Coolify, proxy, DNS/FQDN, secrets ni production. Aucun test panier, création de commande, paiement, achat ou email.

**Conclusion cycle 5 :** les faits de code et les observations publiques confirment le conflit de périmètre; aucune autorisation nouvelle n'est arrivée. Projet NON FINALISÉ 100 % LIVE.

Signé textuellement : TAKATAK — checkpoint technique assisté ChatGPT, signature non cryptographique; aucune approbation de Matt n'est affirmée.


## Angle C — état architecture / risques / suite — 14 décembre 2026 — NON FINALISÉ

**Rapport de décision :** suivi/ANGLE-C-2026-12-14.md. Il complète sans répéter l’Angle B (suivi/ANGLE-B-2026-12-14.md, 13 cycles) ni l’Angle A (14 vérifications dans WORKLOG.md).

**État GitHub vérifié avant ce commit de notes :** main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; branche taktak/etat-verifie-site-statique et PR #1 à e281938ecf27fcb716e2cedfb4b97c61723fcb5d; PR OPEN/DRAFT/non fusionnée, 83 commits / 456 fichiers, aucune review. Issues ouvertes non-PR = aucune; workflows = ci.yml seulement; releases = aucune.

**Décision non prise :**
- Modèle A : application Place Afrique dédiée, 10 IDs Clover de la PR, ressource dédiée historique.
- Modèle B : alias dans l’application BMBD partagée, documenté par takatakca/BMBD.CA/docs/ON2GO-SOUS-DOMAINES-2026-12-11.md, blob 57aa7a719ddf8562bc6737fd6ade6b6336bf013e, qui décrit 17 alias et menu/prix/Clover communs.
- Modèle C : plateforme partagée avec allowlist/catalogue/tenant distincts par marque; option de conception seulement, non implémentée.
Le runbook docs/DEPLOYMENT.md contient lui-même des étapes historiques dédiées et la règle d’arrêt « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l’architecture n’est pas réconciliée. » Matt doit confirmer le modèle, le dépôt, la branche/commit et la ressource Coolify.

**CI par SHA (snapshot de départ) :** #62 49300030373 SUCCESS sur 38b200e420a7c7bd5c4807191a3562a89177d43e; #63 49300179608 SUCCESS sur d6ce5c11eda6782976f7627a48ea8f96868199a6; #64 49300712409 IN_PROGRESS sur e281938ecf27fcb716e2cedfb4b97c61723fcb5d; #64 image/DB SUCCESS et qualité encore en cours au dernier détail. Le CI #64 ne représente pas le commit de rapport Angle C, ni les commits de mise à jour des notes qui suivent. Refaire un contrôle du HEAD final et son run.

**Risques/portes :** pas de workflow CD Place Afrique; CI verte != déploiement. L’observation publique #61 est un résultat Angle B historique, pas une sonde Angle C. docs/DB_ROLLOUT.md dit que les migrations ne sont pas appliquées LIVE; aucune sauvegarde/restauration LIVE prouvée. Clover, 6280/6284, Saint-Léonard, prix, heures, menu maître, branding, B12/Loi 25/EFVP et domaine .ca restent à confirmer. Drive indisponible; Coolify et Clover non relus dans cet angle.

**Queue ordonnée :** 1) Matt arbitre A/B/C et confirme ou remplace la directive du 11 décembre; 2) Matt désigne le dépôt / commit et la ressource / contrat de service faisant autorité; 3) propriétaire marchand valide les IDs, prix, canaux, Clover et succursales; 4) conformité fournit les validations et les textes; 5) admin réactive Drive; 6) après autorisation distincte, inspection GET-only Coolify et plan de release/rollback; garder PR #1 en DRAFT jusque-là.

Aucun code applicatif, main, service, Coolify, DNS, Clover, secret, DB, achat, paiement, commande, email, merge ou déploiement modifié. **PLACE AFRIQUE NON FINALISÉ.**

Signé textuellement : Taktak — mise à jour documentaire Angle C, signature non cryptographique; aucune approbation personnelle de Matt n’est affirmée.


### Relecture finale Angle C — après les notes — 14 décembre 2026

Artefacts Angle C relus et présents dans l’arbre de branche : rapport suivi/ANGLE-C-2026-12-14.md; WORKLOG.md; docs/AGENT_HANDOFF.md; docs/BLOCKERS.md.

Snapshot GitHub : PR #1 OPEN/DRAFT/non fusionnée; HEAD de branche 50ef8db43f977eb5e414a7d0f5cafa1125c3398d; base/main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; 87 commits / 457 fichiers; zéro review; zéro issue ouverte non-PR. Main est inchangée.

CI: #64 / 49300712409 SUCCESS sur e281938ecf27fcb716e2cedfb4b97c61723fcb5d; #65 / 49301909825 IN_PROGRESS sur 024ff95472588e07536b0b3196220d4bb9111df7; #66 / 49302066432 PENDING sur le HEAD 50ef8db43f977eb5e414a7d0f5cafa1125c3398d. Ne pas considérer le dernier SHA comme certifié vert; refaire le contrôle du run exact après cette note de suivi.

Aucune décision propriétaire nouvelle; modèle 10 IDs dédié vs alias partagé à arbitrer par Matt. Aucune lecture/écriture Coolify ou Clover, aucune migration ou sauvegarde LIVE, aucun déploiement. Google Drive toujours indisponible/non synchronisé. **PLACE AFRIQUE NON FINALISÉ.**



### Angle D — vérification fraîche des preuves — 14 décembre 2026 — NON FINALISÉ

**Snapshot pré-écriture :** main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; branche PR #1 6da5890699b74ce50b6238d3fcca07a28d63cb8c; OPEN/DRAFT, 90 commits / 457 fichiers, 90 ahead / 0 behind; aucune review et aucune issue ouverte non-PR.

**CI #67 / 49302285307 : SUCCESS 3/3 sur le HEAD 6da589…** (34 fichiers de tests passés/4 ignorés; 285 tests/14 ignorés; 88 contrôles storefront passés; lint 0 erreur/21 warnings). Le prochain SHA documentaire n’est pas certifié par #67; relire le run déclenché sur le HEAD après cette note. #66 est CANCELLED, #65 SUCCESS sur un SHA plus ancien.

**Public GET-only #67 :** six routes HTTP 200, tls_verify=0, DNS 209.145.49.63; /healthz service=bmbd, SHA 2d547be0f50e200a4da926d0d208ee5696ef772a; TLS CN placeafrique.on2go.ca, Let's Encrypt YR2, certificat observé valide jusqu’au 11 mars 2027. Rendu cinq pages : accueil 193 articles, menu 17 catégories /196 produits, /menu et /order titres anglais sous fr-CA; Rewards en préparation; Gift Cards non confirmées; aucun lien externe marchand détecté dans l’échantillon. Le runtime n’est pas la preuve du candidat PR déployé.

**Sécurité / SEO / a11y / performance :** le code candidat applique nosniff, strict-origin referrer, SAMEORIGIN, CSP frame-ancestors et no-store sur chemins sensibles; pas de preuve de headers edge, HSTS, Permissions-Policy ni pentest. Canonicals des cinq pages présents; /robots.txt et /sitemap.xml HTTP 200 mais corps non capturé. 88 tests axe locaux WCAG 2.0/2.1 A/AA, pas de test manuel public. CSS 128.79 kB (21.62 gzip); bundle menu 316.89 kB (59.60 gzip); pizza 259.64 kB, poulet 241.69 kB; aucune métrique CWV/Lighthouse.

**Décision toujours requise :** appliquer le modèle A (dédié 10 IDs), B (alias BMBD partagé) ou C (plateforme partagée avec règles par marque); confirmer le dépôt/commit et ressource/service Coolify faisant autorité. Le runbook conserve l’arrêt : « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée. » Matt doit confirmer. Les validations marchandes (menu, prix, Clover, succursales, horaires), de marque (logo/photos), juridiques B12/Loi 25/EFVP et la correction documentaire du domaine .ca restent ouvertes.

**Drive :** DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune lecture ni synchronisation. **Coolify :** non consulté, aucun 503 frais observé; ne pas conclure à une panne. **Web direct :** « URL https://placeafrique.on2go.ca/ is not accessible via this tool. » Cela ne donne aucun code HTTP.

**Queue :** Matt tranche l’architecture et nomme dépôt/commit/ressource; propriétaire marchand valide les éléments commerciaux; conformité valide les textes; admin réactive Drive; après autorisation distincte, opérateur effectue la lecture Coolify GET-only et prépare le plan exact-SHA/rollback. Aucun achat, email, écriture LIVE, changement DNS, secret, redémarrage, suppression, migration, déploiement, merge ou paiement. **PR #1 reste DRAFT. PLACE AFRIQUE NON FINALISÉ.**


## Angle E — frontières serveur / tenant / workers — 14 décembre 2026 — NON FINALISÉ

- Branche de départ 5bdef6fd9bf82bf74c89f262d7c19965e2ebc9c3; main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; PR #1 OPEN/DRAFT, 91 commits / 458 fichiers, 0 reviews, 0 issue ouverte séparée; CI #68 49303906162 SUCCESS 3/3 sur ce SHA, pas sur les notes E à venir.
- **P0 tenant :** `PPP_TENANT_ID` est facultatif; la fonction `pppTenantId()` renvoie `pppmtl` si absent; `.env.example` montre `PPP_TENANT_ID=` vide. Ne pas connecter une DB Place Afrique avant de définir/valider un tenant PA explicite, vérifier RLS et le rôle SQL limité. C'est une porte de configuration conditionnelle, pas la preuve d'une fuite LIVE.
- **P0 workers :** `src/server.ts` démarre `startCloverFulfillmentLoop()` et `startBmoPolling()` dès qu'un `DATABASE_URL` existe; BMO poll interval 60 sec par défaut. `printWebOrders()` autorise l'impression par défaut sauf désactivation explicite. Une connexion DB est aussi un trigger d'effets opératoires : ne pas ajouter DATABASE_URL ou activer impression/workers sans autorisation marchand/Matt, vérification tenant, DB, secrets, sauvegarde et rollback.
- Auth source vérifiée : CSRF middleware; admin deux secrets distincts >=32 char, HMAC constant-time, session 8 h; /dev fail-closed; admin orders/integrations/interac gardés; cookies reçus HMAC/HttpOnly; TAKATAK OIDC PKCE S256 + state/nonce/issuer/audience/expiry; téléphone ne donne jamais l'accès à une commande.
- Webhook source : HMAC + fraîcheur 5 min + vérification marchand, paiement/session; ring mémoire max500 déclaré non durable; card production exige PostgreSQL durable; webhook public GET 405, POST protégé dans handler.
- RLS : migrations 0001–0004, tests tenant A/B, paiement atomique et leases exécutés sous rôle CI limité sur PostgreSQL 16 éphémère dans run #68; aucune preuve de DB LIVE, de migrations prod, de rôle réel, backup/restore, workers ou impression.
- Routage : NDG seul Clover par config; autres lieux marqués Food Hub, mais providerLocationId, foodhubLocationCode, foodhubBrandRef, cloverMerchantId restent null. Food Hub snapshot not connected / not ready. Clover prod checkout exige DB durable, REST token, merchant, clé Hosted Checkout et secret webhook; INTERAC_REQUESTS_ENABLED demande activation explicite. Aucun secret/valeur runtime lu.
- Arrêt exact runbook : « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée. » Ancien CD : « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. » Coolify 504 historique : « 504 Gateway Time-out » / « nginx », mais autre UUID. 503 Clover historique : « Live Clover menu unavailable ». Aucun 503 Coolify LIVE mesuré en Angle E.
- Firecrawl avis historique : « Insufficient credits for this connected-app request. Hosted MCP calls (from apps such as ChatGPT, Claude or Codex) spend a daily MCP credit allowance first and then your team's credits, and neither can cover this request; the allowance resets at 2026-12-14T15:05:12.807Z. » Aucun retry/achat/contournement. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, aucune sync.
- Rapport des 26 cycles et sources/SHAs : suivi/ANGLE-E-2026-12-14.md. Queue : Matt approuve architecture et tenant; admin confirme DB rôle/RLS/backup/rollback et workers; marchand valide identité Clover, scope lieux, prix, impression; conformité valide B12/Loi25/EFVP; admin réactive Drive. Aucun changement LIVE, code, DB, Coolify, DNS, Clover, secret, commande, paiement, achat, merge ou courriel.

**Place Afrique — NON FINALISÉ.**


## Re-vérification CI #69 — 14 décembre 2026 — NON FINALISÉ

- Run #69 `49305466552` : COMPLETED/SUCCESS sur head exact `c4c6d869402c2d74aae30ce607e1f0120e9a0953`, event pull_request, 14:10:07–14:12:45 UTC. Check-runs 3/3 SUCCESS : qualité 151708616605, image 151708616519, PostgreSQL 151708616094.
- Qualité : build Vite/Nitro + `tsc --noEmit` OK; lint 0 erreur / 21 avertissements; tests 34 fichiers pass / 4 ignorés, 285 pass / 14 ignorés; storefront 88/88 PASS sur 22 routes × fr/en × 390/1440px. PG suites skipped dans ce job sont exécutées séparément.
- Image : build du merge synthetic `edcfc1bdb5ee223404e43fe19338aa06aabda96a` (parents main `4bc1d1a...` et head `c4c6d869...`); check-container health/robots/sitemap/home/menu/order/logo PASS, --network=none --read-only; deuxième conteneur read-only internal network health PASS et six endpoints 200. CI local uniquement, aucun Coolify/deploy.
- PostgreSQL : Postgres 16 éphémère; migrations 0001–0004; rôle limité `ppp_ci_role`; tenant-isolation, atomic-payments, fulfillment-leases; 4 fichiers et 14 tests PG réussis. Rien n'a été appliqué à la DB LIVE/staging.
- Diagnostic public inclus dans job qualité, GET-only : DNS 209.145.49.63; six routes 200, TLS validé; healthz `service=bmbd` SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, et non le SHA PR. Cinq pages DOM 200 / fr-CA / 0 JS errors / 0 overflow. Cela ne prouve pas que la PR est livrée.
- GitHub : head c4c6d869...; main `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT/non fusionnée, 92 commits / 459 fichiers, mergeable clean, 0 reviews, 0 issues distinctes. Compare ahead 92 / behind 0. Combined status `pending` / 0 statuses; les 3 check-runs sont SUCCESS. Commit documentaire non signé.
- **P0 architecture :** décision Matt 2026-12-11 référencée dans le runbook vers alias BMBD partagé / menu et prix communs, mais le candidat de PR reste un site Place Afrique dédié, filtré aux 10 IDs; production observée `service=bmbd` / 17 catégories / 196 produits. Matt doit confirmer le modèle canonique, dépôt/branche/commit/FQDN/ressource Coolify. Runbook stop inchangé : « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée. »
- **P0 tenant :** `PPP_TENANT_ID` absent/blank → fallback `pppmtl`; ne pas configurer Place Afrique sans tenant PA explicite, validé côté serveur, RLS et rôle minimal vérifiés.
- **P0 DATABASE_URL :** sa présence démarre `startCloverFulfillmentLoop()` et `startBmoPolling()`; `printWebOrders()` est activé par défaut sauf opt-out explicite. Ne pas connecter la DB avant l'autorisation des workers/print, identité marchand, rôle, sauvegarde/restore/rollback.
- Drive plugin découvert à nouveau `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun tool Drive, pas de relecture/synchronisation native. Recherche du connecteur effectuée de nouveau après l'écriture GitHub; pas de sync réalisable.
- Rapport détaillé / 26 cycles : `suivi/CI-69-2026-12-14.md`. Aucun email, secret, accès Coolify, prod write, merge, deploy, DNS, DB LIVE, migration, restart, vraie commande ou paiement.

## Mise à jour 2026-12-15 (Taktak, assisté par Claude) — NON FINALISÉ

Détail signé avant / pendant / après : [suivi/REPRISE-2026-12-15.md](../suivi/REPRISE-2026-12-15.md).

- **Correctif livré (`2bdb1d6`) :** retrait de « franchise » (/contact, FAQ, routeur d'aide) et de « cuisiné sur commande » (/about, /careers), sans source dans les documents de la marque (B7). Barrière complète sur l'arbre final : tsc 0 erreur, lint 0 erreur, 285 tests, build node-server, 88 contrôles storefront, audit navigateur 44/44 sans constat.
- **B0 — LIVE (sonde GET 2026-12-16T04:14Z) :** `placeafrique.on2go.ca` répond 200 / TLS valide, mais `/healthz` = `service=bmbd`, SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3`; accueil « 193 articles », `/menu` 17 catégories / 193 produits (55 « pizza », 21 « poutine »). Ce n'est pas le candidat de la PR n° 1 (10 plats, `service=place-afrique`).
- **B8 — PR n° 2 « Clone pppmtl a3fbf33e → Place Afrique + locations-72 »** (brouillon, ouverte le 2026-12-15 par une autre session) : variante supplémentaire, que j'appelle **D** (copie intégrale de pppmtl, catalogue partagé, domaine `placeafrique.ca`, 72 emplacements), qui chevauche cette PR; bloquée par le 403 sur `.github/workflows/*`. L'ordre de Matt du 2026-12-14 qu'elle cite n'est pas vérifiable ici. Non exécutée, non modifiée. Matt tranche entre les modèles A (application dédiée, cette PR), B (alias dans l'application BMBD partagée, ce qui est en ligne), C (plateforme partagée, conception) et D (PR n° 2). *(Correction du 2026-12-16 : la version du 15 décembre numérotait A/B/C autrement; la légende de l'Angle C ci-dessus fait foi.)*
- **B14 — alerte fraude « appel en cours » :** exigée par `COMPANY-INFORMATION.md` (« paquet prêt : 18/18 »), absente de ce code, texte absent de ce dépôt; la lecture des dépôts frères a été refusée et n'est pas contournée. Taktak ou Matt fournit le texte du paquet.
- **B3 / B10 / B13 :** le COMBO +7 $ « petite poutine » et le TRIO sont offerts sur 6 des 10 articles (DUO sur 5); Trio n° 12 ambigu (« deux brochettes chacune » contre « brochette incluse / 2 brochettes +3,13 $ »); restes mobiles PPP (`public/app-return.html`, `src/routes/api/mobile/v1/*`).
- **Titres et langue :** `<title>` statiques surtout en anglais, langue par défaut anglaise (`html lang=en-CA` avec un navigateur `fr-CA`), prix « $3.50 » en mode français : à confirmer par Matt.

**Place Afrique — NON FINALISÉ.**

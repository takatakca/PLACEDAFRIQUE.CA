> **Note de correction à lire avant les relevés historiques ci-dessous (11 décembre 2026, 12 h 25 HNE).** L'interprétation initiale « mauvais service parce que `service=bmbd` » est supersédée : la décision Matt documentée dans `takatakca/BMBD.CA/docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` place `placeafrique.on2go.ca` sur l'application BMBD multi-marques partagée. `service=bmbd` est donc compatible avec l'architecture voulue. Le conflit restant porte sur la documentation Place Afrique qui décrit une ressource dédiée et sur la différence de menu (10 plats dans PR #1 vs menu commun dans la note BMBD), ainsi que sur les libellés BMBD hérités. Lire en priorité la section « Correctif de lecture de l'architecture » ajoutée en fin de fichier et `suivi/CONTROLE-2026-12-11-1225-HNE.md`. Les résultats HTTP/TLS ci-dessous restent des observations horodatées, pas une preuve fraîche au moment de chaque reprise.

# Preuve LIVE et état CI — Place Afrique — 11 décembre 2026

## Références GitHub vérifiées
- Dépôt : `takatakca/PLACEDAFRIQUE.CA`.
- PR #1 : ouverte, non fusionnée, brouillon; `mergeable=true`; aucune review soumise.
- Branche PR : `taktak/etat-verifie-site-statique`.
- HEAD PR : `99e5bec75510960681726654a7aa88636b839175`.
- Base `main` : `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`.
- Différence : 45 commits ahead, 0 behind; 452 fichiers modifiés.
- PR #1 est toujours un brouillon et nécessite une approbation de propriétaire avant fusion ou production.

## CI Place Afrique — preuve positive limitée
- Workflow `PLACEAFRIQUE CI`, run #36 `48816943157`, événement `pull_request`, HEAD `99e5bec75510960681726654a7aa88636b839175`, résultat global `completed / success`.
- Les trois jobs sont verts :
  1. PostgreSQL schema and tenant isolation;
  2. Typecheck, lint, tests and server build;
  3. Verify the production image without merchant services.
- Le job Docker a contrôlé l'image de la révision de fusion du PR `855b64b12f2df3c99fe1cdd8f3facba884963a9f` sur réseau local isolé et système de fichiers read-only. Cela ne constitue pas un déploiement.
- Les étapes de diagnostic public sont explicitement informatives (`if: always()`, diagnostic qui sort à zéro et script Playwright tolérant les erreurs). Leur observation ne fait donc pas échouer la CI si production sert le mauvais service.

## Preuve LIVE publique — lecture seule depuis le runner GitHub Actions
Horodatage des observations du runner : 2026-12-11 15:46:45–15:46:55 UTC.
- DNS `placeafrique.on2go.ca` résolu vers `209.145.49.63`.
- `GET /`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` : tous HTTP 200; `curl` a retourné `tls_verify=0` pour les six chemins.
- Certificat présenté : CN/SAN `placeafrique.on2go.ca`, Let's Encrypt YR2, validité du 11 décembre 2026 au 11 mars 2027.
- **Identité LIVE incorrecte pour le contrat du dépôt** : `/healthz` retourne `status=ok`, `service=bmbd`, `commit=0a6e474638ca4d4496ffa8e75adc63cdca684f20`. Le guide de déploiement Place Afrique exige `service=place-afrique` et le SHA exact de la révision livrée. Le commit LIVE ne correspond ni au HEAD PR `99e5bec...`, ni au commit de fusion CI `855b64b...`.
- Le navigateur de diagnostic public a constaté :
  - `/` : HTTP 200, 192 articles annoncés, 10 mentions BMBD;
  - `/menu` : HTTP 200, 17 catégories / 195 produits, dont catégories et libellés de pizza, poutine et sous-marins, 1 mention BMBD;
  - `/order` : HTTP 200; aucun lien Clover/UberEats/DoorDash/Skip trouvé parmi les liens observés;
  - `/rewards` : programme annoncé comme en préparation;
  - `/gift-cards` : disponibilité et conditions non confirmées.
- Ceci est une preuve que le domaine répond en HTTPS, mais aussi une preuve que le domaine sert actuellement le service/contenu BMBD et non le site Place Afrique autonome décrit par le dépôt. Ce n'est **pas** une preuve 100 % LIVE conforme.

## Recoupement BMBD — blocage de livraison adjacent
- Dépôt distinct `takatakca/BMBD.CA`, branche `main` observée à `df6cd5141c1e9c1638346bc9032e345308d1d40c`.
- CI BMBD run `48824186248` sur ce SHA : succès.
- Déploiement BMBD Coolify run `48824340045` sur ce SHA : échec. Le job a échoué à `Check Coolify deployment credential` avec l'erreur exacte : secret Actions manquant parmi `BMBD_COOLIFY_API_TOKEN`, `COOLIFY_TOKEN`, `COOLIFY_API_TOKEN`.
- Le contrôle exact-SHA de ce run a ensuite constaté que `bmbd.ca` servait toujours le SHA `0a6e474638ca4d4496ffa8e75adc63cdca684f20`, pas `df6cd514...`.
- Ce constat BMBD est distinct du PR Place Afrique. Il concorde avec le service/SHA observé sur l'alias Place Afrique, mais ne prouve pas à lui seul que les deux hôtes utilisent la même ressource Coolify. L'opérateur doit vérifier le routage réel dans Coolify en lecture seule avant de choisir la correction.

## Blocage opérateur — prochaine action exacte
1. Dans Coolify, identifier la ressource qui reçoit `placeafrique.on2go.ca`, sans changer ses paramètres : nom de ressource, dépôt, branche, commit, port interne, proxy/domaine, health check et éventuels alias.
2. Comparer au contrat du dépôt Place Afrique : ressource dédiée `takatakca/PLACEDAFRIQUE.CA`, port 3000, `/healthz` avec `service=place-afrique` et SHA de livraison exact.
3. Si l'alias est intentionnellement partagé avec BMBD plutôt que dédié, obtenir l'approbation de Matt et documenter explicitement cette architecture dans les deux dépôts avant tout déploiement. Ne pas supposer que le service partagé est accepté.
4. Si une livraison BMBD est approuvée, le propriétaire/opérateur du dépôt BMBD doit fournir/restaurer le secret Actions attendu (`BMBD_COOLIFY_API_TOKEN` ou l'un des deux noms alternatifs supportés), sans jamais inscrire sa valeur dans GitHub. Puis relancer la livraison du SHA approuvé et vérifier le SHA exact sur l'hôte concerné.
5. Après correction autorisée, recontrôler le domaine, les six routes, le service et le SHA; vérifier que le menu public ne contient que les produits Place Afrique approuvés et que les liens de commande correspondent à la succursale autorisée. Aucun panier/checkout ou paiement ne doit être soumis pendant cette validation.

## Blocages propriétaire — Matt
- Décider et approuver l'architecture : ressource Place Afrique dédiée conforme à `docs/DEPLOYMENT.md`, ou alias partagé BMBD.
- Réviser puis approuver la PR #1 (toujours draft, 45 commits ahead, aucune review).
- Confirmer le menu maître v3, le périmètre des dix articles Place Afrique, les cinq prix divergents, les prix par canal, les horaires des deux cuisines et l'identité/destination d'impression Clover 6280 vs 6284.
- Fournir/approuver logo et photos réels, offres/récompenses/cartes-cadeaux, ingrédients/allergènes/statut halal, noms des plateformes, exploitant légal, responsable vie privée, fournisseurs/lieux de traitement, rétention, incident et conditions de vente (B12).
- Donner une approbation explicite avant fusion, activation marchande, déploiement ou tests LIVE qui créent des effets externes.

## Stockage et garde-fous
- Google Drive : indisponible dans cette session, précédemment signalé `DISABLED_BY_ADMIN`; aucun outil Drive n'est présent dans les connecteurs exposés. Aucune note Drive n'a été lue ou écrite dans cette reprise.
- Notes GitHub seulement; aucun secret ni donnée personnelle ajouté.
- Aucun merge, déploiement, modification Coolify/DNS/proxy, achat, paiement, commande réelle ou courriel effectué.
- Statut : **EN COURS — NON FINALISÉ; le domaine HTTPS répond mais sert le mauvais service/contenu et le SHA LIVE n'est pas celui de Place Afrique.**


## Correctif de lecture de l'architecture — contrôle 12:25 HNE

Le document propriétaire plus récent `BMBD.CA/docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` inclut explicitement `placeafrique.on2go.ca` comme alias parmi 17 domaines servis par l'application Coolify BMBD partagée (A records vers `209.145.49.63`, app bmbd avec 17 FQDN, menu/prix/Clover communs). Il est donc inexact de traiter `service=bmbd` comme un défaut à lui seul. Le constat important du test alias est maintenant : résidu de sélecteur/texte BMBD et menu 17 catégories/195 produits, dont la portée est en conflit avec le PR Place Afrique #1 (dix plats). Les consignes de déploiement de ce fichier qui exigeaient une ressource dédiée/`service=place-afrique` sont en conflit avec la décision propriétaire; ne pas les exécuter avant réconciliation explicite.

La sonde alias la plus récente de la présente reprise est le log CI Place Afrique #37 `48825338675`, 16:30:48–56 UTC : DNS 209.145.49.63; six routes HTTP 200; TLS verify=0; Let's Encrypt CN/SAN correct; `/healthz` `status=ok, service=bmbd, commit=df6cd5141c1e9c1638346bc9032e345308d1d40c`. Rendu : accueil 192 articles, 2 mentions BMBD; menu 17 catégories/195 produits, 1 mention BMBD, pizza/poutine/sous-marins; Rewards et Gift Cards déclarent les fonctions à venir/non confirmées.

La preuve CI runner de BMBD CD `48830291973` à 16:54 UTC visait le domaine apex `bmbd.ca`, pas l'alias Place Afrique; elle a constaté `service=bmbd, commit=f5b7aa2...` au lieu du SHA cible `007932617...`. Le CD a échoué avant l'appel Coolify faute de repository secret `BMBD_COOLIFY_API_TOKEN` (ou alias `COOLIFY_TOKEN` / `COOLIFY_API_TOKEN`). BMBD main `c79dcb9...` contient désormais les merges PR #43/#44 et une mise à jour documentaire; le CD ultérieur `48835900217` est sauté car documentaire seulement.

BMBD PR #42 est encore OPEN/DRAFT, sans review, head `dab609f3...`, CI `48835739368` verte 2/2. Cette PR traite le sélecteur BMBD NDG hérité sur les alias; elle n'est pas fusionnée ni déployée. Exactes décisions propriétaire/opérateur consignées dans `suivi/CONTROLE-2026-12-11-1225-HNE.md`.


---

## Nouvelle preuve publique — CI Place Afrique #46 (18:12 UTC)

Source : run CI `48844390072`, job public read-only `150192672633`, HEAD PR #1 `7fe112c95bc1e44696b473f8127886911b82c27f`.

- DNS : `placeafrique.on2go.ca` → `209.145.49.63`.
- GET `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` : tous HTTP 200; TLS curl verify result = 0.
- Certificat Let's Encrypt YR2, CN/SAN `placeafrique.on2go.ca`, validité 11 Dec 2026–11 Mar 2027.
- `/healthz` : `status=ok service=bmbd commit=007932617ff5f6e41cd911555f3f80ed35316796`; service bmbd conforme à l'architecture alias partagée.
- Browser GET-only : /, /menu, /order, /rewards, /gift-cards HTTP 200, FR-CA, pas de PPP, aucune erreur JS ni overflow. Accueil 192 articles, menu 17 catégories/195 produits; une mention BMBD sur accueil et menu; aucun href externe de commande trouvé dans l'échantillon /order; Rewards en préparation; Gift Cards non confirmées.
- Cette preuve ne valide pas bmbd.ca/www, le feed Clover, le checkout ou une transaction.
- PR #1 toujours OPEN/DRAFT, 64 commits, 454 fichiers, zéro review. CI #46 success 3/3.

### État en lien
BMBD main 1096275259d0ac5ce1e7757a3088bfd9c37c561e; PR #42 HEAD 3dd6aac72e2254d2e286ff76855ae61850703dc9, base main, CI 48848099562 success 2/2, 0 reviews. CD 48848178963 documentation-only et 48848277806 skipped. Drive DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false, non synchronisé.

**Bloqueurs :** Matt décide 10 plats vs menu 195; mainteneur/Matt review PR #42; administrateur vérifie/crée secret Coolify scoped BMBD; opérateur exact-SHA apex/www et Clover HTTP 200/inventaire; Matt/Pierre valident B12/Loi25/termes; admin intégration réactive Drive.


## Contrôle et limites de la relève — 2026-12-11, 17 h 55 HNE (UTC 22:55)

### Preuve publique historique la plus récente
CI #47 / run `48848734527`, commit de documentation Place Afrique `730a2bb87c90f5488725866b18121ca5876dddf0`, completed/success (3/3). Les GET HTTPS du runner du 11 décembre 18:36:18–18:36:27 UTC sur `placeafrique.on2go.ca` ont tous répondu HTTP 200 : `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz`; IP distante `209.145.49.63`; vérification TLS `0`; certificat Let's Encrypt YR2, SAN exact `placeafrique.on2go.ca`. `/healthz` = `{"status":"ok","service":"bmbd","commit":"007932617ff5f6e41cd911555f3f80ed35316796"}`. Le service partagé `bmbd` correspond à la décision d'alias ON2GO et n'est pas une anomalie de nom de service.

Le rendu browser 390px a relevé : accueil HTTP 200, 192 articles, 1 mention BMBD; menu HTTP 200, 17 catégories/195 produits, 1 mention BMBD, présence d'items non propres à Place Afrique (poulet frit, pizzas, poutines, sous-marins); /order HTTP 200, H1 « Commander NDG », aucun href marchand externe détecté dans l'échantillon; Rewards « Les récompenses s'en viennent »; Gift Cards disponibilité/conditions non confirmées et aucune possibilité d'achat/émission/envoi. Pas de débordement horizontal ni d'erreur de page.

### État postérieur — preuve distincte du domaine principal
BMBD main est maintenant `8049b3d7cb7f6657e9fcacdf34e3947e066c5cc8`; le CD #188 a échoué au secret Coolify et a lu sur `bmbd.ca/healthz` le SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le code `984c7112f540485da55dc3e36093246f57b04954`. Ce résultat concerne `bmbd.ca`; il ne constitue pas une nouvelle lecture de l'alias Place Afrique. Le CD #189 est documentation-only et saute toutes les étapes de déploiement/proof. Aucune preuve alias plus récente que #47 disponible.

### Limite du nouveau contrôle direct
Depuis le runtime de la relève, `curl` échoue à résoudre `placeafrique.on2go.ca`, `bmbd.ca` et `www.bmbd.ca` (HTTP 000, erreur DNS locale). L'outil de lecture web signale les URLs directes « not accessible ». Ce résultat de l'environnement n'est ni un code HTTP public, ni une preuve de panne du site. Ne pas présenter les réponses du run #47 comme un contrôle direct fait à 17:55 HNE.

### Décision et blocages restants
Matt doit trancher le conflit entre les 10 plats du PR Place Afrique et le catalogue/prix/Clover partagé; les contenus visuels et données marque (logo, photos, horaires, adresses et canaux), conditions FR/EN, délégation Loi 25 et EFVP sont à confirmer. Admin GitHub doit fournir le secret Coolify scoped; opérateur doit faire CD approuvé, vérifier exact SHA sur apex/www/alias et feed Clover HTTP 200/parité. Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune synchronisation.

**État : alias prouvé dans le dernier runner public #47, mais pas certifié à l'instant présent ni à 100 % fonctionnel/commercial/juridique.** Aucun achat, commande, paiement, email, review/approbation, merge ou déploiement.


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

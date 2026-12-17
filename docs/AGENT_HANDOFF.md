# Suivi actif — CI #69 re-vérifiée — Place Afrique — 14 décembre 2026 — NON FINALISÉ

**Rapport :** [suivi/CI-69-2026-12-14.md](../suivi/CI-69-2026-12-14.md), suivi ciblé après l'Angle E. Pas de duplication d'Angle E.

**Résultat par SHA :** run #69 / 49305466552 COMPLETED/SUCCESS, head exact `c4c6d869402c2d74aae30ce607e1f0120e9a0953`, 3/3 check-runs SUCCESS : qualité 151708616605, image 151708616519, PostgreSQL 151708616094. Qualité : 34 files pass / 4 skip, 285 tests pass / 14 skip, lint 0 error / 21 warnings, typecheck + Vite/Nitro build OK, storefront 88 PASS. Image: build local de merge synthetic `edcfc1bdb5ee223404e43fe19338aa06aabda96a` (parents main + PR), container read-only/no network, health/robots/sitemap/home/menu/order/logo PASS, internal six GET 200. PostgreSQL: 16 éphémère, migrations 0001–0004, ppp_ci_role limité, 4 fichiers/14 tests PG PASS.

**Important — pas une preuve de livraison :** image et Postgres sont des ressources CI temporaires; aucun déploiement Coolify. Le job qualité contient un diagnostic public GET-only distinct : six URLs 200/TLS validé, /healthz = service=bmbd, SHA public `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le candidat PR. Combined status REST reste `pending` avec 0 statuts classiques, tandis que les 3 check-runs sont success.

**État GitHub :** head `c4c6d869402c2d74aae30ce607e1f0120e9a0953`, main inchangée `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT/non fusionnée, 92 commits / 459 fichiers, 0 reviews, 0 issues hors PR, mergeable true / clean mais non autorisée à fusionner. Commit non signé.

**P0 toujours ouverts :** Matt doit réconcilier le modèle dédié Place Afrique (10 IDs / service=place-afrique) contre l'alias BMBD partagé (17 FQDN / service=bmbd / 196 produits), désigner dépôt/branche/commit/FQDN/ressource canoniques. `PPP_TENANT_ID` reste optionnel et retombe sur `pppmtl`; `.env.example` vide. `DATABASE_URL` démarre le worker Clover et le polling BMO; l'impression web est activée par défaut, sauf opt-out explicite. N'ajouter aucun `DATABASE_URL`, tenant, worker, print ou secret sans décision/autorisation séparée. Les tests PostgreSQL CI ne prouvent pas la base LIVE.

**Drive :** `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`, pas d'outil Drive connecté, lecture native et synchronisation indisponibles. Aucun email.

**Queue :** décision Matt d'architecture; tenant PA explicite et validé; admin autorisé confirme DB/RLS/role/backup/restore/rollback et workers; marchand autorise Clover/print; approbation B12/Loi25/EFVP; réactivation Drive. Aucun Coolify, DNS, DB LIVE, migration, restart, deploy, merge, commande, paiement, achat ou courriel.

**NON FINALISÉ.**

---

# Passation active — Place Afrique — Angle E — 14 décembre 2026 — NON FINALISÉ

**Rapport distinct :** [suivi/ANGLE-E-2026-12-14.md](../suivi/ANGLE-E-2026-12-14.md). Successeur additif des angles A/B/C/D : l'Angle D a déjà couvert 30 cycles de première passe + 10 de seconde passe sur le périmètre global. L'Angle E isole les frontières d'autorisation, d'identité, de webhook, de tenant PostgreSQL et de déclenchement des workers. Pas de rapport D dupliqué.

**Snapshot pré-écriture :** branche `taktak/etat-verifie-site-statique` HEAD `5bdef6fd9bf82bf74c89f262d7c19965e2ebc9c3`; main `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT/non fusionnée, 91 commits / 458 fichiers, ahead 91 / behind 0, 0 reviews, 0 issue ouverte indépendante. Run #68 / 49303906162 COMPLETED/SUCCESS 3/3 sur ce HEAD précis. Le résultat #68 ne certifie pas le futur commit documentaire E.

**Nouvelle porte P0 :** `PPP_TENANT_ID` est facultatif et retombe à `pppmtl`; `.env.example` le laisse vide. Aucun accès DB LIVE n'a été tenté. Exiger un tenant Place Afrique explicite et approuvé avant de configurer PostgreSQL. De plus, `src/server.ts` lance le worker Clover et le polling BMO si `DATABASE_URL` existe; `printWebOrders()` est permissif par défaut. La connexion DB déclenche donc une activité opérationnelle, ne pas l'ajouter tant que tenant, marchand, impression, workers, sauvegarde/rollback et autorisation distincte ne sont pas approuvés.

**Protections code vérifiées :** CSRF server middleware; admin à deux secrets distincts HMAC/constant-time/expiry 8h; /dev fail-closed; fonctions admin gardées; cookies signés HttpOnly; OIDC TAKATAK PKCE/state/nonce/JWT; reçus de commande et accès propriétaire; signature webhook/HMAC, freshness 5 min, corrélation marchand/session; paiements production refusés sans DB durable. Replay webhook en mémoire n'est pas idempotence durable. Tests RLS A/B et paiements/leases passent seulement en Postgres 16 éphémère CI.

**Routage :** NDG seul routé Clover par config; autres lieux Food Hub avec IDs/store/brand refs nulls et snapshot not-ready. Checkout production exige DB + jeton REST + merchant + Hosted Checkout + webhook. Pas de vérification de secrets ou de configuration runtime LIVE.

**Historique à ne pas confondre :** le Coolify 504/nginx concernait un UUID différent; le texte « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret. » concerne un ancien CD BMBD échoué; le 503 « Live Clover menu unavailable » était l'API Clover historique, non les routes publiques courantes. Runbook STOP conservé : « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée. » Drive reste DISABLED_BY_ADMIN, aucune lecture/synchronisation.

**Queue P0 :** Matt tranche architecture dépôt/commit/ressource et le tenant canonique; admin autorisé confirme DB rôle RLS/backup/rollback et worker toggles; marchand approuve Clover/IDs/prix/lieux/print; conformité valide B12/Loi25/EFVP; admin plateforme réactive Drive. Aucun merge, déploiement, Coolify, DNS, secret, DB LIVE, commande, paiement, achat, reset, déconnexion ou courriel.

**État : PLACE AFRIQUE NON FINALISÉ.**

---

# Passation active — Place Afrique — Angle D — 14 décembre 2026 — NON FINALISÉ

**Rapport :** [suivi/ANGLE-D-2026-12-14.md](../suivi/ANGLE-D-2026-12-14.md). Revalidation distincte des angles A/B/C; 30 cycles de première passe + 10 contrôles de seconde passe. Ne pas dupliquer ni remplacer leurs rapports.

**Snapshot juste avant ce commit documentaire :** main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; branche taktak/etat-verifie-site-statique à 6da5890699b74ce50b6238d3fcca07a28d63cb8c; PR #1 OPEN/DRAFT/non fusionnée, 90 commits / 457 fichiers, ahead 90 / behind 0, reviews 0, issues ouvertes non-PR 0.

**CI exact-SHA :** [run #67 / 49302285307](https://github.com/takatakca/PLACEDAFRIQUE.CA/actions/runs/49302285307) COMPLETED/SUCCESS, 3/3 jobs sur 6da589…; 285 tests passés, 14 ignorés; 88 contrôles storefront passés; 0 erreur / 21 avertissements lint. #66 est CANCELLED sur 50ef8db…; #65 SUCCESS sur 024ff954…. Le commit documentaire Angle D crée une nouvelle tête; ne pas reporter le succès #67 sur ce futur SHA sans lecture du prochain run exact.

**Runtime public observé par #67, GET-only :** les six routes /, /menu, /order, /robots.txt, /sitemap.xml, /healthz répondent 200 et TLS est validé. /healthz = service=bmbd, commit 2d547be0f50e200a4da926d0d208ee5696ef772a, différent du HEAD PR. Menu public 17 catégories / 196 produits; home 193 articles. Cinq pages rendues sans erreur JS ni overflow; titres /menu et /order anglais sous fr-CA; pas de lien marchand externe détecté dans l’échantillon. Voir le rapport pour les limites.

**Portes toujours fermées :** l’architecture 10 IDs Place Afrique vs alias BMBD partagé n’est pas arbitrée; le runbook conserve « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée. » Drive est DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune synchronisation. Coolify n’a pas été consulté et aucun 503 Coolify n’est observé ou inféré. La PR reste DRAFT.

**Aucune** modification de main, code applicatif, runtime, Coolify, DNS, Clover, secret, DB, commande, paiement, achat, email, merge ou déploiement n’est comprise dans cet angle. Mise à jour documentaire uniquement sur la branche PR. Aucun choix de Matt n’est affirmé.

---

## Relecture finale Angle C — 14 décembre 2026 — post-écriture

Le rapport et les notes Angle C ont été relus depuis GitHub. Snapshot après les premiers ajouts documentaires : branche/PR head 50ef8db43f977eb5e414a7d0f5cafa1125c3398d, main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c, PR #1 OPEN/DRAFT/non fusionnée, 87 commits / 457 fichiers, zéro review, zéro issue ouverte non-PR. Artefacts présents : suivi/ANGLE-C-2026-12-14.md, WORKLOG.md, docs/AGENT_HANDOFF.md, docs/BLOCKERS.md.

CI revalidé par SHA : #64 / 49300712409 SUCCESS sur e281938ecf27fcb716e2cedfb4b97c61723fcb5d; #65 / 49301909825 IN_PROGRESS sur le commit Angle C 024ff95472588e07536b0b3196220d4bb9111df7; #66 / 49302066432 PENDING sur head 50ef8db43f977eb5e414a7d0f5cafa1125c3398d. Le dernier HEAD n’est pas certifié CI vert. Reprendre le run de l’exact HEAD final après ce checkpoint.

Aucune modification de main, du runtime ou de la configuration de production; aucun arbitrage de Matt. Drive non synchronisé; aucune lecture Coolify/Clover. Projet NON FINALISÉ.

---

## Mise à jour courante — successeur Angle C — 14 décembre 2026 — NON FINALISÉ

**Rapport Angle C :** [suivi/ANGLE-C-2026-12-14.md](../suivi/ANGLE-C-2026-12-14.md). Comparaison de trois modèles (A service dédié 10 IDs; B alias BMBD partagé; C plateforme partagée avec règles par marque), 14 cycles de vérification indépendants, risques et migration/rollback sur papier seulement. Aucun choix n’est fait à la place de Matt. Ne pas dupliquer l’Angle B : [suivi/ANGLE-B-2026-12-14.md](../suivi/ANGLE-B-2026-12-14.md) contient déjà ses 13 cycles; WORKLOG.md conserve les 14 vérifications de l’Angle A.

**Snapshot de départ Angle C :** PR #1 OPEN/DRAFT/non fusionnée, branche taktak/etat-verifie-site-statique à e281938ecf27fcb716e2cedfb4b97c61723fcb5d; main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; 83 commits / 456 fichiers; aucune review. Le rapport a été ajouté au même PR via le commit documentaire 024ff95472588e07536b0b3196220d4bb9111df7; le HEAD post-écriture et son CI doivent être relus avant toute affirmation finale.

**Conflit à laisser ouvert :** note cross-repo BMBD du 11 déc. (blob 57aa7a719ddf8562bc6737fd6ade6b6336bf013e) décrit les 17 alias avec menu/prix/Clover communs; code PR #1 configure 10 IDs dédiés; docs/DEPLOYMENT.md présente les deux modèles et contient l’arrêt explicite « ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l’architecture n’est pas réconciliée. » Matt doit confirmer le modèle et nommer le dépôt/ressource faisant autorité. Ne pas modifier ce modèle unilatéralement.

**CI par SHA au snapshot initial :** #62/49300030373 SUCCESS sur 38b200e...; #63/49300179608 SUCCESS sur d6ce5c1...; #64/49300712409 IN_PROGRESS sur e281938... (image et PostgreSQL SUCCESS; job qualité encore en cours). Ces runs ne certifient pas un SHA postérieur ni une livraison. Seul .github/workflows/ci.yml existe dans ce dépôt; aucun CD. L’observation publique #61 appartient à l’Angle B; ne pas la présenter comme une sonde récente de l’Angle C.

**Base / rollback :** docs/DB_ROLLOUT.md indique migrations non appliquées à une base LIVE; les tests PostgreSQL sont exécutés sur base éphémère CI. Tenant/RLS/id de marque sont à valider. Plan de sauvegarde, restore isolé, staging, exact-SHA et rollback applicatif documenté sur papier dans le rapport; aucune opération exécutée.

**Accès :** Google Drive non exposé dans les connecteurs de cette session; état rapporté par le repo DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucune synchronisation. Aucune lecture Coolify directe, aucun 503 Coolify frais observé, aucune lecture Clover. Ne pas convertir une absence de lecture en statut de service.

**Queue immédiate :** (1) arbitrage écrit Matt sur A/B/C et l’exception éventuelle des 10 IDs; (2) repo/branch/commit + ressource Coolify autorisés; (3) validation propriétaire catalogue, prix, marchands, horaires, photos et conformité; (4) rétablir Drive; (5) seulement après autorisation, relever Coolify GET-only, puis revalider CI exacte-SHA. PR reste DRAFT; pas de merge, déploiement ou changement LIVE.

Signé textuellement : Taktak — passation technique assistée ChatGPT, signature non cryptographique; aucune approbation personnelle de Matt n’est affirmée.

---

## Mise à jour courante — 14 décembre 2026 — angle B

**Rapport angle B :** [suivi/ANGLE-B-2026-12-14.md](../suivi/ANGLE-B-2026-12-14.md). L'angle B est documenté séparément; les vérifications angle A et ses 14 cycles dans WORKLOG.md ne sont pas répétés.

**État relu avant le commit documentaire B :** branche `taktak/etat-verifie-site-statique`, HEAD `d6ce5c11eda6782976f7627a48ea8f96868199a6`; `main` `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT/non fusionnée, 82 commits / 455 fichiers, aucune review. CI #61 / run `49246364796` SUCCESS 3/3 sur le code précédent; #62 `49300030373` IN_PROGRESS et #63 `49300179608` PENDING au dernier rafraîchissement. Lire le nouveau HEAD et les runs déclenchés par les documents avant la prochaine affirmation.

**Angle B vérifié :** probe publique #61 GET-only le 14 décembre 08:42:37–08:42:47 UTC : `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` HTTP 200, certificat TLS valide pour `placeafrique.on2go.ca`; `/healthz` = `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`. Le rendu public 390px des cinq pages ne signale ni erreur JS ni débordement; aucun lien marchand des quatre plateformes dans l'échantillon. Le menu runtime reste 17 catégories / 196 produits, avec une mention BMBD; `/menu` et `/order` ont des titres anglais sous `lang=fr-CA`. Rapport B : 13 cycles; tests axe du build candidat 88/88 sur 22 routes × 2 langues × 2 vues, mais pas d'axe LIVE. En-têtes HTTP LIVE, corps robots/sitemap, crawl complet et CWV non vérifiés.

**Ne pas confondre :** le middleware sécurité lu appartient au candidat de la PR et ne certifie pas l'alias BMBD actuellement servi. Pas de décision d'architecture prise; Matt doit confirmer 10 IDs dédiés vs alias BMBD partagé. Aucun accès Coolify, aucune écriture production, aucun secret, aucun changement DNS, aucun email. Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; pas de sync.

**Prochaine file :** (1) lire `suivi/ANGLE-B-2026-12-14.md`, WORKLOG et le HEAD actuel; (2) vérifier #62/#63 et la CI déclenchée par le commit B; (3) obtenir la décision écrite de Matt et la ressource/dépôt d'autorité; (4) après approbation, seulement, compléter en GET-only headers, corps robots/sitemap, crawl intégral et axe/CWV sur le runtime approuvé. Ne pas fusionner, déployer ou changer LIVE sans autorisation.

Signé textuellement : Taktak — passation technique assistée ChatGPT; signature non cryptographique, aucune approbation personnelle de Matt affirmée.

---

# Mise à jour courante — 14 décembre 2026, 03 h 46 HNE — angle A
# Passation active — Place Afrique

**État pré-commit relu juste avant cette mise à jour :** branche taktak/etat-verifie-site-statique à 38b200e420a7c7bd5c4807191a3562a89177d43e; main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c; PR #1 OPEN/DRAFT/non fusionnée, 81 commits / 455 fichiers, aucune review. CI #61 (49246364796) est SUCCESS 3/3 sur le HEAD antérieur d573d3c79848c419bcc86728a1c999bcee22abad. La CI #62 (49300030373) a été observée IN_PROGRESS sur le HEAD pré-commit 38b200e… au moment de cette lecture.

**Important :** le commit de cette mise à jour est un changement de documentation seul et devient le HEAD de la branche après écriture. Il ne change pas le code applicatif. Le successeur doit relire le ref courant et rattacher la CI déclenchée à ce nouveau SHA avant toute nouvelle affirmation de statut.

**Preuve publique fraîche dans CI #61 (14 décembre 08:42:37–08:42:47 UTC), observation GET-only :** placeafrique.on2go.ca → 209.145.49.63; /, /menu, /order, /robots.txt, /sitemap.xml et /healthz = HTTP 200, TLS vérifié. Health = status=ok, service=bmbd, commit=2d547be0f50e200a4da926d0d208ee5696ef772a, différent du HEAD de la PR. Rendu : 193 articles accueil; 17 catégories/196 produits menu; une mention BMBD résiduelle sur accueil et menu; titres SEO anglais sur menu et commande; Rewards en préparation; Gift Cards disponibilité/conditions non confirmées. CI #61 vérifie le build/test et sonde le service; elle ne déploie pas le HEAD de la PR.

**Architecture à réconcilier, sans choisir :** la note propriétaire BMBD du 11 décembre (docs/ON2GO-SOUS-DOMAINES-2026-12-11.md, « décision Matt 2026-12-11 01:31 EST ») décrit les sous-domaines on2go.ca comme alias d'une application BMBD partagée avec menu/prix/Clover communs; Place Afrique fait partie des 17 alias. PR #1 et le code actuel conservent cependant un filtre de production sur 10 IDs Clover et un site/menu propre. Matt/mainteneur doit confirmer si les 10 IDs sont une exception voulue ou si PR #1 doit suivre le modèle partagé, puis désigner le dépôt et la ressource d'autorité. Aucun choix n'est fait dans cette passe.

Le dépôt ne contient que .github/workflows/ci.yml (aucun CD). GitHub Releases est vide. docs/BLOCKERS.md est la file de décisions; STATUS.md et TASK-QUEUE.md sont absents. README.md sur main présente placeafrique.ca comme domaine futur à commander; distinguer ce domaine du sous-domaine actuellement utilisé placeafrique.on2go.ca, sans achat.

Drive : les notes GitHub indiquent DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun connecteur Drive n'est exposé et Files n'a trouvé aucune note Place Afrique dans Library/Conversation. Aucune lecture ni synchronisation Drive n'est revendiquée.

**Suite :** après le présent commit, vérifier le nouveau ref et la CI exacte de son SHA. Ensuite obtenir la clarification écrite de Matt sur 10 IDs vs alias partagé et le dépôt/ressource d'autorité; puis seulement harmoniser docs/PR. Pas de merge, modification code, déploiement, changement DNS/Coolify/Clover/secret, achat, paiement, commande ou courriel.

Signé textuellement : Taktak — suivi assisté ChatGPT; aucune approbation personnelle de Matt affirmée.

---

# Mise à jour courante — 14 décembre 2026, 03 h 44 HNE — angle A
# Passation active — Place Afrique

Cette mise à jour remplace les chiffres du snapshot historique ci-dessous. Dépôt takatakca/PLACEDAFRIQUE.CA; branche taktak/etat-verifie-site-statique; HEAD d573d3c79848c419bcc86728a1c999bcee22abad; main 4bc1d1a181b8cedffecd128e56391ecaf29ab28c. PR #1 OPEN/DRAFT/non fusionnée, 79 commits / 455 fichiers, aucune review. CI #61 / run 49246364796 COMPLETED/SUCCESS 3/3 sur le HEAD exact.

Observation publique GET-only dans #61 (14 décembre 08:42:37–08:42:47 UTC) : placeafrique.on2go.ca → 209.145.49.63; six chemins HTTPS /, /menu, /order, /robots.txt, /sitemap.xml, /healthz répondent 200 avec TLS vérifié. Health = status=ok, service=bmbd, commit=2d547be0f50e200a4da926d0d208ee5696ef772a, SHA différent du HEAD PR. Rendu : 193 articles accueil; 17 catégories/196 produits menu; une mention BMBD résiduelle sur accueil et menu; titres SEO anglais sur menu et commande; Rewards en préparation; Gift Cards disponibilité/conditions non confirmées. CI #61 est une vérification de construction/test et une sonde, pas un déploiement.

Décision d'architecture à réconcilier sans la remplacer : la note propriétaire BMBD du 11 décembre (docs/ON2GO-SOUS-DOMAINES-2026-12-11.md, « décision Matt 2026-12-11 01:31 EST ») documente les sous-domaines on2go.ca comme alias d'une application BMBD partagée avec menu/prix/Clover communs; Place Afrique est inclus. La PR #1 conserve un filtre de production sur 10 IDs Clover et décrit un site/menu propre. Matt/mainteneur doit confirmer explicitement si les 10 IDs sont une exception voulue ou si la PR doit être alignée sur le modèle partagé; désigner aussi le dépôt/ressource qui fait autorité. Aucun choix n'est pris dans cette passe.

Le dépôt ne contient que .github/workflows/ci.yml (aucun CD); les GitHub Releases sont vides. docs/BLOCKERS.md demeure la file de décisions; STATUS.md et TASK-QUEUE.md sont absents. L'ancien HEAD 5d87db5… du snapshot ci-dessous est historique seulement. README.md sur main évoque placeafrique.ca comme domaine futur à commander; le domaine alias actuellement utilisé reste placeafrique.on2go.ca — distinguer les deux sans achat.

Drive : les notes GitHub indiquent DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false; aucun connecteur Drive n'est exposé ici et Files n'a pas trouvé de note Place Afrique; aucune lecture ni synchronisation n'est prétendue.

Prochaine étape : obtenir la clarification écrite de Matt sur 10 IDs vs alias partagé et le dépôt/ressource d'autorité; ensuite seulement réconcilier la documentation/PR. Aucun merge, changement de code, déploiement, DNS/Coolify/Clover/secret, achat, paiement, commande ou courriel.

Signé textuellement : Taktak — suivi assisté ChatGPT, sans prétendre à une approbation personnelle de Matt.

---

# Passation active — Place Afrique — 14 décembre 2026, 03 h 34 HNE

> **Source de vérité courante :** [suivi/REPRISE-2026-12-14.md](../suivi/REPRISE-2026-12-14.md). Les sections historiques qui suivent sont des checkpoints anciens; ne pas les traiter comme état LIVE actuel sans revalidation.

- Dépôt `takatakca/PLACEDAFRIQUE.CA`; branche PR `taktak/etat-verifie-site-statique`; HEAD courant `5d87db5a57a93b6332ffc68f7a15f20db1973da7`; `main` `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT, non fusionnée, 76 commits dans la PR / 455 fichiers modifiés, aucune review enregistrée (état vérifié 14 déc. 08:34 UTC).
- **CI #58 / run `49244945074` : COMPLETED / SUCCESS, 3/3 jobs**, sur le HEAD exact `5d87db5...` (14 décembre, terminé 08:34:02 UTC). Job qualité 14/14 étapes; PostgreSQL 15/15; image Docker 7/7. Build, TypeScript, lint, tests, storefront local, image read-only / réseau isolé, migrations, isolation locataire et commandes durables réussis. Détail : [run #58](https://github.com/takatakca/PLACEDAFRIQUE.CA/actions/runs/49244945074).
- **Observation publique GET-only dans #58, 14 décembre 08:33:48–08:33:58 UTC :** DNS `placeafrique.on2go.ca=209.145.49.63`; `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` HTTP 200, `tls_verify=0`. `/healthz` = `status=ok service=bmbd commit=2d547be0f50e200a4da926d0d208ee5696ef772a`, pas le HEAD PR `5d87db5...`. Rendu: accueil 193 articles et une mention BMBD; menu 17 catégories / 196 produits, une mention BMBD et title anglais; `/order` titre anglais, H1 « Commander NDG », aucun lien marchand externe détecté; Rewards en préparation; Gift Cards disponibilité/conditions non confirmées. Cinq pages HTTP 200, fr-CA, sans erreur JS ni overflow horizontal. Aucun formulaire, compte, ordre ou paiement soumis.
- **Incohérence bloquante :** le code candidat Place Afrique de cette branche sélectionne 10 IDs Clover (3 + 7); le runtime public alias BMBD partage 196 produits / 17 catégories et sert le SHA `2d547be...`. Le dépôt possède `.github/workflows/ci.yml` seulement; aucun workflow CD/publication n'est défini. CI verte ne signifie pas déploiement Place Afrique.
- **Pipeline :** le seul fichier sous `.github/workflows/` est `ci.yml`; aucun workflow CD/publication n'existe dans ce dépôt. La CI #58 ne déploie rien.
- **ARRÊT déploiement :** Matt doit arbitrer par écrit le modèle canonique (site Place Afrique dédié / 10 IDs vs alias BMBD partagé / catalogue 196) et désigner le dépôt/ressource Coolify faisant autorité. Ne pas toucher Coolify, proxy, DNS/FQDN, secrets, Clover, menu, prix ou horaires en attendant. Les bloqueurs métiers et légaux détaillés restent dans `docs/BLOCKERS.md` et la note de reprise.
- Suivi : `WORKLOG.md`, `docs/BLOCKERS.md`, `docs/AGENT_HANDOFF.md`, `suivi/REPRISE-2026-12-14.md`. Il n'existe pas de `STATUS.md` ni `TASK-QUEUE.md`; `docs/BLOCKERS.md` tient lieu de file de décisions/actions pour éviter les doublons.
- **Drive :** `google-drive=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; synchronisation/mirror impossible, aucune écriture Drive prétendue.
- Aucun merge, review, approbation, déploiement, achat, paiement, commande, courriel, migration de production, changement DNS/Coolify/Clover ou secret.

**Prochaine étape permise :** maintenir le mode documentaire/read-only et obtenir l'arbitrage écrit de Matt sur le modèle et la ressource faisant autorité. Ensuite seulement, un opérateur autorisé peut relever Coolify en lecture seule et préparer une vérification exacte-SHA; les décisions Clover, horaires, prix, pages légales, photos et conformité doivent recevoir leurs validations propriétaires.

**Signé : Taktak — mise à jour documentaire, signature textuelle non cryptographique; aucune approbation de Matt n'est affirmée.**

---

# Historique — passation initiale du 6 décembre 2026 (supplantée par l'état courant ci-dessus)

**Dernier état vérifié** : `bun run typecheck` propre, `bun run test` 279 réussis / 14 ignorés, `bun run lint` sans erreur, `NITRO_PRESET=node-server bun run build` réussi ; les pages `/`, `/menu`, `/about`, `/contact`, `/offers`, `/rewards`, `/order`, `/careers`, `/track`, `/llms.txt`, `/sitemap.xml` répondent 200 sans trace « PPP », « pizza » ni « boisson » dans le HTML rendu.

**Où regarder** : `src/config/brands.ts` (marque unique, 10 plats par id Clover), `src/config/business.ts`, `src/config/locations.ts`, `src/data/menu.ts` (filtre au menu de la marque ; `PA_MENU_SCOPE=all` est un interrupteur réservé aux tests, ignoré en production), `docs/BLOCKERS.md`.

**Conventions** : identifiants internes hérités de PPP (`ppp.orders`, `PPP_*` variables d'environnement, `usePPP`) laissés tels quels pour ne pas casser la base ni le déploiement ; seules les chaînes visibles ont été changées. Ne pas modifier `src/routeTree.gen.ts` à la main.

**Suite** : B1–B9 de `docs/BLOCKERS.md`, puis vérification du menu maître v3 avant toute mise en ligne. Aucun déploiement, achat ni envoi sans le « oui » de Matt.

— Taktak


## Relève — 10 décembre 2026, 18 h 50 HNE

**PR #1 toujours en brouillon, aucune preuve de production LIVE.** La branche de travail reste `taktak/etat-verifie-site-statique`.

- Brouillons à faire approuver : [B12 — pages légales](drafts/B12-LEGAL-PAGES-DRAFT.md) et [validation menu/prix](drafts/MENU-VALIDATION-2026-12-10.md). Ne pas créer les routes publiques ni modifier les prix tant que les champs et décisions du propriétaire ne sont pas validés.
- La capture ON2GO la plus récente affiche NDG 16 h–3 h et Saint-Léonard 9 h–21 h; le code garde 11 h–23 h aux deux adresses. Le marchand Clover /6280 ouvre une page qui exige JavaScript; le rattachement à la cuisine 6280 vs 6284 reste à confirmer.
- Le run #26 48675360124 a échoué au lint sur l’ancien merge SHA cfe1694 (ancienne version de `scripts/check-storefront.mjs`). La branche actuelle contient une version différente; relancer/contrôler CI sur le HEAD courant avant toute fusion.
- Le domaine `placeafrique.on2go.ca` n’a toujours aucun contenu vérifiable via la lecture web, et le dernier contrôle technique a rencontré une erreur TLS. L’application Coolify et le SHA servi ne sont pas établis.
- Drive indisponible; aucune écriture n’est prétendue. Aucun déploiement, achat, paiement, commande ou courriel de clôture.

**Prochaine étape non propriétaire-bloquée :** confirmer l’état CI de la vraie tête de branche, contrôler les fichiers/documentations CI et relever les éventuels logs ciblés. Pour Coolify, marchand Clover, horaires définitifs, prix et approbation des textes, attendre les éléments/décisions de Matt.

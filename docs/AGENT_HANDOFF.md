# Passation active — Place Afrique — 14 décembre 2026, 02 h 00 HNE

> **Source de vérité courante :** [suivi/REPRISE-2026-12-14.md](../suivi/REPRISE-2026-12-14.md). Les sections historiques qui suivent décrivent des checkpoints anciens et ne doivent pas être utilisées comme état LIVE actuel sans revalidation.

- Dépôt `takatakca/PLACEDAFRIQUE.CA`; branche PR `taktak/etat-verifie-site-statique`; HEAD `27ccb77cab1156ec20c2dd0a041009b0041ef62f`; `main` `4bc1d1a181b8cedffecd128e56391ecaf29ab28c`; PR #1 OPEN/DRAFT, 69 commits ahead / 0 behind, 454 fichiers, zéro review.
- CI #51 / `49023996906` : completed/success 3/3; 285 tests réussis / 14 ignorés. Run détaillé et preuve publique datée du 13 décembre dans la note de reprise.
- Dernière preuve alias : `placeafrique.on2go.ca` HTTP 200/TLS, health `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; accueil 193 articles, menu 17 catégories/196 produits, mention BMBD accueil et menu. Pas de lien marchand externe repéré dans /order; Rewards et Gift Cards incomplets.
- **Ne pas déployer ni modifier Coolify/DNS/FQDN :** ce dépôt configure un menu dédié de 10 IDs Clover, tandis que l'alias public sert le site BMBD partagé à 196 produits. `docs/DEPLOYMENT.md` contient une procédure historique de ressource dédiée et une note d'architecture ultérieure qui la contredit. Matt doit trancher le modèle et le dépôt/ressource faisant autorité.
- Le dépôt ne contient qu'un workflow CI, pas de CD. La CI verte n'a pas déployé la PR.
- Fichiers de suivi : `WORKLOG.md`, `docs/BLOCKERS.md`, `docs/AGENT_HANDOFF.md`, `suivi/REPRISE-2026-12-14.md`. Pas de `STATUS.md` ni `TASK-QUEUE.md`; les bloqueurs de `docs/BLOCKERS.md` tiennent lieu de file d'actions.
- Drive : `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucun miroir.
- Aucun merge/review/approval, déploiement, paiement, commande, achat, email, changement DNS/Coolify/Clover, migration ou secret.

**Prochaine étape permise :** obtenir l'arbitrage écrit de Matt; d'ici là, continuer seulement la validation documentaire/read-only et ne pas changer le code commercial. Voir la note de reprise pour la liste détaillée des actions.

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

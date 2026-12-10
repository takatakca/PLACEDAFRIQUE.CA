# Passation — Place Afrique (Taktak, 2026-12-06)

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

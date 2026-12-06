# Passation — Place Afrique (Taktak, 2026-12-06)

**Dernier état vérifié** : `bun run typecheck` propre, `bun run test` 279 réussis / 14 ignorés, `bun run lint` sans erreur, `NITRO_PRESET=node-server bun run build` réussi ; les pages `/`, `/menu`, `/about`, `/contact`, `/offers`, `/rewards`, `/order`, `/careers`, `/track`, `/llms.txt`, `/sitemap.xml` répondent 200 sans trace « PPP », « pizza » ni « boisson » dans le HTML rendu.

**Où regarder** : `src/config/brands.ts` (marque unique, 10 plats par id Clover), `src/config/business.ts`, `src/config/locations.ts`, `src/data/menu.ts` (filtre au menu de la marque ; `PA_MENU_SCOPE=all` est un interrupteur réservé aux tests, ignoré en production), `docs/BLOCKERS.md`.

**Conventions** : identifiants internes hérités de PPP (`ppp.orders`, `PPP_*` variables d'environnement, `usePPP`) laissés tels quels pour ne pas casser la base ni le déploiement ; seules les chaînes visibles ont été changées. Ne pas modifier `src/routeTree.gen.ts` à la main.

**Suite** : B1–B9 de `docs/BLOCKERS.md`, puis vérification du menu maître v3 avant toute mise en ligne. Aucun déploiement, achat ni envoi sans le « oui » de Matt.

— Taktak

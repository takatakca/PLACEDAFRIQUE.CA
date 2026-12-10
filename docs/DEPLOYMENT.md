# Déploiement — Place Afrique

Aucun déploiement n'a été fait. Il exige le « oui » de Matt par item (domaine, hébergement, variables, mise en ligne).

- Cible prévue : Coolify (Node.js 22, `NITRO_PRESET=node-server`, `bun install --frozen-lockfile`, `bun run build`, démarrage `node .output/server/index.mjs`).
- Base de données : PostgreSQL sur Coolify seulement (MongoDB interdit). Schéma et rôles : `docs/DB_ROLLOUT.md` et `db/`.
- Variables : voir `.env.example` (noms seulement ; ne jamais committer de valeurs). Clover : marchand, clé privée, secret de webhook, `CLOVER_ENV` de production ; `PUBLIC_SITE_URL=https://placeafrique.on2go.ca`.
- Mode LIVE seulement, jamais de mode test. Les paiements en ligne ne sont pas activés tant que Matt n'a pas dit oui.

— Taktak

## Vérification du site servi

Après le déploiement, ouvrir `https://placeafrique.on2go.ca/healthz`. La réponse attendue est HTTP 200 avec `service` égal à `place-afrique` et `commit` égal au SHA complet de l’artefact déployé. Le build accepte `SOURCE_COMMIT` ou le SHA Git disponible. Vérifier ensuite la page du menu, les dix plats et les deux emplacements. Les comptes et les paiements ont leurs propres dépendances.

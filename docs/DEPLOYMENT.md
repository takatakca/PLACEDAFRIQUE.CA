# Déploiement — Place Afrique

Aucun déploiement n'a été fait. Il exige le « oui » de Matt par item (domaine, hébergement, variables, mise en ligne).

- Cible prévue : Coolify (Node.js 22, `NITRO_PRESET=node-server`, `bun install --frozen-lockfile`, `bun run build`, démarrage `node .output/server/index.mjs`).
- Base de données : PostgreSQL sur Coolify seulement (MongoDB interdit). Schéma et rôles : `docs/DB_ROLLOUT.md` et `db/`.
- Variables : voir `.env.example` (noms seulement ; ne jamais committer de valeurs). Clover : marchand, clé privée, secret de webhook, `CLOVER_ENV` de production ; `PUBLIC_SITE_URL=https://placeafrique.ca` (orthographe du domaine à confirmer, voir `docs/BLOCKERS.md` B5).
- Mode LIVE seulement, jamais de mode test. Les paiements en ligne ne sont pas activés tant que Matt n'a pas dit oui.

— Taktak

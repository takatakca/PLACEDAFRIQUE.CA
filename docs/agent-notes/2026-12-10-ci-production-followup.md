# Place Afrique — suivi CI et production — 10 décembre 2026

## État confirmé
- PR #1 (brouillon) : https://github.com/takatakca/PLACEDAFRIQUE.CA/pull/1
- Branche : `taktak/etat-verifie-site-statique`.
- HEAD corrigé : `7f667370679c3013da17af1d461d0c0a6d2a24a9`.
- Run 48661512058 : terminé `success`. Typecheck, lint, tests, vérification navigateur mobile/desktop et PostgreSQL/tenant isolation tous réussis. Résultat tests : 280 passés, 14 ignorés.
- Run 48673585626 : job typecheck/lint/tests/build échoué au contrôle navigateur checkout; typecheck, lint et tests passaient (33 fichiers, 280 tests, 14 ignorés); mobile pages passaient avant l'assertion checkout.

## Cause et correction
Le test `scripts/check-storefront.mjs` vérifiait le texte d'indisponibilité alors que le checkout affichait encore `Checking online ordering…`. Le test n'attendait que la visibilité du rôle `status`, pas la résolution de l'état asynchrone. Correction minimale : attendre explicitement le texte de repli « Online ordering is unavailable » / « La commande en ligne est indisponible » ou le message d'incertitude avant de vérifier le lien téléphonique et le contenu du panier. Commit : `7f667370679c3013da17af1d461d0c0a6d2a24a9`.

## Vérification post-correctif
- Run 48673967734 déclenché sur le nouveau HEAD; état `pending` au dernier contrôle. Ne pas déclarer la CI verte avant sa conclusion `success`.
- DNS/HTTP depuis l'environnement de travail : résolution DNS de `placeafrique.on2go.ca` échoue (`Could not resolve host`). Les six routes `/`, `/menu`, `/order`, `/robots.txt`, `/sitemap.xml`, `/healthz` ne sont donc pas certifiées LIVE.
- Aucun accès vérifié à l'application Coolify, aucun redéploiement. Pas de fusion de PR, pas de modification Clover/prix/horaires, aucun achat ni paiement.
- Le courriel « TERMINÉ — Place Afrique » ne doit être envoyé qu'après CI verte sur le HEAD retenu et HTTP 200 + healthz SHA exact en production.

## Suite
1. Reprendre run 48673967734 jusqu'à conclusion et lire les logs en cas d'échec.
2. Corriger uniquement sur la branche existante si un nouvel échec est confirmé.
3. Accéder à Coolify avec les droits du propriétaire, identifier l'application et sa révision, déployer le SHA validé sans secrets dans les notes.
4. Vérifier six routes HTTP 200 et `/healthz` service `place-afrique` + commit exact.
5. Compléter les décisions commerciales en attente de Matt; envoyer le courriel de fin seulement si les critères CI + LIVE sont satisfaits.

# Déploiement de Place Afrique

Le domaine officiel est `https://placeafrique.on2go.ca`. Le dépôt fournit une image Node.js 22 pour Coolify. L’état de la production doit être vérifié sur ce domaine à chaque livraison.

## Construire et vérifier l’image

Depuis la racine d’une copie propre de la révision retenue, utiliser Docker avec BuildKit. En cas de modifications locales, les enregistrer dans la révision à livrer avant de construire l’image.

```sh
set -eu
test -z "$(git status --porcelain)"
sha="$(git rev-parse HEAD)"
docker build --build-arg SOURCE_COMMIT="$sha" -t "place-afrique:$sha" .
docker run --rm --network=none --read-only "place-afrique:$sha" node scripts/check-container.mjs "$sha"
```

La construction installe Bun 1.4.5 et les dépendances de `bun.lock`, puis génère le serveur Nitro avec `NITRO_PRESET=node-server`. Le SHA complet est obligatoire dès la compilation. L’image finale utilise le compte non privilégié `node`. Elle démarre avec `node .output/server/index.mjs`. La commande `npm start` est aussi disponible depuis un dépôt déjà construit.

Le contrôle de démarrage s’exécute pendant la construction dans l’image finale, sans réseau externe. Il démarre le serveur sur l’interface locale, sans lui transmettre de secrets, de connexion PostgreSQL ni de SHA de secours. Il vérifie l’identité et la révision compilée dans `/healthz`, le plan du site, `robots.txt`, le rendu et les URL canoniques des pages d’accueil, de menu et de commande, ainsi que le logo. Un échec interrompt la construction. La seconde commande répète le contrôle en lecture seule.

## Configurer la ressource Coolify

1. Dans [Coolify](https://coolify.takatak.ca/), identifier la ressource dédiée à `placeafrique.on2go.ca`. Relever le dépôt, la branche, la révision, le port et l’état actuels avant toute modification. Conserver la dernière révision fonctionnelle pour le retour arrière. Les ressources de l’annuaire ON2GO et de Food Hub sont distinctes.
2. Vérifier que le dépôt est `takatakca/PLACEDAFRIQUE.CA` et que la branche sélectionnée contient le SHA retenu et le fichier `Dockerfile`. Choisir la racine du dépôt comme contexte de construction. Rendre `SOURCE_COMMIT` disponible pendant la construction. Le Dockerfile gère ses propres arguments.
3. Diriger le domaine HTTPS vers le port interne `3000`. Nitro écoute sur `0.0.0.0`. Le contrôle de santé Docker interroge uniquement `/healthz` et vérifie le service et la révision toutes les 30 secondes. Si Coolify impose un contrôle HTTP séparé, utiliser `GET /healthz` sur ce même port.
4. Garder les identifiants et secrets dans les variables d’exécution de la ressource. Le fichier `.env.example` répertorie les noms. L’image définit déjà `PUBLIC_SITE_URL=https://placeafrique.on2go.ca`. Vérifier les autorisations de Matt avant tout changement de domaine, d’hébergement ou de configuration et avant la mise en ligne.

PostgreSQL sur Coolify est la base retenue. Voir [la procédure de mise en service](DB_ROLLOUT.md) pour le schéma et les rôles. La présence de `DATABASE_URL` peut démarrer le traitement des commandes et la surveillance des paiements. Ne fournir aucun accès marchand pendant les tests de démarrage. L’activation des paiements Clover en production reste soumise à la confirmation du marchand et à l’accord de Matt.

## Vérifier la production

Après livraison, comparer le SHA complet du déploiement Coolify à la propriété `commit` de [la réponse de santé](https://placeafrique.on2go.ca/healthz). Attendre HTTP 200, `status=ok` et `service=place-afrique`. Vérifier en HTTPS les chemins `/`, `/menu`, `/order`, `/robots.txt` et `/sitemap.xml`, les dix plats, les deux adresses, le rendu mobile et les liens. Les comptes et les commandes nécessitent des contrôles fonctionnels distincts.

En cas de 503 ou de révision incorrecte, vérifier la cible du proxy, le port, le résultat du contrôle de santé et les journaux de démarrage de cette ressource. Si une livraison dégrade le service, rétablir la dernière révision fonctionnelle confirmée et reprendre les vérifications publiques.

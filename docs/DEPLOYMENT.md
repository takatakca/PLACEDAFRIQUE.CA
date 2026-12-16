> **ARRÊT — procédure conditionnelle, non autorisée à exécuter tant que l'architecture n'est pas réconciliée.** Le code de cette branche filtre le menu aux 10 IDs de Place Afrique et ce dépôt ne contient qu'un workflow CI, tandis que le runner public du 13 décembre observe un alias `service=bmbd` avec 196 produits. La note d'architecture alias partagée mentionnée plus bas contredit la ressource dédiée décrite dans les étapes suivantes. Matt doit décider quel dépôt et quelle ressource Coolify font autorité avant toute création/modification, publication, changement de DNS/FQDN/proxy/secret ou déploiement. Ne pas utiliser `service=place-afrique` comme critère d'échec si le modèle approuvé est l'alias BMBD partagé.

Dernière observation publique disponible (13 décembre 2026, CI #51) : `placeafrique.on2go.ca` GET six routes HTTP 200/TLS validé; `/healthz` = `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`; menu 17 catégories/196 produits. Ce n'est pas une preuve que le candidat de cette PR est déployé.

---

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

### Tester le démarrage et le port du conteneur

Dans la CI, la tâche Docker lance aussi l’image avec sa commande par défaut et son système de fichiers en lecture seule. Elle vérifie le SHA de l’étiquette OCI et attend au plus 90 secondes que Docker déclare le conteneur sain. Un second conteneur interroge le port 3000 sur un réseau interne, sans publier de port sur l’hôte. Il vérifie le service, le SHA et les six chemins du site. Ce test ne couvre ni le certificat ni la configuration du proxy public.

Sans configuration de paiement en production et sans clé de protection des reçus, la caisse affiche les articles et le numéro du restaurant. Elle ne demande aucune coordonnée. Le test de la boutique ouvre ce parcours avec un article dans le panier, sans envoyer de commande. La présence des paramètres est une condition préalable. Elle ne garantit pas que le marchand et le point de retrait correspondent.

## Configurer la ressource Coolify

1. Dans [Coolify](https://coolify.takatak.ca/), identifier la ressource dédiée à `placeafrique.on2go.ca`. Relever le dépôt, la branche, la révision, le port et l’état actuels avant toute modification. Conserver la dernière révision fonctionnelle pour le retour arrière. Les ressources de l’annuaire ON2GO et de Food Hub sont distinctes.
2. Vérifier que le dépôt est `takatakca/PLACEDAFRIQUE.CA` et que la branche sélectionnée contient le SHA retenu et le fichier `Dockerfile`. Choisir la racine du dépôt comme contexte de construction. Rendre `SOURCE_COMMIT` disponible pendant la construction. Le Dockerfile gère ses propres arguments.
3. Diriger le domaine HTTPS vers le port interne `3000`. Nitro écoute sur `0.0.0.0`. Le contrôle de santé Docker interroge uniquement `/healthz` et vérifie le service et la révision toutes les 30 secondes. Si Coolify impose un contrôle HTTP séparé, utiliser `GET /healthz` sur ce même port.
4. Garder les identifiants et secrets dans les variables d’exécution de la ressource. Le fichier `.env.example` répertorie les noms. L’image définit déjà `PUBLIC_SITE_URL=https://placeafrique.on2go.ca`. Vérifier les autorisations de Matt avant tout changement de domaine, d’hébergement ou de configuration et avant la mise en ligne.

PostgreSQL sur Coolify est la base retenue. Voir [la procédure de mise en service](DB_ROLLOUT.md) pour le schéma et les rôles. La présence de `DATABASE_URL` peut démarrer le traitement des commandes et la surveillance des paiements. Ne fournir aucun accès marchand pendant les tests de démarrage. L’activation des paiements Clover en production reste soumise à la confirmation du marchand et à l’accord de Matt.

## Vérifier la production

Après livraison, comparer le SHA complet du déploiement Coolify à la propriété `commit` de [la réponse de santé](https://placeafrique.on2go.ca/healthz). Attendre HTTP 200, `status=ok` et `service=place-afrique`. Vérifier en HTTPS les chemins `/`, `/menu`, `/order`, `/robots.txt` et `/sitemap.xml`, les dix plats, les deux adresses, le rendu mobile et les liens. Les comptes et les commandes nécessitent des contrôles fonctionnels distincts.

**Sonde LIVE en lecture seule.** `node scripts/verify-live.mjs --commit <sha>` (ou `bun run verify:live -- --commit <sha>`) automatise la partie publique de cette vérification : `/healthz` (`service=place-afrique`, SHA identique), 12 pages en HTTP 200, domaine officiel dans les liens canoniques, `robots.txt` et `sitemap.xml`, dix plats au menu, téléphone 450-999-4999, les deux adresses, et aucun texte BMBD, PPP, pizza, poutine ou franchise. Elle n'envoie que des requêtes GET (aucun compte, formulaire, panier, commande ni paiement) et ne désactive jamais la vérification TLS. Code de sortie 0 = tout est conforme, 1 = au moins un échec, 2 = erreur d'usage. Derrière un proxy HTTPS (bac à sable, exécuteur CI), ajouter `NODE_USE_ENV_PROXY=1` avec Node 22 ou plus récent. Elle ne remplace ni les contrôles fonctionnels ci-dessus ni la décision d'architecture : elle dit seulement si l'adresse publique sert bien cette version. L'intégration continue la lance contre le serveur construit (`scripts/check-storefront.mjs`) et ses règles sont testées dans `scripts/verify-live.test.mjs`.

En cas d’échec TLS, vérifier en premier le certificat présenté avec le nom de serveur `placeafrique.on2go.ca`, sa période de validité, les noms couverts et la chaîne de confiance. Relever dans Coolify les domaines de la ressource et le résultat du renouvellement du certificat au niveau du proxy. Une erreur TLS ne donne pas de code HTTP de l’application. Refaire les contrôles avec la validation du certificat activée.

En cas de 503 ou de révision incorrecte, vérifier la cible du proxy, le port, le résultat du contrôle de santé et les journaux de démarrage de cette ressource. Si une livraison dégrade le service, rétablir la dernière révision fonctionnelle confirmée et reprendre les vérifications publiques.


## Note d'architecture propriétaire — 11 décembre 2026 (à lire avant les étapes ci-dessus)

Une note propriétaire BMBD plus récente et datée (`takatakca/BMBD.CA/docs/ON2GO-SOUS-DOMAINES-2026-12-11.md`, décision Matt 01:31 EST) décrit `placeafrique.on2go.ca` comme un alias dans les 17 FQDN de l'application Coolify BMBD partagée, avec les mêmes menu/prix/Clover et un branding par alias. Cela contredit les étapes ci-dessus qui demandent une ressource Place Afrique dédiée et `service=place-afrique`.

**Ne pas créer de ressource, changer le proxy, le DNS, les FQDN ou les secrets sur la base de ce guide sans réconciliation propriétaire.** Pour le modèle alias partagé, `service=bmbd` peut être le service attendu; la preuve de livraison doit comparer le SHA partagé effectivement déployé et contrôler les résidus de marque propres à l'alias. Le corps de PR Place Afrique #1 (menu dix plats) est aussi en conflit avec la décision BMBD de menu partagé : Matt doit choisir explicitement la portée canonique avant validation du menu.

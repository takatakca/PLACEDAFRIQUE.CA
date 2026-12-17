# Analyse d'un concurrent direct — Kanepicerie (2026-12-09)

Choisi par Taktak (aucun concurrent nommé par Matt) : **Kanepicerie**, cuisine africaine/antillaise/jamaïcaine à emporter à Montréal (samoussas, assiettes grillées). Même créneau que Place Afrique (samoussas, pâtés, assiettes de brochettes).

**Vérifié en direct le 2026-12-09** (page Uber Eats de la succursale LaSalle, 1505 av. Dollard, et fiche RestoMontréal). Je n'ai pas trouvé de site propre de Kanepicerie : l'analyse porte donc sur sa présence de commande publique, pas sur un site maison.

| Constat vérifié | Détail |
|---|---|
| Commande | Uber Eats seulement (pas de commande directe trouvée) ; la page affiche « livraison indisponible » pour l'adresse testée, ramassage possible. |
| Note | 4,6 (800+ avis) sur Uber Eats LaSalle ; ~3,3 sur Google (100+ avis) selon RestoMontréal. |
| Heures | 12 h–20 h 30 (LaSalle) ; 11 h–21 h (Pointe-Saint-Charles). Place Afrique : 11 h–23 h, plus tard. |
| Menu | Sections viandes braisées, plats, mets divers, breuvages maison, salades, beignets ; mentions « Halal » sur beaucoup d'articles. |
| Samoussas | 5 pour 12,50 $, 12 avec sauce épicée pour 26 $. |
| Fiches d'articles | Noms bilingues, **sans description ni photo d'article**, une seule image de magasin répétée. |
| Programme | Aucun programme de fidélité, commande groupée ni commande planifiée mentionné sur la page. |

## Ce qu'ils offrent que nous n'avons pas (confirmé)
- Mention **Halal** sur les plats. *Nous ne pouvons pas l'afficher* : statut halal de Place Afrique non confirmé → décision de Matt (B10).
- Présence sur Uber Eats (marché de découverte). Hors périmètre : aucun envoi/inscription externe sans « oui » de Matt.
- Breuvages maison (bissap, gingembre) : à Place Afrique seul le Ginger Ale est au menu actuel.

## Où Place Afrique est déjà devant (dans le code, vérifié par build et tests)
Commande directe sur son site avec Clover (sans commission de plateforme), photos réelles Clover pour les 10 plats, noms bilingues FR/EN/ES, recherche (texte et voix), suivi de commande, cartes-cadeaux, page offres, programme rewards (règles à fournir), heures étendues jusqu'à 23 h, deux adresses, téléphone unique 450-999-4999.

## Ajouts utiles (faits dans le code, sans décision de Matt)
Aucun nouveau code utile n'était possible sans données non confirmées : les avantages concurrentiels réels (descriptions, allergènes, halal, breuvages) dépendent d'informations que Matt doit fournir. Rien n'a été inventé.

## Ajouts proposés quand Matt fournit les données
1. Descriptions bilingues et allergènes de chaque plat (le concurrent n'en a aucune).
2. Étiquette Halal si confirmée.
3. Breuvages maison réels (bissap, gingembre) avec photos.
4. Offre de lancement et règles rewards propres à Place Afrique.
5. Avis Google vérifiés (liens `null` pour l'instant).

— Taktak

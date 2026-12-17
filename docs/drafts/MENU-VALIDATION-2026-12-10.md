# Place Afrique — fiche de validation du menu et des prix

> **FEUILLE DE TRAVAIL — NON APPROUVÉE — NE PAS UTILISER POUR CHANGER LES PRIX OU COMMANDER — 10 décembre 2026**
>
> Cette fiche rassemble les chiffres de rapprochement enregistrés dans la dernière relève de la PR #1 et les met en regard des identifiants présents dans la branche. Elle n’est pas une nouvelle extraction API Clover ni une confirmation directe du fichier maître privé v3. Toute différence doit être tranchée par Matt avant modification de prix, de lien de commande ou de production.

## 1. Références et limites de la vérification

- Branche de travail : `taktak/etat-verifie-site-statique`; PR #1 : [brouillon ouvert](https://github.com/takatakca/PLACEDAFRIQUE.CA/pull/1).
- Identifiants / ordre des plats : [src/config/brands.ts](../src/config/brands.ts).
- Associations produit du site vers Clover : [src/config/clover-item-map.ts](../src/config/clover-item-map.ts).
- Inventaire de référence présent dans le dépôt : [src/data/clover/inventory.snapshot.json](../src/data/clover/inventory.snapshot.json), snapshot API daté du 29 octobre 2026.
- Catalogue rendu : [src/data/catalog.generated.ts](../src/data/catalog.generated.ts).
- L’item et les dix prix de base sont indiqués dans la relève du 10 décembre et le commentaire de PR; ce rapprochement est une preuve consignée dans GitHub, pas une relecture indépendante du catalogue maître v3 complet dans cette session.
- Drive est désactivé sur ce plan et le catalogue maître privé complet ne peut pas être relu ici. Les calculs des prix de canal et les règles de lots ne sont donc pas certifiés.
- Fiche publique comparée : [Place Afrique sur ON2GO](https://on2go.ca/restaurants/place-afrique/). La fiche présente un instantané public; son prix « comptoir » ne suffit pas à établir le prix officiel de caisse ou de Clover.

## 2. Tableau de rapprochement consigné

Montants en CAD. Écart = prix public ON2GO moins le prix de base v3/Clover rapporté dans la relève.

| Plat | Identifiant Clover | Base v3/Clover rapportée | Prix comptoir ON2GO relevé | Écart ON2GO – base |
|---|---|---:|---:|---:|
| Deux samoussas | `RGHG7YHPHPY1A` | 4,50 $ | 5,00 $ | +0,50 $ |
| Pâté jamaïcain | `0WJWVRF0E30HY` | 3,50 $ | 3,50 $ | 0,00 $ |
| Empanadas | `GRY1026TH1T6M` | 4,50 $ | 4,50 $ | 0,00 $ |
| Trio nº 12 | `H5QAG8XDM7KC0` | 39,99 $ | 39,99 $ | 0,00 $ |
| Assiette souvlaki poulet | `D74FME072WNFE` | 16,99 $ | 15,99 $ | −1,00 $ |
| Assiette souvlaki porc | `93A61ZY15KTWY` | 16,99 $ | 15,99 $ | −1,00 $ |
| Pilon de poulet | `DMC178ED7GTPC` | 3,50 $ | 3,33 $ | −0,17 $ |
| Salade de chou | `YR956YC5NHQQG` | 1,50 $ | 2,71 $ | +1,21 $ |
| Frites maison | `N27C2RAXVV4Y8` | 4,49 $ | 4,49 $ | 0,00 $ |
| Ginger Ale | `Z98BT09DS5GRT` | 3,00 $ | 3,00 $ | 0,00 $ |

**Résultat de la comparaison consignée :** 10 identifiants, 10 prix de base indiqués comme concordants entre le catalogue v3 et Clover; 5 écarts entre ces prix de base et le prix « comptoir » de la fiche ON2GO (samoussas, deux assiettes souvlaki, pilon, salade de chou). Ne pas modifier automatiquement les prix pour « faire correspondre » les sources.

## 3. Contrôles supplémentaires à effectuer

| Contrôle | État | Décision / preuve requise |
|---|---|---|
| Catalogue maître v3 complet et version datée | **À relire** | Joindre/exporter la source maître autorisée; vérifier les dix produits, les variantes et les règles de prix |
| Snapshot Clover par identifiant | **Partiellement documenté** | Rafraîchir via accès marchand autorisé; confirmer nom exact, prix, disponibilité et groupes d’options |
| Prix comptoir | **ÉCARTS À TRANCHER** | Matt confirme quel prix s’applique aux cinq produits divergents |
| Cueillette directe | **À confirmer** | Confirmer le prix de canal et la succursale de traitement |
| Livraison directe | **À confirmer** | Rapprocher la règle maître éventuelle de ×1,20, frais et taxes; ne pas calculer sans validation |
| DoorDash ramassage | **À confirmer** | Rapprocher la règle maître éventuelle de ×1,15, frais de plateforme et disponibilité; ne pas publier sans validation |
| Uber Eats / livraison plateformes | **À confirmer** | Prix et menu par magasin; ne pas inférer à partir de la fiche agrégée |
| Modificateurs / suppléments | **À confirmer** | Comparer chaque groupe, prix delta, minimum/maximum et possibilité de combinaison |
| Disponibilité / épuisement | **À confirmer** | Confirmer statut par succursale et synchronisation avec Clover |
| Descriptions / ingrédients / allergènes | **Données propriétaires requises** | Fiches validées par le responsable alimentaire; ne pas extrapoler des noms d’articles |
| Statut halal | **NON CONFIRMÉ** | Aucune mention halal avant attestation explicite |
| Photos souvlaki poulet / porc | **À revoir** | La relève signale une présentation visuelle proche; faire confirmer que chaque image correspond au bon plat |

## 4. Rattachement du marchand et des cuisines

- Site : NDG, 6280 avenue Somerled, H3X 2B6; Saint-Léonard, 5839 rue Jean-Talon E, H1S 1M4.
- Le lien public Clover consulté dans les notes est [Clover Online Ordering /6280](https://www.clover.com/online-ordering/6280). La relève rapporte que la page Clover affiche 6284 avenue Somerled et « On2GO.ca », alors que la cuisine Place Afrique du site est enregistrée au 6280.
- Les notes Food Hub indiquent que le générateur de l’annuaire regroupe NDG_MAIN (6280) et NDG_6284 (6284) sous une fiche publique agrégée. Une fiche de répertoire ne permet donc pas à elle seule d’établir la destination du ticket de cuisine.
- Avant d’activer un lien, le propriétaire doit confirmer le marchand Clover, le point de retrait, l’identifiant de cuisine et la destination d’impression. Ne jamais rediriger automatiquement Place Afrique vers un marchand partagé qui pourrait contenir d’autres marques.
- Saint-Léonard : aucune commande Clover en ligne n’est confirmée par les notes présentes; le parcours doit rester en appel/itinéraire tant qu’un marchand et son menu ne sont pas autorisés et testés.

## 5. Horaires et succursales — conflit à résoudre

Le code de la branche affiche 11 h–23 h aux deux cuisines. La page ON2GO actuellement consultable et datée « Date des données · 10 décembre 2026 » affiche NDG **16 h–3 h** et Saint-Léonard **9 h–21 h**. C’est la capture publique la plus récente récupérée dans cette reprise; les autres heures relevées plus tôt (NDG 16 h 30–3 h 15 et Saint-Léonard 9 h–23 h) doivent être traitées comme des captures antérieures et non comme les valeurs publiques courantes. La fiche indique elle-même que les horaires sont un instantané à confirmer auprès du restaurant : [fiche ON2GO](https://on2go.ca/restaurants/place-afrique/). Elle précise également que la fiche agrège les deux cuisines et relie la commande NDG à Clover; le lien mène à une application nécessitant JavaScript, dont le contenu marchand n’a pas pu être validé dans la lecture web.

**Décision requise :** Matt confirme les heures propres à chaque cuisine et autorise la correction du site ou de la fiche annuaire. Aucune heure n’est changée dans cette fiche.

## 6. Validation requise par le propriétaire

Pour chaque ligne du tableau, le propriétaire doit valider la référence du plat, le prix de base, le prix de comptoir, les prix par canal, les options, le stock, la photo et la cuisine qui exécute la commande. Une preuve recevable est un export daté du catalogue maître v3 et un export/écran Clover de l’identifiant marchand et de la succursale réels; masquer les données sensibles avant archivage.

| Validation | État |
|---|---|
| 10 identifiants et ordre de présentation dans la marque | Rapprochés au code, confirmation source maître complète à faire |
| 10 prix de base v3/Clover | Rapprochés selon la dernière relève, source maître complet non relu dans cette reprise |
| 5 prix de l’annuaire divergents | En attente d’arbitrage |
| Adresse Clover 6284 vs cuisine 6280 | En attente d’arbitrage |
| Saint-Léonard : marchand / commande en ligne | Non confirmé |
| Horaires NDG et Saint-Léonard | En attente d’arbitrage |
| Modificateurs, taxes, frais et prix par canal | Non vérifiés |
| Ingrédients, allergènes et statut halal | Non fournis / non confirmés |
| Photos souvlaki poulet / porc | Confirmation visuelle requise |

## 7. Garde-fous

- Ne pas modifier le catalogue, les prix, le point de retrait ou les liens de livraison sur la seule base de cette fiche.
- Aucun panier ne doit être envoyé comme commande; aucune transaction ou demande d’argent ne doit être déclenchée.
- Aucun paiement, achat, test Clover live, changement de domaine ou déploiement n’est autorisé dans cette reprise.
- Refaire les contrôles automatisés et manuels sur la révision qui intégrera d’éventuelles corrections; la CI ne valide pas la justesse des données commerciales.

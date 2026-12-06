# Marque — Place Afrique

Ce dépôt est une copie à marque unique de l'application `pppmtl`. La marque est décrite dans `src/config/brands.ts` :
nom, domaine (`placeafrique.ca`, orthographe à confirmer), textes d'accueil, deux cuisines (NDG, Saint-Léonard) et 10 plats désignés par leurs identifiants Clover (voir `src/config/clover-item-map.ts`).

Règles de la marque (directive de Matt) : téléphone 450-999-4999 partout (sauf TripAdvisor) ; 6280 Somerled NDG et 5839 Jean-Talon E Saint-Léonard ; heures 11 h–23 h ; « breuvage » jamais « boisson » ; photos réelles seulement ; aucun prix dans les visuels ni les publications ; une valeur non confirmée reste `null`.

Ajouter ou retirer un plat : modifier la liste `menu` de la marque ; le site n'affiche que ces plats (`src/data/menu.ts`).

# Place Afrique — définition de marque et périmètre de code

## Ce que configure ce dépôt

La branche de cette PR configure une seule entrée `placeafrique` dans `src/config/brands.ts`, avec le domaine canonique de code `placeafrique.on2go.ca`, deux cuisines NDG / Saint-Léonard et **10 IDs Clover** (3 bouchées + 7 grillades/à-côtés). `src/data/menu.ts` filtre les articles de production aux IDs de cette marque; le mode `PA_MENU_SCOPE=all` est explicitement limité aux tests et ignoré en production.

Les valeurs actuellement écrites dans le code sont : téléphone de groupe (450) 999-4999; NDG 6280 av. Somerled; Saint-Léonard 5839 rue Jean-Talon E; heures 11 h–23 h. Il s'agit des valeurs présentes dans le code, **pas d'une validation indépendante des heures, du marchand, du point de retrait ni des contrats**. Voir [la fiche de validation menu/prix](drafts/MENU-VALIDATION-2026-12-10.md), encore NON APPROUVÉE.

## Ce que le dernier contrôle public a observé

Le runner CI #51 du 13 décembre 2026 a interrogé `placeafrique.on2go.ca` en lecture seule. Le sous-domaine résolvait vers `209.145.49.63`; les six routes contrôlées étaient HTTP 200 avec TLS validé. `/healthz` indiquait `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`. Le menu rendu affichait **17 catégories / 196 produits**, l'accueil 193 articles, et une mention BMBD restait dans chacun.

Ce résultat public est différent du code candidat de ce dépôt (10 IDs) et ne prouve pas que cette PR est déployée. Il s'agit d'une observation du 13 décembre, pas d'une nouvelle sonde effectuée le 14 décembre.

## Décision propriétaire requise

Les notes d'architecture d'alias partagés et la configuration dédiée de ce dépôt ne suffisent pas à déterminer si Place Afrique doit avoir un menu de marque de 10 IDs ou être l'alias du catalogue partagé BMBD. Matt doit confirmer par écrit :

1. le dépôt et la ressource Coolify qui font autorité pour `placeafrique.on2go.ca`;
2. menu de marque de 10 IDs ou catalogue partagé 196 produits;
3. marchand Clover, succursale et point de retrait (NDG 6280 vs page Clover 6284; Saint-Léonard non confirmé);
4. prix par canal, heures et liens marchands publiables.

**Ne pas modifier les IDs Clover, les prix, les liens de commande, le domaine, le proxy ou le service de production avant cet arbitrage.**

## Règles de contenu consignées dans le code / notes

- Employer « breuvage », jamais « boisson », dans les textes français.
- Conserver une valeur non confirmée comme non confirmée; ne pas inventer horaires, ingrédients, allergènes, halal, prix ou destination de commande.
- Les photos réelles de Place Afrique doivent être fournies/validées; les assets hérités de PPP ne deviennent pas des photos de Place Afrique par rebranding.
- Les brouillons Rewards, cartes-cadeaux et pages légales ne constituent pas des services ou politiques activés.

— Suivi technique, 14 décembre 2026. Aucune approbation commerciale de Matt n'est affirmée.

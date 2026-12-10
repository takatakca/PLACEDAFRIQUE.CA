import { BRANDS } from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { business } from "@/config/business";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  locationIds: string[];
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";

/**
 * The Clover inventory at NDG is shared with other brands: Place Afrique shows only its own dishes
 * (the Clover ids listed in its brand entry), never another brand's items.
 */
const brandCloverIds = new Set(BRANDS.flatMap((b) => b.menu.flatMap((section) => section.items)));
const brandSiteIds = new Set(
  cloverItemMap.filter((slot) => brandCloverIds.has(slot.clover)).map((slot) => slot.site),
);
/** Test-only switch (ignored in production): lets Clover plumbing tests use the whole shared catalogue. */
const wholeCatalogue =
  process.env["PA_MENU_SCOPE"] === "all" && process.env["NODE_ENV"] !== "production";
const brandItems = wholeCatalogue
  ? generatedItems
  : generatedItems.filter((item) => brandSiteIds.has(item.id));
const popularSet = new Set(mostOrderedItemIds);

// Only presentation fields may override the shared catalogue. Keep the Clover
// item, groups, availability, price and image together even if a slot changes.
type MenuCopy = Pick<
  MenuItem,
  "nameFr" | "nameEn" | "descriptionFr" | "descriptionEn" | "aliasesFr" | "aliasesEn"
>;

// Bilingual copy based on the French descriptions in clover/inventory.snapshot.json.
const dishCopy: Record<string, MenuCopy> = {
  RGHG7YHPHPY1A: {
    nameFr: "Samoussas (2)",
    nameEn: "Samosas (2)",
    descriptionFr: "Deux samoussas frits à la farce relevée d’épices.",
    descriptionEn: "Two fried pastries with a spiced filling.",
    aliasesFr: ["samosas", "entrée", "bouchées"],
    aliasesEn: ["samosa", "starter", "snack"],
  },
  "0WJWVRF0E30HY": {
    nameFr: "Pâté jamaïcain",
    nameEn: "Jamaican patty",
    descriptionFr: "Un chausson des Caraïbes à la pâte dorée et à la farce épicée.",
    descriptionEn: "A golden Caribbean pastry with a spicy filling.",
    aliasesFr: ["chausson", "entrée", "bouchée"],
    aliasesEn: ["jamaican patties", "starter", "snack"],
  },
  GRY1026TH1T6M: {
    nameFr: "Empanadas",
    nameEn: "Empanadas",
    descriptionFr: "Des chaussons dorés d’Amérique latine à déguster en entrée ou en collation.",
    descriptionEn: "Golden filled pastries from Latin America, served as a starter or snack.",
    aliasesFr: ["chaussons", "bouchées"],
    aliasesEn: ["empanada", "turnovers"],
  },
  H5QAG8XDM7KC0: {
    nameFr: "Trio nº 12 — Brochettes pour deux",
    nameEn: "Trio #12 — Skewers for two",
    descriptionFr:
      "Deux assiettes de deux brochettes grillées chacune, au poulet ou au porc, avec deux breuvages.",
    descriptionEn: "Two plates, each with two grilled chicken or pork skewers, plus two drinks.",
    aliasesFr: ["trio 12", "grillades", "repas pour deux"],
    aliasesEn: ["combo", "grill", "meal for two"],
  },
  D74FME072WNFE: {
    nameFr: "Assiette de souvlaki au poulet",
    nameEn: "Chicken souvlaki plate",
    descriptionFr: "Une brochette de poulet grillée, servie avec du riz et des accompagnements.",
    descriptionEn: "A grilled chicken skewer served with rice and sides.",
    aliasesFr: ["assiette grecque", "grillades", "brochettes de poulet"],
    aliasesEn: ["greek plate", "grill", "chicken skewers"],
  },
  "93A61ZY15KTWY": {
    nameFr: "Assiette de souvlaki au porc",
    nameEn: "Pork souvlaki plate",
    descriptionFr: "Une brochette de porc grillée, servie avec du riz et des accompagnements.",
    descriptionEn: "A grilled pork skewer served with rice and sides.",
    aliasesFr: ["assiette grecque", "grillades", "brochettes de porc"],
    aliasesEn: ["greek plate", "grill", "pork skewers"],
  },
  DMC178ED7GTPC: {
    nameFr: "Pilon de poulet frit",
    nameEn: "Fried chicken drumstick",
    descriptionFr: "Un pilon de poulet frit, doré et croustillant.",
    descriptionEn: "One chicken drumstick fried until golden and crisp.",
    aliasesFr: ["à-côté", "extra", "poulet frit"],
    aliasesEn: ["side", "extra", "fried chicken"],
  },
  YR956YC5NHQQG: {
    nameFr: "Salade de chou",
    nameEn: "Coleslaw",
    descriptionFr: "Du chou râpé avec une vinaigrette crémeuse.",
    descriptionEn: "Shredded cabbage with a creamy dressing.",
    aliasesFr: ["salade de choux", "à-côté", "accompagnement"],
    aliasesEn: ["slaw", "cabbage salad", "side"],
  },
  N27C2RAXVV4Y8: {
    nameFr: "Frites maison",
    nameEn: "House fries",
    descriptionFr: "Des pommes de terre frites, dorées et croustillantes.",
    descriptionEn: "Potatoes fried until golden and crisp.",
    aliasesFr: ["à-côté", "accompagnement"],
    aliasesEn: ["french fries", "side"],
  },
  Z98BT09DS5GRT: {
    nameFr: "Ginger ale",
    nameEn: "Ginger ale",
    descriptionFr: "Un breuvage au gingembre servi froid.",
    descriptionEn: "A ginger soft drink served cold.",
    aliasesFr: ["soda au gingembre", "breuvage"],
    aliasesEn: ["ginger soda", "soft drink"],
  },
};

const categoryCopy: Record<string, MenuCopy & { sortOrder: number }> = {
  "cat-snack-bar": {
    sortOrder: 1,
    nameFr: "Bouchées",
    nameEn: "Snacks",
    descriptionFr: "Samoussas, pâté jamaïcain et empanadas.",
    descriptionEn: "Samosas, Jamaican patty and empanadas.",
    aliasesFr: ["entrées", "collations"],
    aliasesEn: ["starters", "appetizers"],
  },
  "cat-pita-plates": {
    sortOrder: 2,
    nameFr: "Assiettes de souvlaki",
    nameEn: "Souvlaki plates",
    descriptionFr: "Brochettes de poulet ou de porc avec riz et accompagnements.",
    descriptionEn: "Chicken or pork skewers with rice and sides.",
    aliasesFr: ["grillades", "assiettes grecques"],
    aliasesEn: ["grill", "greek plates"],
  },
  "cat-trios": {
    sortOrder: 3,
    nameFr: "À partager",
    nameEn: "To share",
    descriptionFr: "Trio de brochettes pour deux avec breuvages.",
    descriptionEn: "Skewer meal for two with drinks.",
    aliasesFr: ["trio 12", "repas pour deux"],
    aliasesEn: ["trio 12", "combo"],
  },
  "cat-fries-poutine": {
    sortOrder: 4,
    nameFr: "Frites",
    nameEn: "Fries",
    descriptionFr: "Frites maison dorées et croustillantes.",
    descriptionEn: "Golden, crispy house fries.",
    aliasesFr: ["pommes de terre"],
    aliasesEn: ["french fries"],
  },
  "cat-extras": {
    sortOrder: 5,
    nameFr: "À-côtés",
    nameEn: "Sides",
    descriptionFr: "Pilon de poulet frit et salade de chou.",
    descriptionEn: "Fried chicken drumstick and coleslaw.",
    aliasesFr: ["accompagnements", "extras"],
    aliasesEn: ["side dishes", "extras"],
  },
  "cat-drinks": {
    sortOrder: 6,
    nameFr: "Breuvages",
    nameEn: "Drinks",
    descriptionFr: "Ginger ale servi froid.",
    descriptionEn: "Chilled ginger ale.",
    aliasesFr: ["soda", "gingembre"],
    aliasesEn: ["soda", "soft drink"],
  },
};

export const menuItems: MenuItem[] = brandItems.map((generated) => {
  const i = withClover(generated);
  return {
    ...i,
    ...(!wholeCatalogue && i.cloverItemId ? dishCopy[i.cloverItemId] : undefined),
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    locationIds: [NDG],
  };
});

// Category tiles use a dish from their own menu and the same photo as the product card.
export const categories: MenuCategory[] = generatedCategories.flatMap((category) => {
  const dish = menuItems.find((item) => item.categoryId === category.id);
  const copy = wholeCatalogue ? undefined : categoryCopy[category.id];
  return dish ? [{ ...category, ...copy, image: dish.image }] : [];
});

// Promotions require approved Place Afrique items and terms.
export const offers: Offer[] = [];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `Place Afrique ${business.shortLocationName}`,
    address: business.address.line1,
    city: business.address.city,
    province: business.address.province,
    postalCode: business.address.postalCode,
    phone: business.phone.display,
    hours: null,
    services: business.serviceOptions.map((option) => option.en),
    channels: [
      { id: "direct", label: "Place Afrique Direct", kind: "direct" },
      { id: "ubereats", label: "Uber Eats", kind: "marketplace" },
      { id: "doordash", label: "DoorDash", kind: "marketplace" },
      { id: "skip", label: "SkipTheDishes", kind: "marketplace" },
      { id: "tgtg", label: "Too Good To Go", kind: "surplus" },
    ],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      /** No confirmed NDG Too Good To Go listing — the MTL-Nord one is legacy. */
      tooGoodToGoUrl: null,
      phoneOrderNumber: business.phone.e164,
    },
  },
];

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}

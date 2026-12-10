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
/**
 * 175 published NDG items across 17 categories, generated from the restaurant's
 * live ordering menu. Facts (names, prices, promos, option groups) are real;
 * customer-facing wording is Place Afrique's own.
 */
const popularSet = new Set(mostOrderedItemIds);

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = brandItems.map((generated) => {
  const i = withClover(generated);
  return {
    ...i,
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
  return dish ? [{ ...category, image: dish.image }] : [];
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

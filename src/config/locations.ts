/**
 * Multi-location registry for Place Afrique (NDG and Saint-Léonard).
 *
 * Rules enforced here:
 * - `lifecycleStatus` (store lifecycle) is NOT the same as "open right now".
 *   Live open/closed is only derived when `hours.weekly` is configured.
 * - Every external destination is per-location. Global brand accounts live in
 *   `brandSocial`; a location falls back to them only when it has none.
 * - `null` means "not confirmed yet" and must render as a truthful fallback.
 *   Never invent a phone, hour, price or storefront link.
 */

import { business } from "@/config/business";
import { externalPresence } from "@/config/external-presence";

export type LocationLifecycle = "open" | "coming_soon" | "closed" | "temporarily_closed";

export interface LocationOrdering {
  /** Direct in-app ordering is available for this store. */
  direct: boolean;
  uberEats: string | null;
  doorDash: string | null;
  skip: string | null;
  tooGoodToGo: string | null;
  clover: string | null;
}

export interface LocationSocial {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
}

export interface LocationGoogle {
  listingUrl: string | null;
  reviewsUrl: string | null;
  directionsUrl: string | null;
  embedUrl: string | null;
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
}

export interface LocationSupport {
  /** Who the customer must contact for an order placed on each channel. */
  directPhone: string | null;
  directPhoneDisplay: string | null;
  email: string | null;
  marketplaceNote: boolean;
}

export interface RestaurantLocation {
  id: string;
  slug: string;
  displayName: string;
  neighborhood: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: { display: string; e164: string } | null;
  lifecycleStatus: LocationLifecycle;
  /** Short truthful note when hours are not configured. */
  statusNote: string | null;
  openingHours: Record<string, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; label: string }> | null;
  google: LocationGoogle;
  social: LocationSocial;
  ordering: LocationOrdering;
  discovery: { birdeye: string | null; restoEnLigne: string | null };
  legacy: Record<string, string>;
  support: LocationSupport;
  /** "verified" = this store's menu/prices have been confirmed for display. */
  menuScope: "verified" | "not-published";
  seo: { titleEn: string; titleFr: string; descriptionEn: string; descriptionFr: string };
  storyEn: string | null;
  storyFr: string | null;
}

/** Accounts that belong to the brand, not to one storefront. */
export const brandSocial = {
  facebook: externalPresence.social.facebook,
  instagram: externalPresence.social.instagram,
  tiktok: externalPresence.social.tiktok,
  x: externalPresence.social.x,
};

function mapsFor(query: string) {
  const q = encodeURIComponent(query);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    embedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

const emptyOrdering: LocationOrdering = {
  direct: false,
  uberEats: null,
  doorDash: null,
  skip: null,
  tooGoodToGo: null,
  clover: null,
};

const emptySocial: LocationSocial = { facebook: null, instagram: null, tiktok: null, x: null };

export const NDG_LOCATION_ID = "loc-ndg-somerled";

export const restaurantLocations: RestaurantLocation[] = [
  {
    id: NDG_LOCATION_ID,
    slug: "ndg",
    displayName: "Place Afrique — Notre-Dame-de-Grâce",
    neighborhood: "Notre-Dame-de-Grâce",
    address: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    phone: { display: business.phone.display, e164: business.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: {
      monday: [{ opens: "11:00", closes: "23:00" }],
      tuesday: [{ opens: "11:00", closes: "23:00" }],
      wednesday: [{ opens: "11:00", closes: "23:00" }],
      thursday: [{ opens: "11:00", closes: "23:00" }],
      friday: [{ opens: "11:00", closes: "23:00" }],
      saturday: [{ opens: "11:00", closes: "23:00" }],
      sunday: [{ opens: "11:00", closes: "23:00" }],
    },
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor("Place Afrique, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: { ...emptyOrdering, direct: true },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: business.phone.e164,
      directPhoneDisplay: business.phone.display,
      email: business.email,
      marketplaceNote: false,
    },
    menuScope: "verified",
    seo: {
      titleEn: "Place Afrique NDG — 6280 Av. Somerled, Montréal",
      titleFr: "Place Afrique NDG — 6280 av. Somerled, Montréal",
      descriptionEn:
        "Order samosas, Jamaican patties, empanadas and grilled skewer plates for pickup or delivery from Place Afrique in Notre-Dame-de-Grâce.",
      descriptionFr:
        "Commandez samoussas, pâtés jamaïcains, empanadas et assiettes de brochettes pour emporter ou en livraison chez Place Afrique à Notre-Dame-de-Grâce.",
    },
    storyEn: null,
    storyFr: null,
  },
  {
    id: "loc-saint-leonard",
    slug: "saint-leonard",
    displayName: "Place Afrique — Saint-Léonard",
    neighborhood: "Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    phone: { display: business.phone.display, e164: business.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: {
      monday: [{ opens: "11:00", closes: "23:00" }],
      tuesday: [{ opens: "11:00", closes: "23:00" }],
      wednesday: [{ opens: "11:00", closes: "23:00" }],
      thursday: [{ opens: "11:00", closes: "23:00" }],
      friday: [{ opens: "11:00", closes: "23:00" }],
      saturday: [{ opens: "11:00", closes: "23:00" }],
      sunday: [{ opens: "11:00", closes: "23:00" }],
    },
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor("Place Afrique, 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4"),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: { ...emptyOrdering, direct: false },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: business.phone.e164,
      directPhoneDisplay: business.phone.display,
      email: business.email,
      marketplaceNote: false,
    },
    menuScope: "not-published",
    seo: {
      titleEn: "Place Afrique Saint-Léonard — 5839 Rue Jean-Talon E, Montréal",
      titleFr: "Place Afrique Saint-Léonard — 5839 rue Jean-Talon E, Montréal",
      descriptionEn:
        "Samosas, Jamaican patties, empanadas and grilled skewer plates from Place Afrique in Saint-Léonard. Call to order.",
      descriptionFr:
        "Samoussas, pâtés jamaïcains, empanadas et assiettes de brochettes chez Place Afrique à Saint-Léonard. Appelez pour commander.",
    },
    storyEn: null,
    storyFr: null,
  },
];

export const openLocations = restaurantLocations.filter((l) => l.lifecycleStatus === "open");
export const comingSoonLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "coming_soon",
);
export const pastLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "closed" || l.lifecycleStatus === "temporarily_closed",
);

export function locationBySlug(slug: string) {
  return restaurantLocations.find((l) => l.slug === slug);
}

export function locationById(id: string) {
  return restaurantLocations.find((l) => l.id === id);
}

/** Only OPEN stores with Place Afrique Direct enabled can start an in-app order. */
export function canOrder(loc: RestaurantLocation) {
  return loc.lifecycleStatus === "open" && loc.ordering.direct;
}

export function locationSocial(loc: RestaurantLocation) {
  return {
    facebook: loc.social.facebook ?? brandSocial.facebook,
    instagram: loc.social.instagram ?? brandSocial.instagram,
    tiktok: loc.social.tiktok ?? brandSocial.tiktok,
    x: loc.social.x ?? brandSocial.x,
  };
}

export const defaultLocation = restaurantLocations[0]!;

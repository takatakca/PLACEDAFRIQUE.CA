/**
 * Directory of every place Place Afrique can be found online.
 *
 * Strictly derived from `external-presence.ts` and `locations.ts` — no URL,
 * rating or review text is invented here. Records tied to the old
 * Montréal-Nord / Léger identity are marked `status: "legacy"` and must never
 * be presented as current NDG truth.
 */

import { externalPresence } from "@/config/external-presence";
import { business } from "@/config/business";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "on2go"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  iconKey: PresenceIconKey;
}

const ndg = restaurantLocations.find((l) => l.id === NDG_LOCATION_ID)!;

type Source = {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  icon: PresenceIconKey;
  en: string;
  fr: string;
};

/** Every record is derived from confirmed links only: no confirmed Place Afrique profile = no record. */
const SOURCES: Source[] = [
  {
    id: "directory-on2go",
    name: "ON2GO",
    category: "directory",
    url: "https://on2go.ca/restaurants/place-afrique/",
    icon: "on2go",
    en: "Place Afrique on ON2GO, with the menu and both Montréal kitchen addresses.",
    fr: "La fiche Place Afrique sur ON2GO présente le menu et les adresses des deux cuisines montréalaises.",
  },
  {
    id: "social-facebook-brand",
    name: "Facebook",
    category: "social",
    url: externalPresence.social.facebook,
    icon: "facebook",
    en: "Place Afrique on Facebook.",
    fr: "Place Afrique sur Facebook.",
  },
  {
    id: "social-facebook-ndg",
    name: "Facebook NDG",
    category: "social",
    url: externalPresence.social.facebookNdg,
    icon: "facebook",
    en: "The NDG kitchen on Facebook.",
    fr: "La cuisine NDG sur Facebook.",
  },
  {
    id: "social-instagram-brand",
    name: "Instagram",
    category: "social",
    url: externalPresence.social.instagram,
    icon: "instagram",
    en: "Place Afrique on Instagram.",
    fr: "Place Afrique sur Instagram.",
  },
  {
    id: "social-tiktok-brand",
    name: "TikTok",
    category: "social",
    url: externalPresence.social.tiktok,
    icon: "tiktok",
    en: "Place Afrique on TikTok.",
    fr: "Place Afrique sur TikTok.",
  },
  {
    id: "social-x-brand",
    name: "X",
    category: "social",
    url: externalPresence.social.x,
    icon: "x",
    en: "Place Afrique on X.",
    fr: "Place Afrique sur X.",
  },
  {
    id: "review-google",
    name: "Google",
    category: "review",
    url: business.google.listingUrl ?? externalPresence.discovery.google,
    icon: "google",
    en: "Place Afrique on Google.",
    fr: "Place Afrique sur Google.",
  },
  {
    id: "review-birdeye",
    name: "Birdeye",
    category: "review",
    url: externalPresence.discovery.birdeye,
    icon: "birdeye",
    en: "Reviews on Birdeye.",
    fr: "Avis sur Birdeye.",
  },
  {
    id: "directory-resto-en-ligne",
    name: "RestoEnLigne",
    category: "directory",
    url: externalPresence.discovery.restoEnLigne,
    icon: "resto-en-ligne",
    en: "Listing on RestoEnLigne.",
    fr: "Fiche sur RestoEnLigne.",
  },
  {
    id: "ordering-uber-eats",
    name: "Uber Eats",
    category: "ordering",
    url: externalPresence.ordering.uberEats,
    icon: "uber-eats",
    en: "Order on Uber Eats.",
    fr: "Commander sur Uber Eats.",
  },
  {
    id: "ordering-doordash",
    name: "DoorDash",
    category: "ordering",
    url: externalPresence.ordering.doorDash,
    icon: "doordash",
    en: "Order on DoorDash.",
    fr: "Commander sur DoorDash.",
  },
  {
    id: "ordering-skip",
    name: "SkipTheDishes",
    category: "ordering",
    url: externalPresence.ordering.skip,
    icon: "skip",
    en: "Order on Skip.",
    fr: "Commander sur Skip.",
  },
];

export const presenceDirectory: PresenceRecord[] = SOURCES.filter((x) => !!x.url).map((x) => ({
  id: x.id,
  name: x.name,
  category: x.category,
  url: x.url,
  locationScope: x.id.endsWith("-ndg") ? NDG_LOCATION_ID : "brand",
  status: "active" as const,
  blurbEn: x.en,
  blurbFr: x.fr,
  iconKey: x.icon,
}));

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}

export { ndg };

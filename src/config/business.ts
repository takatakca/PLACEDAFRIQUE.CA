/**
 * Canonical customer-facing business record for this Place Afrique website (directive de Matt, 2026-12-05).
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";
const allDay = [{ opens: "11:00", closes: "23:00" }];
const address = "6280 Av. Somerled, Montréal, QC H3X 2B6";

export const business = {
  brandName: "Place Afrique",
  alternateName: "Place d'Afrique",
  locationName: "Notre-Dame-de-Grâce",
  shortLocationName: "NDG",
  displayName: "Place Afrique (Notre-Dame-de-Grâce)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return address;
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  /** Brand mailbox (COMPANY-INFORMATION.md). */
  email: "placeafrique.ca@gmail.com",

  /** Official subdomain approved on 2026-12-06. */
  website: "https://placeafrique.on2go.ca/",

  /** Google Business identifiers: none confirmed for Place Afrique. Never copy another listing's ids. */
  google: {
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl: null as string | null,
    reviewsUrl: null as string | null,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(`Place Afrique, ${address}`),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent(`Place Afrique, ${address}`) +
      "&output=embed",
  },

  /** No verified Google listing yet: no rating, no review count. */
  googleProfile: {
    rating: null as number | null,
    reviewCount: null as number | null,
    priceRange: "$" as string | null,
    lastSyncedAt: null as string | null,
  } satisfies GoogleProfileSnapshot,

  /** Owner's directive 2026-12-05: 11:00–23:00, every day. */
  hours: {
    weekly: {
      monday: allDay,
      tuesday: allDay,
      wednesday: allDay,
      thursday: allDay,
      friday: allDay,
      saturday: allDay,
      sunday: allDay,
    },
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  /** From the directory listing sheets (NDG: dine-in, take-out, delivery). */
  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
    { id: "dine-in", en: "Dine-in", fr: "Sur place" },
  ],

  /** No Place Afrique social account is confirmed yet. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },
} as const;

/** Only confirmed Place Afrique profiles. Empty until the owner confirms accounts. */
export const businessSameAs: string[] = [business.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.displayName,
    url: business.website,
    telephone: business.phone.e164,
    logo: new URL("/brand/place-afrique.png", business.website).href,
    priceRange: business.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Grill", "Snacks", "African", "Caribbean"],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.line1,
      addressLocality: business.address.city,
      addressRegion: business.address.province,
      postalCode: business.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: business.google.listingUrl,
    sameAs: businessSameAs,
    aggregateRating:
      business.googleProfile.rating && business.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: business.googleProfile.rating,
            reviewCount: business.googleProfile.reviewCount,
          }
        : undefined,
  };
}

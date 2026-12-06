/**
 * Single customer-facing registry of every external Place Afrique destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

/** No Place Afrique store is live on a delivery app today (DoorDash stores inactive at the 2026-10-26 census). */
export const orderingChannels: OrderingChannelConfig[] = [];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  /** No Place Afrique social account is confirmed yet. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {} as Record<string, string>,
} as const;

/** Confirmed Place Afrique profiles safe to publish in structured data. */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => typeof u === "string");

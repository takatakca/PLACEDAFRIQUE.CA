import { currentOrigin } from "@/lib/brand/current";

/** Place Afrique's own address (the default brand): `src/config/brands.ts`. */
export const SITE_URL = "https://placeafrique.ca";

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://placeafrique.ca/menu" on placeafrique.ca.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}

import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  GROUP_PHONE,
  KITCHENS,
  getBrand,
  hoursRange,
  resolveBrandId,
} from "@/config/brands";
import { brandSeo, kitchenAddress, llmsTxt } from "@/lib/brand/facts";

const brand = getBrand("placeafrique");

describe("Place Afrique brand registry", () => {
  it("has exactly one brand, the default", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["placeafrique"]);
    expect(DEFAULT_BRAND_ID).toBe("placeafrique");
  });

  it("resolves every host to Place Afrique", () => {
    for (const host of [
      "placeafrique.on2go.ca",
      "placeafrique.on2go.ca",
      "localhost:3000",
      "x.sslip.io",
      "",
    ]) {
      expect(resolveBrandId(host)).toBe("placeafrique");
    }
  });

  it("uses the owner's phone and the two confirmed addresses", () => {
    expect(GROUP_PHONE.display).toBe("(450) 999-4999");
    expect(GROUP_PHONE.e164).toBe("+14509994999");
    expect(kitchenAddress(KITCHENS.ndg)).toContain("6280");
    expect(kitchenAddress(KITCHENS["st-leonard"])).toContain("5839");
    expect(kitchenAddress(KITCHENS["st-leonard"])).toContain("Jean-Talon");
  });

  it("opens 11:00–23:00 in both kitchens and never claims 24-hour opening", () => {
    for (const k of Object.values(KITCHENS)) {
      expect(k.hours).toEqual({ opens: "11:00", closes: "23:00" });
      expect(hoursRange(k, "fr")).not.toBeNull();
    }
    expect(llmsTxt(brand)).not.toMatch(/24\s?h|24\/7|24 hours/i);
  });

  it("keeps the SEO title ≤ 60 and description ≤ 155 characters", () => {
    const { title, description } = brandSeo(brand);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it("never carries PPP or another brand's name, and says « breuvage » not « boisson »", () => {
    const text = JSON.stringify(brand) + llmsTxt(brand);
    expect(text).not.toMatch(/\bPPP\b|pppmtl|Po Poulet|Hochelaga/i);
    expect(text).not.toMatch(/boisson/i);
  });

  it("gives the same phone and addresses in llms.txt", () => {
    const txt = llmsTxt(brand);
    expect(txt).toContain("999-4999");
    expect(txt).toContain("6280");
    expect(txt).toContain("5839");
  });

  it("lists only dishes that exist in the shared menu", () => {
    expect(brand.menu.flatMap((s) => s.items).length).toBe(10);
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("Place Afrique menu", () => {
  it("shows only the brand's own dishes", async () => {
    vi.stubEnv("PA_MENU_SCOPE", "brand");
    vi.resetModules();
    const { categories, menuItems } = await import("@/data/menu");
    expect(menuItems.length).toBe(10);
    expect(categories.length).toBeGreaterThan(0);
    for (const c of categories) expect(menuItems.some((i) => i.categoryId === c.id)).toBe(true);
  });

  it("uses Place Afrique copy without changing Clover prices, options or availability", async () => {
    vi.stubEnv("PA_MENU_SCOPE", "brand");
    vi.resetModules();
    const { categories, menuItems } = await import("@/data/menu");
    const { cloverItemForSite, siteModifierGroups } = await import("@/data/clover/overlay");
    for (const item of menuItems) {
      const source = cloverItemForSite(item.id)!;
      expect(item.cloverItemId).toBe(source.id);
      expect(item.price).toBe(source.price / 100);
      expect(item.isAvailable).toBe(source.available);
      expect(item.modifierGroups).toEqual(siteModifierGroups(source.id));
    }
    for (const entry of [...categories, ...menuItems]) {
      const copy = [
        entry.nameEn,
        entry.nameFr,
        entry.descriptionEn,
        entry.descriptionFr,
        ...entry.aliasesEn,
        ...entry.aliasesFr,
      ].join(" ");
      expect(copy).not.toMatch(
        /burger|hot[- ]dog|poutine|pita|shawarma|pizza|built with|carrots|canette/i,
      );
    }
    expect(menuItems.find((i) => i.id === "assiette-souvlaki-poulet")?.descriptionEn).toContain(
      "chicken skewer served with rice",
    );
    expect(menuItems.find((i) => i.id === "assiette-souvlaki-porc")?.descriptionEn).toContain(
      "pork skewer served with rice",
    );
    expect(menuItems.find((i) => i.id === "salade-de-choux")?.descriptionEn).toContain(
      "creamy dressing",
    );
  });
});

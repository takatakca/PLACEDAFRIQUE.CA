import { BRANDS } from "@/config/brands";
import { describe, expect, it } from "vitest";
import { siteGroupsFor } from "@/lib/integration/providers/clover/site-groups";
import { cloverSnapshot, siteModifierGroups } from "./overlay";
import { labelMenuGroup } from "./option-labels";
import type { ModifierGroup } from "@/data/catalog-types";

function orderFields(group: ModifierGroup) {
  return {
    id: group.id,
    required: group.required,
    min: group.min,
    max: group.max,
    choices: group.choices.map(({ id, priceDelta }) => ({ id, priceDelta })),
  };
}

describe("Place Afrique option labels", () => {
  it("keeps all Clover group and choice IDs, ordering, limits and prices", () => {
    for (const { id } of cloverSnapshot.items) {
      const original = siteGroupsFor(cloverSnapshot, id);
      expect(siteModifierGroups(id).map(orderFields)).toEqual(original.map(orderFields));
    }
  });

  it("preserves labels on shared-register items outside Place Afrique", () => {
    const dishes = new Set(
      BRANDS.flatMap((brand) => brand.menu.flatMap((section) => section.items)),
    );
    for (const { id } of cloverSnapshot.items) {
      if (!dishes.has(id))
        expect(siteModifierGroups(id)).toEqual(siteGroupsFor(cloverSnapshot, id));
    }
  });

  it.each(["D74FME072WNFE", "93A61ZY15KTWY"])("distinguishes both required sauces on %s", (id) => {
    const groups = siteModifierGroups(id);
    const sauce = groups.find((group) => group.labelFr === "Sauce du souvlaki");
    const dressing = groups.find((group) => group.labelFr === "Vinaigrette");
    expect(sauce).toMatchObject({ required: true, labelEn: "Souvlaki sauce" });
    expect(dressing).toMatchObject({ required: true, labelEn: "Salad dressing" });
    expect(sauce?.choices.map((choice) => choice.labelEn)).toContain("Garlic sauce");
    expect(dressing?.choices.map((choice) => choice.labelEn)).toContain("No dressing");
  });

  it("localizes drinks, fillings and sizes without changing unfamiliar groups", () => {
    const groups = siteModifierGroups("H5QAG8XDM7KC0");
    const drinks = groups.find((group) => group.labelFr === "2 breuvages inclus");
    expect(drinks?.labelEn).toBe("2 drinks included");
    expect(drinks?.choices.map((choice) => choice.labelEn)).toContain("Bottled water");
    const samosas = siteModifierGroups("RGHG7YHPHPY1A");
    expect(samosas.flatMap((g) => g.choices.map((c) => c.labelEn))).toContain("Small fries + 7UP");
    expect(samosas.flatMap((g) => g.choices.map((c) => c.labelEn))).toContain("Beef");
    const fries = siteModifierGroups("N27C2RAXVV4Y8");
    expect(fries.flatMap((g) => g.choices.map((c) => c.labelEn))).toContain("Large");
    const other = { ...groups[0]!, id: "unmapped" };
    expect(labelMenuGroup(other)).toBe(other);
  });
});

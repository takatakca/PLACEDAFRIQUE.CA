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
});

import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const axeScript = require.resolve("axe-core/axe.min.js");
const origin = "http://127.0.0.1:4173";
const paths = [
  "/",
  "/menu",
  "/order",
  "/contact",
  "/careers",
  "/track",
  "/support",
  "/faq",
  "/gift-cards",
  "/rewards",
  "/account",
];
const health = await fetch(origin + "/healthz");
assert.equal(health.status, 200);
const release = await health.json();
assert.equal(release.service, "place-afrique");
if (process.env.GITHUB_SHA) assert.equal(release.commit, process.env.GITHUB_SHA);

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
  headless: true,
});

try {
  for (const lang of ["en", "fr"]) {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        locale: lang + "-CA",
        storageState: {
          cookies: [],
          origins: [
            {
              origin,
              localStorage: [
                {
                  name: "ppp.session.v1",
                  value: JSON.stringify({ lang, preferredLanguage: lang }),
                },
              ],
            },
          ],
        },
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      // Exercise the built app without calling a merchant, map, identity or messaging service.
      await context.route("**/*", (route) => {
        const request = route.request();
        return new URL(request.url()).origin === origin && request.method() === "GET"
          ? route.continue()
          : route.abort();
      });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        for (const path of paths) {
          const response = await page.goto(origin + path, { waitUntil: "networkidle" });
          assert.equal(response?.status(), 200, path);
          assert.equal(await page.locator("main h1").count(), 1, path);
          assert.equal(
            await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
            true,
            `Horizontal overflow at ${width}px on ${path}`,
          );
          await page.addScriptTag({ path: axeScript });
          const violations = await page.evaluate(async () => {
            const result = await window.axe.run(document, {
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
            });
            return result.violations.map(({ id, nodes }) => ({
              id,
              elements: nodes.map((n) => n.target),
            }));
          });
          assert.deepEqual(
            violations,
            [],
            `Accessibility at ${width}px on ${path}: ${JSON.stringify(violations)}`,
          );
          if (path === "/") {
            const suggestion = page
              .getByRole("button", { name: /samosa|samoussa/i })
              .filter({ hasNot: page.locator("svg") })
              .first();
            const label = (await suggestion.innerText()).trim();
            await suggestion.click();
            const field = page.getByRole("textbox", {
              name: /Search the menu|Rechercher au menu/i,
            });
            assert.equal((await field.inputValue()).toLowerCase(), label.toLowerCase());
            await field.press("Escape");
            await field.waitFor({ state: "hidden" });
          }
          if (path === "/contact") {
            await page
              .getByRole("button", { name: /General \/ corporate|Général \/ corporatif/i })
              .click();
            assert.equal(
              await page.locator('main a[href^="mailto:"]').getAttribute("href"),
              "mailto:placeafrique.ca@gmail.com",
            );
          }
          if (path === "/gift-cards") {
            assert.equal(await page.locator("main input, main textarea").count(), 0);
            assert.equal(await page.locator('main a[href="tel:+14509994999"]').count(), 1);
            assert.equal(
              (await page.locator("main h1").innerText()).toLowerCase(),
              lang === "fr" ? "cartes-cadeaux" : "gift cards",
            );
          }
          if (path === "/track") {
            await page.getByRole("button", { name: /^(Phone|Téléphone)$/ }).click();
            assert.equal(await page.locator("main form").count(), 0);
            assert.equal(await page.locator('main a[href="tel:+14509994999"]').count(), 1);
          }
          if (path === "/careers") {
            assert.equal(await page.locator("main form").count(), 0);
            assert.equal(
              await page.locator("main a[href^='tel:']").first().getAttribute("href"),
              "tel:+14509994999",
            );
          }
          console.log(
            `PASS ${lang} ${width}px ${path} · HTTP, layout, accessibility and page interactions`,
          );
        }
        assert.deepEqual(errors, [], "Client runtime errors");
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}

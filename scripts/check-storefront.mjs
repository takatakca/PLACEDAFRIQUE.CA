import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { verifyRelease } from "./verify-live.mjs";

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
  "/locations",
  "/locations/ndg",
  "/locations/saint-leonard",
  "/connect",
  "/phone-order",
  "/orders",
  "/checkout",
  "/help",
  "/about",
  "/around-the-web",
  "/offers",
];
const health = await fetch(origin + "/healthz");
assert.equal(health.status, 200);
const release = await health.json();
assert.equal(release.service, "place-afrique");
if (process.env.GITHUB_SHA) assert.equal(release.commit, process.env.GITHUB_SHA);

// The same read-only probe operators run against the live URL (docs/DEPLOYMENT.md), so CI keeps it honest.
const probe = await verifyRelease({ origin, expectedCommit: process.env.GITHUB_SHA });
assert.deepEqual(
  probe.failures,
  [],
  "Read-only release probe (scripts/verify-live.mjs) reported failures",
);
console.log(`Release probe verified · ${probe.checks.length} read-only GET checks on ${origin}`);

const facts = await fetch(origin + "/llms.txt");
assert.equal(facts.status, 200);
assert.doesNotMatch(await facts.text(), /clover.com\/online-ordering/);
for (const form of ["sign-in", "sign-up", "forgot-password"]) {
  const result = await fetch(origin + "/account/" + form);
  assert.equal(new URL(result.url).pathname, "/account");
  assert.equal(result.status, 200);
}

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
                  value: JSON.stringify({
                    lang,
                    preferredLanguage: lang,
                    selectedLocationId: "loc-saint-leonard",
                    locationId: "loc-ndg-somerled",
                  }),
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
          const body = await page.locator("main").innerText();
          assert.doesNotMatch(
            body,
            /request a callback|demander un rappel|null (avis|Google reviews)|gagnez des points|earn points/i,
          );
          if (path === "/connect") {
            assert.equal(await page.locator("main form, main input").count(), 0);
            assert.equal(
              await page.locator('main a[href^="https://www.google.com/maps/dir/"]').count(),
              2,
            );
          }
          if (path === "/menu") {
            assert.equal(
              await page.locator('[data-chip="most-ordered"], #most-ordered').count(),
              0,
            );
            assert.equal(await page.locator("[data-chip]").count(), 6);
          }
          if (path === "/locations/saint-leonard") {
            assert.doesNotMatch(
              body,
              /Direct (only|seulement)|This location is closed|Cet emplacement est fermé/i,
            );
            assert.ok((await page.locator('main a[href="tel:+14509994999"]').count()) >= 1);
          }
          if (path === "/order") {
            const delivery = page
              .locator("main")
              .getByRole("button", { name: /^(Delivery|Livraison)$/i });
            await delivery.click();
            assert.equal(await delivery.getAttribute("aria-pressed"), "true");
            assert.equal(await page.getByRole("dialog").count(), 0);
            assert.doesNotMatch(body, /most ordered|plus commandés|en rabais|on sale/i);
          }
          if (path === "/orders" || path === "/checkout") {
            const header = page.locator("header").first();
            await header
              .getByRole("button", { name: /Search the menu|Rechercher au menu/i })
              .click();
            const search = page.getByRole("textbox", {
              name: /Search the menu|Rechercher au menu/i,
            });
            await search.waitFor({ state: "visible", timeout: 4000 });
            await search.press("Escape");
            await search.waitFor({ state: "hidden", timeout: 4000 });
            if (width === 390)
              await header.getByRole("button", { name: /Open menu|Ouvrir le menu/i }).click();
            await header.getByRole("button", { name: /^(Order now|Commander)$/i }).click();
            const sheet = page.getByRole("dialog", {
              name: /Order your way|Commandez à votre façon/i,
            });
            await sheet.waitFor({ state: "visible", timeout: 4000 });
            assert.doesNotMatch(await sheet.innerText(), /points|delivery app|app de livraison/i);
            await sheet.getByRole("button", { name: /Place Afrique.*NDG/i }).click();
            const picker = page.getByRole("dialog", {
              name: /Choose a location|Choisir un emplacement/i,
            });
            await picker.waitFor({ state: "visible", timeout: 4000 });
            assert.equal(await page.getByRole("dialog").count(), 1);
            assert.doesNotMatch(
              await picker.innerText(),
              /This location is closed|Cet emplacement est fermé/i,
            );
            assert.equal(
              await picker.getByRole("link", { name: /Saint-Léonard/i }).getAttribute("href"),
              "tel:+14509994999",
            );
            await page.keyboard.press("Escape");
            await picker.waitFor({ state: "hidden", timeout: 4000 });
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
        // A drink has no mandatory choices. Exercise a real SKU without
        // leaving the isolated GET-only context or submitting an order.
        await page.goto(origin + "/order?item=ginger-ale", { waitUntil: "networkidle" });
        const drink = page.getByRole("dialog", { name: /ginger ale/i });
        await drink
          .getByRole("button", { name: /Add to order|Ajouter à la commande/i })
          .click({ timeout: 5000 });
        const cart = page.getByRole("dialog", { name: /Your order|Votre commande/i });
        await cart.waitFor({ state: "visible", timeout: 5000 });
        assert.match(await cart.innerText(), /\$3\.00/);
        await cart
          .getByRole("button", { name: /Increase quantity|Augmenter la quantité/i })
          .click();
        assert.match(await cart.innerText(), /\$6\.00/);
        await cart.getByRole("button", { name: /Decrease quantity|Diminuer la quantité/i }).click();
        assert.match(await cart.innerText(), /\$3\.00/);
        await cart.getByRole("button", { name: /Remove|Retirer/i }).click();
        assert.equal(await cart.getByRole("button", { name: /Continue|Continuer/i }).count(), 0);
        console.log(`Cart verified ${lang} ${width}px · add, increase, decrease and remove`);
        // In an isolated build checkout must not request details or offer an unusable payment.
        await page.goto(origin + "/order?item=ginger-ale", { waitUntil: "networkidle" });
        await drink
          .getByRole("button", { name: /Add to order|Ajouter à la commande/i })
          .click({ timeout: 5000 });
        await cart
          .getByRole("button", { name: /^(Continue|Continuer)$/i })
          .click({ timeout: 5000 });
        await page.waitForURL(origin + "/checkout", { timeout: 5000 });
        // A telephone link is also visible on the previous route during client navigation.
        const checkout = page.locator("main").filter({
          has: page.getByRole("heading", { name: /Order by phone|Commander par téléphone/i }),
        });
        const unavailable = /Online ordering is unavailable|La commande en ligne est indisponible/i;
        await checkout
          .getByRole("status")
          .filter({ hasText: unavailable })
          .waitFor({ state: "visible", timeout: 12000 });
        assert.equal(await checkout.locator('a[href="tel:+14509994999"]').count(), 1);
        const summary = await checkout.innerText();
        assert.match(summary, unavailable);
        assert.match(summary, /ginger ale|gingembre/i);
        assert.equal(await page.locator("main input, main textarea, main form").count(), 0);
        assert.equal(
          await page.getByRole("button", { name: /^(Place order|Commander)\s*·/i }).count(),
          0,
        );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          true,
        );
        console.log(
          `Phone checkout verified ${lang} ${width}px · retained item, no payment or contact fields`,
        );
        assert.deepEqual(errors, [], "Client runtime errors");
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}

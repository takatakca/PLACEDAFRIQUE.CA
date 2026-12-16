import { describe, expect, it } from "vitest";
import {
  PAGES,
  assessHealth,
  assessLlms,
  assessPage,
  assessRobots,
  assessSitemap,
  menuSummary,
  parseArgs,
  searchableText,
  verifyRelease,
  visibleText,
} from "./verify-live.mjs";

const SITE = "https://placeafrique.on2go.ca";
const COMMIT = "0123456789abcdef0123456789abcdef01234567";
const PHONE_AND_ADDRESSES =
  "<p>6280 Av. Somerled, Montréal</p><p>5839 Rue Jean-Talon E, Montréal</p><p>(450) 999-4999</p>";

function html(path, { body = "", head = "", canonical = `${SITE}${path}` } = {}) {
  return (
    `<!doctype html><html lang="en-CA"><head><title>Place Afrique</title>` +
    `<link rel="canonical" href="${canonical}"/>` +
    `<meta name="description" content="Samosas, skewers and empanadas in Montréal"/>${head}</head>` +
    `<body><main><h1>Place Afrique</h1>${body}</main></body></html>`
  );
}

/** A site that behaves like the dedicated Place Afrique build. */
function dedicatedSite() {
  const routes = {
    "/healthz": {
      type: "application/json",
      body: JSON.stringify({ status: "ok", service: "place-afrique", commit: COMMIT }),
    },
    "/robots.txt": {
      type: "text/plain; charset=utf-8",
      body: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
    },
    "/sitemap.xml": {
      type: "application/xml",
      body:
        "<urlset>" +
        ["/", "/menu", "/order", "/contact", "/about", "/careers"]
          .map((path) => `<url><loc>${SITE}${path === "/" ? "/" : path}</loc></url>`)
          .join("") +
        "</urlset>",
    },
    "/llms.txt": {
      type: "text/plain; charset=utf-8",
      body: "# Place Afrique\n\n> Samosas, jamaican patties and skewers in Montréal.\n",
    },
  };
  for (const { path, menu, phone, addresses } of PAGES) {
    const body = [
      phone || addresses ? PHONE_AND_ADDRESSES : "",
      menu ? "<p>6 categories · 10 products</p>" : "",
    ].join("");
    routes[path] = {
      type: "text/html; charset=utf-8",
      body: html(path, {
        body,
        // Hydration data carries the whole catalogue; only what a visitor or crawler reads counts.
        head: `<script>window.__DATA__={"catalogue":["pizza","poutine","BMBD","PPP"]}</script>`,
      }),
    };
  }
  return routes;
}

function fakeFetch(routes, calls = []) {
  return async (url, init) => {
    calls.push({ url, method: init?.method });
    const route = routes[new URL(url).pathname];
    if (!route) return new Response("not found", { status: 404 });
    return new Response(route.body, {
      status: route.status ?? 200,
      headers: { "content-type": route.type ?? "text/html; charset=utf-8", ...route.headers },
    });
  };
}

const okResponse = (body, type = "text/html", status = 200, extra = {}) => ({
  ok: true,
  url: "x",
  status,
  type,
  body,
  location: null,
  ...extra,
});
const failedIds = (checks) => checks.filter((entry) => !entry.ok).map((entry) => entry.id);

describe("text extraction", () => {
  it("reads what a visitor and a crawler read, not hydration scripts", () => {
    const page = html("/", {
      body: "<p>Fish &amp; chips&nbsp;&#x27;ok&#39;</p>",
      head:
        `<script>var catalogue="pizza"</script>` +
        `<script type="application/ld+json">{"name":"Place Afrique BMBD"}</script>` +
        `<meta property="og:description" content="Poutine &amp; more"/>`,
    });
    expect(visibleText(page)).toContain("Fish & chips 'ok'");
    expect(visibleText(page)).not.toMatch(/pizza|BMBD/);
    const seo = searchableText(page);
    expect(seo).not.toMatch(/pizza/);
    expect(seo).toMatch(/BMBD/);
    expect(seo).toMatch(/Poutine & more/);
  });

  it("parses the menu header in English and French", () => {
    expect(menuSummary("6 categories · 10 products The full menu")).toMatchObject({
      categories: 6,
      products: 10,
    });
    expect(menuSummary("17 catégories · 193 produits")).toMatchObject({ products: 193 });
    expect(menuSummary("Menu coming soon")).toBeNull();
  });
});

describe("assessHealth", () => {
  const healthy = JSON.stringify({ status: "ok", service: "place-afrique", commit: COMMIT });

  it("passes for the dedicated build and a matching full or short commit", () => {
    expect(failedIds(assessHealth(okResponse(healthy, "application/json"), COMMIT))).toEqual([]);
    expect(
      failedIds(assessHealth(okResponse(healthy, "application/json"), COMMIT.slice(0, 7))),
    ).toEqual([]);
  });

  it("fails on the shared BMBD service, a missing commit and a different commit", () => {
    const shared = JSON.stringify({ status: "ok", service: "bmbd", commit: "f".repeat(40) });
    expect(failedIds(assessHealth(okResponse(shared, "application/json"), COMMIT))).toEqual([
      "healthz.service",
      "healthz.commit.match",
    ]);
    const unstamped = JSON.stringify({ status: "ok", service: "place-afrique", commit: null });
    expect(failedIds(assessHealth(okResponse(unstamped, "application/json")))).toEqual([
      "healthz.commit.present",
    ]);
  });

  it("fails clearly when the host is unreachable or answers garbage", () => {
    expect(failedIds(assessHealth({ ok: false, error: "fetch failed (ECONNREFUSED)" }))).toEqual([
      "healthz.reachable",
    ]);
    expect(failedIds(assessHealth(okResponse("<html>", "text/html", 502)))).toEqual([
      "healthz.http",
      "healthz.json",
      "healthz.status",
      "healthz.service",
      "healthz.commit.present",
    ]);
  });
});

describe("assessPage", () => {
  const home = PAGES[0];

  it("passes a Place Afrique page", () => {
    const page = okResponse(html("/", { body: PHONE_AND_ADDRESSES }));
    expect(failedIds(assessPage(home, page))).toEqual([]);
  });

  it("flags visible foreign-brand text but ignores hydration data", () => {
    const body = `${PHONE_AND_ADDRESSES}<p>Pizza double · poutine · franchise · bmbd.ca@gmail.com</p>`;
    const failures = failedIds(assessPage(home, okResponse(html("/", { body }))));
    expect(failures).toEqual(["/.leak.bmbd", "/.leak.pizza", "/.leak.poutine", "/.leak.franchise"]);
  });

  it("flags a missing phone or address, a foreign canonical and a redirect", () => {
    const bare = okResponse(html("/", { canonical: "https://bmbd.ca/" }));
    expect(failedIds(assessPage(home, bare))).toEqual([
      "/.canonical",
      "/.phone",
      "/.address.ndg",
      "/.address.saint-leonard",
    ]);
    const redirect = okResponse("", "text/html", 301, { location: "https://placeafrique.ca/" });
    const [only] = assessPage(home, redirect);
    expect(only).toMatchObject({ id: "/.http", ok: false });
    expect(only.detail).toContain("https://placeafrique.ca/");
  });

  it("checks the number of dishes on /menu", () => {
    const menu = PAGES.find((page) => page.menu);
    const body = (count) => `<p>6 categories · ${count} products</p>`;
    expect(failedIds(assessPage(menu, okResponse(html("/menu", { body: body(10) }))))).toEqual([]);
    expect(failedIds(assessPage(menu, okResponse(html("/menu", { body: body(193) }))))).toEqual([
      "/menu.products",
    ]);
  });
});

describe("robots, sitemap and llms.txt", () => {
  it("require the official domain", () => {
    expect(
      failedIds(assessRobots(okResponse(`Sitemap: ${SITE}/sitemap.xml`, "text/plain"))),
    ).toEqual([]);
    expect(
      failedIds(assessRobots(okResponse("Sitemap: https://bmbd.ca/sitemap.xml", "text/plain"))),
    ).toEqual(["/robots.txt.sitemap"]);
    const urls = (host) =>
      ["a", "b", "c", "d", "e"].map((name) => `<loc>${host}/${name}</loc>`).join("");
    expect(failedIds(assessSitemap(okResponse(urls(SITE), "application/xml")))).toEqual([]);
    expect(
      failedIds(assessSitemap(okResponse(urls("https://bmbd.ca"), "application/xml"))),
    ).toEqual(["/sitemap.xml.host"]);
  });

  it("requires the brand heading and no foreign dishes in llms.txt", () => {
    expect(failedIds(assessLlms(okResponse("# Place Afrique\n\nSkewers.", "text/plain")))).toEqual(
      [],
    );
    expect(failedIds(assessLlms(okResponse("# BMBD\n\nPizza and poutine.", "text/plain")))).toEqual(
      ["/llms.txt.brand", "/llms.txt.leak.bmbd", "/llms.txt.leak.pizza", "/llms.txt.leak.poutine"],
    );
  });
});

describe("verifyRelease", () => {
  it("is green for the dedicated build and only ever sends GET requests to the origin", async () => {
    const calls = [];
    const result = await verifyRelease({
      origin: "http://127.0.0.1:4173",
      expectedCommit: COMMIT,
      fetchImpl: fakeFetch(dedicatedSite(), calls),
    });
    expect(result.failures).toEqual([]);
    expect(result.checks.length).toBeGreaterThan(60);
    expect(result.observed).toMatchObject({ service: "place-afrique", commit: COMMIT });
    expect(new Set(calls.map((call) => call.method))).toEqual(new Set(["GET"]));
    expect(calls.every((call) => call.url.startsWith("http://127.0.0.1:4173/"))).toBe(true);
  });

  it("is red for a shared BMBD deployment", async () => {
    const routes = dedicatedSite();
    routes["/healthz"].body = JSON.stringify({
      status: "ok",
      service: "bmbd",
      commit: "f".repeat(40),
    });
    routes["/menu"].body = html("/menu", {
      body: "<p>17 catégories · 193 produits Pizza Poutine</p>",
    });
    routes["/careers"].body = html("/careers", { body: "<p>Écrire à bmbd.ca@gmail.com</p>" });
    const result = await verifyRelease({
      origin: SITE,
      expectedCommit: COMMIT,
      fetchImpl: fakeFetch(routes),
    });
    expect(failedIds(result.checks)).toEqual(
      expect.arrayContaining([
        "healthz.service",
        "healthz.commit.match",
        "/menu.products",
        "/menu.leak.pizza",
        "/menu.leak.poutine",
        "/careers.leak.bmbd",
      ]),
    );
    expect(result.observed).toMatchObject({
      service: "bmbd",
      menu: "17 catégories · 193 produits",
    });
  });

  it("stops after one request when the origin does not answer", async () => {
    const calls = [];
    const result = await verifyRelease({
      origin: "https://placeafrique.ca",
      fetchImpl: async (url, init) => {
        calls.push({ url, method: init.method });
        throw Object.assign(new TypeError("fetch failed"), { cause: { code: "ECONNREFUSED" } });
      },
    });
    expect(calls).toHaveLength(1);
    expect(failedIds(result.checks)).toEqual(["healthz.reachable", "origin.reachable"]);
    expect(result.checks[0].detail).toContain("ECONNREFUSED");
  });
});

describe("parseArgs", () => {
  it("uses the official domain by default and reads flags and environment", () => {
    expect(parseArgs([], {})).toMatchObject({
      origin: SITE,
      siteUrl: SITE,
      expectedProducts: 10,
      json: false,
    });
    expect(
      parseArgs([
        "--origin",
        "http://127.0.0.1:4173/",
        "--commit",
        COMMIT,
        "--products",
        "12",
        "--json",
      ]),
    ).toMatchObject({
      origin: "http://127.0.0.1:4173",
      expectedCommit: COMMIT,
      expectedProducts: 12,
      json: true,
    });
    expect(
      parseArgs([], { EXPECT_COMMIT: COMMIT, VERIFY_LIVE_ORIGIN: "https://example.test" }),
    ).toMatchObject({ expectedCommit: COMMIT, origin: "https://example.test" });
  });

  it("rejects unsafe or malformed input", () => {
    expect(() => parseArgs(["--origin", "http://placeafrique.on2go.ca"])).toThrow(/https/);
    expect(() => parseArgs(["--origin", "not a url"])).toThrow(/absolute URL/);
    expect(() => parseArgs(["--commit", "xyz"])).toThrow(/hexadecimal/);
    expect(() => parseArgs(["--products", "0"])).toThrow(/positive integer/);
    expect(() => parseArgs(["--commit"])).toThrow(/needs a value/);
    expect(() => parseArgs(["--post"])).toThrow(/Unknown argument/);
  });
});

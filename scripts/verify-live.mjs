#!/usr/bin/env node
/**
 * Read-only LIVE probe for the Place Afrique storefront.
 *
 * It answers one question with evidence: is this URL serving the dedicated Place Afrique build,
 * at the expected commit, with the brand's own content and no leftovers from the shared BMBD host
 * or the PPP reference site?
 *
 * Safety: HTTP GET only. No cookies, no sign-in, no forms, no cart, no orders, no payments, no
 * writes of any kind. TLS verification is never disabled. Nothing is sent anywhere but the target.
 *
 * Usage:
 *   node scripts/verify-live.mjs [--origin <url>] [--site-url <url>] [--commit <sha>]
 *                                [--products <n>] [--json]
 * Environment fallbacks: VERIFY_LIVE_ORIGIN, VERIFY_LIVE_SITE_URL, EXPECT_COMMIT.
 * Behind an HTTPS proxy (sandbox, CI runner) on Node 22+, add NODE_USE_ENV_PROXY=1.
 *
 * Exit codes: 0 every check passed, 1 at least one check failed, 2 usage error.
 */
import { pathToFileURL } from "node:url";

export const DEFAULT_ORIGIN = "https://placeafrique.on2go.ca";
export const DEFAULT_SITE_URL = "https://placeafrique.on2go.ca";
export const SERVICE = "place-afrique";
/** The dedicated build serves ten Clover items (src/config/brands.ts). */
export const EXPECTED_PRODUCTS = 10;
const USER_AGENT =
  "PlaceAfriqueVerifyLive/1.0 (read-only GET; +https://github.com/takatakca/PLACEDAFRIQUE.CA)";
const TIMEOUT_MS = 15_000;

export const PHONE = /450[-. ]999[-. ]4999|\(450\)\s?999[-. ]4999/;

/** Matt's two addresses (2026-12-05/06). The Saint-Léonard postal code is still unknown, so it is not asserted. */
export const ADDRESSES = {
  ndg: { label: "6280 Somerled (NDG)", pattern: /\b6280[,\s]+(?:[\p{L}.]+\s+)?Somerled\b/iu },
  "saint-leonard": {
    label: "5839 Jean-Talon E (Saint-Léonard)",
    pattern: /\b5839[,\s]+(?:[\p{L}.]+\s+)?Jean-Talon\b/iu,
  },
};

/** Text that must never appear on a Place Afrique page. Each entry was seen on the shared host or the PPP clone. */
export const FORBIDDEN = [
  { id: "bmbd", pattern: /\bBMBD\b/i, why: "content of the shared BMBD host" },
  { id: "ppp", pattern: /\bPPP\b|pppmtl/i, why: "PPP reference-site leftover" },
  { id: "montrealhub", pattern: /montreal\s?hub/i, why: "PPP mobile-app leftover" },
  { id: "pizza", pattern: /pizza/i, why: "not a Place Afrique dish (shared catalogue)" },
  { id: "poutine", pattern: /poutine/i, why: "not a Place Afrique dish (shared catalogue)" },
  { id: "franchise", pattern: /franchis/i, why: "no sourced franchise copy (blocker B7)" },
];

export const PAGES = [
  { path: "/", phone: true, addresses: ["ndg", "saint-leonard"] },
  { path: "/menu", menu: true },
  { path: "/order" },
  { path: "/contact", phone: true },
  { path: "/about" },
  { path: "/careers" },
  { path: "/locations", phone: true, addresses: ["ndg", "saint-leonard"] },
  { path: "/locations/ndg" },
  { path: "/locations/saint-leonard" },
  { path: "/faq" },
  { path: "/gift-cards" },
  { path: "/rewards" },
];

const check = (id, ok, detail) => ({ id, ok: Boolean(ok), detail });

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&([a-z]+);/gi, (whole, name) => ENTITIES[name.toLowerCase()] ?? whole);
}

/** Text a visitor reads: tags, scripts, styles and comments removed, entities decoded. */
export function visibleText(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** Visible text plus the SEO strings a crawler reads: meta content and JSON-LD (never other scripts). */
export function searchableText(html) {
  const metas = [...html.matchAll(/<meta\b[^>]*?\bcontent=(?:"([^"]*)"|'([^']*)')[^>]*>/gi)].map(
    (match) => match[1] ?? match[2] ?? "",
  );
  const jsonLd = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ].map((match) => match[1]);
  return [visibleText(html), decodeEntities(metas.join(" ")), decodeEntities(jsonLd.join(" "))]
    .join(" ")
    .replace(/\s+/g, " ");
}

function excerpt(text, index, length) {
  return text.slice(Math.max(0, index - 30), index + length + 30).trim();
}

function findLeaks(text) {
  const leaks = [];
  for (const { id, pattern, why } of FORBIDDEN) {
    const global = new RegExp(
      pattern.source,
      pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g",
    );
    const matches = [...text.matchAll(global)];
    if (matches.length > 0) {
      const first = matches[0];
      leaks.push({
        id,
        why,
        count: matches.length,
        sample: excerpt(text, first.index, first[0].length),
      });
    }
  }
  return leaks;
}

export function assessHealth(res, expectedCommit) {
  if (!res.ok) return [check("healthz.reachable", false, res.error)];
  let data = null;
  try {
    data = JSON.parse(res.body);
  } catch {
    // Reported below as a failed healthz.json check.
  }
  const commit = typeof data?.commit === "string" ? data.commit.toLowerCase() : null;
  const checks = [
    check("healthz.http", res.status === 200, `HTTP ${res.status}`),
    check("healthz.json", data !== null && typeof data === "object", "JSON body"),
    check("healthz.status", data?.status === "ok", `status=${JSON.stringify(data?.status)}`),
    check(
      "healthz.service",
      data?.service === SERVICE,
      `expected ${SERVICE}, observed ${JSON.stringify(data?.service)}`,
    ),
    check(
      "healthz.commit.present",
      commit !== null && /^[a-f0-9]{40}$/.test(commit),
      `commit=${JSON.stringify(data?.commit)}`,
    ),
  ];
  if (expectedCommit) {
    const wanted = expectedCommit.toLowerCase();
    checks.push(
      check(
        "healthz.commit.match",
        commit !== null && commit.startsWith(wanted),
        `expected ${wanted}, observed ${commit ?? "none"}`,
      ),
    );
  }
  return checks;
}

function httpChecks(path, res, typePattern) {
  if (!res.ok) return [check(`${path}.http`, false, res.error)];
  if (res.status >= 300 && res.status < 400) {
    return [check(`${path}.http`, false, `HTTP ${res.status} redirect to ${res.location ?? "?"}`)];
  }
  return [
    check(`${path}.http`, res.status === 200, `HTTP ${res.status}`),
    check(`${path}.type`, typePattern.test(res.type), `content-type ${res.type || "none"}`),
  ];
}

/** "6 categories · 10 products" (EN) or "17 catégories · 193 produits" (FR) from the /menu header. */
export function menuSummary(text) {
  const match = text.match(
    /(\d+)\s+(?:categories|catégories)\s*[·/|,-]?\s*(\d+)\s+(?:products|produits|articles)/i,
  );
  return match ? { categories: Number(match[1]), products: Number(match[2]), raw: match[0] } : null;
}

function canonicalOf(html) {
  const tag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0] ?? "";
  return tag.match(/\bhref=["']([^"']+)["']/i)?.[1] ?? null;
}

export function assessPage(
  page,
  res,
  { siteUrl = DEFAULT_SITE_URL, expectedProducts = EXPECTED_PRODUCTS } = {},
) {
  const checks = httpChecks(page.path, res, /html/i);
  if (!res.ok || res.status !== 200) return checks;
  const html = res.body;
  const text = searchableText(html);
  checks.push(check(`${page.path}.brand`, /Place Afrique/i.test(text), "brand name present"));
  const canonical = canonicalOf(html);
  checks.push(
    check(
      `${page.path}.canonical`,
      canonical !== null && (canonical === siteUrl || canonical.startsWith(`${siteUrl}/`)),
      `canonical ${canonical ?? "missing"} (expected under ${siteUrl})`,
    ),
  );
  if (page.phone)
    checks.push(check(`${page.path}.phone`, PHONE.test(text), "450-999-4999 present"));
  for (const key of page.addresses ?? []) {
    const { label, pattern } = ADDRESSES[key];
    checks.push(check(`${page.path}.address.${key}`, pattern.test(text), label));
  }
  if (page.menu) {
    const summary = menuSummary(text);
    checks.push(
      check(
        `${page.path}.products`,
        summary !== null && summary.products === expectedProducts,
        summary
          ? `${summary.categories} categories, ${summary.products} products (expected ${expectedProducts})`
          : "menu summary not found",
      ),
    );
  }
  const leaks = findLeaks(text);
  if (leaks.length === 0) {
    checks.push(
      check(`${page.path}.leaks`, true, "no BMBD, PPP, pizza, poutine or franchise text"),
    );
  }
  for (const leak of leaks) {
    checks.push(
      check(`${page.path}.leak.${leak.id}`, false, `${leak.count}× ${leak.why}: "${leak.sample}"`),
    );
  }
  return checks;
}

export function assessRobots(res, siteUrl = DEFAULT_SITE_URL) {
  const checks = httpChecks("/robots.txt", res, /text\/plain/i);
  if (res.ok && res.status === 200) {
    checks.push(
      check(
        "/robots.txt.sitemap",
        res.body.split(/\r?\n/).some((line) => line.trim() === `Sitemap: ${siteUrl}/sitemap.xml`),
        `Sitemap: ${siteUrl}/sitemap.xml`,
      ),
    );
  }
  return checks;
}

export function assessSitemap(res, siteUrl = DEFAULT_SITE_URL) {
  const checks = httpChecks("/sitemap.xml", res, /xml/i);
  if (res.ok && res.status === 200) {
    const locs = [...res.body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1]);
    const foreign = locs.filter((loc) => loc !== siteUrl && !loc.startsWith(`${siteUrl}/`));
    checks.push(check("/sitemap.xml.urls", locs.length >= 5, `${locs.length} URLs`));
    checks.push(
      check(
        "/sitemap.xml.host",
        locs.length > 0 && foreign.length === 0,
        foreign.length === 0
          ? `all URLs under ${siteUrl}`
          : `${foreign.length} foreign, e.g. ${foreign[0]}`,
      ),
    );
  }
  return checks;
}

export function assessLlms(res) {
  const checks = httpChecks("/llms.txt", res, /text\//i);
  if (res.ok && res.status === 200) {
    checks.push(
      check(
        "/llms.txt.brand",
        /^#\s*Place Afrique\b/.test(res.body),
        "starts with # Place Afrique",
      ),
    );
    const leaks = findLeaks(res.body);
    if (leaks.length === 0) checks.push(check("/llms.txt.leaks", true, "no foreign-brand text"));
    for (const leak of leaks) {
      checks.push(
        check(`/llms.txt.leak.${leak.id}`, false, `${leak.count}× ${leak.why}: "${leak.sample}"`),
      );
    }
  }
  return checks;
}

function describeError(error) {
  const cause = error?.cause?.code ?? error?.cause?.message;
  return `${error?.name ?? "Error"}: ${error?.message ?? String(error)}${cause ? ` (${cause})` : ""}`;
}

async function get(fetchImpl, origin, path, timeoutMs) {
  const url = new URL(path, origin).toString();
  try {
    const res = await fetchImpl(url, {
      method: "GET",
      redirect: "manual",
      headers: { "user-agent": USER_AGENT, accept: "*/*" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    return {
      ok: true,
      url,
      status: res.status,
      type: res.headers.get("content-type") ?? "",
      location: res.headers.get("location"),
      body: await res.text(),
    };
  } catch (error) {
    return { ok: false, url, error: describeError(error) };
  }
}

/**
 * Runs every check against `origin` with GET requests only.
 * `siteUrl` is the official public URL that canonical links, robots.txt and the sitemap must use.
 */
export async function verifyRelease({
  origin = DEFAULT_ORIGIN,
  siteUrl = DEFAULT_SITE_URL,
  expectedCommit,
  expectedProducts = EXPECTED_PRODUCTS,
  fetchImpl = globalThis.fetch,
  timeoutMs = TIMEOUT_MS,
} = {}) {
  const fetchPath = (path) => get(fetchImpl, origin, path, timeoutMs);
  const health = await fetchPath("/healthz");
  const checks = assessHealth(health, expectedCommit);
  let observed = { service: null, commit: null, menu: null };
  try {
    const data = JSON.parse(health.body);
    observed = { ...observed, service: data.service ?? null, commit: data.commit ?? null };
  } catch {
    // Unreachable or not JSON: already reported by assessHealth.
  }
  if (!health.ok) {
    checks.push(
      check("origin.reachable", false, `${origin} did not answer; the other checks were skipped`),
    );
    return finish({ origin, siteUrl, observed, checks });
  }
  for (const page of PAGES) {
    const res = await fetchPath(page.path);
    checks.push(...assessPage(page, res, { siteUrl, expectedProducts }));
    if (page.menu && res.ok) {
      observed.menu = menuSummary(visibleText(res.body))?.raw ?? null;
    }
  }
  checks.push(...assessRobots(await fetchPath("/robots.txt"), siteUrl));
  checks.push(...assessSitemap(await fetchPath("/sitemap.xml"), siteUrl));
  checks.push(...assessLlms(await fetchPath("/llms.txt")));
  return finish({ origin, siteUrl, observed, checks });
}

function finish({ origin, siteUrl, observed, checks }) {
  return { origin, siteUrl, observed, checks, failures: checks.filter((entry) => !entry.ok) };
}

const COMMIT_ARGUMENT = /^[a-f0-9]{7,40}$/i;

export function parseArgs(argv, env = {}) {
  const options = {
    origin: env.VERIFY_LIVE_ORIGIN || DEFAULT_ORIGIN,
    siteUrl: env.VERIFY_LIVE_SITE_URL || DEFAULT_SITE_URL,
    expectedCommit: env.EXPECT_COMMIT || undefined,
    expectedProducts: EXPECTED_PRODUCTS,
    json: false,
  };
  const valueOf = (name, index) => {
    const value = argv[index + 1];
    if (value === undefined || value.startsWith("--")) throw new Error(`${name} needs a value`);
    return value;
  };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === "--json") options.json = true;
    else if (argument === "--origin") options.origin = valueOf(argument, index++);
    else if (argument === "--site-url") options.siteUrl = valueOf(argument, index++);
    else if (argument === "--commit") options.expectedCommit = valueOf(argument, index++);
    else if (argument === "--products")
      options.expectedProducts = Number(valueOf(argument, index++));
    else throw new Error(`Unknown argument ${argument}`);
  }
  for (const [name, value] of [
    ["origin", options.origin],
    ["site-url", options.siteUrl],
  ]) {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error(`--${name} must be an absolute URL, got ${value}`);
    }
    if (url.protocol !== "https:" && url.hostname !== "127.0.0.1" && url.hostname !== "localhost") {
      throw new Error(`--${name} must use https (only localhost may use http), got ${value}`);
    }
  }
  options.origin = options.origin.replace(/\/+$/, "");
  options.siteUrl = options.siteUrl.replace(/\/+$/, "");
  if (options.expectedCommit !== undefined && !COMMIT_ARGUMENT.test(options.expectedCommit)) {
    throw new Error(
      `--commit must be 7 to 40 hexadecimal characters, got ${options.expectedCommit}`,
    );
  }
  if (!Number.isInteger(options.expectedProducts) || options.expectedProducts < 1) {
    throw new Error("--products must be a positive integer");
  }
  return options;
}

export function formatReport(result) {
  const lines = [
    `Place Afrique read-only probe · ${new Date().toISOString()}`,
    `Origin ${result.origin} · official URL expected ${result.siteUrl}`,
    "",
    ...result.checks.map((entry) => `${entry.ok ? "PASS" : "FAIL"} ${entry.id} · ${entry.detail}`),
    "",
    `Observed service=${result.observed.service} commit=${result.observed.commit} menu="${result.observed.menu ?? ""}"`,
    result.failures.length === 0
      ? `RESULT: PASS · ${result.checks.length} checks`
      : `RESULT: FAIL · ${result.failures.length} of ${result.checks.length} checks failed`,
  ];
  return lines.join("\n");
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2), process.env);
  } catch (error) {
    console.error(`verify-live: ${error.message}`);
    console.error(
      "Usage: node scripts/verify-live.mjs [--origin <url>] [--site-url <url>] [--commit <sha>] [--products <n>] [--json]",
    );
    process.exit(2);
  }
  const result = await verifyRelease(options);
  console.log(options.json ? JSON.stringify(result, null, 2) : formatReport(result));
  process.exitCode = result.failures.length === 0 ? 0 : 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}

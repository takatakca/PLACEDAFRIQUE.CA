import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

// No merchant credentials, forwarded environment, redirects or non-local targets.
const healthOnly = process.argv[2] === "--health";
const revision = healthOnly ? process.env.PLACE_AFRIQUE_REVISION : process.argv[2];
assert.match(revision ?? "", /^[a-f0-9]{40}$/, "Expected the full Git revision");
const port = process.env.NITRO_PORT || "3000";
assert.match(port, /^\d{1,5}$/);
const host = "placeafrique.on2go.ca";
const site = "https://" + host;

async function get(path, type) {
  const response = await fetch("http://127.0.0.1:" + port + path, {
    headers: { "x-forwarded-host": host, "x-forwarded-proto": "https" },
    redirect: "error",
    signal: AbortSignal.timeout(3000),
  });
  assert.equal(response.status, 200, path + " returned HTTP " + response.status);
  assert.equal(response.headers.get("content-type")?.split(";")[0], type, path);
  return response;
}

async function health() {
  const response = await get("/healthz", "application/json");
  const release = await response.json();
  assert.equal(release.status, "ok");
  assert.equal(release.service, "place-afrique");
  assert.equal(release.commit, revision, "Unexpected /healthz revision");
}

async function smokeTest() {
  // Omit SOURCE_COMMIT from the child so a missing build stamp cannot pass via the runtime fallback.
  const child = spawn(process.execPath, [".output/server/index.mjs"], {
    env: {
      NODE_ENV: "production",
      NITRO_HOST: "127.0.0.1",
      NITRO_PORT: port,
      PUBLIC_SITE_URL: site,
    },
    stdio: "inherit",
  });
  try {
    for (let attempt = 0; ; attempt++) {
      assert.equal(child.exitCode, null, "Nitro stopped during startup");
      try {
        await health();
        break;
      } catch (error) {
        if (error.cause?.code !== "ECONNREFUSED" || attempt >= 60) throw error;
        await delay(250);
      }
    }
    const robots = await (await get("/robots.txt", "text/plain")).text();
    assert.ok(robots.includes("Sitemap: " + site + "/sitemap.xml"), "Wrong sitemap in robots.txt");
    const sitemap = await (await get("/sitemap.xml", "application/xml")).text();
    for (const path of ["/", "/menu", "/order"]) {
      const target = site + path;
      assert.ok(sitemap.includes("<loc>" + target + "</loc>"), "Missing sitemap URL " + target);
      const html = await (await get(path, "text/html")).text();
      assert.match(html, /<main\b[^>]*>[\s\S]*?<h1\b/i, "Missing rendered title on " + path);
      assert.ok(
        [...html.matchAll(/<link\b[^>]*>/gi)].some(
          ([tag]) => tag.includes('rel="canonical"') && tag.includes('href="' + target + '"'),
        ),
        "Wrong canonical URL on " + path,
      );
    }
    const logo = await get("/brand/place-afrique.png", "image/png");
    assert.ok((await logo.arrayBuffer()).byteLength > 0, "Empty logo");
    assert.equal(child.exitCode, null, "Nitro stopped during checks");
    console.log("PASS Place Afrique", revision, "health, robots, sitemap, home, menu, order, logo");
  } finally {
    child.kill("SIGKILL");
  }
}

if (healthOnly) await health();
else await smokeTest();

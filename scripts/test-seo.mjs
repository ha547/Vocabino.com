import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const origin = "https://vocabino.com";
const build = process.argv.includes("--build");
const resourceTargets = ["/ielts-band-score-calculator","/ielts-study-plan","/ielts-vocabulary-practice","/ielts-writing-task-1-sample"];
const targets = ["/ielts-mock-test","/ielts-reading-practice-test","/ielts-listening-practice-test","/ielts-writing-practice","/ielts-speaking-practice"];

async function get(path, type) {
  if (build) {
    const filename = path === "/" ? "index.html" : path.slice(1) + (path.includes(".") ? "" : ".html");
    return readFile("dist/" + filename);
  }
  const response = await fetch(origin + path, { redirect: "follow", signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  assert.equal(response.url, origin + path, "Canonical URL must not redirect: " + path);
  if (type) assert.match(response.headers.get("content-type") ?? "", type, "Wrong MIME type: " + path);
  return Buffer.from(await response.arrayBuffer());
}
const sitemap = (await get("/sitemap.xml", /xml/i)).toString();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, new Set(urls).size);
for (const target of [...targets, ...resourceTargets]) assert.ok(urls.includes(origin + target));
const robots = (await get("/robots.txt", /text\/plain/i)).toString();
assert.match(robots, /Sitemap:\s*https:\/\/vocabino\.com\/sitemap\.xml/i);
const titles = new Set();
await Promise.all(urls.map(async url => {
  const path = new URL(url).pathname;
  const html = (await get(path, /text\/html/i)).toString();
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), "Canonical mismatch: " + url);
  assert.ok(html.includes('href="/favicon-192.png"'), "Missing favicon: " + url);
  assert.ok(html.includes(origin + "/og-vocabino.png"), "Missing raster social image: " + url);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert.ok(title && !titles.has(title), "Missing or duplicate page title: " + url);
  titles.add(title);
  assert.match(html, /<h1[ >]/i);
  assert.doesNotMatch(html, /name="robots"[^>]*content="[^"]*noindex/i);
  for (const schema of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(schema[1]);
  if (path === "/") for (const target of [...targets, ...resourceTargets]) assert.ok(html.includes('href="' + target + '"'), "Missing crawler-visible link: " + target);
  if (targets.includes(path)) {
    assert.ok(html.includes('href="/?practice='), "Missing practice entry link: " + path);
    assert.ok(html.includes("BreadcrumbList") && html.includes('aria-label="Breadcrumb"'), "Missing matching visible breadcrumbs: " + path);
  }
  if (path === "/ielts-listening-practice-test") {
    assert.ok(html.includes('src="/ielts-listening-sample.mjs"') && html.includes("data-sample-text"), "Listening sample is unavailable");
  }
  console.log("SEO page verified:", url);
}));
for (const [path, width, height] of [["/favicon-192.png",192,192],["/og-vocabino.png",1200,630]]) {
  const png = await get(path, /image\/png/i);
  assert.equal(png.subarray(0,8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), width);
  assert.equal(png.readUInt32BE(20), height);
}
const ico = await get("/favicon.ico", /image\//i);
assert.equal(ico.subarray(0,4).toString("hex"), "00000100");
assert.ok(ico.readUInt16LE(4) >= 3);
console.log("SEO checks passed for", urls.length, "pages, robots, sitemap and logo assets.");

if (!build) {
  const missing = await fetch(origin + "/vocabino-page-that-does-not-exist-seo-check", { signal: AbortSignal.timeout(20000), headers: { Accept: "text/html" } });
  assert.equal(missing.status, 404, "Unknown URL must return a real 404 status");
  const api = await fetch(origin + "/api/health", { signal: AbortSignal.timeout(20000) });
  assert.equal(api.status, 200, "API routing must continue working");
}
const { calculateOverallBand } = await import(build ? "../dist/ielts-band-calculator.mjs" : "../public/ielts-band-calculator.mjs");
for (const [scores, average, overall] of [[[7,6.5,6,7.5],6.75,7],[[6,6,6.5,6.5],6.25,6.5],[[7,7,6,6.5],6.625,6.5],[[0,0,0,0],0,0],[[9,9,9,9],9,9]]) {
  assert.deepEqual(calculateOverallBand(scores), { average, overall });
}
for (const invalid of [[7,6,5], [7,6,5,9.5], [7,6,5,6.2], [7,6,5,NaN], [7,6,5,"6"]]) assert.throws(() => calculateOverallBand(invalid), RangeError);
console.log("IELTS band score calculator rounding and validation passed.");

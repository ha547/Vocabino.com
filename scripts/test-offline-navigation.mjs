import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const origin = "https://vocabino.com";
const handlers = {};
const storage = new Map();
const normalize = key => new URL(typeof key === "string" ? key : key.url, origin).href;
const caches = {
  async open(name) {
    if (!storage.has(name)) storage.set(name, new Map());
    const cache = storage.get(name);
    return { async put(key, response) { cache.set(normalize(key), response.clone()); }, async match(key) { return cache.get(normalize(key))?.clone(); } };
  },
  async match(key, options) {
    return storage.get(options.cacheName)?.get(normalize(key))?.clone();
  },
};
let online = true;
vm.runInNewContext(await readFile("public/sw.js", "utf8"), {
  self: { location: { origin }, addEventListener: (type, handler) => { handlers[type] = handler; } },
  caches, URL, Response, console,
  fetch: async request => {
    if (!online) throw new Error("offline");
    const pathname = new URL(request.url || request, origin).pathname;
    return new Response(pathname === "/" ? "APP HOMEPAGE" : pathname === "/ielts-band-calculator.mjs" ? "export const example = 1;" : "STUDY GUIDE", { headers: { "Content-Type": pathname.endsWith(".mjs") ? "text/javascript" : "text/html" } });
  },
});
async function request(path, mode = "navigate") {
  let response;
  handlers.fetch({ request: { method: "GET", mode, url: origin + path }, respondWith: promise => { response = promise; } });
  assert.ok(response, "Expected service worker to handle " + path);
  return response;
}
assert.equal(await (await request("/")).text(), "APP HOMEPAGE");
assert.equal(await (await request("/ielts-study-plan")).text(), "STUDY GUIDE");
assert.equal(await (await request("/ielts-band-calculator.mjs", "cors")).text(), "export const example = 1;");
const offline = await caches.open("vocabino-offline-library");
await offline.put("/ielts-vocabulary-practice.html", new Response("SAVED GUIDE"));
online = false;
assert.equal(await (await request("/")).text(), "APP HOMEPAGE", "Guide must not overwrite root cache");
assert.equal(await (await request("/?practice=reading")).text(), "APP HOMEPAGE");
assert.equal(await (await request("/ielts-study-plan")).text(), "STUDY GUIDE");
assert.equal(await (await request("/ielts-vocabulary-practice")).text(), "SAVED GUIDE");
assert.equal(await (await request("/ielts-band-calculator.mjs", "cors")).text(), "export const example = 1;");
assert.equal((await request("/not-saved")).status, 503);
console.log("Offline navigation cache isolation and saved clean-URL guide tests passed.");

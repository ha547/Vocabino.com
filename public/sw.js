const RUNTIME_CACHE = "vocabino-runtime-v4";
const OFFLINE_CACHE = "vocabino-offline-library";
const OFFLINE_VERSION_KEY = "/__vocabino_offline_version__";
const CORE_URLS = ["/", "/index.html", "/favicon.svg", "/favicon-192.png", "/favicon.ico", "/manifest.webmanifest"];

// During a release an asset URL can briefly return the SPA's HTML fallback
// with status 200. Never treat that response as an installed test module.
function usableAsset(path, response) {
  if (!response?.ok || response.type === "opaque") return false;
  const type = (response.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (/\.m?js$/i.test(path)) return /^(application|text)\/(javascript|ecmascript)$/.test(type);
  if (/\.css$/i.test(path)) return type === "text/css";
  return true;
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(RUNTIME_CACHE);
    await Promise.all(CORE_URLS.map(async url => {
      try {
        const response = await fetch(url, { cache: "reload" });
        if (response.ok) await cache.put(url, response);
      } catch (error) {
        console.warn("Vocabino core cache skipped:", url, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Only rotate the small app-runtime cache. Never clear the user's offline library
    // when the browser refreshes or a new service-worker version activates.
    await Promise.all(keys.filter(key => key.startsWith("vocabino-runtime-") && key !== RUNTIME_CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function getOfflineManifest() {
  const response = await fetch("/offline-assets.json", { cache: "no-store" });
  if (!response.ok) throw new Error("The offline resource list is unavailable. Connect to the internet and refresh Vocabino.");
  const manifest = await response.json();
  if (!manifest || typeof manifest.version !== "string" || !Array.isArray(manifest.assets)) {
    throw new Error("Vocabino received an invalid offline resource list.");
  }
  const assets = Array.from(new Set([...CORE_URLS, ...manifest.assets].filter(url =>
    typeof url === "string" && url.startsWith("/") && !url.startsWith("//")
  )));
  return { version: manifest.version, assets };
}

async function inspectOfflineLibrary() {
  const manifest = await getOfflineManifest();
  const cache = await caches.open(OFFLINE_CACHE);
  const savedVersion = await cache.match(OFFLINE_VERSION_KEY);
  const version = savedVersion ? await savedVersion.text() : null;
  if (!version) return { status: "not-downloaded", version: manifest.version, total: manifest.assets.length };
  if (version !== manifest.version) return { status: "update-available", version: manifest.version, total: manifest.assets.length };

  let missing = 0;
  for (let start = 0; start < manifest.assets.length; start += 16) {
    const matches = await Promise.all(manifest.assets.slice(start, start + 16).map(url => cache.match(url)));
    missing += matches.filter((value, i) => !usableAsset(manifest.assets[start + i], value)).length;
  }
  return missing
    ? { status: "incomplete", version: manifest.version, total: manifest.assets.length, missing }
    : { status: "up-to-date", version: manifest.version, total: manifest.assets.length };
}

self.addEventListener("message", event => {
  const port = event.ports?.[0];
  if (event.data?.type === "CHECK_OFFLINE_STATUS") {
    event.waitUntil((async () => {
      try {
        port?.postMessage({ type: "offline-status", ...(await inspectOfflineLibrary()) });
      } catch (error) {
        port?.postMessage({ type: "error", message: error instanceof Error ? error.message : "Unable to check offline status." });
      }
    })());
    return;
  }

  if (event.data?.type !== "DOWNLOAD_OFFLINE_PACK") return;
  event.waitUntil((async () => {
    try {
      const manifest = await getOfflineManifest();
      const cache = await caches.open(OFFLINE_CACHE);
      const savedVersionResponse = await cache.match(OFFLINE_VERSION_KEY);
      const savedVersion = savedVersionResponse ? await savedVersionResponse.text() : null;
      if (savedVersion === manifest.version) {
        const current = await inspectOfflineLibrary();
        if (current.status === "up-to-date") {
          port?.postMessage({ type: "already-current", ...current });
          return;
        }
      }

      let done = 0;
      const failed = [];
      // Bounded concurrent batches preserve responsiveness for large libraries.
      // Hashed JS/CSS/media assets already cached by a previous pack can be retained.
      for (let start = 0; start < manifest.assets.length; start += 6) {
        await Promise.all(manifest.assets.slice(start, start + 6).map(async url => {
          try {
            const immutable = url.startsWith("/assets/") && /-[A-Za-z0-9_-]{8,}\.[A-Za-z0-9]+$/.test(url);
            if (!immutable || !usableAsset(url, await cache.match(url))) {
              const assetResponse = await fetch(url, { cache: "reload" });
              if (!usableAsset(url, assetResponse)) throw new Error("Invalid asset response " + assetResponse.status);
              await cache.put(url, assetResponse);
            }
          } catch (error) {
            failed.push(url);
            console.warn("Vocabino could not save offline resource:", url, error);
          }
          done += 1;
          port?.postMessage({ type: "progress", done, total: manifest.assets.length, failed: failed.length });
        }));
      }

      if (failed.length) {
        port?.postMessage({
          type: "error",
          done,
          total: manifest.assets.length,
          failed: failed.length,
          message: failed.length + " resources could not be saved. Your previous offline version has been kept; reconnect and try again."
        });
        return;
      }

      await cache.put(OFFLINE_VERSION_KEY, new Response(manifest.version, {
        headers: { "Content-Type": "text/plain" }
      }));
      port?.postMessage({ type: "complete", done, total: manifest.assets.length, version: manifest.version });
    } catch (error) {
      port?.postMessage({ type: "error", message: error instanceof Error ? error.message : "Offline download failed." });
    }
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(RUNTIME_CACHE);
          // A study guide must never overwrite the cached app shell.
          await cache.put(url.pathname === "/" ? "/" : request, response.clone());
        }
        return response;
      } catch {
        const lookup = async key => (await caches.match(key, { cacheName: OFFLINE_CACHE })) ||
          (await caches.match(key, { cacheName: RUNTIME_CACHE }));
        const matched = await lookup(request);
        if (matched) return matched;
        if (url.pathname === "/" || url.pathname === "/index.html") {
          const shell = await lookup("/") || await lookup("/index.html");
          if (shell) return shell;
        } else if (!url.pathname.split("/").pop().includes(".")) {
          // Offline packs contain the .html file; Cloudflare uses its clean URL online.
          const savedPage = await lookup(url.pathname.replace(/\/$/, "") + ".html");
          if (savedPage) return savedPage;
        }
        return new Response("Vocabino is offline and this page is not saved on this device.", { status: 503 });
      }
    })());
    return;
  }

  const isAppAsset = url.pathname.startsWith("/assets/") ||
    /\.(?:m?js|css|mp3|m4a|aac|wav|ogg|oga|flac|mp4|webm|html|json|txt|xml|pdf|csv|woff2?|ttf|otf|svg|png|jpe?g|webp|ico)$/i.test(url.pathname) ||
    ["/favicon.svg", "/manifest.webmanifest", "/offline-assets.json", "/index.html"].includes(url.pathname);

  if (isAppAsset) {
    event.respondWith((async () => {
      const saved = await caches.match(request, { cacheName: OFFLINE_CACHE });
      if (usableAsset(url.pathname, saved)) return saved;
      const runtime = await caches.match(request, { cacheName: RUNTIME_CACHE });
      if (usableAsset(url.pathname, runtime)) return runtime;
      try {
        let response = await fetch(request);
        if (response.ok && !usableAsset(url.pathname, response)) {
          response = await fetch(request, { cache: "reload" });
        }
        if (usableAsset(url.pathname, response)) {
          const cache = await caches.open(RUNTIME_CACHE);
          await cache.put(request, response.clone());
        } else if (response.ok) {
          return new Response("The requested practice file is temporarily unavailable.", { status: 503 });
        }
        return response;
      } catch {
        return new Response("This resource has not been saved for offline use on this device.", {
          status: 503,
          headers: { "Content-Type": "text/plain" }
        });
      }
    })());
  }
});

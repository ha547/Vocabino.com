const CACHE_NAME = "vocabino-offline-v2";
const CORE_URLS = ["/", "/index.html", "/favicon.svg", "/manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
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
    await Promise.all(keys.filter(key => key.startsWith("vocabino-offline-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type !== "DOWNLOAD_OFFLINE_PACK") return;
  const port = event.ports?.[0];
  event.waitUntil((async () => {
    try {
      const response = await fetch("/offline-assets.json", { cache: "no-store" });
      if (!response.ok) throw new Error("The offline resource list is unavailable. Please refresh Vocabino and try again.");
      const assets = await response.json();
      if (!Array.isArray(assets) || assets.length === 0) throw new Error("Vocabino's offline resource list is empty.");

      const urls = Array.from(new Set([...CORE_URLS, ...assets].filter(url =>
        typeof url === "string" && url.startsWith("/") && !url.startsWith("//")
      )));
      const cache = await caches.open(CACHE_NAME);
      const failed = [];
      let done = 0;

      for (const url of urls) {
        try {
          const assetResponse = await fetch(url, { cache: "reload" });
          if (!assetResponse.ok || assetResponse.type === "opaque") {
            throw new Error("HTTP " + assetResponse.status);
          }
          await cache.put(url, assetResponse);
        } catch (error) {
          failed.push(url);
          console.warn("Vocabino could not save offline resource:", url, error);
        }
        done += 1;
        port?.postMessage({ type: "progress", done, total: urls.length, failed: failed.length });
      }

      if (failed.length) {
        port?.postMessage({
          type: "error",
          done,
          total: urls.length,
          failed: failed.length,
          message: failed.length + " of " + urls.length + " resources could not be saved. Connect to the internet and try again."
        });
        return;
      }

      port?.postMessage({ type: "complete", done, total: urls.length, failed: 0 });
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
          const cache = await caches.open(CACHE_NAME);
          await cache.put("/", response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match("/")) || (await caches.match("/index.html"));
      }
    })());
    return;
  }

  const isAppAsset = url.pathname.startsWith("/assets/") ||
    /\.(?:mp3|m4a|aac|wav|ogg|oga|flac|mp4|webm|html|json|txt|xml|pdf|csv|woff2?|ttf|otf|svg|png|jpe?g|webp|ico)$/i.test(url.pathname) ||
    ["/favicon.svg", "/manifest.webmanifest", "/offline-assets.json", "/index.html"].includes(url.pathname);

  if (isAppAsset) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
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

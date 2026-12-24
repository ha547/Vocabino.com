const CACHE_NAME = "vocabino-offline-v1";
const CORE_URLS = ["/", "/favicon.svg", "/manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_URLS.map(async url => {
      try { await cache.add(url); } catch (error) { console.warn("Vocabino core cache skipped:", url, error); }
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
      if (!response.ok) throw new Error("The offline asset list is not available yet.");
      const assets = await response.json();
      const urls = Array.from(new Set(["/", ...assets].filter(url => typeof url === "string" && url.startsWith("/"))));
      const cache = await caches.open(CACHE_NAME);
      let done = 0;
      for (const url of urls) {
        try {
          const assetResponse = await fetch(url, { cache: "reload" });
          if (assetResponse.ok && assetResponse.type !== "opaque") await cache.put(url, assetResponse);
        } catch (error) {
          console.warn("Vocabino could not cache offline asset:", url, error);
        }
        done += 1;
        port?.postMessage({ type: "progress", done, total: urls.length });
      }
      port?.postMessage({ type: "complete", done, total: urls.length });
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
        const cache = await caches.open(CACHE_NAME);
        await cache.put("/", response.clone());
        return response;
      } catch {
        return (await caches.match(request)) || (await caches.match("/"));
      }
    })());
    return;
  }

  if (url.pathname.startsWith("/assets/") || url.pathname === "/favicon.svg" || url.pathname === "/manifest.webmanifest") {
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
        return new Response("This resource is not available offline yet.", { status: 503, headers: { "Content-Type": "text/plain" } });
      }
    })());
  }
});

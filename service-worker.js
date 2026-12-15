/* Network-first public pages; never persist authentication or student responses. */
const CACHE_NAME = "smart-tax-shell-v6";
const CACHE_PREFIX = "smart-tax-shell-";
const PUBLIC_FILES = new Set([
  "/", "/index.html", "/job-vacancies.html", "/exam-updates.html",
  "/style.css", "/manifest.webmanifest", "/assets/smart-tax-solution-logo.svg",
  "/offline.html"
]);
const APP_SHELL = [...PUBLIC_FILES];
const isCacheable = path => PUBLIC_FILES.has(path);
const keyFor = path => path === "/" ? "/index.html" : path;

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  const isPage = request.mode === "navigate";

  // Authenticated, admin and student pages always use the network.
  // Avoid caching query-driven responses or arbitrary generated documents.
  if (!isCacheable(path)) {
    if (isPage) {
      event.respondWith(fetch(request).catch(() => caches.match("/offline.html")));
    }
    return;
  }

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(keyFor(path), copy)));
      }
      return response;
    } catch (error) {
      const cached = await caches.match(keyFor(path));
      if (cached) return cached;
      if (isPage) return (await caches.match("/offline.html")) ||
        new Response("Offline. Please reconnect and try again.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      throw error;
    }
  })());
});

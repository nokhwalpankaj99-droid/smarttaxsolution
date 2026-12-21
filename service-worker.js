const CACHE_NAME = "smart-tax-shell-v6";
const CORE = ["/", "/index.html", "/job-vacancies.html", "/exam-updates.html", "/manifest.webmanifest", "/assets/smart-tax-solution-logo.svg"];
// Only public, unpersonalised resources may be stored in the offline cache.
const PRIVATE = new Set(["/admin.html", "/billing.html", "/client-vault.html", "/exam.html", "/student.html", "/pay.html", "/verify-certificate.html"]);
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("smart-tax-shell-") && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.search || req.cache === "no-store" || PRIVATE.has(url.pathname) || req.headers.has("Authorization")) return;
  const publicPath = CORE.includes(url.pathname) || /^\/(jobs|exam-updates|assets|templates)\//.test(url.pathname) || /^\/(?:style\.css|brand-system\.css|favicon\.(?:ico|png)|site-map\.html|about-us\.html|contact\.html|gst-services\.html|income-tax-services\.html|privacy-policy\.html|terms\.html|tax-guides\.html|calculators\.html|client-resources\.html|state-vacancies\.html|grievance\.html|tax-updates\.html)$/.test(url.pathname);
  if (!publicPath) return;
  event.respondWith(fetch(req).then(res => {
    if (res.ok && !/no-store|private/i.test(res.headers.get("Cache-Control") || "")) {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
    }
    return res;
  }).catch(async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    return new Response("You are offline. Please reconnect to load this page.", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}});
  }));
});

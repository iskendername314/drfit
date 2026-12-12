// darkrise.html internetsiz açılsın deyə. İnternet varsa həmişə təzə versiya götürülür.
const ANBAR = "darkrise-v1";
self.addEventListener("install", e => e.waitUntil(caches.open(ANBAR).then(c => c.add("darkrise.html")).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); caches.open(ANBAR).then(c => c.put("darkrise.html", k)); }
    return r;
  }).catch(() => caches.match("darkrise.html")));
});

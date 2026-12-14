// darkrise.html internetsiz açılsın deyə. İnternet varsa həmişə təzə versiya götürülür.
// Saytdan boş və ya yarımçıq səhifə gəlsə, saxlanmır: yaddaşdakı son yaxşı nüsxə açılır.
const ANBAR = "darkrise-v2";
const yaxsidir = r => r && r.ok
  ? r.clone().text().then(t => t.length > 5000 && t.includes("</html>")).catch(() => false)
  : Promise.resolve(false);
self.addEventListener("install", e => e.waitUntil(
  fetch("darkrise.html", { cache: "reload" }).then(r => yaxsidir(r).then(ok => {
    if (!ok) throw new Error("səhifə yarımçıqdır");
    return caches.open(ANBAR).then(c => c.put("darkrise.html", r));
  })).then(() => self.skipWaiting())
));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== ANBAR).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => yaxsidir(r).then(ok => {
    if (ok) { const k = r.clone(); caches.open(ANBAR).then(c => c.put("darkrise.html", k)); return r; }
    return caches.match("darkrise.html").then(k => k || r);
  })).catch(() => caches.match("darkrise.html")));
});

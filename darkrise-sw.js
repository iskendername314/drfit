// darkrise.html həmişə dərhal telefondakı nüsxədən açılır (internet olsa da, olmasa da).
// İnternet varsa, arxa planda təzə versiya yüklənir və növbəti açılışda görünür.
// Saytdan boş və ya yarımçıq səhifə gəlsə, saxlanmır: yaddaşdakı son yaxşı nüsxə qalır.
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
  const tezele = () => fetch(e.request, { cache: "no-cache" }).then(r => yaxsidir(r).then(ok => {
    if (!ok) return r;
    const k = r.clone();
    return caches.open(ANBAR).then(c => c.put("darkrise.html", k)).then(() => r);
  }));
  const yeni = tezele();
  e.respondWith(caches.match("darkrise.html").then(k => k || yeni));
  e.waitUntil(yeni.catch(() => {}));
});

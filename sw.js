/* Service worker: situs tetap bisa dibuka tanpa internet.
 * Strategi: tanya server dulu (selalu versi terbaru saat online),
 * jika gagal pakai salinan tersimpan. */
var CACHE = 'latihan-skd-v106';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return fetch('./precache.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (list) {
      return c.addAll(list.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  // Huruf Google: pakai salinan dulu supaya tampilan tetap sama tanpa internet
  if (req.method === 'GET' && /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(req.url)) {
    e.respondWith(caches.match(req.url).then(function (m) {
      return m || fetch(req).then(function (res) { if (res.ok) { var c2 = res.clone(); caches.open(CACHE).then(function (c) { c.put(req.url, c2); }); } return res; });
    }));
    return;
  }
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (/\.pdf$/.test(new URL(req.url).pathname)) return;   // PDF besar: biarkan browser mengunduh, jangan disimpan di cache
  // no-cache: selalu tanya server dulu, jangan pakai salinan 10 menit milik browser
  e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match('./index.html'); });
  }));
});

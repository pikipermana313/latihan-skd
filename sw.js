/* Service worker: situs tetap bisa dibuka tanpa internet.
 * Strategi: tanya server dulu (selalu versi terbaru saat online),
 * jika gagal pakai salinan tersimpan. */
var CACHE = 'latihan-skd-v36';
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
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // no-cache: selalu tanya server dulu, jangan pakai salinan 10 menit milik browser
  e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match('./index.html'); });
  }));
});

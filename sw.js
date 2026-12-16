/* Kalibra · service worker mínimo.
 * Permite instalar la app y guarda una copia de la pantalla de inicio
 * para que abra aunque la red esté lenta. Los datos siempre vienen de
 * internet (Apps Script); aquí no se guarda ningún dato del CRM. */
var CACHE = 'kalibra-envoltorio-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    var copia = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copia); });
    return res;
  }).catch(function () { return caches.match(req); }));
});

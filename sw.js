/* Keeps the launcher itself available offline. Your data always comes live from Google. */
var CACHE = 'anara-launcher-v17';
var FILES = ['./', './index.html', './config.js', './manifest.webmanifest',
  './books/', './books/index.html', './books/manifest.webmanifest',
  './icon-192.png', './icon-512.png', './maskable-512.png', './apple-touch-icon.png', './logo.png',
  './quick/', './quick/index.html', './quick/manifest.webmanifest',
  './quick/books/', './quick/books/index.html',
  './quick-icon-192.png', './quick-icon-512.png', './quick-maskable-512.png', './quick-apple-touch-icon.png',
  './tiket/', './tiket/index.html', './tiket/config.js', './tiket/manifest.webmanifest',
  './tiket-icon-192.png', './tiket-icon-512.png', './tiket-maskable-512.png', './tiket-apple-touch-icon.png', './tiket-logo.png',
  './abp/', './abp/index.html', './abp/config.js', './abp/manifest.webmanifest',
  './abp-icon-192.png', './abp-icon-512.png', './abp-maskable-512.png', './abp-apple-touch-icon.png', './abp-logo.png'];

self.addEventListener('install', function (e) {
  // each file on its own: one missing file must not stop the rest from being kept
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf('abp-launcher') !== 0; /* that one belongs to abp/sw.js */ }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Launcher files: network first (so edits to config.js show up), cached copy when offline.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return res;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match(url.pathname.indexOf('/quick/books/') >= 0 ? './quick/books/index.html' : url.pathname.indexOf('/quick/') >= 0 ? './quick/index.html' : url.pathname.indexOf('/tiket/') >= 0 ? './tiket/index.html' : url.pathname.indexOf('/abp/') >= 0 ? './abp/index.html' : url.pathname.indexOf('/books/') >= 0 ? './books/index.html' : './index.html'); }); }));
});

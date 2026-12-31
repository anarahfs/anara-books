/* ABP Family only: shows its pop-up reminders, and keeps this launcher page openable without internet.
   The reminder text arrives encrypted for this phone and is never stored here. */
var CACHE = 'abp-launcher-v1';
var FILES = ['./', './index.html', './config.js', './manifest.webmanifest',
  '../abp-icon-192.png?v=2', '../abp-apple-touch-icon.png?v=2', '../abp-logo.png?v=2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// Network first, so a new version shows up at once. The kept copy is only for no internet.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res.ok) { var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copy); }).catch(function () {})); }
    return res;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || (e.request.mode === 'navigate' ? caches.match(new URL('./index.html', self.location).href) : null) || Response.error(); });
  }));
});

// Every push must show something, or iPhone takes the permission away. Without readable text, general words are shown.
self.addEventListener('push', function (e) {
  var d = null;
  try { d = e.data && e.data.json(); } catch (x) {}
  var title = d && d.t ? String(d.t) : '🔔 ABP Family', body = d && d.t ? String(d.b || '') : 'Open ABP Family to see your reminders.';
  e.waitUntil(self.registration.showNotification(title, {
    body: body, tag: 'abp-' + (d && d.g === 'test' ? 'test' : 'day'), renotify: true, icon: new URL('../abp-icon-192.png?v=2', self.location).href
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var home = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) if (l[i].url.indexOf(home) === 0 && l[i].focus) return l[i].focus().catch(function () { return self.clients.openWindow(home); });
    return self.clients.openWindow(home);
  }));
});

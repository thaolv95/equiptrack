/* EquipTrack – service worker: nhận thông báo đẩy + số trên icon (mục 45) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function datSo(n) {
  try {
    if (!self.navigator || !self.navigator.setAppBadge) return Promise.resolve();
    return (n > 0 ? self.navigator.setAppBadge(n) : self.navigator.clearAppBadge()).catch(function () {});
  } catch (e) { return Promise.resolve(); }
}

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var n = Number(d.badge) || 0;
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'EquipTrack', {
      body: d.body || 'Có việc mới trên EquipTrack',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      tag: d.tag || undefined,
      renotify: !!d.tag,
      data: { url: './' }
    }),
    datSo(n)
  ]));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow('./');
  }));
});

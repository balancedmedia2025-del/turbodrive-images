/* TurboDrive India alerts - service worker (alerts.turbodriveindia.com) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {title: 'TurboDrive India', body: e.data ? e.data.text() : ''}; }
  var url = d.url || 'https://www.turbodriveindia.com/';
  var opt = {body: d.body || 'New story on TurboDrive India', icon: '/icon-192.png?v=2', badge: '/badge.png?v=2',
             data: {url: url}, tag: d.tag || url, renotify: false, lang: 'ml'};
  if (d.image) opt.image = d.image;
  e.waitUntil(self.registration.showNotification(d.title || 'TurboDrive India', opt));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || 'https://www.turbodriveindia.com/';
  if (url.indexOf('utm_source=') < 0) url += (url.indexOf('?') < 0 ? '?' : '&') + 'utm_source=push&utm_medium=notification';
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(function (list) {
    for (var i = 0; i < list.length; i++) { if (list[i].url === url && 'focus' in list[i]) return list[i].focus(); }
    return clients.openWindow(url);
  }));
});

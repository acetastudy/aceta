// ACETA kapı sayfası: yalnızca "yüklenebilir uygulama" koşulu için. Veri saklamaz, önbelleğe almaz.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});

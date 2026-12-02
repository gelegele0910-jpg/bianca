/* 讓手機把入口頁當成 App 安裝用。不快取任何東西，每次都直接上網拿最新的。 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 不攔截，照一般上網 */ });

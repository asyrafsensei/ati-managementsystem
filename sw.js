/* Service worker ringkas: tiada cache, jadi kemas kini di GitHub sentiasa terus dipaparkan. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});

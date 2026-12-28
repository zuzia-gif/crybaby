const nameCB='crybaby-v2-'+self.registration.scope;
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(nameCB);
  await cache.addAll(['./','./index.html','./heart.png','./app.webmanifest']
    .map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  await caches.delete('crybaby-v1-'+self.registration.scope);
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(nameCB).then(async c=>(await c.match(e.request))||fetch(e.request)))
})

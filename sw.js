const nameCB='crybaby-v1-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(nameCB).then(c=>c.addAll(['./','./index.html','./heart.png','./app.webmanifest']))));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(nameCB).then(async c=>(await c.match(e.request))||fetch(e.request)))
})

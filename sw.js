const scope = self.registration.scope;
const current = 'crybaby-v4-' + scope;
const files = ['./', './index.html', './heart.png', './apple-touch-icon-v3.png', './app.webmanifest'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(current);
  await cache.addAll(files.map(path => new Request(new URL(path, scope), {cache:'reload'})));
const updated = await cache.match('./index.html');
if (!updated || !(await updated.text()).includes('crybaby-vault-v1')) throw new Error('Pending app update');
await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  await Promise.all(['crybaby-v1-', 'crybaby-v2-', 'crybaby-v3-'].map(v => caches.delete(v + scope)));
})()));

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(current);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
      return await fetch(req);
    } catch (error) {
      // A new installation link may include a version parameter.
      if (req.mode === 'navigate') {
        const offline = await cache.match(req, {ignoreSearch:true});
        if (offline) return offline;
      }
      throw error;
    }
  })());
});

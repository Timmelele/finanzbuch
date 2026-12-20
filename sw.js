// Nimmt eine per „Teilen“ geschickte Datei an und legt sie für die Hülle ab
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'POST' || !u.pathname.endsWith('/share-target')) return;
  e.respondWith((async () => {
    try {
      const f = (await e.request.formData()).get('datei');
      if (f && f.size) {
        const c = await caches.open('fb-share');
        await c.put(new URL('pending-share', self.registration.scope).href, new Response(f, { headers: { 'x-name': encodeURIComponent(f.name || 'teilen.csv') } }));
      }
    } catch (x) {}
    return Response.redirect(new URL('./?geteilt=1', self.registration.scope).href, 303);
  })());
});

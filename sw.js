// Guarda los juegos en el iPad para que abran sin internet. Con internet, usa siempre la versión más nueva.
const C='lupi-1',F=['index.html','tablas.html','figuras.html','acertijos.html','icono.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});

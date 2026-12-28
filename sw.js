// Nombre de la copia guardada. Si cambias la app, sube el número (v3, v4...).
const COPIA = 'myse-v11';

// Al instalarse, guarda una copia de los archivos y entra en funciones de una vez
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(COPIA).then(c => c.addAll(['index.html', 'manifest.json', 'avatar.png', 'fondo.jpg'])));
});

// Al activarse, tira las copias viejas para que no se quede la versión anterior
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== COPIA).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Primero intenta internet (así siempre ves lo más nuevo).
// Si no hay señal, usa la copia guardada (principio del fusible).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copia = r.clone(); caches.open(COPIA).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});

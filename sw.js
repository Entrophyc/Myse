// Al instalarse, guarda una copia de los archivos
self.addEventListener('install', e => {
  e.waitUntil(caches.open('myse-v1').then(c => c.addAll(['index.html', 'manifest.json'])));
});
// Cuando la app pide algo, primero busca en la copia; si no está, va a internet
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

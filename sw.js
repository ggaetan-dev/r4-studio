// Réseau d'abord (les mises à jour arrivent), cache si hors ligne
const C = 'r4studio-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./','index.html','manifest.json','icon.svg'])).then(() => skipWaiting())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r }).catch(() => caches.match(e.request)));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('./index.html')) });

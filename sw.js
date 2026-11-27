// Habilita que el celular ofrezca "Instalar app".
// Guarda la pantalla de inicio para que abra rápido; la carga de datos
// siempre va por internet a la planilla.
const CACHE = 'adv-v1';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // lo de Google va directo
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

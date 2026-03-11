const CACHE_NAME = 'descubre-imagen-v1';

const urlsToCache = [
  '/',
  '/index.html',
  '/main.js',
  '/carga.js',
  '/inicio.js',
  '/juego.js',
  '/reze.jpg',
  '/denji.jpg',
  '/makima.jpg',
  '/fondo-ganar.jpg',
  '/icono.png',
  './img/icon-512x512.png'
  // Si quieres 100% offline incluso sin internet la primera vez, agrega aquí la URL exacta de Phaser:
  // 'https://cdn.jsdelivr.net/npm/phaser@v3.90.0/dist/phaser.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('✅ Cache creado');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});

// Actualización automática cuando subas nueva versión
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) return caches.delete(cache);
        })
      );
    })
  );
});
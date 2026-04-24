self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('cards-app').then(cache => {
      return cache.addAll([
        '/',
        '/index.html'
      ]);
    })
  );
});
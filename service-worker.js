// Service Worker for PWA
const CACHE_NAME = 'always-support-you-v1';
const urlsToCache = [
  './',
  './code.html',
  './manifest.json',
  './screen.png',
  '../i love you.m4a.mp4',
  '../kamu gak sendiri kan ada aku.m4a.mp4',
  '../semangat kerjanya.m4a.mp4',
  '../semangat kuliahnya.m4a.mp4',
  '../ututu makin ganteng deh.m4a.mp4'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(keyList => Promise.all(
      keyList.map(key => {
        if (!cacheWhitelist.includes(key)) {
          return caches.delete(key);
        }
      })
    ))
  );
});

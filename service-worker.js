const CACHE_NAME = 'jainism-terapanth-v2';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/jainism.svg',
  './jainism-terapanth-collection.html',
  './01_1_Acharya_Mahashraman.jpg',
  './02_2_Acharya_Mahapragya.jpg',
  './03_3_Acharya_Tulsi.jpg',
  './04_4_Bhaktamar_Stotra.jpg',
  './05_5_Pratikraman.jpg',
  './06_6_Short_Stories_on_Jainism.jpg',
  './07_7_Acharya_Bhikshu_Founder_of_Terapanth.jpg',
  './08_8_Dialogue_with_Monk.jpg',
  './09_9_Jain_Sadhana_Rituals.jpg',
  './10_10_Navkar_Mantra_Sacred_Chants.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('jainism-terapanth-') && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(async () => {
        if (request.mode === 'navigate') return (await caches.match('./index.html')) || Response.error();
        return Response.error();
      });
    })
  );
});

// KıpırCan Service Worker - Uygulamanın çevrimdışı da çalışabilmesi için temel yapı
self.addEventListener('install', (e) => {
  console.log('KıpırCan Servis İşçisi: Kuruluyor v2...');
});

self.addEventListener('fetch', (e) => {
  // Bu kısım ileride dosyaları hafızaya (cache) almak için kullanılacak
  e.respondWith(fetch(e.request));
});
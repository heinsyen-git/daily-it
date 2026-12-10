/* Service worker sederhana: membuat aplikasi bisa dipasang di layar utama HP.
   Tidak menyimpan data laporan; semua data tetap diambil langsung dari server. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;   // panggilan ke server Google tidak disentuh
  e.respondWith(fetch(e.request));
});

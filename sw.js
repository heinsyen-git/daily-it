/* v2 – Service worker sederhana: membuat aplikasi bisa dipasang di layar utama HP.
   Tidak menyimpan data laporan; semua data tetap diambil langsung dari server. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;   // panggilan ke server Google tidak disentuh
  // halaman utama selalu dicek ke server (tidak tertahan cache) agar update langsung terpakai
  e.respondWith(e.request.mode === 'navigate' ? fetch(e.request, { cache: 'no-cache' }) : fetch(e.request));
});

// Daghdagh service worker: no HTML/JS/CSS is ever cached. The site ships versioned query
// strings, so the network is always the source of truth. The only thing kept offline is the
// fallback shell shown when a navigation fails.
const CACHE = 'dd-offline-v2';
const OFFLINE = './offline';   // Cloudflare Pages serves offline.html at /offline (no redirect in the cache)

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([OFFLINE])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;        // fonts, Supabase, ntfy go straight to the network
  if (req.mode === 'navigate') {
    // network first; only a failed navigation falls back to the offline shell
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(OFFLINE)));
  }
  // every other same-origin request: untouched, straight to the network
});

// Daghdagh service worker: instant repeat opens without pinning an old build.
// Navigation is network-first (the shell is always re-fetched and cached), static
// assets are cache-first but every one of them is requested with a ?v= that changes
// when the file changes, so a new version is a new URL and the old one is dropped.
const CACHE = 'dd-cache-v37';
const OFFLINE = './offline';
const CORE_ASSETS = ["/", "/index.html", "./offline", "/about", "/manifest.json", "/assets/icon-192.png", "/assets/icon-512.png", "/assets/emblems/classic.png", "/assets/emblems/qr.png", "/assets/emblems/rk.png", "/assets/emblems/cl.png", "/assets/emblems/kd.png", "/assets/emblems/ab.png", "/css/base.css?v=133", "/css/theme.css?v=139", "/css/ptr.css?v=2", "/css/modes.css?v=133", "/css/arcade.css?v=13", "/css/anim.css?v=15", "/css/art-shell.css?v=68", "/css/drb.css?v=21", "/css/fix-purple.css?v=1", "/css/next.css?v=132", "/css/ref.css?v=66", "/css/daghdagh-ui.css?v=14", "/css/themes.css?v=6", "/js/data/numq.js?v=2", "/js/data/ctry-alias.js?v=2", "/js/data/avatars.js?v=132", "/js/avatars.js?v=1", "/js/data/countries-ar.js?v=2", "/js/data/countries-geo.js?v=2", "/js/data/countries-flags.js?v=2", "/js/data/qx.js?v=135", "/js/data/badwords.js?v=132", "/js/data/imposter-words.js?v=132", "/js/data/extra-categories.js?v=2", "/js/data/core-questions.js?v=135", "/js/data/category-groups.js?v=132", "/js/data/audit-fix.js?v=133", "/js/lib/util.js?v=133", "/js/lib/store.js?v=132", "/js/lib/sound.js?v=132", "/js/ui/logo.js?v=132", "/js/game/question-picker.js?v=132", "/js/game/report.js?v=132", "/js/lib/qr.js?v=1", "/js/lib/qr-img.js?v=1", "/js/ui/emblems.js?v=2", "/js/online/online.js?v=191", "/js/online/friends.js?v=139", "/js/modes/modes.js?v=139", "/js/auth/auth.js?v=134", "/js/app/app.js?v=204", "/js/main.js?v=140", "/js/ui/icons.js?v=132", "/js/ui/arcade.js?v=3", "/js/ui/ptr.js?v=2", "/js/ui/arcade-timer.js?v=9", "/js/ui/roomchip.js?v=1", "/js/ui/turn-alert.js?v=1", "/js/data/questions/qb2a.js?v=132", "/js/data/questions/qb3a.js?v=132", "/js/data/questions/qb4a.js?v=132", "/js/data/questions/qb5a.js?v=132", "/js/data/questions/qb6a.js?v=132", "/js/data/questions/qb7a.js?v=132", "/js/data/questions/qb8a.js?v=132", "/js/data/questions/qb9a.js?v=132", "/js/data/questions/qb10a.js?v=132", "/js/data/questions/qb11a.js?v=132", "/js/data/questions/qb12a.js?v=132", "/js/data/questions/qb13a.js?v=132", "/js/data/questions/qb14a.js?v=132", "/js/data/questions/qb15a.js?v=132", "/js/data/questions/qb16a.js?v=132", "/js/data/questions/qb17a.js?v=132", "/js/data/questions/qb18a.js?v=2", "/js/data/questions/qb19a.js?v=132", "/js/data/questions/qb20a.js?v=132", "/js/data/questions/qb21a.js?v=132", "/js/data/questions/qb22a.js?v=2", "/js/data/questions/qb23a.js?v=132", "/js/data/questions/qb24a.js?v=132", "/js/data/questions/qb25a.js?v=132", "/js/data/questions/qb25b.js?v=132", "/js/data/questions/qb26a.js?v=132", "/js/data/questions/qb27a.js?v=132", "/js/data/questions/qb28a.js?v=132", "/js/data/questions/qb29a.js?v=132", "/js/data/questions/qb30a.js?v=2", "/js/data/questions/qb31a.js?v=132", "/js/data/questions/qb32a.js?v=132", "/js/data/questions/qb33a.js?v=132", "/js/data/questions/qb34a.js?v=132", "/js/data/questions/qb35a.js?v=132", "/js/data/questions/qb36a.js?v=132", "/js/data/questions/qb37a.js?v=132", "/js/data/questions/qb38a.js?v=132", "/js/data/questions/qb39a.js?v=132", "/js/data/questions/qb40a.js?v=132", "/js/data/questions/qb41a.js?v=132", "/js/data/questions/qb42a.js?v=132", "/js/data/questions/qb43a.js?v=132", "/js/data/questions/qtmdb.js?v=132", "/js/data/questions/qfb1.js?v=132", "/js/data/questions/qfb2.js?v=132", "/js/data/questions/qfb3.js?v=132", "/js/data/questions/qb1a.js?v=132", "/js/data/questions/qb1b.js?v=132", "/js/data/questions/qb1c.js?v=132", "/js/data/flags1.js?v=132", "/js/data/flags2.js?v=132", "/js/data/flags3.js?v=132", "/js/modes/rank-lists.js?v=132", "/js/modes/rank-lists4.js?v=1", "/js/modes/rank-lists2.js?v=2", "/js/modes/rank-lists3.js?v=1", "/js/modes/rank-clues.js?v=19"];
const ASSET_RE = /\.(css|js|png|jpg|jpeg|svg|webp|woff|woff2|json)$/i;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE_ASSETS.map(u => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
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
  if (url.origin !== location.origin) return;   // fonts, Supabase, ntfy stay on the network

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match(OFFLINE)))
    );
    return;
  }

  if (ASSET_RE.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit))
    );
  }
});

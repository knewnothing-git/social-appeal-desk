// Bump V in the same commit as any change to a cached file, and keep it equal to BUILD in index.html.
const V = '10';
// Supabase API and auth calls must never be served from cache.
const SUPA_URL = 'https://tufnkierxcclfdmuazzd.supabase.co';
const C = 'appeal-desk-v' + V;
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './brand/appeal-desk-mark.svg'];

self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.url.startsWith(SUPA_URL)) return;
  if (r.mode === 'navigate') {
    // Network first so a new page arrives even without a version bump; cache when offline.
    e.respondWith(fetch(r).then(res => {
      const copy = res.clone();
      caches.open(C).then(c => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
    return;
  }
  // Everything else: cache first, refresh in the background.
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(C).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => m);
    return m || net;
  }));
});

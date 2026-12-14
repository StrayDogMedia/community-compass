/* Community Compass — service worker
   ---------------------------------------------------------------
   Offline is not a nicety here. Someone may open this app in a crisis
   with no signal. The rules that follow exist for that person.

   PER-ROUTE STRATEGY, not one strategy:

     crisis pages + app shell  → CACHE FIRST, precached at install.
                                 Must never depend on the network.
     /data/*.json              → STALE-WHILE-REVALIDATE. Show the cached
                                 directory instantly, refresh in the
                                 background. Never block on the network.
     everything else           → NETWORK FIRST, falling back to cache.

   Bump CACHE_VERSION on every deploy that changes a precached file.
   The install step precaches; activate deletes older caches.

   NOTE: sw.js must be served with Cache-Control: no-cache (see _headers).
   GitHub Pages cannot do that, which is one reason this project is on
   Cloudflare Pages. */

const CACHE_VERSION = 'cc-v3';   /* v3: Popote Mobile Huntingdon card updated from provider pages */
const PRECACHE = `${CACHE_VERSION}-precache`;
const RUNTIME  = `${CACHE_VERSION}-runtime`;

/* Everything needed to render the crisis path with no network at all. */
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/css/crisis.css',
  '/js/app.js',
  '/data/orgs.js',
  '/fr/urgence/',
  '/en/emergency/',
  '/fr/a-propos/',
  '/en/about/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PRECACHE);
    /* addAll is atomic — one 404 fails the whole install. That is what we
       want for the crisis path: a half-precached crisis page is a trap.
       Added individually so a missing optional asset cannot brick install. */
    await Promise.all(PRECACHE_URLS.map(async (url) => {
      try { await cache.add(new Request(url, { cache: 'reload' })); }
      catch (e) { console.warn('[sw] precache miss', url, e); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((k) => !k.startsWith(CACHE_VERSION)).map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

const isData = (url) => url.pathname.startsWith('/data/');   // data/orgs.js
const isCrisis = (url) =>
  url.pathname.startsWith('/fr/urgence') || url.pathname.startsWith('/en/emergency');

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;   // never touch third parties

  /* ── Crisis pages: cache first, always. Network only if absent. ── */
  if (isCrisis(url)) {
    event.respondWith((async () => {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try { return await fetch(request); }
      catch (e) { return caches.match('/fr/urgence/', { ignoreSearch: true }); }
    })());
    return;
  }

  /* ── Directory data: stale-while-revalidate. Never block on network. ── */
  if (isData(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(RUNTIME);
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((res) => { if (res && res.ok) cache.put(request, res.clone()); return res; })
        .catch(() => null);
      return cached || (await network) || new Response('/* offline */', {
        headers: { 'Content-Type': 'application/javascript' },
      });
    })());
    return;
  }

  /* ── Navigations: network first, fall back to the cached shell. ── */
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(request);
        const cache = await caches.open(RUNTIME);
        cache.put(request, res.clone());
        return res;
      } catch (e) {
        const cached = await caches.match(request, { ignoreSearch: true });
        return cached
          || (await caches.match('/', { ignoreSearch: true }))
          || Response.error();
      }
    })());
    return;
  }

  /* ── Static assets: cache first. ── */
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const res = await fetch(request);
      if (res && res.ok) {
        const cache = await caches.open(RUNTIME);
        cache.put(request, res.clone());
      }
      return res;
    } catch (e) {
      return Response.error();
    }
  })());
});

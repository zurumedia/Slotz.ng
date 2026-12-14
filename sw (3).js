/* Slotz gate scanner service worker.
   Caches the scanner app shell so it opens instantly and works with a weak or
   no connection. Ticket checks (Apps Script API) are NEVER cached. */
const VERSION = 'v1';                       // bump this on every scanner update
const CACHE = 'slotz-scanner-' + VERSION;

const SHELL = [
  './scan.html',
  './scan.webmanifest',
  './config.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // add files one by one so a single missing file does not break install
      Promise.all(SHELL.map((url) => cache.add(url).catch(() => null)))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('slotz-scanner-') && k !== CACHE)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isShell(url) {
  if (url.hostname === 'cdnjs.cloudflare.com' && url.pathname.includes('jsQR')) return true;
  if (url.origin !== self.location.origin) return false;
  const scope = new URL(self.registration.scope).pathname;
  const path = url.pathname.slice(scope.length - 1); // path relative to scope, starts with "/"
  return path === '/scan.html' || path === '/scan.webmanifest' ||
         path === '/config.js' || path.startsWith('/icons/');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;          // API scans are POSTs: always live
  const url = new URL(req.url);
  if (!isShell(url)) return;                 // rest of the site is untouched

  // jsQR and icons never change: cache first. Page and config: network first,
  // so updates show up, with the cached copy as the offline fallback.
  const cacheFirst = url.hostname === 'cdnjs.cloudflare.com' || url.pathname.includes('/icons/');

  if (cacheFirst) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }))
    );
  } else {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
  }
});

/* Sauces CI — service worker : application installable (PWA) et hors ligne.
   Cache du socle (HTML, icônes, manifeste, polices, GSAP) ; navigations en
   réseau d'abord avec repli sur le cache ; les appels Supabase restent en
   direct — l'application retombe d'elle-même sur ses données embarquées
   et sur sa copie locale (localStorage) lorsqu'elle est hors ligne. */
const CACHE = "sauces-ci-v3";
const CORE = [
  "./",
  "./index.html",
  "./404.html",
  "./manifest.webmanifest",
  "./og-image.png",
  "./apple-touch-icon.png",
  "./favicon.png",
  "./logo.png",
  "./robots.txt",
  "./icon-192.png",
  "./icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Données Supabase (fiches, photos, visites) : réseau uniquement. */
  if (url.origin === "https://wktqfdrkauezckgpqqdm.supabase.co") return;

  /* Navigations : réseau d'abord (mise à jour), cache en repli (hors ligne). */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match("./")))
    );
    return;
  }

  /* Socle + CDN (GSAP, polices Google) : servir le cache, rafraîchir en fond. */
  const sameOrigin = url.origin === self.location.origin;
  const cdn = /(^|\.)cdnjs\.cloudflare\.com$/.test(url.hostname)
    || /(^|\.)fonts\.googleapis\.com$/.test(url.hostname)
    || /(^|\.)fonts\.gstatic\.com$/.test(url.hostname);
  if (sameOrigin || cdn) {
    e.respondWith(
      caches.match(req).then(hit => {
        const refresh = fetch(req).then(res => {
          if (res && (res.ok || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || refresh;
      })
    );
  }
});

/* =========================================================
   sw.js — the "service worker" that makes corely work offline
   ---------------------------------------------------------
   It saves a copy of corely's files on the device, so you can
   do a workout with no Wi-Fi.
   - Online  → get the newest files (so updates show right away)
               and quietly refresh the saved copy.
   - Offline → use the saved copy.

   It only looks after corely: it lives in /corely/, so it only
   controls /corely/ pages, and it only ever touches saved
   copies whose names start with "corely-". Other Chill Nook
   Studio apps on the same website are left alone.

   IF YOU ADD OR RENAME A FILE: add it to FILES below and bump
   VERSION (e.g. "corely-v2") so phones re-save everything.
   ========================================================= */

const PREFIX = "corely-";
const VERSION = PREFIX + "v2";

// Every file corely needs, relative to this file
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/theme.css",
  "css/app.css",
  "css/play.css",
  "fonts/nunito-latin.woff2",
  "fonts/cormorant-latin.woff2",
  "fonts/cormorant-italic-latin.woff2",
  "icons/favicon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "js/data/moves.js",
  "js/data/workouts.js",
  "js/data/notes.js",
  "js/data/learn.js",
  "js/data/favorites.js",
  "js/illustrations.js",
  "js/util.js",
  "js/store.js",
  "js/sound.js",
  "js/install.js",
  "js/pages/home.js",
  "js/pages/moves.js",
  "js/pages/builder.js",
  "js/pages/workouts.js",
  "js/pages/plan.js",
  "js/pages/learn.js",
  "js/pages/videos.js",
  "js/pages/about.js",
  "js/play.js",
  "js/app.js",
  "js/count-setup.js",
  "js/count.js"
];

// Download every file fresh (cache: "reload" skips the browser's own cache)
function saveAll() {
  return caches.open(VERSION).then(cache =>
    cache.addAll(FILES.map(f => new Request(f, { cache: "reload" }))));
}

// 1. Install: save every file
self.addEventListener("install", event => {
  event.waitUntil(saveAll().then(() => self.skipWaiting()));
});

// 2. Activate: delete OLDER corely copies only (never other apps' copies)
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k.startsWith(PREFIX) && k !== VERSION)
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 3. The page asks "is the saved copy complete?" when it opens.
//    If another app on the website cleared it, save everything again.
self.addEventListener("message", event => {
  if (event.data !== "check-cache") return;
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.keys())
      .then(keys => (keys.length < FILES.length ? saveAll() : null))
      .catch(() => {})
  );
});

// 4. Every request: try the internet first, fall back to the saved copy
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Only corely's own files. The visit counter and outside links go straight to the network.
  if (url.origin !== self.location.origin) return;

  // cache: "no-cache" = always check for a newer version first. Without it,
  // phones could show old files for up to 10 minutes after an update.
  // (Navigation requests can't be copied with new options, so rebuild them.)
  const fresh = request.mode === "navigate"
    ? new Request(request.url, { cache: "no-cache", credentials: request.credentials })
    : new Request(request, { cache: "no-cache" });

  event.respondWith(
    fetch(fresh)
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(VERSION).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true, cacheName: VERSION }).then(saved => {
          if (saved) return saved;
          if (request.mode === "navigate") return caches.match("index.html", { cacheName: VERSION });
          return Response.error();
        }))
  );
});

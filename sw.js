/* Tunas Routine service worker: works offline after the first visit. Bump VERSION when you change app files. */
// Bump VERSION on every release, and never reuse one: two releases with the same VERSION leave phones on mixed files.
const VERSION = "tunas-v96";
const SHELL = [
  "./", "./index.html", "./styles.css", "./app.js", "./i18n.js", "./templates.js", "./packs.js", "./money.js", "./checkin.js", "./assistant.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon.svg"
];
self.addEventListener("install", e => {
  // cache: "reload" skips the browser's HTTP cache (GitHub Pages sends max-age=600), so every file comes from the same release.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  // The optional rain check always asks the network and is never cached.
  if (new URL(req.url).hostname === "api.open-meteo.com") return;
  if (req.mode === "navigate") {
    // Only the app page refreshes the offline copy, so opening privacy.html never replaces the app.
    const path = new URL(req.url).pathname, isApp = path === new URL("./", self.registration.scope).pathname || path.endsWith("/index.html");
    e.respondWith(fetch(req).then(res => { if (isApp && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); } return res; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => hit)));
});

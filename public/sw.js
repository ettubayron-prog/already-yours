// Keeps the site readable with no signal after one visit. "Got it?" marks live in localStorage, which this never touches.
const CACHE = "site-v2";
// "/app" is where the home screen icon opens.
const START = ["/", "/app", "/offline.html"];

// The home pages, the page being read and the files they load are saved on the first visit.
async function saveStart() {
  const cache = await caches.open(CACHE);
  const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const path of new Set([...START, ...open.map((c) => new URL(c.url).pathname)])) {
    const response = await fetch(path, { cache: "reload" });
    // A missing page is skipped. So is one that redirects: a browser refuses a saved redirect.
    if (!response.ok || response.redirected) continue;
    const html = await response.clone().text();
    await cache.put(path, response);
    await cache.addAll([...new Set(html.match(/\/_next\/static\/[^"'\\ )]+/g))]);
  }
}

self.addEventListener("install", (e) => e.waitUntil(saveStart().then(() => self.skipWaiting())));

self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);

// Pages come from the network when there is one, so nobody reads an old page online.
// Built files never change under the same name, so the saved copy is used first.
// shortcut: files from old deploys stay saved until CACHE is renamed; rename it if the cache grows large.
async function answer(request, path) {
  const cache = await caches.open(CACHE);
  const saved = () => cache.match(request, { ignoreSearch: true, ignoreVary: true });
  if (path.startsWith("/_next/static/")) {
    const hit = await saved();
    if (hit) return hit;
  }
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const hit = await saved();
    if (hit) return hit;
    if (request.mode === "navigate") return cache.match("/offline.html");
    throw error;
  }
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Analytics is left alone.
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/_vercel")) return;
  e.respondWith(answer(e.request, url.pathname));
});

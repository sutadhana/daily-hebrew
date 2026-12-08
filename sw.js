// Offline support. Bump VERSION whenever you publish a new index.html.
const VERSION = "v103";
const CACHE = "daily-hebrew-" + VERSION;
// Sentence audio: kept in its own store that survives app updates, so a clip played once works offline.
const AUDIO = "daily-hebrew-audio-5"; // raise the number whenever clips are re-recorded, so phones drop the old ones
const SHELL = ["./", "index.html", "book.js?v=47", "book-content.js?v=25", "manifest.webmanifest", "app-icon-192.png", "app-icon-512.png", "apple-touch-icon.png", "favicon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  // Same-site files: network first (so updates show up), fall back to the saved copy when offline.
  // The tour video streams straight from the network (too big to keep offline).
  if (u.origin === location.origin && /\.mp4$/.test(u.pathname)) return;
  if (u.origin === location.origin && /\/audio\/[0-9a-f]+\.mp3$/.test(u.pathname)) { e.respondWith(clip(r)); return; }
  if (u.origin === location.origin) {
    // version.txt is never kept; everything else is checked with the server first (no stale copies after an update).
    if (/\/version\.txt$/.test(u.pathname)) return;
    e.respondWith(fetch(r.mode === "navigate" ? r : new Request(r, { cache: "no-cache" })).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
    return;
  }
  // Sign-in and database traffic (Firebase, Google) always goes straight to the network.
  if (u.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  // Google Fonts and other outside files: use the saved copy if there is one, refresh it in the background.
  e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; }).catch(() => m); return m || f; }));
});

// Serve a sentence clip: saved copy first, otherwise fetch the whole (small) file and save it.
// Browsers often ask for audio in byte ranges, so a requested range is cut from the full file.
async function clip(r) {
  const c = await caches.open(AUDIO);
  let res = await c.match(r.url);
  if (!res) {
    const net = await fetch(r.url);
    if (!net.ok) return net;
    c.put(r.url, net.clone());
    res = net;
  }
  const m = /bytes=(\d+)-(\d*)/.exec(r.headers.get("range") || "");
  if (!m) return res;
  const buf = await res.arrayBuffer(), s = +m[1], en = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(s, en + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Range": `bytes ${s}-${en}/${buf.byteLength}`, "Content-Length": String(en - s + 1) } });
}

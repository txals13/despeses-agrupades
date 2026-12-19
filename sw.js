/* Service worker de Despeses agrupades.
   Xarxa primer amb 3 s de paciència, còpia local si no arriba: amb cobertura
   sempre hi ha l'última versió, i sense, l'app obre igual.
   Les llibreries (lib/) porten la versió al nom de la carpeta i no canvien:
   es serveixen de la còpia local. La lletra de Google Fonts es desa el primer
   cop que es baixa. Les crides a Gemini no passen per aquí. */
const CACHE = "dg-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-180.png",
  "./lib/pdfjs-3.11.174/pdf.min.js", "./lib/pdfjs-3.11.174/pdf.worker.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = (req, res) => {
  if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
};
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !font) return;
  if (font || url.pathname.includes("/lib/")) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => keep(req, res))));
    return;
  }
  e.respondWith(new Promise(resolve => {
    let done = false;
    const local = () => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("./index.html"));
    const timer = setTimeout(() => local().then(hit => { if (hit && !done) { done = true; resolve(hit); } }), 3000);
    fetch(req).then(res => { clearTimeout(timer); keep(req, res); if (!done) { done = true; resolve(res); } })
      .catch(() => { clearTimeout(timer); if (!done) local().then(hit => { done = true; resolve(hit || Response.error()); }); });
  }));
});

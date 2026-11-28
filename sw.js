// Guarda a pagina e os tiles ja vistos para a trilha abrir sem sinal.
// A pagina e network-first: com sinal sempre chega a versao nova, sem sinal vem do cache.
const PAGINA = "trecho-pagina-v2";
const TILES = "trecho-tiles-v2";

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(PAGINA)
      .then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((chaves) => Promise.all(
        chaves.filter((k) => k !== PAGINA && k !== TILES).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const req = evento.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const ehTile = /tile|arcgisonline|openstreetmap/.test(url.hostname + url.pathname);
  const ehPagina = req.mode === "navigate" || req.destination === "document";

  if (ehTile) {
    // stale-while-revalidate: mostra o que ja tem e atualiza quando der
    evento.respondWith(
      caches.open(TILES).then((c) => c.match(req).then((salvo) => {
        const rede = fetch(req)
          .then((r) => { if (r.ok) c.put(req, r.clone()); return r; })
          .catch(() => salvo);
        return salvo || rede;
      }))
    );
    return;
  }

  if (ehPagina) {
    // rede primeiro, cache como rede de segurança quando não há sinal
    evento.respondWith(
      fetch(req)
        .then((r) => {
          const copia = r.clone();
          caches.open(PAGINA).then((c) => c.put(req, copia));
          return r;
        })
        .catch(() => caches.match(req).then((salvo) => salvo || caches.match("./index.html")))
    );
    return;
  }

  evento.respondWith(
    caches.match(req).then((salvo) => salvo || fetch(req).then((r) => {
      const copia = r.clone();
      caches.open(PAGINA).then((c) => c.put(req, copia));
      return r;
    }).catch(() => caches.match("./index.html")))
  );
});

// Guarda o app no celular para abrir sem internet.
// Ao trocar o index.html, aumente a versão abaixo (v11, v12...) para os celulares atualizarem.
const CACHE = "viagem-prado-v10";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(async keys => {
        const old = keys.filter(k => k !== CACHE);
        await Promise.all(old.map(k => caches.delete(k)));
        await self.clients.claim();
        // veio de uma versão antiga: recarrega o app aberto já na versão nova
        if (old.length) for (const c of await self.clients.matchAll({ type: "window" })) {
          const u = new URL(c.url); u.searchParams.set("v", CACHE); c.navigate(u.href).catch(() => {});
        }
      })
  );
});

// Usa o que está guardado (abre offline) e atualiza em segundo plano quando houver internet.
// Também guarda a fonte do Google na primeira abertura.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const ours = url.origin === location.origin;
  const font = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (!ours && !font) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: ours }).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(ours ? url.origin + url.pathname : e.request, copy)); }
        return res;
      }).catch(() => hit || (ours ? caches.match("index.html") : undefined));
      return hit || net;
    })
  );
});

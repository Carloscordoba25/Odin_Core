const NOMBRE_CACHE = "odincore-mvp-v2";
const BASE_APLICACION = new URL("./", self.location.href);
const RECURSOS = [
    new URL("html/index.html", BASE_APLICACION).href,
    new URL("css/styles.css", BASE_APLICACION).href,
    new URL("js/api.js", BASE_APLICACION).href,
    new URL("js/controlador.js", BASE_APLICACION).href,
    new URL("js/vistas.js", BASE_APLICACION).href,
    new URL("../DOCS/07_Mockups/00_Colores/png_isotipo_est_tico.png", BASE_APLICACION).href
];

self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(NOMBRE_CACHE)
            .then((cache) => cache.addAll(RECURSOS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys()
            .then((nombres) => Promise.all(
                nombres.filter((nombre) => nombre.startsWith("odincore-") && nombre !== NOMBRE_CACHE)
                    .map((nombre) => caches.delete(nombre))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (evento) => {
    if (evento.request.method !== "GET" || new URL(evento.request.url).origin !== self.location.origin) return;
    evento.respondWith(
        caches.match(evento.request).then((respuestaGuardada) => {
            if (respuestaGuardada) return respuestaGuardada;
            return fetch(evento.request).then((respuesta) => {
                if (respuesta.ok && evento.request.destination !== "document") {
                    const copia = respuesta.clone();
                    caches.open(NOMBRE_CACHE).then((cache) => cache.put(evento.request, copia));
                }
                return respuesta;
            }).catch(async () => {
                if (evento.request.mode === "navigate") {
                    const pagina = await caches.match(new URL("html/index.html", BASE_APLICACION).href);
                    if (pagina) return pagina;
                }
                return new Response("Recurso no disponible sin conexión.", {
                    status: 503,
                    headers: { "Content-Type": "text/plain; charset=utf-8" }
                });
            });
        })
    );
});

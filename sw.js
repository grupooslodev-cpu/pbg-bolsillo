// ════════════════════════════════════════════════════════════════════════════
// EL GUARDADO PARA USAR SIN SEÑAL
//
// Por qué existe: la página se muestra en eventos, donde el wifi está
// saturado y los datos no andan. Sin esto, abrir una foto de 150 KB puede
// tardar diez segundos y la conversación ya pasó.
//
// Qué hace: la primera vez que alguien abre la página con buena conexión, se
// guarda TODO en el teléfono —las 36 fotos, las tipografías, los QR—. Desde
// ahí abre instantáneo y funciona con el modo avión puesto.
//
// 🔴 AL CAMBIAR CUALQUIER ARCHIVO HAY QUE SUBIR LA VERSIÓN DE ABAJO.
// El teléfono sirve lo guardado antes que lo nuevo; si la versión no cambia,
// nunca se entera de que hay otra cosa y el socio sigue mostrando la página
// vieja sin saberlo. Es el error más fácil de cometer acá.
// ════════════════════════════════════════════════════════════════════════════

var VERSION = "pbg-bolsillo-v3";

var OBRAS = ["sh", "tli", "tp", "sr", "ts", "sa"];
var POR_OBRA = 6;

// Lo mínimo para que la página abra y se vea bien.
var NUCLEO = [
  "./",
  "index.html",
  "app.js",
  "manifest.webmanifest",
  "fonts/hauss-book.woff2",
  "fonts/hauss-medium.woff2",
  "fonts/hauss-bold.woff2",
  "fonts/grotesk.woff2",
  "img/qr-marcelo.svg",
  "img/qr-instagram.svg",
  "img/qr-pagina.svg",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png"
];

// Las fotos se arman de los nombres, no de una lista escrita a mano: así no
// se puede olvidar ninguna ni nombrar una que no existe.
var FOTOS = [];
OBRAS.forEach(function (o) {
  for (var i = 1; i <= POR_OBRA; i++) FOTOS.push("img/" + o + "-" + i + ".jpg");
});

// 🔴 AL GUARDAR, SALTEAR LA CACHÉ DEL NAVEGADOR (`cache: "reload"`).
//
// Sin esto, subir la VERSION no alcanza: el service worker nuevo pide los
// archivos, el navegador se los da de SU propia caché —todavía los viejos— y
// los guarda como si fueran nuevos. Resultado: versión nueva, contenido
// viejo, y nada que indique que pasó.
//
// Pasó de verdad el 2026-11-30: se subió a v2 con un QR nuevo y el teléfono
// siguió mostrando la página sin el QR. GitHub Pages pone sus propias
// cabeceras de caché y el `nginx.conf` de este repo no se aplica ahí.
function pedirFresco(u) { return new Request(u, { cache: "reload" }); }

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION).then(function (c) { return c.addAll(NUCLEO.map(pedirFresco)); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) {
        return Promise.all(ks.map(function (k) { return k === VERSION ? null : caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
      .then(guardarLasFotos)
  );
});

// Las fotos se bajan DESPUÉS de que la página ya abrió, de a una, para no
// pelear con lo que el usuario está mirando en ese momento. Cuando terminan,
// se le avisa a la página y ahí muestra "anda sin señal": el cartel aparece
// cuando es verdad, no cuando empezó a intentarlo.
function guardarLasFotos() {
  return caches.open(VERSION).then(function (c) {
    var i = 0;
    function siguiente() {
      if (i >= FOTOS.length) return Promise.resolve();
      var url = FOTOS[i++];
      return c.match(url)
        .then(function (hay) { return hay ? null : c.add(url); })
        .catch(function () { return null; })   // una foto que falla no frena al resto
        .then(siguiente);
    }
    return siguiente();
  }).then(avisar);
}

function avisar() {
  return self.clients.matchAll({ type: "window" }).then(function (cs) {
    cs.forEach(function (c) { c.postMessage({ listo: true }); });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // Instagram, WhatsApp y demás van derecho a la red

  // Al navegar: lo guardado primero. Si no hay nada y tampoco red, se
  // devuelve la portada guardada en vez de la pantalla de dinosaurio.
  if (req.mode === "navigate") {
    e.respondWith(
      caches.match("index.html").then(function (hay) {
        return hay || fetch(req).catch(function () { return caches.match("./"); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hay) {
      if (hay) return hay;
      return fetch(req).then(function (res) {
        // Solo se guarda lo que vino bien: cachear un 404 lo vuelve permanente.
        if (res && res.ok && res.type === "basic") {
          var copia = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copia); });
        }
        return res;
      });
    })
  );
});

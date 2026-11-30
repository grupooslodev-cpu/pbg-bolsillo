// ════════════════════════════════════════════════════════════════════════════
// PBG EN EL BOLSILLO — el pasador
//
// Nueve tarjetas. AL COSTADO se cambia de tarjeta (PBG, las seis obras en
// marcha, los entregados, el contacto). PARA ABAJO se ven más renders de la
// obra en la que estás. El movimiento lo hace el navegador con scroll-snap:
// no hay librería ni gestos escritos a mano, así que se siente igual que
// cualquier app del teléfono.
//
// Los datos están acá arriba y en ningún otro lado: para corregir una
// dirección, una tipología o una entrega se toca ESTA lista.
//
// 🔴 LO QUE NO SE SABE SE ESCRIBE "A CONFIRMAR", NO SE INVENTA.
// Esta página la muestra un socio a gente de afuera. Una fecha o un metraje
// dicho de más es una promesa que después hay que cumplir. Las superficies de
// Terre Soldado y la entrega de Serena Hollywood están así a propósito.
// ════════════════════════════════════════════════════════════════════════════

(function () {
  var OBRAS = [
    {
      slug: "sh", linea: "Serena", nombre: "Serena Hollywood", tag: "Lanzamiento",
      dir: "Guatemala 5984", barrio: "Palermo Hollywood",
      frase: "Todo lo que pasa, cerca. Todo lo que importa, adentro.",
      datos: [["Tipologías", "2, 3 y 4 amb."], ["Superficies", "59 a 187 m²"],
              ["Unidades", "50 · 9 pisos"], ["Entrega", "A confirmar"]],
      nota: "Finalizando la demolición, comenzando la excavación. Arquitectura: Aisenson.",
      fotos: [["img/sh-1.jpg", "El edificio"], ["img/sh-2.jpg", "Exterior"],
              ["img/sh-3.jpg", "Hall de ingreso"], ["img/sh-4.jpg", "Solárium en la terraza"],
              ["img/sh-5.jpg", "Gimnasio"], ["img/sh-6.jpg", "Unidad de 4 ambientes"]]
    },
    {
      slug: "tli", linea: "Terre", nombre: "Terre La Imprenta",
      dir: "Maure 1892", barrio: "Las Cañitas",
      datos: [["Tipologías", "Mono, 2 y 3 amb."], ["Superficies", "Hasta 124 m²"],
              ["Entrega", "2027"], ["Estado", "En obra"]],
      fotos: [["img/tli-1.jpg", "El edificio"], ["img/tli-2.jpg", "El acceso"],
              ["img/tli-3.jpg", "Hall de ingreso"], ["img/tli-4.jpg", "La terraza"],
              ["img/tli-5.jpg", "SUM y salón gourmet"], ["img/tli-6.jpg", "Living de una unidad"]]
    },
    {
      slug: "tp", linea: "Terre", nombre: "Terre Palermo",
      dir: "Charcas 4986", barrio: "Palermo Hollywood",
      datos: [["Tipologías", "Mono, 2 y 3 amb."], ["Superficies", "Hasta 59 m²"],
              ["Entrega", "2027"], ["Estado", "En obra"]],
      fotos: [["img/tp-1.jpg", "El edificio"], ["img/tp-2.jpg", "El acceso"],
              ["img/tp-3.jpg", "Lobby"], ["img/tp-4.jpg", "La terraza"],
              ["img/tp-5.jpg", "Interior de una unidad"], ["img/tp-6.jpg", "Balcón"]]
    },
    {
      slug: "sr", linea: "Serena", nombre: "Serena Ramsay",
      dir: "Ramsay 1880", barrio: "Bajo Belgrano",
      datos: [["Tipologías", "4 amb. con dependencia"], ["Superficies", "Hasta 195 m²"],
              ["Entrega", "2028"], ["Estado", "En obra"]],
      fotos: [["img/sr-1.jpg", "La fachada"], ["img/sr-2.jpg", "El edificio"],
              ["img/sr-3.jpg", "Hall de ingreso"], ["img/sr-4.jpg", "La terraza"],
              ["img/sr-5.jpg", "Gimnasio"], ["img/sr-6.jpg", "Living comedor"]]
    },
    {
      slug: "ts", linea: "Terre", nombre: "Terre Soldado",
      dir: "Soldado de la Independencia 890", barrio: "Las Cañitas",
      datos: [["Tipologías", "1, 2 y 3 amb."], ["Superficies", "A confirmar"],
              ["Entrega", "2028"], ["Estado", "En obra"]],
      fotos: [["img/ts-1.jpg", "El edificio, desde la esquina"], ["img/ts-2.jpg", "Frente sobre Soldado de la Independencia"],
              ["img/ts-3.jpg", "Frente sobre Maure"], ["img/ts-4.jpg", "Solárium"],
              ["img/ts-5.jpg", "Parrillas"], ["img/ts-6.jpg", "Living de un 2 ambientes"]]
    },
    {
      slug: "sa", linea: "Serena", nombre: "Serena Arredondo",
      dir: "Gral. Enrique Martínez 1223", barrio: "Colegiales",
      datos: [["Tipologías", "2, 3 y 4 amb., y casas"], ["Superficies", "Hasta 355 m²"],
              ["Entrega", "2029"], ["Estado", "En obra"]],
      nota: "Terrazas privadas, jardines propios y tipologías tipo casa.",
      fotos: [["img/sa-1.jpg", "El edificio, desde la esquina"], ["img/sa-2.jpg", "Frente sobre Gral. Enrique Martínez"],
              ["img/sa-3.jpg", "Vista aérea"], ["img/sa-4.jpg", "Piscina cubierta"],
              ["img/sa-5.jpg", "Solárium en la azotea"], ["img/sa-6.jpg", "Unidad de 3 ambientes"]]
    }
  ];

  var ENTREGADOS = [
    ["2024", "Terre Los Arcos", "Charcas 5052 · hasta 146 m²"],
    ["2024", "Terre Vidal", "Vidal 2962 · hasta 78 m²"],
    ["2024", "Azur Palermo", "Godoy Cruz 2860 · hasta 283 m²"],
    ["2022", "Terre Hollywood", "Av. Cnel. Niceto Vega 5720 · hasta 119 m²"],
    ["2021", "Terre Palermo Nuevo", "Godoy Cruz 2875 · hasta 182 m²"],
    ["2017", "Terre Soho", "Jorge Luis Borges 2275 · hasta 151 m²"],
    ["2016", "Fuencarral 46", "Calle de Fuencarral 46, Madrid · hasta 173 m²"],
    ["2016", "Terre Almagro", "Pringles 440 · hasta 43 m²"]
  ];

  var deck = document.getElementById("deck");
  var tramos = document.getElementById("tramos");

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function col() { var c = el("div", "col"); deck.appendChild(c); return c; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]; }); }

  // ── Tarjeta 1: PBG ──────────────────────────────────────────────────────
  var c0 = col();
  var v0 = el("div", "vista");
  v0.innerHTML =
    '<div class="texto lado">' +
      '<p class="marca">PBG</p>' +
      '<p class="bajada">Desarrollos</p>' +
      '<p class="claim">Una trayectoria que se mide en obra.</p>' +
      '<div class="cifras">' +
        '<div class="cifra"><p class="n">+20</p><p class="l">Años</p></div>' +
        '<div class="cifra"><p class="n">+15</p><p class="l">Edificios</p></div>' +
        '<div class="cifra"><p class="n">+650</p><p class="l">Unidades</p><p class="d">350 entregadas<br>300 en construcción</p></div>' +
        '<div class="cifra"><p class="n">+62.000</p><p class="l">m²</p><p class="d">30.000 construidos<br>32.000 en obra</p></div>' +
      '</div>' +
      '<p class="donde">Palermo, Belgrano, Las Cañitas y Colegiales. Y Madrid.</p>' +
      '<p id="guardada" hidden>✓ Guardada en el teléfono · anda sin señal</p>' +
    '</div>' +
    '<div class="mas"><span>↓ Con quién trabajamos</span></div>';
  c0.appendChild(v0);

  var v0b = el("div", "vista");
  v0b.innerHTML =
    '<div class="texto lado">' +
      '<h3 class="t">Con quién trabajamos</h3>' +
      '<p class="sub">Las mejores mentes para los mejores proyectos.</p>' +
      '<p class="eyebrow" style="margin-bottom:0.2rem">Arquitectura</p>' +
      '<p class="aliados">Aisenson · Abramzon · Pacífica · Vitorgan · Gradel Kopelioff</p>' +
      '<p class="eyebrow" style="margin:1.4rem 0 0.2rem">Dirección de obra y gerenciamiento</p>' +
      '<p class="aliados">IRARQ</p>' +
      '<p class="donde">Deslizá hacia el costado para ver los seis proyectos en marcha.</p>' +
    '</div>';
  c0.appendChild(v0b);

  // ── Tarjetas 2 a 7: las obras ───────────────────────────────────────────
  OBRAS.forEach(function (o) {
    var c = col();
    o.fotos.forEach(function (f, i) {
      var v = el("div", "vista" + (i === 0 ? " conficha" : ""));
      var caja = el("div", "foto");
      var img = document.createElement("img");
      img.src = f[0];
      img.alt = o.nombre + " — " + f[1];
      // La portada de cada obra se carga ya; el resto, cuando llega.
      if (i > 0) img.loading = "lazy";
      img.decoding = "async";
      caja.appendChild(img);
      v.appendChild(caja);

      if (i === 0) {
        var ficha = el("div", "ficha lado");
        ficha.innerHTML =
          '<p class="linea">' + esc(o.linea) + (o.tag ? '<span class="tag">' + esc(o.tag) + '</span>' : '') + '</p>' +
          '<h2>' + esc(o.nombre) + '</h2>' +
          '<p class="dir">' + esc(o.dir) + ' · ' + esc(o.barrio) + '</p>' +
          (o.frase ? '<p class="frase">' + esc(o.frase) + '</p>' : '') +
          '<div class="datos">' + o.datos.map(function (d) {
            return '<div class="dato"><p class="k">' + esc(d[0]) + '</p><p class="v">' + esc(d[1]) + '</p></div>';
          }).join("") + '</div>' +
          (o.nota ? '<p class="nota">' + esc(o.nota) + '</p>' : '');
        v.appendChild(ficha);
        var m = el("div", "mas");
        m.appendChild(el("span", null, "↓ " + o.fotos.length + " fotos"));
        v.appendChild(m);
      } else {
        var pie = el("div", "pie lado");
        pie.appendChild(el("p", "q", f[1]));
        pie.appendChild(el("p", "n", (i + 1) + " / " + o.fotos.length));
        v.appendChild(pie);
      }
      c.appendChild(v);
    });
  });

  // ── Tarjeta 8: entregados ───────────────────────────────────────────────
  var c8 = col();
  var v8 = el("div", "vista");
  v8.innerHTML =
    '<div class="texto lado">' +
      '<h3 class="t">Lo que ya entregamos</h3>' +
      '<p class="sub">Ocho edificios terminados desde 2016. 350 unidades.</p>' +
      ENTREGADOS.map(function (h) {
        return '<div class="hecho"><span class="anio">' + esc(h[0]) + '</span>' +
               '<div><p class="n2">' + esc(h[1]) + '</p><p class="a2">' + esc(h[2]) + '</p></div></div>';
      }).join("") +
    '</div>';
  c8.appendChild(v8);

  // ── Tarjeta 9: los dos QR, y debajo el resto del contacto ───────────────
  // Los QR van primero porque son LA acción del final de la charla: el otro
  // levanta el teléfono y escanea. Los datos escritos quedan abajo, de
  // respaldo, para quien prefiera anotarlos.
  var c9 = col();
  var v9 = el("div", "vista");
  v9.innerHTML =
    '<div class="texto lado">' +
      '<h3 class="t">Escaneá y seguimos</h3>' +
      '<p class="sub">Apuntá con la cámara del teléfono.</p>' +
      '<div class="qrs">' +
        '<div class="qr">' +
          '<img src="img/qr-marcelo.svg" alt="Código QR que abre un chat de WhatsApp con Marcelo Saul">' +
          '<p class="k">WhatsApp</p>' +
          '<p class="v">Marcelo Saul</p>' +
          '<p class="d">+54 9 11 6450-3300</p>' +
        '</div>' +
        '<div class="qr">' +
          '<img src="img/qr-instagram.svg" alt="Código QR que abre el Instagram de PBG Desarrollos">' +
          '<p class="k">Instagram</p>' +
          '<p class="v">PBG Desarrollos</p>' +
          '<p class="d">@pbg_desarrollos</p>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="mas"><span>↓ Los datos escritos</span></div>';
  c9.appendChild(v9);

  var v9b = el("div", "vista");
  v9b.innerHTML =
    '<div class="texto lado">' +
      '<h3 class="t">Llevate esta página</h3>' +
      '<p class="sub">El otro la escanea y la tiene en su teléfono.</p>' +
      '<div class="qrs una"><div class="qr">' +
        '<img src="img/qr-pagina.svg" alt="Código QR que abre esta misma página">' +
      '</div></div>' +
      '<h3 class="t" style="margin-top:1.6rem">Hablemos</h3>' +
      '<p class="sub">Por si prefieren anotarlos.</p>' +
      '<div class="fila"><p class="k">Marcelo Saul</p><p class="v" id="cel">+54 9 11 6450-3300</p>' +
        '<button class="copiar" type="button" data-copiar="cel">Copiar</button></div>' +
      '<div class="fila"><p class="k">Teléfono PBG</p><p class="v" id="tel">(5411) 5353 9901</p>' +
        '<button class="copiar" type="button" data-copiar="tel">Copiar</button></div>' +
      '<div class="fila"><p class="k">Mail</p><p class="v" id="mail">contacto@pbgdesarrollos.com.ar</p>' +
        '<button class="copiar" type="button" data-copiar="mail">Copiar</button></div>' +
      '<div class="fila"><p class="k">Oficina</p><p class="v">Av. Libertador 5936, 12° B · Buenos Aires</p></div>' +
      '<div class="fila"><p class="k">Web</p><p class="v"><a href="https://www.pbgdesarrollos.com.ar/" target="_blank" rel="noopener">pbgdesarrollos.com.ar</a></p></div>' +
    '</div>';
  c9.appendChild(v9b);

  // ── Los tramos de arriba: en cuál de las nueve tarjetas estás ───────────
  var cols = Array.prototype.slice.call(deck.querySelectorAll(".col"));
  cols.forEach(function () { tramos.appendChild(document.createElement("i")); });
  var marcas = Array.prototype.slice.call(tramos.children);
  function pintar() {
    var i = Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth));
    marcas.forEach(function (m, n) { m.classList.toggle("on", n === i); });
  }
  pintar();
  deck.addEventListener("scroll", function () {
    if (pintar.t) return;
    pintar.t = setTimeout(function () { pintar.t = null; pintar(); }, 90);
  }, { passive: true });
  window.addEventListener("resize", pintar);

  // Flechas del teclado, para cuando se muestra desde una computadora.
  window.addEventListener("keydown", function (e) {
    var i = Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth));
    if (e.key === "ArrowRight") { deck.scrollTo({ left: (i + 1) * deck.clientWidth }); e.preventDefault(); }
    if (e.key === "ArrowLeft")  { deck.scrollTo({ left: (i - 1) * deck.clientWidth }); e.preventDefault(); }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      var c = cols[i]; if (!c) return;
      var j = Math.round(c.scrollTop / Math.max(1, c.clientHeight)) + (e.key === "ArrowDown" ? 1 : -1);
      c.scrollTo({ top: j * c.clientHeight }); e.preventDefault();
    }
  });

  // ── Pantalla completa ───────────────────────────────────────────────────
  // 🔴 EL BOTÓN SE ESCONDE SI EL TELÉFONO NO SABE HACERLO. En el Safari del
  // iPhone no existe pantalla completa para una página; un botón que no hace
  // nada se lee como que la página está rota. Instalada en la pantalla de
  // inicio ya abre sin la barra del navegador, que es lo que se buscaba.
  var raiz = document.documentElement;
  var pedir = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
  var salir = document.exitFullscreen || document.webkitExitFullscreen;
  var btn = document.getElementById("pantalla");
  var instalada = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (!pedir || instalada) {
    btn.hidden = true;
  } else {
    btn.addEventListener("click", function () {
      var activa = document.fullscreenElement || document.webkitFullscreenElement;
      try {
        if (activa) { salir.call(document); }
        else { var p = pedir.call(raiz); if (p && p.catch) p.catch(function () {}); }
      } catch (e) { /* si el navegador lo rechaza, no pasa nada */ }
    });
    document.addEventListener("fullscreenchange", function () {
      var activa = !!(document.fullscreenElement || document.webkitFullscreenElement);
      btn.title = activa ? "Salir de pantalla completa" : "Pantalla completa";
      btn.setAttribute("aria-label", btn.title);
      pintar();
    });
  }

  // ── Copiar teléfono y mail ──────────────────────────────────────────────
  document.querySelectorAll("button.copiar").forEach(function (b) {
    b.addEventListener("click", function () {
      var nodo = document.getElementById(b.dataset.copiar);
      var txt = nodo ? nodo.textContent : "";
      var ok = function () { var a = b.textContent; b.textContent = "Copiado"; setTimeout(function () { b.textContent = a; }, 1600); };
      // Si el navegador no deja copiar, se selecciona el texto: el botón
      // nunca queda mudo.
      var aMano = function () {
        try {
          var r = document.createRange(); r.selectNodeContents(nodo);
          var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
          b.textContent = "Copialo vos"; setTimeout(function () { b.textContent = "Copiar"; }, 2600);
        } catch (e) { /* nada que hacer */ }
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(ok, aMano);
        } else { aMano(); }
      } catch (e) { aMano(); }
    });
  });
})();

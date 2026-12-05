/* Escuela de verano · Gin/Ger Lab. Usa ../estudia/catalogo.js para títulos y unidades listas. */
(function () {
  var app = document.getElementById("app"), backBtn = document.getElementById("back");
  var ORDEN = ["le", "ma", "cn", "hi"];
  var NUM = { "1b": "1°", "2b": "2°", "3b": "3°", "4b": "4°", "5b": "5°", "6b": "6°", "7b": "7°", "8b": "8°" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ic(n) { return ICO.svg(n); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function curso(id) { for (var i = 0; i < EJ.CURSOS.length; i++) if (EJ.CURSOS[i].id === id) return EJ.CURSOS[i]; }
  /* "3b-ma-u2" -> { titulo, n, lista } */
  function unidad(uid) {
    var p = uid.split("-"), c = curso(p[0]), n = +p[2].slice(1), l = c && c.asig && c.asig[p[1]] || [];
    for (var i = 0; i < l.length; i++) if (l[i][0] === n) return { titulo: l[i][1], n: n, lista: l[i][3] };
    return { titulo: "Unidad " + n, n: n, lista: false };
  }
  function paso(de) { for (var i = 0; i < EV.PASOS.length; i++) if (EV.PASOS[i].de === de) return EV.PASOS[i]; }
  function nombreAsig(a) { return EJ.ASIG[a].corto || EJ.ASIG[a].nombre; }
  function setBack(h) { backBtn.hidden = !h; backBtn.onclick = function () { location.hash = h; }; }

  function link(uid, cls) {
    var u = unidad(uid);
    var body = '<small>Unidad ' + u.n + "</small><b>" + esc(u.titulo) + "</b>";
    return u.lista
      ? '<a class="ulink ' + cls + '" href="../estudia/#/u/' + uid + '">' + body + '<span class="go">Jugar</span></a>'
      : '<span class="ulink off ' + cls + '">' + body + '<span class="go">Pronto</span></span>';
  }

  /* ---------- portada ---------- */
  function portada() {
    setBack(null); document.title = "Escuela de verano: repaso de vacaciones de 1° a 8° básico · Gin/Ger Lab";
    var pasos = EV.PASOS.map(function (p) {
      var hechos = progreso(p.de);
      return '<a class="card paso" href="#/p/' + p.de + '"><span class="salto"><b>' + NUM[p.de] + '</b><i>→</i><b>' + NUM[p.a] + "</b></span>" +
        "<small>Terminaste " + NUM[p.de] + " básico y entras a " + NUM[p.a] + "</small>" +
        '<span class="mini">' + ORDEN.map(function (a) { return ic(a); }).join("") + "</span>" +
        (hechos ? '<span class="tag ok">' + hechos + " de 20 días</span>" : "") + "</a>";
    }).join("");
    app.innerHTML =
      '<section class="hero"><h1>Escuela de <span>verano</span></h1>' +
      "<p>Del curso que terminó al que viene: repasa lo más importante del año y asómate a la primera unidad del próximo. Quince minutos al día, jugando.</p>" +
      '<div class="deco"><i>' + ic("sol") + "</i><i>" + ic("mochila") + "</i><i>" + ic("lapiz") + "</i><i>" + ic("calendario") + "</i></div></section>" +
      '<h2 class="sec">Para las familias</h2>' +
      '<ol class="pasos3">' +
      "<li>" + ic("mochila") + "<div><b>Elijan el paso</b><span>El curso que terminó y el que empieza en marzo.</span></div></li>" +
      "<li>" + ic("reloj") + "<div><b>Quince minutos al día</b><span>Una asignatura por día, de lunes a viernes, durante cuatro semanas.</span></div></li>" +
      "<li>" + ic("estrella") + "<div><b>Marquen y celebren</b><span>Cada día jugado se marca en el plan. Lo que cuenta es la constancia, no la nota.</span></div></li>" +
      "</ol>" +
      '<h2 class="sec">Elige el paso</h2><div class="grid">' + pasos + "</div>";
  }

  /* ---------- un paso ---------- */
  function vistaPaso(de) {
    var p = paso(de); if (!p) return portada();
    setBack("#/"); document.title = NUM[p.de] + " a " + NUM[p.a] + " básico · Escuela de verano";
    var asigs = ORDEN.map(function (a) {
      var x = p.asig[a], A = EJ.ASIG[a];
      return '<section class="ramo" style="--c:' + A.c + ";--c2:" + A.c2 + '"><h3>' + ic(a) + " " + esc(nombreAsig(a)) + "</h3>" +
        '<div class="puente"><div class="lado"><span class="k">Repasa ' + NUM[p.de] + "</span>" + x.repasa.map(function (u) { return link(u, "rep"); }).join("") + "</div>" +
        '<span class="flecha" aria-hidden="true">→</span>' +
        '<div class="lado"><span class="k">Prepárate para ' + NUM[p.a] + "</span>" + link(x.prepara, "pre") + "</div></div>" +
        '<p class="k2">Lo que conviene tener fresco</p><ul class="ideas">' + x.ideas.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" +
        (x.viene ? '<p class="k2">Lo que viene en ' + NUM[p.a] + '</p><div class="viene">' + x.viene.map(function (v) {
          return '<div class="lec"><b>' + esc(v.t) + "</b><p>" + esc(v.txt) + '</p><p class="ej">' + ic("lapiz") + "<span>" + esc(v.ej) + "</span></p></div>";
        }).join("") + "</div>" : "") +
        (x.puente && unidad(x.puente).lista ? '<a class="upuente" href="../estudia/#/u/' + x.puente + '">' + ic("sol") + '<span><small>Unidad puente · juegos nuevos</small><b>' + esc(unidad(x.puente).titulo) + '</b></span><span class="go">Jugar</span></a>' : "") +
        "</section>";
    }).join("");
    app.innerHTML =
      '<section class="uhead vhead"><div class="k">Escuela de verano</div><h1>' + NUM[p.de] + " → " + NUM[p.a] + " básico</h1>" +
      '<p>Dos semanas para repasar ' + NUM[p.de] + " y dos para prepararse para " + NUM[p.a] + ".</p></section>" +
      '<a class="jpuente" href="#/p/' + p.de + '/puente">' + ic("une") + '<div><b>Juego puente</b><span>' + (p.asig.ma.puente ? "12 preguntas nuevas que unen " + NUM[p.de] + " con " + NUM[p.a] + "." : "12 preguntas: 8 para repasar " + NUM[p.de] + " y 4 para asomarse a " + NUM[p.a] + ".") + "</span></div>" + puenteEstrellas(p.de) + "</a>" +
      '<h2 class="sec">Qué une un año con el otro</h2><div class="ramos">' + asigs + "</div>" +
      '<h2 class="sec">' + ic("calendario") + " Plan de 4 semanas</h2>" + plan(p) +
      (p.cuadernillo ? '<a class="cuad" href="' + p.cuadernillo + '" target="_blank" rel="noopener">' + ic("impresora") + '<span><b>Cuadernillo de verano para imprimir</b><small>20 fichas, una por día, con las soluciones al final</small></span><span class="go">PDF</span></a>' : "") +
      '<p class="nota">Pueden imprimir esta página o tenerla abierta en el teléfono. Las marcas se guardan solo en este dispositivo.</p>';
    app.querySelectorAll(".dia input").forEach(function (cb) {
      cb.onchange = function () { var k = "ev_" + p.de, m = store(k) || {}; m[cb.name] = cb.checked; store(k, m); };
    });
  }

  function progreso(de) { var m = store("ev_" + de) || {}, n = 0; for (var k in m) if (m[k]) n++; return n; }

  function plan(p) {
    var m = store("ev_" + p.de) || {};
    return '<div class="plan">' + EV.SEMANAS.map(function (s) {
      var dias = EV.DIAS.map(function (d) {
        var a = d[1], id = "s" + s.n + d[0], que;
        if (a === "reto") que = "Juego puente";
        else que = nombreAsig(a);
        return '<label class="dia"><input type="checkbox" name="' + id + '"' + (m[id] ? " checked" : "") + "><span>" + d[0] + "</span><em>" + esc(que) + "</em></label>";
      }).join("");
      return '<div class="semana ' + s.foco + '"><h3>Semana ' + s.n + "<small>" + esc(s.txt) + "</small></h3><div class=\"dias\">" + dias + "</div></div>";
    }).join("") + "</div>";
  }

  /* ---------- juego puente ---------- */
  /* Mezcla preguntas de las unidades ya publicadas: por asignatura, 2 de repaso y 1 para asomarse al curso nuevo. */
  var VOZ_PEQ = { "1b": true, "2b": true }; /* voz por defecto solo para quienes vienen de 1° y 2° */
  var vozES = null;
  function pickVoice() { try { var vs = speechSynthesis.getVoices(); vozES = vs.filter(function (v) { return /^es[-_]CL/i.test(v.lang); })[0] || vs.filter(function (v) { return /^es/i.test(v.lang); })[0] || null; } catch (e) {} }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function hush() { try { speechSynthesis.cancel(); } catch (e) {} }
  function say(t) {
    if (!("speechSynthesis" in window)) return; hush();
    var u = new SpeechSynthesisUtterance(t); u.lang = vozES ? vozES.lang : "es-CL"; if (vozES) u.voice = vozES; u.rate = 0.92;
    try { speechSynthesis.speak(u); } catch (e) {}
  }
  function mezcla(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var cargadas = {};
  EJ.unidad = function (u) { cargadas[u.id] = u; };
  function cargar(ids, cb) {
    var faltan = ids.filter(function (id) { return !cargadas[id]; }), n = faltan.length;
    if (!n) return cb();
    faltan.forEach(function (id) {
      var s = document.createElement("script"); s.src = "../estudia/unidades/" + id + ".js";
      s.onload = s.onerror = function () { if (--n === 0) cb(); };
      document.head.appendChild(s);
    });
  }
  function puenteEstrellas(de) { var n = store("ev_puente_" + de) || 0; return '<span class="stars">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= n ? "on" : "no") + '">' + ic("estrella") + "</span>"; }).join("") + "</span>"; }

  function juegoPuente(de) {
    var p = paso(de); if (!p) return portada();
    setBack("#/p/" + de); document.title = "Juego puente " + NUM[p.de] + " a " + NUM[p.a] + " · Escuela de verano";
    app.innerHTML = '<div class="play"><p class="nota">Cargando preguntas…</p></div>';
    var ids = [];
    var propio = ORDEN.every(function (a) { return p.asig[a].puente && unidad(p.asig[a].puente).lista; });
    ORDEN.forEach(function (a) { (propio ? [p.asig[a].puente] : p.asig[a].repasa.concat(p.asig[a].prepara)).forEach(function (u) { if (unidad(u).lista) ids.push(u); }); });
    cargar(ids, function () {
      var lista = [];
      /* con unidad puente propia: 3 preguntas nuevas por asignatura */
      if (propio) ORDEN.forEach(function (a) { mezcla((cargadas[p.asig[a].puente] || {}).preguntas || []).slice(0, 3).forEach(function (q) { lista.push({ q: q, a: a, tipo: "puente" }); }); });
      else ORDEN.forEach(function (a) {
        var x = p.asig[a], rep = [];
        x.repasa.forEach(function (u) { if (cargadas[u]) rep = rep.concat(cargadas[u].preguntas || []); });
        mezcla(rep).slice(0, 2).forEach(function (q) { lista.push({ q: q, a: a, tipo: "rep" }); });
        var pre = cargadas[x.prepara] ? mezcla(cargadas[x.prepara].preguntas || []).slice(0, 1) : [];
        pre.forEach(function (q) { lista.push({ q: q, a: a, tipo: "pre" }); });
      });
      if (!lista.length) { app.innerHTML = '<div class="res"><h2>Aún no hay preguntas</h2><p>Este paso tendrá su juego cuando estén listas las unidades.</p><a class="btn" href="#/p/' + de + '">Volver</a></div>'; return; }
      lista = propio ? mezcla(lista) : mezcla(lista.filter(function (x) { return x.tipo === "rep"; })).concat(mezcla(lista.filter(function (x) { return x.tipo === "pre"; })));
      jugar(p, lista);
    });
  }

  function jugar(p, lista) {
    var i = 0, ok = 0, vozOn = store("ev_voz_" + (VOZ_PEQ[p.de] ? "peq" : "mas"));
    if (vozOn === null) vozOn = !!VOZ_PEQ[p.de];
    function paint() {
      var it = lista[i], q = it.q, A = EJ.ASIG[it.a], opts = mezcla(q.o);
      var etiqueta = it.tipo === "rep" ? "Repaso de " + NUM[p.de] : it.tipo === "puente" ? "De " + NUM[p.de] + " a " + NUM[p.a] : "Asómate a " + NUM[p.a];
      app.innerHTML = '<div class="play" style="--c:' + A.c + ";--c2:" + A.c2 + '">' +
        '<div class="ghead"><h2>' + ic("une") + " Juego puente</h2>" +
        '<button class="say vozsw" aria-pressed="' + vozOn + '" title="Leer en voz alta">' + ic("parlante") + "</button>" +
        '<span class="count">' + (i + 1) + " / " + lista.length + "</span></div>" +
        '<div class="prog"><i style="width:' + (i / lista.length * 100) + '%"></i></div>' +
        '<p class="etq ' + it.tipo + '">' + ic(it.a) + " " + esc(nombreAsig(it.a)) + " · " + etiqueta + "</p>" +
        '<div class="qbox"><div class="q">' + esc(q.p) + "</div></div>" +
        '<div class="opts' + (opts.length === 4 && opts.every(function (o) { return o.length < 14; }) ? " two" : "") + '">' +
        opts.map(function (o) { return '<button class="opt">' + esc(o) + "</button>"; }).join("") + "</div><div id=\"exp\"></div></div>";
      if (vozOn) say(q.p + ". " + opts.join(", "));
      app.querySelector(".vozsw").onclick = function () { vozOn = !vozOn; store("ev_voz_" + (VOZ_PEQ[p.de] ? "peq" : "mas"), vozOn); this.setAttribute("aria-pressed", vozOn); if (vozOn) say(q.p); else hush(); };
      app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var bien = b.textContent === q.o[0];
          app.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; if (x.textContent === q.o[0]) x.classList.add("ok"); });
          if (bien) ok++; else b.classList.add("bad");
          /* en las preguntas para asomarse siempre se muestra la explicación: es algo nuevo */
          var msg = bien ? (it.tipo !== "rep" ? "¡Bien! " + (q.x || "") : "¡Correcto!") : (q.x || "La respuesta correcta es: " + q.o[0]);
          app.querySelector("#exp").innerHTML = '<div class="explain"><span>' + esc(msg) + '</span><button class="btn" id="sig">' + (i + 1 < lista.length ? "Siguiente" : "Ver resultado") + "</button></div>";
          if (vozOn) say(msg);
          app.querySelector("#sig").onclick = function () { i++; if (i < lista.length) paint(); else fin(); };
          if (bien && it.tipo === "rep" && !q.x) setTimeout(function () { var s = app.querySelector("#sig"); if (s) s.focus(); }, 50);
        };
      });
    }
    function fin() {
      var n = ok >= lista.length * 0.9 ? 3 : ok >= lista.length * 0.6 ? 2 : ok >= lista.length * 0.3 ? 1 : 0;
      if (n > (store("ev_puente_" + p.de) || 0)) store("ev_puente_" + p.de, n);
      var t = n === 3 ? "¡Listo para " + NUM[p.a] + "!" : n === 2 ? "¡Muy bien!" : "¡Sigue practicando!";
      app.innerHTML = '<div class="res"><div class="big">' + puenteEstrellas(p.de).replace("stars", "stars big") + "</div><h2>" + t + "</h2><p>" + ok + " de " + lista.length + " correctas.</p>" +
        '<div class="tools"><button class="btn" id="otra">Jugar otra vez</button><a class="btn soft" href="#/p/' + p.de + '">Volver al plan</a></div></div>';
      if (vozOn) say(t + " " + ok + " de " + lista.length + " correctas.");
      app.querySelector("#otra").onclick = function () { juegoPuente(p.de); };
    }
    paint();
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    hush();
    if (h[0] === "p" && h[1] && h[2] === "puente") juegoPuente(h[1]);
    else if (h[0] === "p" && h[1]) vistaPaso(h[1]); else portada();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();

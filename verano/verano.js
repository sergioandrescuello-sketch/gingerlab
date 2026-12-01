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
    setBack(null); document.title = "Escuela de verano · Gin/Ger Lab";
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
        '<p class="casa">' + ic("casa") + "<span><b>En casa:</b> " + esc(x.casa) + "</span></p></section>";
    }).join("");
    app.innerHTML =
      '<section class="uhead vhead"><div class="k">Escuela de verano</div><h1>' + NUM[p.de] + " → " + NUM[p.a] + " básico</h1>" +
      '<p>Dos semanas para repasar ' + NUM[p.de] + " y dos para prepararse para " + NUM[p.a] + ".</p></section>" +
      '<h2 class="sec">Qué une un año con el otro</h2><div class="ramos">' + asigs + "</div>" +
      '<h2 class="sec">' + ic("calendario") + " Plan de 4 semanas</h2>" + plan(p) +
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
        if (a === "reto") que = "Reto libre: el juego que más le gustó";
        else que = nombreAsig(a);
        return '<label class="dia"><input type="checkbox" name="' + id + '"' + (m[id] ? " checked" : "") + "><span>" + d[0] + "</span><em>" + esc(que) + "</em></label>";
      }).join("");
      return '<div class="semana ' + s.foco + '"><h3>Semana ' + s.n + "<small>" + esc(s.txt) + "</small></h3><div class=\"dias\">" + dias + "</div></div>";
    }).join("") + "</div>";
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (h[0] === "p" && h[1]) vistaPaso(h[1]); else portada();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();

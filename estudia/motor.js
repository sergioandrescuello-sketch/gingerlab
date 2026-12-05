/* Motor de «Estudia jugando» · Gin/Ger Lab
   No hace falta tocar este archivo para agregar unidades: ver catalogo.js */
(function () {
  "use strict";
  var EJ = window.EJ;
  var app = document.getElementById("app");
  var backBtn = document.getElementById("back");
  var vozBtn = document.getElementById("voz");
  EJ.U = {};
  var waiting = {};

  /* ---------- utilidades ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function $(sel, root) { return (root || app).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || app).querySelectorAll(sel)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function plain(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase(); }
  /* deja la Ñ intacta y quita tildes */
  function base(ch) { return ch === "Ñ" ? "Ñ" : plain(ch); }
  function isNum(s) { return /^\d+$/.test(String(s).trim()); }
  function stars(n, max) { max = max || 3; var h = ""; for (var i = 0; i < max; i++) h += '<span class="' + (i < n ? "on" : "no") + '">⭐</span>'; return '<span class="stars">' + h + "</span>"; }
  EJ.TEST = EJ.TEST || { speed: 1 };
  function later(fn, ms) { return setTimeout(fn, ms * EJ.TEST.speed); }

  /* ---------- voz y sonidos ---------- */
  /* La lectura en voz alta es para 1° y 2° básico (aún están aprendiendo a leer):
     ahí parte activada. De 3° en adelante parte silenciada y el niño puede
     activarla con el botón 🔇/🔊. Cada grupo recuerda su propia elección. */
  var VOZ_PEQ = { "1b": true, "2b": true };
  var vozGrupo = "peq";
  function vozKey(g) { return g === "peq" ? "ej_voz" : "ej_voz_3mas"; }
  function vozPref(g) { var v = store(vozKey(g)); return v === null ? g === "peq" : !!v; }
  var voz = vozPref(vozGrupo);
  function paintVoz() { vozBtn.setAttribute("aria-pressed", voz ? "true" : "false"); vozBtn.textContent = voz ? "🔊" : "🔇"; vozBtn.title = voz ? "Voz activada" : "Voz desactivada (toca para activarla)"; }
  /* llamado al cambiar de pantalla: cid es el curso que se está viendo (o null en la portada) */
  function vozCurso(cid) {
    if (!cid) return;
    vozGrupo = VOZ_PEQ[cid] ? "peq" : "3mas";
    voz = vozPref(vozGrupo); paintVoz();
  }
  paintVoz();
  vozBtn.onclick = function () { voz = !voz; store(vozKey(vozGrupo), voz); paintVoz(); if (!voz) hush(); else say("Voz activada"); };
  var vozES = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = speechSynthesis.getVoices();
    vozES = vs.filter(function (v) { return /^es[-_]CL/i.test(v.lang); })[0] || vs.filter(function (v) { return /^es[-_](419|MX|US|AR|CO)/i.test(v.lang); })[0] || vs.filter(function (v) { return /^es/i.test(v.lang); })[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speakable(t) {
    var gap = /_{2,}/.test(t);
    return (String(t).replace(/_{2,}/g, " … ") + (gap ? " ¿Qué palabra falta?" : "")).replace(/\p{Extended_Pictographic}|️|‍|[⬅➡⏩⏪➕➖\u{1F7F0}]/gu, " ")
      .replace(/\s\+\s/g, " más ").replace(/\s[−-]\s/g, " menos ")
      .replace(/=\s*\?/g, " es igual a…").replace(/=/g, " es igual a ").replace(/\s+/g, " ").trim();
  }
  function hush() { try { speechSynthesis.cancel(); } catch (e) {} }
  function say(t, force) {
    if ((!voz && !force) || !("speechSynthesis" in window)) return;
    hush();
    var u = new SpeechSynthesisUtterance(speakable(t));
    u.lang = vozES ? vozES.lang : "es-CL"; if (vozES) u.voice = vozES; u.rate = 0.92;
    try { speechSynthesis.speak(u); } catch (e) {}
  }
  EJ.say = say; EJ.speakable = speakable;
  var actx = null;
  /* de 3° en adelante el botón solo silencia la voz: los sonidos de acierto/error siempre suenan */
  function beep(kind) {
    if (!voz && vozGrupo === "peq") return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = kind === "ok" ? [660, 880] : kind === "win" ? [523, 659, 784, 1047] : [220, 180];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * 0.11;
        o.type = kind === "bad" ? "triangle" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + 0.22);
      });
    } catch (e) {}
  }
  function confeti() {
    var box = document.createElement("div"); box.className = "confeti";
    var cols = ["#f47b2a", "#2f7cf6", "#1fa463", "#e8467c", "#ffc83d", "#7a4ff0"];
    for (var i = 0; i < 60; i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; p.style.animationDelay = Math.random() * 0.4 + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 3800);
  }

  /* ---------- estrellas ---------- */
  function getStars(uid, gid) { var s = store("ej_estrellas") || {}; return (s[uid] && s[uid][gid]) || 0; }
  function setStars(uid, gid, n) { var s = store("ej_estrellas") || {}; s[uid] = s[uid] || {}; if (n > (s[uid][gid] || 0)) s[uid][gid] = n; store("ej_estrellas", s); }
  /* Matemática de los cursos en EJ.MATE usa juegos de ejercicios (mate.js) */
  function juegos(uid) { var m = /^(\w+)-(\w+)-/.exec(uid) || []; return m[2] === "ma" && EJ.MATE && EJ.MATE[m[1]] && EJ.JUEGOS_MA ? EJ.JUEGOS_MA : EJ.JUEGOS; }
  function unitStars(uid) { var s = (store("ej_estrellas") || {})[uid] || {}; var t = 0; juegos(uid).forEach(function (g) { if (!g.estudio) t += s[g.id] || 0; }); return t; }
  function maxStars(uid) { return juegos(uid).filter(function (g) { return !g.estudio; }).length * 3; }

  /* ---------- unidades ---------- */
  EJ.unidad = function (u) { EJ.U[u.id] = u; if (waiting[u.id]) { waiting[u.id].forEach(function (f) { f(u); }); delete waiting[u.id]; } };
  function loadUnit(id, cb) {
    if (EJ.U[id]) return cb(EJ.U[id]);
    var first = !waiting[id]; (waiting[id] = waiting[id] || []).push(cb);
    if (!first) return;
    var s = document.createElement("script"); s.src = "unidades/" + id + ".js";
    s.onerror = function () { delete waiting[id]; app.innerHTML = '<div class="res"><div class="big">😕</div><h2>No se encontró la unidad</h2><p>Revisa que el archivo unidades/' + esc(id) + '.js esté subido.</p><a class="btn" href="#/">Volver al inicio</a></div>'; };
    document.head.appendChild(s);
  }
  function findCurso(id) { return EJ.CURSOS.filter(function (c) { return c.id === id; })[0]; }
  function unitId(c, a, n) { return c + "-" + a + "-u" + n; }
  function unitInfo(uid) {
    var m = /^(\w+)-(\w+)-u(\d+)$/.exec(uid); if (!m) return null;
    var c = findCurso(m[1]); if (!c || !c.asig || !c.asig[m[2]]) return null;
    var u = c.asig[m[2]].filter(function (x) { return x[0] === +m[3]; })[0];
    return { curso: c, asig: m[2], A: EJ.ASIG[m[2]], u: u };
  }
  function colors(a) { var A = EJ.ASIG[a]; document.body.style.setProperty("--c", A ? A.c : "#f47b2a"); document.body.style.setProperty("--c2", A ? A.c2 : "#ffb27a"); }
  /* palabras que sirven para ahorcado y letras */
  function wordList(U) {
    return U.conceptos.filter(function (c) { var w = c.t.trim(); return /^[A-ZÁÉÍÓÚÜÑ]+$/.test(w) && w.length >= 3 && w.length <= 10; });
  }

  /* ícono propio (iconos.js) o emoji si no hay */
  function ic(n, e) { return window.ICO ? ICO.o(n, e) : e; }

  /* ---------- pantallas ---------- */
  var cleanup = null;
  function route() {
    hush(); if (cleanup) { cleanup(); cleanup = null; }
    var h = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    window.scrollTo(0, 0);
    vozCurso(h[0] === "c" ? h[1] : h[0] === "u" && h[1] ? h[1].split("-")[0] : null);
    if (!h.length) return home();
    if (h[0] === "c" && h[1] && !h[2]) return cursoView(h[1]);
    if (h[0] === "c" && h[1] && h[2]) return asigView(h[1], h[2]);
    if (h[0] === "u" && h[1] && !h[2]) return unitView(h[1]);
    if (h[0] === "u" && h[1] && h[2]) return gameView(h[1], h[2]);
    home();
  }
  function setBack(href) {
    backBtn.hidden = !href;
    backBtn.setAttribute("aria-label", href && href.charAt(0) !== "#" ? "Volver a Gin/Ger Lab" : "Volver");
    backBtn.onclick = function () { if (!href) return; if (href.charAt(0) === "#") location.hash = href; else location.href = href; };
  }
  function readyCount(c, a) { return c.asig && c.asig[a] ? c.asig[a].filter(function (u) { return u[3] && u[0]; }).length : 0; }
  /* la unidad 0 es el «Puente de verano» (Escuela de verano): no cuenta como unidad del libro */
  function uLabel(n) { return n ? "Unidad " + n : "Puente de verano"; }
  function cursoReady(c) { if (!c.asig) return 0; var t = 0; for (var a in c.asig) t += readyCount(c, a); return t; }

  function home() {
    setBack("../"); colors(null); document.title = "Estudia jugando: juegos por curso de 1° a 8° básico · Gin/Ger Lab";
    var basica = EJ.CURSOS.filter(function (c) { return c.nivel === "basica"; }), media = EJ.CURSOS.filter(function (c) { return c.nivel === "media"; });
    function cards(list) {
      return list.map(function (c) {
        var n = cursoReady(c);
        var asg = "";
        for (var a in c.asig || {}) { var k = readyCount(c, a); if (k) asg += '<li><span>' + ic(a, EJ.ASIG[a].emoji) + "</span>" + esc(EJ.ASIG[a].corto || EJ.ASIG[a].nombre) + "<b>" + k + "</b></li>"; }
        var pdf = (EJ.LIBROS || {})[c.id + "-ma"] ? '<span class="tag pdf">' + ic("impresora") + ' Mini libros PDF</span>' : "";
        return n ? '<a class="card sheetc" href="#/c/' + c.id + '"><h3>' + esc(c.nombre) + '</h3><ul class="asg">' + asg + '</ul><div class="tags"><span class="tag ok">' + n + (n === 1 ? " unidad" : " unidades") + "</span>" + pdf + "</div></a>"
          : '<div class="card off" aria-disabled="true"><span class="em">' + ic("candado") + '</span><h3>' + esc(c.nombre) + '</h3><span class="tag">Muy pronto</span></div>';
      }).join("");
    }
    app.innerHTML = '<section class="hero"><h1>Estudia <span>jugando</span><br>por curso y unidad</h1><p>Elige tu curso, la asignatura y la unidad que estás viendo en el colegio. Cada unidad trae sus propios juegos para repasar, y en Matemática hay mini libros PDF para imprimir.</p><div class="deco" aria-hidden="true"><i>' + ic("cuaderno") + "</i><i>" + ic("estrella") + "</i><i>" + ic("lapiz") + "</i><i>" + ic("dado") + '</i></div></section>' +
      '<h2 class="sec">Educación básica</h2><div class="grid">' + cards(basica) + "</div>" +
      '<h2 class="sec">Educación media</h2><div class="grid">' + cards(media) + "</div>";
  }

  function cursoView(cid) {
    var c = findCurso(cid); if (!c || !c.asig) return home();
    setBack("#/"); colors(null); document.title = c.nombre + " · Estudia jugando";
    var h = "";
    for (var a in c.asig) {
      var A = EJ.ASIG[a], n = readyCount(c, a);
      h += n ? '<a class="card color" style="--c:' + A.c + ";--c2:" + A.c2 + '" href="#/c/' + cid + "/" + a + '"><span class="em">' + ic(a, A.emoji) + "</span><h3>" + esc(A.corto || A.nombre) + "</h3><small>" + n + " de " + c.asig[a].filter(function (u) { return u[0]; }).length + " unidades</small></a>"
        : '<div class="card off"><span class="em">' + ic(a, A.emoji) + "</span><h3>" + esc(A.corto || A.nombre) + '</h3><span class="tag">Muy pronto</span></div>';
    }
    app.innerHTML = '<h1 style="font-size:32px;margin:4px 0 14px">' + esc(c.nombre) + '</h1><div class="grid">' + h + "</div>";
  }

  function asigView(cid, a) {
    var c = findCurso(cid); if (!c || !c.asig || !c.asig[a]) return home();
    var A = EJ.ASIG[a]; setBack("#/c/" + cid); colors(a); document.title = A.nombre + " · " + c.nombre;
    var rows = c.asig[a].map(function (u) {
      var uid = unitId(cid, a, u[0]);
      if (!u[3]) return '<div class="row off"><span class="em">' + u[2] + '</span><div><small>' + uLabel(u[0]) + "</small><h3>" + esc(u[1]) + '</h3></div><span class="end tag">Muy pronto</span></div>';
      return '<a class="row" href="#/u/' + uid + '"><span class="em">' + u[2] + '</span><div><small>' + uLabel(u[0]) + "</small><h3>" + esc(u[1]) + '</h3></div><span class="end tag ok">' + ic("estrella") + " " + unitStars(uid) + "/" + maxStars(uid) + "</span></a>";
    }).join("");
    var libros = (EJ.LIBROS || {})[cid + "-" + a], lh = "";
    if (libros) lh = '<h2 class="sec">' + ic("impresora") + ' Mini libros para imprimir</h2><p class="libnota">Ejercicios para resolver en papel. Para armar el mini libro: imprime en hoja carta por ambos lados (giro por el borde corto), dobla las hojas por la mitad y engrapa al centro.</p><div class="libros">' + libros.map(function (l) {
      return '<div class="libro"><span class="em">' + ic(l.emoji, l.emoji) + "</span><div><h3>" + esc(l.titulo) + "</h3><small>" + esc(l.desc) + '</small><div class="lbtn"><a class="btn soft" href="' + esc(l.pdf) + '" target="_blank" rel="noopener">' + ic("ojo") + ' Ver PDF</a>' +
        (l.imprimir ? '<a class="btn" href="' + esc(l.imprimir) + '" target="_blank" rel="noopener">🖨️ Mini libro para imprimir</a>' : "") + "</div></div></div>";
    }).join("") + "</div>";
    app.innerHTML = '<div class="uhead"><div class="k">' + esc(c.nombre) + '</div><h1>' + ic(a, A.emoji) + " " + esc(A.nombre) + '</h1></div><div class="list">' + rows + "</div>" + lh;
  }

  function unitView(uid) {
    var info = unitInfo(uid); if (!info || !info.u || !info.u[3]) return home();
    setBack("#/c/" + info.curso.id + "/" + info.asig); colors(info.asig);
    app.innerHTML = '<p class="count">Cargando…</p>';
    loadUnit(uid, function (U) {
      document.title = U.titulo + " · Estudia jugando";
      var g = juegos(uid).map(function (j) {
        return '<a class="game' + (j.estudio ? " study" : "") + '" href="#/u/' + uid + "/" + j.id + '"><span class="em">' + ic(j.id, j.emoji) + "</span><h3>" + esc(j.nombre) + "</h3><small>" + esc(j.desc) + "</small>" + (j.estudio ? (store("ej_visto_" + uid) ? '<span class="stars">' + ic("ok") + "</span>" : "") : stars(getStars(uid, j.id))) + "</a>";
      }).join("");
      app.innerHTML = '<div class="uhead"><div class="k">' + esc(info.curso.nombre) + " · " + esc(info.A.corto || info.A.nombre) + " · " + uLabel(U.n) + "</div><h1>" + esc(U.titulo) + '</h1><div class="st">⭐ ' + unitStars(uid) + " de " + maxStars(uid) + ' estrellas</div></div><div class="games">' + g + "</div>";
    });
  }

  function gameView(uid, gid) {
    var info = unitInfo(uid), J = juegos(uid).filter(function (j) { return j.id === gid; })[0];
    if (!info || !info.u || !info.u[3] || !J) return home();
    setBack("#/u/" + uid); colors(info.asig);
    loadUnit(uid, function (U) {
      document.title = J.nombre + " · " + U.titulo;
      var ctx = { U: U, uid: uid, J: J };
      GAMES[gid](ctx);
    });
  }

  function shell(ctx, inner) {
    app.innerHTML = '<div class="play"><div class="ghead"><h2>' + ic(ctx.J.id, ctx.J.emoji) + " " + esc(ctx.J.nombre) + '</h2><span class="count" id="cnt"></span></div><div class="prog"><i id="bar" style="width:0"></i></div><div id="stage">' + (inner || "") + "</div></div>";
    return $("#stage");
  }
  function progress(i, n) { var b = $("#bar"), c = $("#cnt"); if (b) b.style.width = Math.round((i / n) * 100) + "%"; if (c) c.textContent = Math.min(i + 1, n) + " / " + n; }
  function result(ctx, n, line) {
    setStars(ctx.uid, ctx.J.id, n);
    var title = n === 3 ? "¡Excelente!" : n === 2 ? "¡Muy bien!" : n === 1 ? "¡Buen intento!" : "¡Sigue practicando!";
    var b = $("#bar"); if (b) b.style.width = "100%"; var c = $("#cnt"); if (c) c.textContent = "";
    $("#stage").innerHTML = '<div class="res"><div class="big">' + stars(n) + "</div><h2>" + title + "</h2><p>" + esc(line) + '</p><div class="tools"><button class="btn" id="again">↻ Jugar otra vez</button><a class="btn soft" href="#/u/' + ctx.uid + '">Otros juegos</a></div></div>';
    $("#again").onclick = function () { GAMES[ctx.J.id](ctx); };
    if (n >= 2) { confeti(); beep("win"); }
    say(title + " " + line);
  }
  function sayBtn(text) { return '<button class="say" data-say="' + esc(text) + '" aria-label="Escuchar">🔊</button>'; }
  app.addEventListener("click", function (e) { var b = e.target.closest("[data-say]"); if (b) say(b.getAttribute("data-say"), true); });
  function starsByRatio(r) { return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.4 ? 1 : 0; }

  /* ---------- juegos ---------- */
  var GAMES = {};

  /* Cuestionario y Completa la frase comparten motor */
  function quizEngine(ctx, items, isFrase) {
    var i = 0, good = 0, n = items.length;
    shell(ctx);
    function show() {
      progress(i, n);
      var it = items[i], correct = it.o[0], opts = shuffle(it.o);
      var two = opts.every(function (o) { return String(o).length <= 9; });
      var qhtml = isFrase ? esc(it.f).replace(/_{2,}/, '<span class="blank" id="blank">?</span>') : esc(it.p);
      $("#stage").innerHTML = '<div class="qbox"><div class="q">' + qhtml + "</div>" + sayBtn(isFrase ? it.f : it.p) + '</div><div class="opts' + (two ? " two" : "") + '">' +
        opts.map(function (o) { return '<button class="opt" data-v="' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + '</div><div id="after"></div>';
      say((isFrase ? it.f : it.p) + (voz && opts.length <= 4 ? ". " + opts.join(", ") : ""));
      $$(".opt").forEach(function (b) {
        b.onclick = function () {
          var v = b.getAttribute("data-v"), ok = v === String(correct);
          $$(".opt").forEach(function (x) { x.disabled = true; if (x.getAttribute("data-v") === String(correct)) x.classList.add("ok"); });
          if (isFrase) { var bl = $("#blank"); bl.textContent = correct; bl.classList.add("ok"); }
          if (ok) { good++; beep("ok"); say("¡Bien!"); later(next, 1100); }
          else {
            b.classList.add("bad"); beep("bad");
            var ex = isFrase ? it.f.replace(/_{2,}/, correct) : it.x || ("La respuesta es: " + correct);
            $("#after").innerHTML = '<div class="explain"><div>' + (isFrase ? "Así queda: " : "💡 ") + esc(ex) + '</div><button class="btn" id="go">Seguir →</button></div>';
            say((isFrase ? "Así queda: " : "") + ex);
            $("#go").onclick = next; $("#go").focus();
          }
        };
      });
    }
    function next() { i++; if (i >= n) result(ctx, starsByRatio(good / n), "Acertaste " + good + " de " + n + "."); else show(); }
    show();
  }
  GAMES.quiz = function (ctx) { quizEngine(ctx, shuffle(ctx.U.preguntas).slice(0, 8), false); };
  GAMES.frase = function (ctx) { quizEngine(ctx, shuffle(ctx.U.frases).slice(0, 6), true); };

  /* Memorice */
  function face(c, side) {
    if (side === "t") return '<span class="e">' + esc(c.e || "") + '</span><span class="w">' + esc(c.t) + "</span>";
    return isNum(c.d) ? '<span class="big">' + esc(c.d) + "</span>" : esc(c.d);
  }
  GAMES.memo = function (ctx) {
    var pairs = ctx.pares || shuffle(ctx.U.conceptos).slice(0, 6), cards = [];
    pairs.forEach(function (c, k) { cards.push({ k: k, s: "t", c: c }); cards.push({ k: k, s: "d", c: c }); });
    cards = shuffle(cards);
    var open = [], moves = 0, found = 0, lock = false;
    shell(ctx, '<p class="msg" id="msg">' + (ctx.pares ? "Encuentra cada operación con su resultado" : "Toca dos cartas para encontrar su pareja") + '</p><div class="memo">' + cards.map(function (x, i) {
      return '<button class="mc" data-i="' + i + '" aria-label="Carta ' + (i + 1) + '"><span class="in"><span class="f">?</span><span class="b">' + face(x.c, x.s) + "</span></span></button>";
    }).join("") + "</div>");
    var cnt = $("#cnt"); function upd() { progress(found, pairs.length); cnt.textContent = "Intentos: " + moves; }
    upd(); $("#bar").style.width = "0";
    $$(".mc").forEach(function (b) {
      b.onclick = function () {
        if (lock || b.classList.contains("up") || b.classList.contains("done")) return;
        var x = cards[+b.getAttribute("data-i")];
        b.classList.add("up"); say(x.s === "t" ? x.c.t : x.c.d); open.push(b);
        if (open.length < 2) return;
        moves++; lock = true;
        var a = cards[+open[0].getAttribute("data-i")], c = cards[+open[1].getAttribute("data-i")];
        if (a.k === c.k) {
          found++; beep("ok");
          open.forEach(function (o) { o.classList.add("done"); o.classList.remove("up"); });
          open = []; lock = false; upd();
          if (found === pairs.length) later(function () { var n = moves <= 8 ? 3 : moves <= 12 ? 2 : 1; result(ctx, n, "Encontraste las " + pairs.length + " parejas en " + moves + " intentos."); }, 700);
        } else {
          beep("bad"); upd();
          later(function () { open.forEach(function (o) { o.classList.remove("up"); }); open = []; lock = false; }, 1100);
        }
      };
    });
  };

  /* Une líneas */
  GAMES.une = function (ctx) {
    var items = ctx.pares || shuffle(ctx.U.conceptos).slice(0, 5), right = shuffle(items.map(function (c, k) { return k; }));
    var pal = ["#2f7cf6", "#1fa463", "#e8467c", "#7a4ff0", "#f47b2a"];
    var sel = null, done = 0, errors = 0, links = [];
    shell(ctx, '<p class="msg" id="msg">' + (ctx.pares ? "Toca una operación y luego su resultado" : "Toca una palabra y luego su pareja") + '</p><div class="une" id="une"><svg id="lines" aria-hidden="true"></svg><div class="ucol">' +
      items.map(function (c, k) { return '<button class="ui" data-side="L" data-k="' + k + '">' + face(c, "t") + "</button>"; }).join("") + '</div><div class="ucol">' +
      right.map(function (k) { return '<button class="ui" data-side="R" data-k="' + k + '">' + face(items[k], "d") + "</button>"; }).join("") + "</div></div>");
    var cnt = $("#cnt"); function upd() { progress(done, items.length); cnt.textContent = done + " / " + items.length; } upd(); $("#bar").style.width = "0";
    function draw() {
      var box = $("#une"); if (!box) return; var r0 = box.getBoundingClientRect(), svg = $("#lines");
      svg.innerHTML = links.map(function (l) {
        var a = l[0].getBoundingClientRect(), b = l[1].getBoundingClientRect();
        var x1 = a.right - r0.left, y1 = a.top + a.height / 2 - r0.top, x2 = b.left - r0.left, y2 = b.top + b.height / 2 - r0.top;
        return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + l[2] + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + x1 + '" cy="' + y1 + '" r="6" fill="' + l[2] + '"/><circle cx="' + x2 + '" cy="' + y2 + '" r="6" fill="' + l[2] + '"/>';
      }).join("");
    }
    window.addEventListener("resize", draw); cleanup = function () { window.removeEventListener("resize", draw); };
    $$(".ui").forEach(function (b) {
      b.onclick = function () {
        if (b.classList.contains("done")) return;
        var k = +b.getAttribute("data-k"), side = b.getAttribute("data-side");
        if (!sel || sel.getAttribute("data-side") === side) {
          if (sel) sel.classList.remove("sel");
          sel = b; b.classList.add("sel"); say(side === "L" ? items[k].t : items[k].d); return;
        }
        var other = sel; other.classList.remove("sel"); sel = null;
        if (+other.getAttribute("data-k") === k) {
          var col = pal[done % pal.length], L = side === "L" ? b : other, R = side === "L" ? other : b;
          [L, R].forEach(function (x) { x.classList.add("done"); x.style.setProperty("--pc", col); });
          links.push([L, R, col]); draw(); done++; beep("ok"); upd();
          if (done === items.length) later(function () { result(ctx, errors === 0 ? 3 : errors <= 2 ? 2 : 1, errors === 0 ? "¡Sin ningún error!" : "Uniste todo con " + errors + (errors === 1 ? " error." : " errores.")); }, 900);
        } else {
          errors++; beep("bad"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        }
      };
    });
  };

  /* Ahorcado (con una flor que pierde pétalos) */
  function flower(lost) {
    var p = "";
    for (var i = 0; i < 6; i++) {
      var ang = i * 60, rad = ang * Math.PI / 180, cx = 60 + Math.sin(rad) * 26, cy = 52 - Math.cos(rad) * 26;
      p += '<g class="p' + (i < lost ? " gone" : "") + '"><ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="13" ry="19" transform="rotate(' + ang + " " + cx.toFixed(1) + " " + cy.toFixed(1) + ')" fill="' + ["#ff8db3", "#ffb27a", "#ffd86b", "#8fd6a8", "#7fb3ff", "#b59bff"][i] + '"/></g>';
    }
    return '<svg class="flower" viewBox="0 0 120 120" aria-label="Te quedan ' + (6 - lost) + ' pétalos"><path d="M60 70 L60 118" stroke="#1fa463" stroke-width="6" stroke-linecap="round"/><ellipse cx="76" cy="100" rx="12" ry="6" fill="#1fa463" transform="rotate(-30 76 100)"/>' + p + '<circle cx="60" cy="52" r="14" fill="#f4b400"/></svg>';
  }
  GAMES.ahorcado = function (ctx) {
    var words = shuffle(wordList(ctx.U)).slice(0, 5), i = 0, solved = 0;
    if (!words.length) { shell(ctx, '<div class="res"><h2>Esta unidad no tiene palabras para este juego</h2></div>'); return; }
    shell(ctx);
    var ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    function show() {
      progress(i, words.length);
      var c = words[i], W = c.t.toUpperCase().split(""), got = {}, lost = 0, over = false;
      function slots() { return W.map(function (ch) { return '<span class="slot' + (got[base(ch)] ? " fill" : "") + '">' + (got[base(ch)] ? ch : "") + "</span>"; }).join(""); }
      $("#stage").innerHTML = '<div class="hint"><span class="e">' + esc(c.e || "❓") + '</span><span class="d">' + (isNum(c.d) ? "Es el número " + esc(c.d) : esc(c.d)) + "</span>" + sayBtn(isNum(c.d) ? "Es el número " + c.d : c.d) + '</div><div id="fl">' + flower(0) + '</div><div class="slots" id="slots">' + slots() + '</div><p class="msg" id="msg"></p><div class="kb">' +
        ABC.map(function (l) { return '<button class="key" data-l="' + l + '">' + l + "</button>"; }).join("") + "</div>";
      say("Adivina la palabra. Pista: " + (isNum(c.d) ? "es el número " + c.d : c.d));
      $$(".key").forEach(function (k) {
        k.onclick = function () {
          if (over || k.disabled) return;
          var l = k.getAttribute("data-l"); k.disabled = true;
          var hit = W.some(function (ch) { return base(ch) === l; });
          if (hit) { got[l] = 1; k.classList.add("hit"); beep("ok"); } else { lost++; k.classList.add("miss"); beep("bad"); $("#fl").innerHTML = flower(lost); }
          $("#slots").innerHTML = slots();
          var win = W.every(function (ch) { return got[base(ch)]; });
          if (win) {
            over = true; solved++; $$(".slot").forEach(function (s) { s.classList.add("ok"); });
            $("#msg").className = "msg ok"; $("#msg").textContent = "¡Bien! " + c.t; say("¡Muy bien! " + c.t); later(next, 1500);
          } else if (lost >= 6) {
            over = true; $("#slots").innerHTML = W.map(function (ch) { return '<span class="slot ' + (got[base(ch)] ? "ok" : "bad") + '">' + ch + "</span>"; }).join("");
            $("#msg").className = "msg bad"; $("#msg").innerHTML = "Era: " + esc(c.t) + ' <button class="btn" id="go" style="margin-left:8px">Seguir →</button>'; say("La palabra era " + c.t);
            $("#go").onclick = next;
          }
        };
      });
    }
    function next() { i++; if (i >= words.length) { var n = words.length; result(ctx, solved === n ? 3 : solved >= Math.ceil(n * 0.6) ? 2 : solved >= 1 ? 1 : 0, "Adivinaste " + solved + " de " + n + " palabras."); } else show(); }
    show();
  };

  /* Palabra desordenada */
  GAMES.letras = function (ctx) {
    var words = shuffle(wordList(ctx.U)).slice(0, 5), i = 0, mistakes = 0;
    if (!words.length) { shell(ctx, '<div class="res"><h2>Esta unidad no tiene palabras para este juego</h2></div>'); return; }
    shell(ctx);
    function show() {
      progress(i, words.length);
      var c = words[i], W = c.t.toUpperCase().split(""), mix;
      do { mix = shuffle(W.map(function (ch, k) { return { ch: ch, k: k }; })); } while (W.length > 1 && mix.map(function (m) { return m.ch; }).join("") === W.join(""));
      var placed = [], busy = false;
      $("#stage").innerHTML = '<div class="hint"><span class="e">' + esc(c.e || "❓") + '</span><span class="d">' + (isNum(c.d) ? "Es el número " + esc(c.d) : esc(c.d)) + "</span>" + sayBtn(isNum(c.d) ? "Es el número " + c.d : c.d) + '</div><div class="slots" id="slots"></div><p class="msg" id="msg"></p><div class="tiles" id="tiles">' +
        mix.map(function (m, j) { return '<button class="tile" data-j="' + j + '">' + m.ch + "</button>"; }).join("") + '</div><div class="tools"><button class="btn soft" id="pista">💡 Pista</button></div>';
      say("Ordena las letras. Pista: " + (isNum(c.d) ? "es el número " + c.d : c.d));
      function paint() {
        var h = ""; for (var s = 0; s < W.length; s++) h += '<button class="slot' + (placed[s] !== undefined ? " fill" : "") + '" data-s="' + s + '">' + (placed[s] !== undefined ? mix[placed[s]].ch : "") + "</button>";
        $("#slots").innerHTML = h;
        $$(".tile").forEach(function (t) { t.classList.toggle("used", placed.indexOf(+t.getAttribute("data-j")) >= 0); });
        $$("#slots .slot").forEach(function (sl) { sl.onclick = function () { if (busy) return; var s = +sl.getAttribute("data-s"); if (placed[s] !== undefined) { placed[s] = undefined; trim(); paint(); } }; });
      }
      function trim() { while (placed.length && placed[placed.length - 1] === undefined) placed.pop(); }
      function firstFree() { for (var s = 0; s < W.length; s++) if (placed[s] === undefined) return s; return -1; }
      function check() {
        if (firstFree() >= 0) return;
        var guess = placed.map(function (j) { return mix[j].ch; }).join("");
        busy = true;
        if (guess === W.join("")) {
          $$("#slots .slot").forEach(function (s) { s.classList.add("ok"); }); $("#msg").className = "msg ok"; $("#msg").textContent = "¡Bien! " + c.t; beep("ok"); say("¡Muy bien! " + c.t); later(next, 1400);
        } else {
          mistakes++; beep("bad"); $$("#slots .slot").forEach(function (s) { s.classList.add("bad"); }); $("#msg").className = "msg bad"; $("#msg").textContent = "Casi… inténtalo otra vez";
          later(function () { placed = []; busy = false; $("#msg").textContent = ""; paint(); }, 1100);
        }
      }
      $$(".tile").forEach(function (t) { t.onclick = function () { if (busy) return; var s = firstFree(); if (s < 0) return; placed[s] = +t.getAttribute("data-j"); paint(); check(); }; });
      $("#pista").onclick = function () {
        if (busy) return;
        /* saca letras mal puestas y pone la siguiente correcta */
        for (var s = 0; s < W.length; s++) if (placed[s] !== undefined && mix[placed[s]].ch !== W[s]) { placed[s] = undefined; }
        var s2 = firstFree(); if (s2 < 0) return;
        for (var j = 0; j < mix.length; j++) if (placed.indexOf(j) < 0 && mix[j].ch === W[s2]) { placed[s2] = j; break; }
        mistakes++; paint(); check();
      };
      paint();
    }
    function next() { i++; if (i >= words.length) result(ctx, mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1, mistakes === 0 ? "¡Ordenaste todas sin ayuda!" : "Ordenaste las " + words.length + " palabras."); else show(); }
    show();
  };

  /* Tarjetas de repaso */
  GAMES.tarjetas = function (ctx) {
    var list = ctx.U.conceptos.slice(), i = 0;
    shell(ctx);
    function show() {
      progress(i, list.length);
      var c = list[i];
      $("#stage").innerHTML = '<button class="fc" id="fc" aria-label="Dar vuelta la tarjeta"><span class="in"><span class="f"><span class="e">' + esc(c.e || "") + '</span><span class="w">' + esc(c.t) + '</span><span class="tap">Toca para dar vuelta ↻</span></span><span class="b">' + (isNum(c.d) ? '<span class="big">' + esc(c.d) + "</span>" : esc(c.d)) + '<span class="tap" style="color:var(--muted)">Toca para volver ↻</span></span></span></button>' +
        '<div class="nav"><button class="btn soft" id="prev"' + (i === 0 ? " disabled" : "") + '>← Anterior</button>' + sayBtn(c.t + ". " + c.d) + '<button class="btn" id="nxt">' + (i === list.length - 1 ? "Terminar ✓" : "Siguiente →") + "</button></div>";
      var fc = $("#fc"); say(c.t);
      fc.onclick = function () { fc.classList.toggle("flip"); say(fc.classList.contains("flip") ? c.d : c.t); };
      $("#prev").onclick = function () { if (i > 0) { i--; show(); } };
      $("#nxt").onclick = function () {
        if (i < list.length - 1) { i++; show(); return; }
        store("ej_visto_" + ctx.uid, 1); progress(list.length, list.length);
        $("#stage").innerHTML = '<div class="res"><div class="big">📇✅</div><h2>¡Repaso listo!</h2><p>Viste las ' + list.length + ' tarjetas. Ahora ponte a prueba con los juegos.</p><div class="tools"><a class="btn" href="#/u/' + ctx.uid + '">Ir a los juegos</a><button class="btn soft" id="again">↻ Repasar otra vez</button></div></div>';
        $("#again").onclick = function () { i = 0; show(); };
        say("¡Repaso listo!");
      };
    }
    show();
  };

  /* juegos de ejercicios de Matemática (mate.js) */
  var api = {
    $: $, $$: $$, esc: esc, shuffle: shuffle, say: say, beep: beep, later: later, sayBtn: sayBtn, starsByRatio: starsByRatio,
    shell: shell, progress: progress, result: result, games: GAMES,
    bar: function (r) { var b = $("#bar"); if (b) b.style.width = Math.round(Math.min(1, r) * 100) + "%"; },
    speed: function () { return EJ.TEST.speed; },
    onCleanup: function (f) { var prev = cleanup; cleanup = function () { if (prev) prev(); f(); }; }
  };
  Object.keys(EJ.MATE_GAMES || {}).forEach(function (k) { GAMES[k] = function (ctx) { delete ctx.pares; EJ.MATE_GAMES[k](ctx, api); }; });
  EJ.GAMES = GAMES;
  window.addEventListener("hashchange", route);
  route();
})();

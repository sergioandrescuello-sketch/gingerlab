/* Generadores de ejercicios de Matemática 6° básico · «Estudia jugando» · Gin/Ger Lab
   Se cargan después de mate.js y se suman a EJ.MATE.gen. Cada uno devuelve
   { q: operación, a: respuesta (racional), w: [respuestas erradas típicas], pide?: texto, dec?: mostrar decimal }. */
(function () {
  "use strict";
  var M = window.EJ && EJ.MATE, U = M && M.util;
  if (!U) return;
  var R = U.R, ri = U.ri, pick = U.pick, gcd = U.gcd, grp = U.grp, MINUS = U.MINUS;
  function lcm(a, b) { return a / gcd(a, b) * b; }
  /* n / 10^k escrito con coma: dc(345, 2) = "3,45" */
  function dc(n, k) { var s = String(n); if (!k) return grp(n); while (s.length <= k) s = "0" + s; return grp(+s.slice(0, s.length - k)) + "," + s.slice(s.length - k); }
  function nfac(n) { var c = 0; for (var i = 1; i <= n; i++) if (n % i === 0) c++; return c; }

  var G = {
    /* ---------- Unidad 1: operaciones, múltiplos, fracciones, decimales y porcentajes ---------- */
    s6_mcm: function () { var a, b; do { a = ri(2, 12); b = ri(2, 12); } while (a === b || lcm(a, b) > 60 || lcm(a, b) === Math.max(a, b) && Math.random() < 0.6); return { q: "MCM de " + a + " y " + b, a: R(lcm(a, b)), w: [R(a * b), R(gcd(a, b)), R(lcm(a, b) * 2)] }; },
    s6_factores: function () { var n = pick([6, 8, 10, 12, 14, 15, 16, 18, 20, 21, 24, 28, 30, 36]); return { q: "Cantidad de factores de " + n, a: R(nfac(n)), w: [R(nfac(n) - 2), R(nfac(n) + 1)] }; },
    s6_operac: function () {
      var t = ri(0, 3), a, b, c, d;
      if (t === 0) { a = ri(2, 20); b = ri(2, 9); c = ri(2, 9); return { q: a + " + " + b + " · " + c, a: R(a + b * c), w: [R((a + b) * c)] }; }
      if (t === 1) { a = ri(2, 12); b = ri(2, 9); c = ri(2, 6); return { q: "(" + a + " + " + b + ") · " + c, a: R((a + b) * c), w: [R(a + b * c)] }; }
      if (t === 2) { c = ri(2, 9); b = c * ri(2, 9); a = b / c + ri(1, 30); return { q: a + " " + MINUS + " " + b + " : " + c, a: R(a - b / c), w: [R((a - b) / c), R(a - b + c)] }; }
      a = ri(2, 9); b = ri(3, 9); c = ri(2, 5); d = ri(1, Math.floor(a * b / c)); return { q: a + " · " + b + " " + MINUS + " " + c + " · " + d, a: R(a * b - c * d), w: [R((a * b - c) * d)] };
    },
    s6_mixto: function () { var k = ri(1, 4), d = ri(2, 8), n; do { n = ri(1, d - 1); } while (gcd(n, d) !== 1); return { q: k + " " + n + "/" + d, pide: "Como fracción = ?", a: R(k * d + n, d), w: [R(k * n + d, d), R(k + n, d)] }; },
    s6_fsuma: function () {
      var b, d, a, c, resta = Math.random() < 0.45, res;
      do { b = pick([2, 3, 4, 5, 6, 8, 10]); d = pick([2, 3, 4, 6, 8, 12]); a = ri(1, b - 1); c = ri(1, d - 1); res = R(a * d + (resta ? -1 : 1) * c * b, b * d); }
      while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || res.n <= 0 || lcm(b, d) > 24);
      return { q: a + "/" + b + (resta ? " " + MINUS + " " : " + ") + c + "/" + d, a: res, w: [R(resta ? Math.abs(a - c) : a + c, b + d), R(resta ? Math.abs(a - c) : a + c, b * d)] };
    },
    s6_dec_suma: function () {
      var ka = ri(1, 2), kb = ri(1, 2), x = ri(11, 999), y = ri(11, 999), resta = Math.random() < 0.45, A = R(x, Math.pow(10, ka)), B = R(y, Math.pow(10, kb));
      if (resta && A.n * B.d < B.n * A.d) { var t = x; x = y; y = t; t = ka; ka = kb; kb = t; A = R(x, Math.pow(10, ka)); B = R(y, Math.pow(10, kb)); }
      var res = resta ? R(A.n * B.d - B.n * A.d, A.d * B.d) : R(A.n * B.d + B.n * A.d, A.d * B.d), k = Math.max(ka, kb);
      var mal = R(resta ? Math.abs(x - y) : x + y, Math.pow(10, k)); /* error típico: sumar sin alinear la coma */
      return { q: dc(x, ka) + (resta ? " " + MINUS + " " : " + ") + dc(y, kb), a: res, w: [mal, R(res.n * 10, res.d)], dec: true };
    },
    s6_dec_mult: function () {
      if (Math.random() < 0.3) { var p = ri(1, 9), q = ri(1, 9); return { q: "0," + p + " · 0," + q, a: R(p * q, 100), w: [R(p * q, 10), R(p * q, 1000)], dec: true }; }
      var k = ri(1, 2), x = k === 1 ? ri(11, 99) : ri(101, 999), n = ri(2, 9);
      return { q: dc(x, k) + " · " + n, a: R(x * n, Math.pow(10, k)), w: [R(x * n, Math.pow(10, k + 1)), R(x * n, Math.pow(10, k - 1))], dec: true };
    },
    s6_dec_div: function () { var n = ri(2, 9), r = ri(11, 99); return { q: dc(r * n, 1) + " : " + n, a: R(r, 10), w: [R(r, 100), R(r)], dec: true }; },
    s6_porc: function () { var p, N; do { p = pick([5, 10, 20, 25, 30, 50, 75]); N = pick([20, 40, 60, 80, 100, 120, 200, 300, 400, 500, 800]); } while (p * N % 100); return { q: p + " % de " + grp(N), a: R(p * N / 100), w: [R(p * N / 10), R(N - p * N / 100)] }; },
    s6_porc_frac: function () { var f = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [1, 25]]); return { q: f[0] + "/" + f[1] + " en porcentaje (%)", a: R(100 * f[0] / f[1]), w: [R(f[1]), R(f[0] * 10)] }; },
    /* ---------- Unidad 2: patrones, expresiones y ecuaciones ---------- */
    s6_valor: function () {
      var a = ri(2, 9), b = ri(1, 15), n = ri(2, 10), menos = Math.random() < 0.35 && a * n > b;
      return { q: a + "n " + (menos ? MINUS : "+") + " " + b + ", si n = " + n, a: R(a * n + (menos ? -b : b)), w: [R(a + n + (menos ? -b : b)), R(a * (n + (menos ? -b : b)))] };
    },
    s6_ec_suma: function () { var x = ri(2, 40), a = ri(2, 30), suma = Math.random() < 0.55; return suma ? { q: "x + " + a + " = " + (x + a), pide: "x = ?", a: R(x), w: [R(x + 2 * a)] } : { q: "x " + MINUS + " " + a + " = " + x, pide: "x = ?", a: R(x + a), w: [R(Math.abs(x - a))] }; },
    s6_ec_mult: function () { var a = ri(2, 12), x = ri(2, 12); return Math.random() < 0.6 ? { q: a + "x = " + a * x, pide: "x = ?", a: R(x), w: [R(a * x - a), R(a * x * a)] } : { q: "x : " + a + " = " + x, pide: "x = ?", a: R(a * x), w: [R(x - a > 0 ? x - a : x + a), R(a + x)] }; },
    s6_secuencia: function () {
      var s = ri(1, 12), d = ri(2, 9), t = [s, s + d, s + 2 * d, s + 3 * d], diez = Math.random() < 0.4;
      return diez ? { q: t.join(", ") + ", …  →  término n.º 10", a: R(s + 9 * d), w: [R(s + 10 * d), R(10 * d)] } : { q: t.join(", ") + ", …  →  término siguiente", a: R(s + 4 * d), w: [R(s + 4 * d + 1), R(s + 3 * d + 2 * d)] };
    },
    /* ---------- Unidad 3: ángulos, triángulos, área y volumen ---------- */
    s6_comp: function () { var x = ri(5, 85); return { q: "Complemento de " + x + "°", a: R(90 - x), w: [R(180 - x), R(90 + x)] }; },
    s6_supl: function () { var x = ri(10, 170); return { q: "Suplemento de " + x + "°", a: R(180 - x), w: [R(Math.abs(90 - x)), R(360 - x)] }; },
    s6_tri: function () { var a = ri(20, 100), b = ri(20, 150 - a); return { q: "Triángulo con ángulos de " + a + "° y " + b + "°  →  tercer ángulo", a: R(180 - a - b), w: [R(360 - a - b), R(90 - Math.min(a, b))] }; },
    s6_cuad: function () { var a, b, c, d; do { a = ri(6, 16) * 5; b = ri(6, 30) * 5; c = ri(6, 30) * 5; d = 360 - a - b - c; } while (d < 40 || d > 170); return { q: "Cuadrilátero con ángulos de " + a + "°, " + b + "° y " + c + "°  →  cuarto ángulo", a: R(d), w: [R(180 - (a + b + c) % 180), R(d + 10)] }; },
    s6_area_tri: function () { var b = ri(2, 14), h = ri(2, 12); if (b * h % 2) b++; return { q: "Área de un triángulo de base " + b + " cm y altura " + h + " cm", a: R(b * h / 2), w: [R(b * h), R(b + h)] }; },
    s6_area_par: function () { var b = ri(3, 15), h = ri(2, 10); return { q: "Área de un paralelogramo de base " + b + " cm y altura " + h + " cm", a: R(b * h), w: [R(b * h / 2), R(2 * (b + h))] }; },
    s6_cubo_area: function () { var a = ri(1, 10); return { q: "Área total de un cubo de arista " + a + " cm", a: R(6 * a * a), w: [R(a * a * a), R(4 * a * a)] }; },
    s6_cubo_vol: function () { var a = ri(2, 10); return { q: "Volumen de un cubo de arista " + a + " cm", a: R(a * a * a), w: [R(6 * a * a), R(3 * a)] }; },
    /* ---------- Unidad 4: datos, gráficos y experimentos aleatorios ---------- */
    s6_frel: function () { var N = pick([10, 20, 25, 40, 50, 100]), f = ri(1, N - 1); return { q: "🪙 " + N + " lanzamientos, " + f + " caras  →  frecuencia relativa de cara", a: R(f, N), w: [R(f, N - f), R(N - f, N)], dec: true }; },
    s6_circ: function () { var N, p; do { N = pick([20, 40, 50, 60, 80, 100, 200]); p = pick([10, 20, 25, 30, 40, 50, 75]); } while (p * N % 100); return { q: "🥧 " + N + " estudiantes; el sector del fútbol es " + p + " %  →  estudiantes del fútbol", a: R(p * N / 100), w: [R(p), R(N - p * N / 100)] }; },
    s6_circ_falta: function () { var a, b, c; do { a = ri(2, 10) * 5; b = ri(2, 10) * 5; c = ri(0, 6) * 5; } while (a + b + c > 90); var txt = c ? a + " %, " + b + " % y " + c + " %" : a + " % y " + b + " %"; return { q: "🥧 Sectores de " + txt + "  →  sector que falta (%)", a: R(100 - a - b - c), w: [R(a + b + c), R(90 - a - b - c > 0 ? 90 - a - b - c : 110 - a - b - c)] }; },
    s6_tallo: function () {
      var t1 = ri(1, 5), t2 = t1 + 1, h1 = [], h2 = [], k = ri(2, 4), j = ri(2, 4);
      while (h1.length < k) h1.push(ri(0, 9)); while (h2.length < j) h2.push(ri(0, 9)); h1.sort(); h2.sort();
      var datos = h1.map(function (h) { return t1 * 10 + h; }).concat(h2.map(function (h) { return t2 * 10 + h; })), tipo = ri(0, 2);
      var q = "Tallo | hojas:  " + t1 + " | " + h1.join(" ") + "    " + t2 + " | " + h2.join(" ") + "  →  ";
      if (tipo === 0) return { q: q + "cantidad de datos", a: R(datos.length), w: [R(2), R(datos.length + 2)] };
      if (tipo === 1) return { q: q + "dato mayor", a: R(datos[datos.length - 1]), w: [R(h2[h2.length - 1]), R(t2 + h2[h2.length - 1])] };
      return { q: q + "dato menor", a: R(datos[0]), w: [R(h1[0]), R(datos[datos.length - 1])] };
    },
    s6_resultados: function () {
      var o = pick([["🪙 🪙", 4, 4], ["🪙 🪙 🪙", 8, 6], ["🪙 🎲", 12, 8], ["🎲 🎲", 36, 12], ["🪙 🪙 🎲", 24, 10], ["🎡 de 4 colores y 🪙", 8, 6], ["🎡 de 3 colores y 🎲", 18, 9]]);
      return { q: o[0] + "  →  resultados posibles", a: R(o[1]), w: [R(o[2]), R(o[1] / 2)] };
    }
  };
  for (var k in G) if (G.hasOwnProperty(k)) M.gen[k] = G[k];
})();

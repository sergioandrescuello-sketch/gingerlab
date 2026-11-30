/* Juegos de ejercicios para Matemática · «Estudia jugando» · Gin/Ger Lab
   Este archivo trae:
   1. MATE.gen: generadores de ejercicios con números al azar (cada uno da una operación y su resultado).
   2. Los juegos de ejercicios (Contra el reloj, Problemas, Empareja, Memorice de operaciones y Verdadero o falso).

   Para usarlos en una unidad de Matemática:
   - En catalogo.js, agrega el curso a EJ.MATE (por ejemplo  EJ.MATE = { "8b": true }).
   - En el archivo de la unidad, agrega:
       mate: {
         gen: ["ent_mult", "raiz", ...],            // nombres de generadores de abajo
         problemas: [ { p: "Enunciado corto", r: "24", u: "cm", x: "Explicación" } ]
       }
     r es la respuesta (entero, decimal con coma o fracción como 3/4). Se aceptan respuestas equivalentes.
   Para otros cursos (3° a 7°) basta con agregar generadores nuevos aquí y nombrarlos en sus unidades. */
(function () {
  "use strict";
  var EJ = window.EJ = window.EJ || {};

  /* ---------- números racionales exactos ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function R(n, d) { d = d === undefined ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function eq(a, b) { return a && b && a.n * b.d === b.n * a.d; }
  var MINUS = "−";
  function grp(n) { var s = String(Math.abs(n)); if (s.length >= 5) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, " "); return s; }
  function int(n) { return (n < 0 ? MINUS : "") + grp(n); }
  /* entero entre paréntesis si es negativo */
  function P(n) { return n < 0 ? "(" + int(n) + ")" : int(n); }
  /* muestra un racional: entero, fracción o decimal (dec = true) */
  function show(r, dec) {
    if (r.d === 1) return int(r.n);
    if (dec) {
      var d = r.d, k = 0; while (d % 2 === 0 || d % 5 === 0) { d = d % 2 === 0 ? d / 2 : d / 5; k++; }
      if (d === 1) { var v = Math.abs(r.n) / r.d, s = v.toFixed(k).replace(/0+$/, "").replace(/\.$/, ""); var p = s.split("."); return (r.n < 0 ? MINUS : "") + grp(+p[0]) + (p[1] ? "," + p[1] : ""); }
    }
    return (r.n < 0 ? MINUS : "") + Math.abs(r.n) + "/" + r.d;
  }
  /* lee lo que escribe el estudiante: −12  3,5  -3/4  11 900 */
  function parse(s) {
    s = String(s).replace(/\s/g, "").replace(/[−–]/g, "-").replace(/^\$/, "");
    if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); /* 30.000 = treinta mil */
    s = s.replace(/\./g, ",");
    var m = /^(-?)(\d+)(?:,(\d+))?(?:\/(-?)(\d+)(?:,(\d+))?)?$/.exec(s);
    if (!m) return null;
    function dec(i, f) { f = f || ""; return R(+(i + f), Math.pow(10, f.length)); }
    var a = dec(m[2], m[3]); if (m[1]) a = R(-a.n, a.d);
    if (m[5] === undefined) return a;
    var b = dec(m[5], m[6]); if (b.n === 0) return null; if (m[4]) b = R(-b.n, b.d);
    return R(a.n * b.d, a.d * b.n);
  }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function sup(n) { return String(n).split("").map(function (c) { return SUP[c]; }).join(""); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sg() { return Math.random() < 0.5 ? -1 : 1; }
  /* fracción propia o impropia irreducible a/b, con b entre 2 y maxD */
  function irr(maxN, maxD) { var a, b; do { a = ri(1, maxN); b = ri(2, maxD); } while (gcd(a, b) !== 1); return [a, b]; }
  function fr(n, d) { return (n < 0 ? MINUS : "") + Math.abs(n) + "/" + d; }
  /* término "ax" con su signo, para ecuaciones y expresiones */
  function lin(a, v) { return (a === 1 ? "" : a === -1 ? MINUS : int(a)) + v; }
  function plus(b) { return b < 0 ? " " + MINUS + " " + grp(b) : " + " + grp(b); }

  /* Cada generador devuelve { q: operación, a: respuesta (racional), w: [respuestas erradas típicas], pide?: texto bajo la operación, dec?: mostrar decimal } */
  var G = {
    /* --- números enteros --- */
    ent_mult: function () { var a = sg() * ri(2, 12), b = -ri(2, 12); if (Math.random() < 0.5) { var t = a; a = b; b = t; } return { q: P(a) + " · " + P(b), a: R(a * b), w: [R(-a * b), R(a + b)] }; },
    ent_div: function () { var b = sg() * ri(2, 9), c = sg() * ri(2, 12); if (b > 0 && c > 0) c = -c; return { q: P(b * c) + " : " + P(b), a: R(c), w: [R(-c), R(b * c - b)] }; },
    ent_comb: function () { var a = -ri(2, 9), b = ri(2, 9), c = sg() * ri(1, 20); return { q: P(a) + " · " + b + " + " + P(c), a: R(a * b + c), w: [R(-a * b + c), R(a * b - c)] }; },
    /* --- fracciones --- */
    frac_suma: function () {
      var b, d, a, c, resta = Math.random() < 0.4;
      do { b = pick([2, 3, 4, 5, 6, 8, 10]); d = pick([2, 3, 4, 5, 6, 8]); a = ri(1, b - 1); c = ri(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || b === d);
      var res = R(a * d + (resta ? -1 : 1) * c * b, b * d);
      return { q: a + "/" + b + (resta ? " " + MINUS + " " : " + ") + c + "/" + d, a: res, w: [R(resta ? a - c : a + c, b + d), R(resta ? a - c : a + c, b * d)] };
    },
    frac_mult: function () { var x = irr(5, 7), y = irr(5, 7), a = x[0], b = x[1], c = y[0], d = y[1], s = sg(); return { q: (s < 0 ? "(" + fr(-a, b) + ")" : a + "/" + b) + " · " + c + "/" + d, a: R(s * a * c, b * d), w: [R(s * a * d, b * c), R(-s * a * c, b * d)] }; },
    frac_div: function () { var x = irr(6, 7), y = irr(6, 7), a = x[0], b = x[1], c = y[0], d = y[1]; return { q: a + "/" + b + " : " + c + "/" + d, a: R(a * d, b * c), w: [R(a * c, b * d), R(b * c, a * d)] }; },
    /* --- potencias y raíces --- */
    pot_mult: function () { var b = ri(2, 7), m = ri(2, 6), n = ri(2, 5); return { q: b + sup(m) + " · " + b + sup(n) + " = " + b + "ˣ", pide: "x = ?", a: R(m + n), w: [R(m * n), R(m + n + 1)] }; },
    pot_div: function () { var b = ri(2, 9), n = ri(2, 5), m = n + ri(1, 6); return { q: b + sup(m) + " : " + b + sup(n) + " = " + b + "ˣ", pide: "x = ?", a: R(m - n), w: [R(m + n), R(m - n + 1)] }; },
    pot_pot: function () { var b = ri(2, 6), m = ri(2, 4), n = ri(2, 4); return { q: "(" + b + sup(m) + ")" + sup(n) + " = " + b + "ˣ", pide: "x = ?", a: R(m * n), w: [R(m + n), R(m * n + 1)] }; },
    pot_val: function () {
      if (Math.random() < 0.3) { var p = ri(1, 4), q = ri(p + 1, 6); return { q: "(" + p + "/" + q + ")²", a: R(p * p, q * q), w: [R(2 * p, 2 * q), R(p * p, q)] }; }
      var b = sg() * ri(2, 5), e = Math.abs(b) <= 3 ? ri(2, 4) : ri(2, 3); return { q: P(b) + sup(e), a: R(Math.pow(b, e)), w: [R(-Math.pow(b, e)), R(b * e)] };
    },
    raiz: function () { var n = ri(2, 20); return { q: "√" + grp(n * n), a: R(n), w: [R(n + 1), R(n * n / 2)] }; },
    /* --- porcentajes --- */
    porc: function () { var p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), N = pick([20, 40, 60, 80, 120, 200, 240, 400, 600, 800]); return { q: p + " % de " + grp(N), a: R(p * N, 100), w: [R(p * N, 10), R(N - p * N / 100)] }; },
    porc_var: function () {
      var p = pick([10, 15, 20, 25, 30, 40]), N = ri(2, 18) * 500, sube = Math.random() < 0.4;
      return { q: "$" + String(N).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (sube ? " con un aumento de " : " con " + p + " % de descuento") + (sube ? p + " %" : ""), a: R(N * (100 + (sube ? p : -p)), 100), w: [R(N * p, 100), R(N * (100 + (sube ? -p : p)), 100)] };
    },
    /* --- álgebra --- */
    alg_valor: function () { var a = sg() * ri(2, 6), b = sg() * ri(1, 9), x = sg() * ri(1, 5); return { q: lin(a, "x") + plus(b) + ", si x = " + int(x), a: R(a * x + b), w: [R(-a * x + b), R(a + x + b)] }; },
    ec_lineal: function () { var x = sg() * ri(1, 12), a = sg() * ri(2, 9), b = sg() * ri(1, 20), c = a * x + b; return { q: lin(a, "x") + plus(b) + " = " + int(c), pide: "x = ?", a: R(x), w: [R(c + b, a), R(c - b)] }; },
    ec_dos: function () { var x = sg() * ri(1, 9), a = ri(3, 9), c = ri(1, a - 1), b = sg() * ri(1, 15), d = (a - c) * x + b; if (d === 0) d = (a - c) * x + (b += a - c); return { q: lin(a, "x") + plus(b) + " = " + lin(c, "x") + plus(d), pide: "x = ?", a: R(x), w: [R(-x), R(d - b, a + c)] }; },
    inec_min: function () { var a = ri(2, 6), k = sg() * ri(0, 8), b = sg() * ri(1, 12), c = a * k + b; return { q: lin(a, "x") + plus(b) + " > " + int(c), pide: "Menor número entero x = ?", a: R(k + 1), w: [R(k), R(k - 1)] }; },
    fun_eval: function () { var m = sg() * ri(2, 6), n = sg() * ri(1, 10), k = sg() * ri(1, 6); return { q: "f(x) = " + lin(m, "x") + plus(n) + "  →  f(" + int(k) + ")", a: R(m * k + n), w: [R(-m * k + n), R(m + k + n)] }; },
    fun_pend: function () { var m = sg() * ri(1, 5), x1 = ri(-4, 3), dx = ri(1, 4), y1 = ri(-5, 5); var x2 = x1 + dx, y2 = y1 + m * dx; return { q: "Pendiente entre (" + int(x1) + ", " + int(y1) + ") y (" + int(x2) + ", " + int(y2) + ")", a: R(m), w: [R(-m), R(dx, m * dx)] }; },
    /* --- geometría --- */
    pit_hip: function () { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]]); return { q: "Catetos " + t[0] + " y " + t[1] + "  →  hipotenusa", a: R(t[2]), w: [R(t[0] + t[1]), R(t[2] + 1)] }; },
    pit_cat: function () { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]]), i = ri(0, 1); return { q: "Hipotenusa " + t[2] + ", un cateto " + t[i] + "  →  otro cateto", a: R(t[1 - i]), w: [R(t[2] - t[i]), R(t[2] + t[i])] }; },
    vol_prisma: function () { var a = ri(2, 9), b = ri(2, 9), c = ri(2, 9); return { q: "Volumen de una caja de " + a + " × " + b + " × " + c, a: R(a * b * c), w: [R(a + b + c), R(2 * (a * b + b * c + a * c))] }; },
    area_prisma: function () { var a = ri(1, 6), b = ri(2, 6), c = ri(2, 8); return { q: "Área total de una caja de " + a + " × " + b + " × " + c, a: R(2 * (a * b + b * c + a * c)), w: [R(a * b * c), R(a * b + b * c + a * c)] }; },
    vol_cil: function () { var r = ri(1, 5), h = ri(1, 10); return { q: "Volumen de un cilindro de radio " + r + " y altura " + h + "  (π ≈ 3,14)", a: R(314 * r * r * h, 100), w: [R(314 * 2 * r * h, 100), R(314 * r * h, 100)], dec: true }; },
    /* --- datos y azar --- */
    media: function () {
      var n = ri(4, 5), m, v;
      do { m = ri(3, 15); v = []; for (var i = 0; i < n - 1; i++) v.push(ri(1, 20)); var last = n * m - v.reduce(function (s, x) { return s + x; }, 0); v.push(last); } while (last < 1 || last > 25);
      return { q: "Promedio de " + v.join(", "), a: R(m), w: [R(m + 1), R(n * m, n - 1)], dec: true };
    },
    mediana: function () {
      var n = pick([5, 6]), v = []; while (v.length < n) { var x = ri(1, 30); if (v.indexOf(x) < 0) v.push(x); }
      var s = v.slice().sort(function (a, b) { return a - b; }), med = n % 2 ? R(s[(n - 1) / 2]) : R(s[n / 2 - 1] + s[n / 2], 2);
      var mal = n % 2 ? R(v[(n - 1) / 2]) : R(v[n / 2 - 1] + v[n / 2], 2);
      return { q: "Mediana de " + v.join(", "), a: med, w: [mal, R(s[n - 1] - s[0])], dec: true };
    },
    rango: function () { var v = []; while (v.length < 6) { var x = ri(1, 40); if (v.indexOf(x) < 0) v.push(x); } var mx = Math.max.apply(null, v), mn = Math.min.apply(null, v); return { q: "Rango de " + v.join(", "), a: R(mx - mn), w: [R(mx), R(v[v.length - 1] - v[0])] }; },
    cuartil: function () {
      var v = []; while (v.length < 8) { var x = ri(1, 40); if (v.indexOf(x) < 0) v.push(x); } v.sort(function (a, b) { return a - b; });
      var q1 = R(v[1] + v[2], 2), q3 = R(v[5] + v[6], 2), uno = Math.random() < 0.5;
      return { q: (uno ? "Q₁" : "Q₃") + " de " + v.join(", "), a: uno ? q1 : q3, w: [uno ? q3 : q1, R(v[3] + v[4], 2)], dec: true };
    },
    conteo: function () { var a = ri(2, 6), b = ri(2, 6), c = ri(2, 4); return { q: "👕 " + a + "   👖 " + b + "   👟 " + c + "   →  ¿cuántas tenidas?", a: R(a * b * c), w: [R(a + b + c), R(a * b + c)] }; },
    prob: function () { var r = ri(1, 8), b = ri(1, 8); return { q: "🔴 " + r + "   🔵 " + b + "   →  P(🔴)", a: R(r, r + b), w: [R(r, b), R(b, r + b)] }; }
  };

  /* ---------- 5° básico (• multiplica y : divide, como en sus unidades) ---------- */
  var X5 = " • ";
  function dec5(n, d) { return show(R(n, d), true); }
  var G5 = {
    /* --- grandes números y operaciones --- */
    g5_mult: function () {
      var a, b; if (Math.random() < 0.5) { a = ri(102, 899); b = ri(3, 9); } else { a = ri(12, 49); b = ri(11, 39); }
      return { q: grp(a) + X5 + b, a: R(a * b), w: [R(a * b + 10), R(a * (b - 1))] };
    },
    g5_div: function () { var d = ri(3, 9), c = ri(21, d < 6 ? 999 : 450); return { q: grp(c * d) + " : " + d, a: R(c), w: [R(c + 1), R(c * 10)] }; },
    g5_resto: function () { var d = ri(3, 9), c = ri(4, 19), r = ri(1, d - 1); return { q: (c * d + r) + " : " + d, pide: "Resto = ?", a: R(r), w: [R(c), R(d - r)] }; },
    g5_ceros: function () {
      if (Math.random() < 0.5) { var a = ri(2, 9) * pick([10, 100]), b = ri(2, 9) * pick([10, 100]); return { q: grp(a) + X5 + grp(b), a: R(a * b), w: [R(a * b / 10), R(a * b * 10)] }; }
      var d = ri(2, 9) * 10, c = ri(2, 9) * pick([10, 100]); return { q: grp(c * d) + " : " + d, a: R(c), w: [R(c * 10), R(c / 10)] };
    },
    g5_orden: function () {
      var t = ri(0, 2), a, b, c;
      if (t === 0) { b = ri(2, 9); c = ri(2, 9); a = b * c + ri(1, 30); return { q: a + " − " + b + X5 + c, a: R(a - b * c), w: [R((a - b) * c), R(a - b + c)] }; }
      if (t === 1) { c = ri(2, 9); var s = c * ri(2, 9); a = ri(1, s - 1); b = s - a; return { q: "(" + a + " + " + b + ") : " + c, a: R(s / c), w: [R(a + b / c), R(s * c)] }; }
      a = ri(2, 20); b = ri(2, 9); c = ri(2, 9); return { q: a + " + " + b + X5 + c, a: R(a + b * c), w: [R((a + b) * c), R(a + b + c)] };
    },
    g5_valor: function () {
      var ds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].sort(function () { return Math.random() - 0.5; });
      if (ds[0] === 0) ds.push(ds.shift());
      var n = +ds.slice(0, 7).join(""), k = ri(0, 5), d = ds[k]; if (d === 0) { k = 0; d = ds[0]; }
      var v = d * Math.pow(10, 6 - k);
      return { q: grp(n), pide: "Valor del dígito " + d + " = ?", a: R(v), w: [R(v * 10), R(v / 10 >= 1 ? v / 10 : d)] };
    },
    g5_redondeo: function () {
      var u = pick([[1000, "unidad de mil"], [10000, "decena de mil"], [100000, "centena de mil"], [1000000, "unidad de millón"]]);
      var n = ri(1000000, 9999999); if (u[0] < 100000) n = ri(10000, 999999);
      var r = Math.round(n / u[0]) * u[0], abajo = Math.floor(n / u[0]) * u[0];
      return { q: grp(n), pide: "Redondeado a la " + u[1] + " = ?", a: R(r), w: [R(r === abajo ? abajo + u[0] : abajo), R(Math.round(n / (u[0] * 10)) * u[0] * 10)] };
    },
    g5_patron: function () { var a = ri(2, 30), d = ri(3, 15), s = []; for (var i = 0; i < 4; i++) s.push(a + i * d); return { q: s.join(", ") + ", …", pide: "Número que sigue = ?", a: R(a + 4 * d), w: [R(a + 4 * d + 1), R(a + 5 * d)] }; },
    /* --- medidas y geometría --- */
    g5_long: function () {
      var t = ri(0, 3), n;
      if (t === 0) { n = ri(2, 9); return { q: n + " km", pide: "En metros = ?", a: R(n * 1000), w: [R(n * 100), R(n * 10)] }; }
      if (t === 1) { n = ri(2, 9); var c = ri(5, 95); return { q: n + " m " + c + " cm", pide: "En centímetros = ?", a: R(n * 100 + c), w: [R(n * 10 + c), R(n + c)] }; }
      if (t === 2) { n = ri(2, 30); return { q: (n * 10) + " mm", pide: "En centímetros = ?", a: R(n), w: [R(n * 100), R(n * 10 / 100)] }; }
      n = ri(2, 9) * 1000; return { q: grp(n) + " m", pide: "En kilómetros = ?", a: R(n / 1000), w: [R(n / 100), R(n / 10)] };
    },
    g5_perim: function () { var a = ri(3, 15), b = ri(2, a); return { q: "Perímetro del rectángulo de " + a + " × " + b + " cm", a: R(2 * (a + b)), w: [R(a * b), R(a + b)] }; },
    g5_area_rect: function () { var a = ri(3, 15), b = ri(2, 12); return { q: "Área del rectángulo de " + a + " × " + b + " cm", a: R(a * b), w: [R(2 * (a + b)), R(a + b)] }; },
    g5_area_tri: function () { var b, h; do { b = ri(3, 16); h = ri(2, 12); } while ((b * h) % 2); return { q: "Área del triángulo: base " + b + ", altura " + h + " cm", a: R(b * h / 2), w: [R(b * h), R(b + h)] }; },
    g5_area_par: function () { var b = ri(3, 15), h = ri(2, 12); return { q: "Área del paralelogramo: base " + b + ", altura " + h + " cm", a: R(b * h), w: [R(b + h), R(2 * (b + h))] }; },
    g5_area_trap: function () { var B, b, h; do { B = ri(5, 14); b = ri(2, B - 1); h = ri(2, 9); } while (((B + b) * h) % 2); return { q: "Área del trapecio: bases " + B + " y " + b + ", altura " + h + " cm", a: R((B + b) * h / 2), w: [R((B + b) * h), R(B * b * h / 2)] }; },
    /* --- fracciones, decimales y álgebra --- */
    g5_frac_igual: function () { var d = pick([5, 6, 7, 8, 9, 10, 12]), a = ri(1, d - 2), b = ri(1, d - a - 1), resta = Math.random() < 0.4; if (resta && a < b) { var t = a; a = b; b = t; } if (resta && a === b) a++; return { q: a + "/" + d + (resta ? " − " : " + ") + b + "/" + d, a: R(resta ? a - b : a + b, d), w: [R(resta ? a - b : a + b, 2 * d), R((resta ? a - b : a + b) + 1, d)] }; },
    g5_frac_suma: function () {
      var p = pick([[2, 4], [2, 6], [3, 6], [2, 8], [4, 8], [3, 9], [5, 10], [2, 10], [3, 12], [4, 12], [6, 12]]), d1 = p[0], d2 = p[1], a, b;
      do { a = ri(1, d1 - 1); b = ri(1, d2 - 1); } while (gcd(a, d1) !== 1);
      var resta = Math.random() < 0.4 && a * d2 > b * d1;
      return { q: a + "/" + d1 + (resta ? " − " : " + ") + b + "/" + d2, a: R(resta ? a * d2 - b * d1 : a * d2 + b * d1, d1 * d2), w: [R(resta ? Math.abs(a - b) : a + b, d1 + d2), R(resta ? Math.abs(a - b) : a + b, d2)] };
    },
    g5_frac_equiv: function () { var x = irr(4, 9), k = ri(2, 6); return { q: x[0] + "/" + x[1] + " = x/" + (x[1] * k), pide: "x = ?", a: R(x[0] * k), w: [R(x[0] + k), R(x[0] * k + 1)] }; },
    g5_impropia: function () { var e = ri(1, 5), d = ri(2, 9), n = ri(1, d - 1); while (gcd(n, d) !== 1) n = ri(1, d - 1); return { q: e + " entero" + (e > 1 ? "s" : "") + " y " + n + "/" + d, pide: "Como fracción = ?", a: R(e * d + n, d), w: [R(e * n + d, d), R(e + n, d)] }; },
    g5_frac_dec: function () { var d = pick([10, 100, 1000]), n = d === 10 ? ri(1, 9) : d === 100 ? ri(1, 99) : ri(1, 99); return { q: n + "/" + grp(d), pide: "Como decimal = ?", a: R(n, d), w: [R(n, d * 10), R(n * 10, d)], dec: true }; },
    g5_dec_op: function () {
      var a = ri(11, 999), b = ri(11, 999), da = pick([10, 100]), db = pick([10, 100]), resta = Math.random() < 0.45;
      var A = R(a, da), B = R(b, db); if (resta && A.n * B.d < B.n * A.d) { var t = A; A = B; B = t; t = a; a = b; b = t; t = da; da = db; db = t; }
      var res = resta ? R(A.n * B.d - B.n * A.d, A.d * B.d) : R(A.n * B.d + B.n * A.d, A.d * B.d);
      var mal = R(resta ? Math.abs(a - b) : a + b, Math.max(da, db));
      return { q: show(A, true) + (resta ? " − " : " + ") + show(B, true), a: res, w: [mal, R(res.n + res.d, res.d)], dec: true };
    },
    g5_ec: function () { var x = ri(5, 80), b = ri(3, 60), suma = Math.random() < 0.6; return suma ? { q: "x + " + b + " = " + (x + b), pide: "x = ?", a: R(x), w: [R(x + 2 * b), R(x + b + 1)] } : { q: "x − " + b + " = " + x, pide: "x = ?", a: R(x + b), w: [R(x - b), R(x + b + 1)] }; },
    g5_expr: function () { var k = ri(2, 9), c = ri(1, 20), v = ri(2, 10); return { q: k + X5 + "a + " + c + ", si a = " + v, a: R(k * v + c), w: [R(k * (v + c)), R(k + v + c)] }; },
    /* --- datos y probabilidades --- */
    g5_promedio: function () {
      var n = ri(3, 5), m, v, last;
      do { m = ri(3, 12); v = []; for (var i = 0; i < n - 1; i++) v.push(ri(0, 20)); last = n * m - v.reduce(function (s, x) { return s + x; }, 0); } while (last < 0 || last > 20);
      v.push(last); return { q: "Promedio de " + v.join(", "), a: R(m), w: [R(n * m), R(m + 1)] };
    },
    g5_votos: function () { var a = ri(3, 20), b = ri(3, 20), c = ri(1, 15); return { q: "Votos: ⚽ " + a + "   🏀 " + b + "   🏐 " + c + "  →  total", a: R(a + b + c), w: [R(a + b), R(a + b + c + 1)] }; },
    g5_dif: function () { var a = ri(8, 30), b = ri(1, a - 1); return { q: "📚 Marzo " + a + ", abril " + b + "  →  diferencia", a: R(a - b), w: [R(a + b), R(a - b + 1)] }; },
    g5_tallo: function () { var t = ri(1, 8), h = []; while (h.length < 3) { var x = ri(0, 9); if (h.indexOf(x) < 0) h.push(x); } h.sort(); var mx = h[2]; return { q: "Tallo " + t + " | hojas " + h.join(" "), pide: "Mayor dato = ?", a: R(t * 10 + mx), w: [R(mx), R(t * 10 + h[0])] }; }
  };
  for (var k5 in G5) G[k5] = G5[k5];
  /* ---------- 4° básico (generadores b4_*) ---------- */
  (function () {
    var X = " • ";
    function hm(h, m) { return h + ":" + (m < 10 ? "0" : "") + m; }
    var B4 = {
      /* U1: números hasta 10 000 y operaciones */
      b4_suma: function () { var a = ri(1000, 6999), b = ri(100, 9999 - a); return { q: a + " + " + b, a: R(a + b), w: [R(a + b - 10), R(a + b + 100)] }; },
      b4_resta: function () { var a = ri(2000, 9999), b = ri(100, a - 100); return { q: a + " " + MINUS + " " + b, a: R(a - b), w: [R(a - b + 10), R(a - b - 100)] }; },
      b4_mult: function () { var a = Math.random() < 0.5 ? ri(12, 99) : ri(101, 999), b = ri(2, 9); return { q: a + X + b, a: R(a * b), w: [R(a * b + b), R(a * (b - 1))] }; },
      b4_tabla: function () { var a = ri(2, 10), b = ri(2, 10); return { q: a + X + b, a: R(a * b), w: [R(a * b + a), R(a + b)] }; },
      b4_div: function () { var b = ri(2, 9), c = ri(3, Math.floor(99 / b)); return { q: (b * c) + " : " + b, a: R(c), w: [R(c + 1), R(c - 1)] }; },
      b4_valor: function () { var n, s, k, d; do { n = ri(1000, 9999); s = String(n); k = ri(0, 3); d = +s[k]; } while (!d || s.split(String(d)).length !== 2); var v = d * Math.pow(10, 3 - k); return { q: "¿Cuánto vale el " + d + " en " + n + "?", pide: "Vale = ?", a: R(v), w: [R(d), R(v === d ? d * 10 : v / 10)] }; },
      b4_redondeo: function () { var a = pick([10, 100, 1000]), n = ri(1001, 9899), r = Math.floor((n + a / 2) / a) * a; if (n % a === 0) n += 3; r = Math.floor((n + a / 2) / a) * a; return { q: "Redondea " + n + " a la " + (a === 10 ? "decena" : a === 100 ? "centena" : "unidad de mil"), pide: "Resultado = ?", a: R(r), w: [R(Math.floor(n / a) * a === r ? r + a : Math.floor(n / a) * a), R(r + (a === 1000 ? 100 : a * 10))] }; },
      b4_ec: function () {
        if (Math.random() < 0.5) { var x = ri(10, 900), b = ri(50, 999), c = x + b; return { q: "x + " + b + " = " + c, pide: "x = ?", a: R(x), w: [R(c + b), R(x + 10)] }; }
        var y = ri(2, 10), k = ri(2, 9); return { q: k + X + "x = " + (k * y), pide: "x = ?", a: R(y), w: [R(k * y - k), R(y + 1)] };
      },
      /* U2: ángulos */
      b4_giro: function () { var f = pick([[1, 4], [1, 2], [3, 4], [1, 1]]), g = 360 * f[0] / f[1]; return { q: (f[1] === 1 ? "1 vuelta" : f[0] + "/" + f[1] + " de vuelta") + " en grados", a: R(g), w: [R(g === 90 ? 45 : g / 2), R(f[0] * 100 / f[1])] }; },
      b4_reloj: function () { var h = ri(1, 6); return { q: "🕐 Ángulo a las " + h + ":00", a: R(30 * h), w: [R(h === 3 ? 60 : 90), R(h * 10)] }; },
      b4_falta: function () { var t = pick([90, 180]), a = ri(2, t / 5 - 1) * 5; return { q: a + "° + ? = " + t + "°", pide: "? = ?", a: R(t - a), w: [R(t + a), R((t === 90 ? 180 : 90) - a)] }; },
      b4_cuerpos: function () { var c = pick([["Caras de un cubo", 6, 8], ["Vértices de un cubo", 8, 6], ["Aristas de un cubo", 12, 8], ["Caras de una pirámide de base cuadrada", 5, 4], ["Vértices de una pirámide de base cuadrada", 5, 4], ["Aristas de una pirámide de base cuadrada", 8, 6], ["Caras de un prisma de base triangular", 5, 3], ["Aristas de un prisma de base triangular", 9, 6]]); return { q: c[0], a: R(c[1]), w: [R(c[2]), R(c[1] + 2)] }; },
      /* U3: fracciones y decimales */
      b4_fsuma: function () { var d, a, b; do { d = ri(3, 12); a = ri(1, d - 2); b = ri(1, d - 1 - a); } while (gcd(a + b, d) !== 1); return { q: a + "/" + d + " + " + b + "/" + d, a: R(a + b, d), w: [R(a + b, 2 * d), R(a + b + 1, d)] }; },
      b4_fresta: function () { var d, a, b; do { d = ri(3, 12); a = ri(2, d); b = ri(1, a - 1); } while (gcd(a - b, d) !== 1); return { q: a + "/" + d + " " + MINUS + " " + b + "/" + d, a: R(a - b, d), w: [R(a + b, d), R(a - b + 1, d)] }; },
      b4_fequiv: function () { var p = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]), k = ri(2, 4); return { q: p[0] + "/" + p[1] + " = ?/" + (p[1] * k), pide: "? = ?", a: R(p[0] * k), w: [R(p[0] + k), R(p[0] * k + 1)] }; },
      b4_dec: function () { var c = Math.random() < 0.5, n = c ? ri(1, 99) : ri(1, 9), d = c ? 100 : 10; return { q: n + "/" + d + " en número decimal", a: R(n, d), w: [R(n, c ? 10 : 100), R(n + 1, d)], dec: true }; },
      b4_dsuma: function () { var a = ri(1, 40), b = ri(1, 40), d = pick([10, 10, 100]), res = Math.random() < 0.4 && a !== b; if (res && a < b) { var t = a; a = b; b = t; } return { q: show(R(a, d), true) + (res ? " " + MINUS + " " : " + ") + show(R(b, d), true), a: R(res ? a - b : a + b, d), w: [R(res ? a - b : a + b, d === 10 ? 100 : 10), R((res ? a - b : a + b) + 1, d)], dec: true }; },
      b4_fde: function () { var d = pick([2, 3, 4, 5, 10]), n = ri(1, d - 1), k = ri(2, 10); return { q: n + "/" + d + " de " + (d * k), a: R(n * k), w: [R(k), R(d * k - n * k === n * k ? n * k + 1 : d * k - n * k)] }; },
      /* U4: tiempo, longitud, área y volumen */
      b4_hmin: function () { var h = ri(2, 9); return Math.random() < 0.5 ? { q: h + " h en minutos", a: R(60 * h), w: [R(100 * h), R(60 * h - 60)] } : { q: (60 * h) + " min en horas", a: R(h), w: [R(6 * h), R(h + 1)] }; },
      b4_minseg: function () { var m = ri(2, 9); return { q: m + " min en segundos", a: R(60 * m), w: [R(100 * m), R(60 * m + 60)] }; },
      b4_mcm: function () { var m = ri(2, 15); return Math.random() < 0.5 ? { q: m + " m en cm", a: R(100 * m), w: [R(10 * m), R(1000 * m)] } : { q: (100 * m) + " cm en m", a: R(m), w: [R(10 * m), R(m * 1000)] }; },
      b4_kmm: function () { var k = ri(2, 9); return { q: k + " km en metros", a: R(1000 * k), w: [R(100 * k), R(10000 * k)] }; },
      b4_area: function () { var a = ri(2, 10), b = ri(2, 9); return { q: "Área de " + a + " cm × " + b + " cm (en cm²)", a: R(a * b), w: [R(2 * (a + b)), R(a + b)] }; },
      b4_vol: function () { var a = ri(2, 5), b = ri(2, 4), c = ri(2, 4); return { q: "🧊 Cubitos en una caja de " + a + " × " + b + " × " + c, a: R(a * b * c), w: [R(a + b + c), R(a * b)] }; },
      b4_durac: function () { var h = ri(7, 17), m1 = pick([0, 5, 10, 15, 20, 30]), d = pick([15, 20, 25, 30, 35, 40, 45, 50]), t = h * 60 + m1 + d; return { q: "🕐 Minutos de " + hm(h, m1) + " a " + hm(Math.floor(t / 60), t % 60), a: R(d), w: [R(d + 10), R(d === 45 ? 55 : 45)] }; },
      /* U5: datos y azar */
      b4_total: function () { var a = ri(3, 15), b = ri(3, 15), c = ri(3, 15); return { q: "Votos: 🍎 " + a + "   🍌 " + b + "   🍇 " + c + "  →  total", a: R(a + b + c), w: [R(a + b + c + 1), R(Math.max(a, b, c))] }; },
      b4_dif: function () { var a = ri(8, 20), b = ri(2, a - 1); return { q: "⚽ " + a + " votos   🏀 " + b + " votos  →  diferencia", a: R(a - b), w: [R(a + b), R(a - b + 1)] }; },
      b4_picto: function () { var v = ri(2, 5), n = ri(2, 6), e = pick(["⭐", "🌳", "📚", "🍎"]); return { q: "Si " + e + " = " + v + ",  " + new Array(n + 1).join(e) + " en total", a: R(v * n), w: [R(n), R(v + n)] }; },
      b4_picto_inv: function () { var v = pick([2, 3, 4, 5, 10]), n = ri(2, 7), e = pick(["⭐", "🌳", "📚", "🍎"]); return { q: "Si " + e + " = " + v + ", para " + (v * n) + " se dibujan…", pide: "Dibujos = ?", a: R(n), w: [R(v * n), R(n + 1)] }; },
      b4_dado: function () { var t = pick(["mayores que", "menores que"]), k = ri(2, 5), c = t === "mayores que" ? 6 - k : k - 1; return { q: "🎲 Resultados del dado " + t + " " + k, a: R(c), w: [R(c + 1), R(6 - c)] }; }
    };
    Object.keys(B4).forEach(function (k) { G[k] = B4[k]; });
  })();
  /* --- 7° básico --- */
  function dec1(n) { return show(R(n, 10), true); }   /* 25 -> "2,5" */
  function pesos(n) { return "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  Object.assign(G, {
    ent_suma: function () { var a = sg() * ri(1, 20), b = sg() * ri(1, 20); if (a > 0 && b > 0) b = -b; return { q: int(a) + " + " + P(b), a: R(a + b), w: [R(-(a + b)), R(Math.abs(a) + Math.abs(b))] }; },
    ent_resta: function () { var a = sg() * ri(1, 15), b = sg() * ri(1, 15); return { q: int(a) + " " + MINUS + " " + P(b), a: R(a - b), w: [R(a + b), R(b - a)] }; },
    prioridad: function () {
      var a = ri(2, 20), b = ri(2, 9), c = ri(2, 9);
      if (Math.random() < 0.5) return { q: a + " + " + b + " · " + c, a: R(a + b * c), w: [R((a + b) * c), R(a + b + c)] };
      return { q: a + " " + MINUS + " " + b + " · " + c, a: R(a - b * c), w: [R((a - b) * c), R(b * c - a)] };
    },
    dec_mult: function () {
      var A; do { A = ri(11, 49); } while (A % 10 === 0);
      if (Math.random() < 0.5) { var b = ri(2, 9); return { q: dec1(A) + " · " + b, a: R(A * b, 10), w: [R(A * b, 100), R(A * b)], dec: true }; }
      var B = ri(2, 9); return { q: dec1(A) + " · " + dec1(B), a: R(A * B, 100), w: [R(A * B, 10), R(A * B, 1000)], dec: true };
    },
    dec_div: function () { var B = ri(2, 9), c = ri(2, 15); return { q: dec1(B * c) + " : " + dec1(B), a: R(c), w: [R(c, 10), R(c * 10)], dec: true }; },
    frac_mult_pos: function () { var x = irr(5, 7), y = irr(5, 7); return { q: x[0] + "/" + x[1] + " · " + y[0] + "/" + y[1], a: R(x[0] * y[0], x[1] * y[1]), w: [R(x[0] * y[1], x[1] * y[0]), R(x[0] + y[0], x[1] + y[1])] }; },
    frac_de: function () { var d = pick([2, 3, 4, 5, 6, 8, 10]), n; do { n = ri(1, d - 1); } while (gcd(n, d) !== 1); var N = d * ri(2, 12); return { q: n + "/" + d + " de " + N, a: R(n * N, d), w: [R(N, d), R(n * N)] }; },
    /* álgebra y proporciones */
    alg_red: function () { var a = ri(2, 9), b = ri(1, 9), c = ri(1, a + b - 1), L = pick(["x", "a", "m", "y"]); function co(n) { return (n === 1 ? "" : n) + L; } return { q: co(a) + " + " + co(b) + " " + MINUS + " " + co(c) + " = □" + L, pide: "□ = ?", a: R(a + b - c), w: [R(a + b + c), R(a - b - c)] }; },
    alg_dos: function () {
      var p = ri(2, 5), k = ri(1, 4), s = sg(), A = ri(-4, 6) || 3, B = ri(-4, 6) || -2;
      return { q: p + "a" + (s > 0 ? " + " : " " + MINUS + " ") + (k === 1 ? "" : k) + "b, si a = " + int(A) + " y b = " + int(B), a: R(p * A + s * k * B), w: [R(p * A - s * k * B), R(p + A + s * (k + B))] };
    },
    ec_simple: function () {
      var x = ri(1, 12), a = ri(2, 9), b = ri(1, 20), t = ri(0, 2);
      if (t === 0) return { q: "x + " + b + " = " + (x + b), pide: "x = ?", a: R(x), w: [R(x + 2 * b), R(b)] };
      if (t === 1) return { q: a + "x = " + a * x, pide: "x = ?", a: R(x), w: [R(a * x - a), R(a * a * x)] };
      return { q: a + "x + " + b + " = " + (a * x + b), pide: "x = ?", a: R(x), w: [R(a * x + 2 * b, a), R(a * x)] };
    },
    prop_dir: function () {
      var it = pick([["cuadernos", [400, 500, 600, 800, 900, 1200]], ["kg de pan", [1500, 1800, 2000, 2400]], ["entradas", [2500, 3000, 3500, 4000]], ["helados", [700, 800, 1000, 1200]]]);
      var k = pick(it[1]), a = ri(2, 6), b; do { b = ri(2, 12); } while (b === a);
      return { q: a + " " + it[0] + " cuestan " + pesos(a * k), pide: b + " " + it[0] + " cuestan $?", a: R(b * k), w: [R(k * (b + 1)), R(k * (b - 1))] };
    },
    prop_inv: function () {
      var a = ri(2, 6), d = ri(2, 12), K = a * d, ds = [];
      for (var b = 2; b <= 12; b++) if (b !== a && K % b === 0) ds.push(b);
      if (!ds.length) { a = 4; d = 6; K = 24; ds = [3, 8, 6]; }
      var n = pick(ds);
      return { q: a + " pintores tardan " + d + " días", pide: "Con " + n + " pintores, días = ?", a: R(K / n), w: [R(d * n, a), R(d)] };
    },
    proporcion: function () { var r = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3]]), m = ri(2, 6); return { q: "x : " + r[1] * m + " = " + r[0] + " : " + r[1], pide: "x = ?", a: R(r[0] * m), w: [R(r[0] * m + 1), R(r[1] * m * r[1], r[0])] }; },
    /* geometría */
    circ_per: function () { var r = ri(1, 10); return { q: "Perímetro de una circunferencia de radio " + r + "  (π ≈ 3,14)", a: R(628 * r, 100), w: [R(314 * r * r, 100), R(314 * r, 100)], dec: true }; },
    circ_area: function () { var r = ri(1, 10); return { q: "Área de un círculo de radio " + r + "  (π ≈ 3,14)", a: R(314 * r * r, 100), w: [R(628 * r, 100), R(314 * 2 * r * r, 100)], dec: true }; },
    diametro: function () { var r = ri(2, 40); return Math.random() < 0.5 ? { q: "Radio " + r + " cm  →  diámetro", a: R(2 * r), w: [R(r, 2), R(r * r)] } : { q: "Diámetro " + 2 * r + " cm  →  radio", a: R(r), w: [R(4 * r), R(2 * r)] }; },
    trasl: function () {
      var x = ri(-6, 6), y = ri(-6, 6), a = sg() * ri(1, 6), b = sg() * ri(1, 6), ex = Math.random() < 0.5;
      return { q: "(" + int(x) + ", " + int(y) + ") trasladado con el vector (" + int(a) + ", " + int(b) + ")", pide: (ex ? "Nueva x" : "Nueva y") + " = ?", a: R(ex ? x + a : y + b), w: [R(ex ? x - a : y - b), R(ex ? a : b)] };
    },
    vector: function () {
      var x1 = ri(-5, 5), y1 = ri(-5, 5), x2 = ri(-5, 5), y2 = ri(-5, 5), ex = Math.random() < 0.5;
      if (x1 === x2) x2++; if (y1 === y2) y2++;
      return { q: "Vector de (" + int(x1) + ", " + int(y1) + ") a (" + int(x2) + ", " + int(y2) + ")", pide: (ex ? "Primera" : "Segunda") + " componente = ?", a: R(ex ? x2 - x1 : y2 - y1), w: [R(ex ? x1 - x2 : y1 - y2), R(ex ? x1 + x2 : y1 + y2)] };
    },
    bisectriz: function () { var g = 2 * ri(10, 89); return { q: "Bisectriz de un ángulo de " + g + "°  →  cada parte mide", a: R(g / 2), w: [R(2 * g), R(180 - g / 2)] }; },
    /* datos y azar */
    frec_rel: function () { var t = pick([10, 20, 25, 40, 50]), f; do { f = ri(1, t - 1); } while ((100 * f) % t); return { q: f + " de " + t + " datos  →  frecuencia relativa en %", a: R(100 * f, t), w: [R(f), R(100 - 100 * f / t)] }; },
    sector: function () { var p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]); return { q: p + " % en un gráfico circular  →  grados", a: R(36 * p, 10), w: [R(p), R(18 * p, 10)] }; },
    frec_acum: function () { var a = ri(1, 12), b = ri(1, 12), c = ri(1, 12); return { q: "Frecuencias " + a + ", " + b + " y " + c + "  →  acumulada del 3.° dato", a: R(a + b + c), w: [R(c), R(b + c)] }; },
    prob_dado: function () {
      var e = pick([["par", [2, 4, 6]], ["impar", [1, 3, 5]], ["mayor que 4", [5, 6]], ["menor que 3", [1, 2]], ["múltiplo de 3", [3, 6]], ["mayor que 2", [3, 4, 5, 6]], ["un 6", [6]], ["un 7", []]]);
      var f = e[1].length; return { q: "🎲 P(" + e[0] + ")", a: R(f, 6), w: [R(6 - f, 6), R(f === 1 ? 2 : 1, 6)] };
    }
  });

  /* da un ejercicio de la unidad, con errores típicos distintos de la respuesta */
  function ejercicio(U) {
    var lista = (U.mate && U.mate.gen) || [], name = pick(lista), g = G[name] ? G[name]() : null;
    if (!g) return null;
    var seen = [g.a]; g.w = (g.w || []).filter(function (w) { if (!w || !isFinite(w.n / w.d) || seen.some(function (s) { return eq(s, w); })) return false; seen.push(w); return true; });
    g.as = show(g.a, g.dec); g.gen = name; return g;
  }
  EJ.MATE = EJ.MATE || {};
  EJ.MATE.gen = G; EJ.MATE.util = { R: R, ri: ri, pick: pick, gcd: gcd, grp: grp, int: int, show: show, MINUS: MINUS }; EJ.MATE.parse = parse; EJ.MATE.show = show; EJ.MATE.eq = eq; EJ.MATE.R = R; EJ.MATE.ejercicio = ejercicio;

  /* ---------- teclado numérico ---------- */
  var activeKey = null;
  function keypad(api, onOk) {
    var keys = ["7", "8", "9", "⌫", "4", "5", "6", MINUS, "1", "2", "3", "/", ",", "0", "OK"];
    var box = api.$("#stage");
    var html = '<div class="answer"><span id="ans" class="ans" aria-live="polite"></span></div><div class="keypad">' + keys.map(function (k) {
      return '<button class="kp' + (k === "OK" ? " go" : k === "⌫" ? " del" : /\d/.test(k) ? "" : " sym") + '" data-k="' + k + '" aria-label="' + (k === "⌫" ? "Borrar" : k === "OK" ? "Revisar" : k === MINUS ? "Menos" : k === "/" ? "Fracción" : k === "," ? "Coma" : k) + '">' + (k === "OK" ? "✓ Listo" : k) + "</button>";
    }).join("") + "</div>";
    var val = "", lock = false;
    function paint() { var a = api.$("#ans"); if (a) a.textContent = val || " "; }
    function press(k) {
      if (lock) return;
      if (k === "⌫") val = val.slice(0, -1);
      else if (k === "OK") { if (val && val !== MINUS) onOk(val); return; }
      else if (k === MINUS) val = val.charAt(0) === MINUS ? val.slice(1) : MINUS + val;
      else if (val.length < 9) val += k;
      paint();
    }
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key;
      if (/^\d$/.test(k)) press(k); else if (k === "-") press(MINUS); else if (k === "," || k === ".") press(","); else if (k === "/") press("/");
      else if (k === "Backspace") press("⌫"); else if (k === "Enter") press("OK"); else return;
      e.preventDefault();
    }
    return {
      html: html,
      bind: function () {
        api.$$(".kp").forEach(function (b) { b.onclick = function () { press(b.getAttribute("data-k")); }; });
        if (activeKey) document.removeEventListener("keydown", activeKey);
        activeKey = onKey; document.addEventListener("keydown", onKey);
        api.onCleanup(function () { document.removeEventListener("keydown", onKey); if (activeKey === onKey) activeKey = null; });
        paint();
      },
      reset: function () { val = ""; lock = false; paint(); },
      lock: function (v) { lock = v; },
      mark: function (cls) { var a = api.$("#ans"); if (a) { a.className = "ans " + cls; } }
    };
  }

  /* ---------- juegos ---------- */
  var GM = {};

  /* Contra el reloj: 60 segundos para resolver todos los que puedas */
  GM.reloj = function (ctx, api) {
    var T = 60, left = T, good = 0, tries = 0, cur = null, timer = null, over = false;
    var st = api.shell(ctx, '<div class="rstart"><div class="big">⏱️</div><h2>60 segundos</h2><p>Resuelve todas las operaciones que puedas. Escribe el resultado con el teclado y toca ✓ Listo.</p><button class="btn" id="start">¡Partir!</button></div>');
    api.$("#cnt").textContent = "";
    api.$("#start").onclick = begin; api.say("Tienes 60 segundos. Resuelve todas las operaciones que puedas.");
    var kp;
    function begin() {
      kp = keypad(api, check);
      st.innerHTML = '<div class="clock"><span id="left">60</span> s<span class="pts">✅ <b id="good">0</b></span></div><div class="qbox mq"><div class="q" id="q"></div></div><div class="pide" id="pide"></div>' + kp.html;
      kp.bind(); nextQ();
      timer = setInterval(tick, 1000 * api.speed()); api.onCleanup(stop);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function tick() {
      left--; var l = api.$("#left"); if (l) l.textContent = left;
      api.bar(1 - left / T);
      if (left <= 0) finish();
    }
    function nextQ() { cur = ejercicio(ctx.U); api.$("#q").textContent = cur.q + (cur.pide ? "" : " = ?"); api.$("#pide").textContent = cur.pide || ""; kp.reset(); }
    function check(v) {
      if (over) return; tries++;
      var ok = eq(parse(v), cur.a);
      if (ok) { good++; api.$("#good").textContent = good; api.beep("ok"); kp.mark("ok"); kp.lock(true); api.later(function () { if (!over) nextQ(); }, 350); }
      else { api.beep("bad"); kp.mark("bad"); kp.lock(true); api.$("#pide").innerHTML = "Era <b>" + api.esc(cur.as) + "</b>"; api.later(function () { if (!over) nextQ(); }, 1300); }
    }
    function finish() {
      over = true; stop();
      var n = good >= 10 ? 3 : good >= 6 ? 2 : good >= 3 ? 1 : 0;
      api.result(ctx, n, "Resolviste " + good + (good === 1 ? " operación" : " operaciones") + " en 60 segundos" + (tries > good ? " (" + (tries - good) + " con error)." : "."));
    }
  };

  /* Problemas cortos: lee, calcula y escribe el resultado */
  GM.problemas = function (ctx, api) {
    var list = api.shuffle((ctx.U.mate && ctx.U.mate.problemas) || []).slice(0, 6), i = 0, good = 0;
    var st = api.shell(ctx); if (!list.length) { st.innerHTML = '<div class="res"><h2>Esta unidad todavía no tiene problemas</h2></div>'; return; }
    function showP() {
      api.progress(i, list.length);
      var it = list[i], kp = keypad(api, check), done = false;
      st.innerHTML = '<div class="qbox"><div class="q pq">' + api.esc(it.p) + "</div>" + api.sayBtn(it.p) + "</div>" + (it.u ? '<div class="pide">Respuesta en ' + api.esc(it.u) + "</div>" : "") + kp.html + '<div id="after"></div>';
      kp.bind(); api.say(it.p);
      function check(v) {
        if (done) return; done = true; kp.lock(true);
        if (eq(parse(v), parse(it.r))) { good++; kp.mark("ok"); api.beep("ok"); api.say("¡Bien!"); api.later(next, 1100); }
        else {
          kp.mark("bad"); api.beep("bad");
          var ex = "La respuesta es " + it.r + (it.u ? " " + it.u : "") + ". " + (it.x || "");
          api.$("#after").innerHTML = '<div class="explain"><div>💡 ' + api.esc(ex) + '</div><button class="btn" id="go">Seguir →</button></div>';
          api.say(ex); api.$("#go").onclick = next; api.$("#go").focus();
        }
      }
    }
    function next() { i++; if (i >= list.length) api.result(ctx, api.starsByRatio(good / list.length), "Resolviste bien " + good + " de " + list.length + " problemas."); else showP(); }
    showP();
  };

  /* pares operación–resultado sin resultados repetidos */
  function pares(U, n) {
    var out = [], guard = 0;
    while (out.length < n && guard++ < 200) {
      var g = ejercicio(U); if (!g || g.pide) continue;
      if (out.some(function (o) { return eq(o.a, g.a) || o.t === g.q; })) continue;
      out.push({ t: g.q, d: g.as, e: "", a: g.a });
    }
    return out;
  }
  GM.empareja = function (ctx, api) { ctx.pares = pares(ctx.U, 5); api.games.une(ctx); };
  GM.memoop = function (ctx, api) { ctx.pares = pares(ctx.U, 6); api.games.memo(ctx); };

  /* ¿Verdadero o falso? */
  GM.vf = function (ctx, api) {
    var N = 10, i = 0, good = 0, st = api.shell(ctx);
    function showV() {
      api.progress(i, N);
      var g, tries = 0; do { g = ejercicio(ctx.U); } while (g && !g.w.length && tries++ < 30);
      var real = Math.random() < 0.5 || !g.w.length, shown = real ? g.as : show(api.shuffle(g.w)[0], g.dec);
      var txt = g.pide ? g.q + "\n" + g.pide.replace(/\?\s*$/, "") + shown : g.q + " = " + shown;
      st.innerHTML = '<div class="qbox mq"><div class="q">' + api.esc(txt) + '</div></div><div class="vf"><button class="opt vbtn" data-v="1">✅ Verdadero</button><button class="opt vbtn" data-v="0">❌ Falso</button></div><div id="after"></div>';
      api.$$(".vbtn").forEach(function (b) {
        b.onclick = function () {
          var said = b.getAttribute("data-v") === "1", ok = said === real;
          api.$$(".vbtn").forEach(function (x) { x.disabled = true; if ((x.getAttribute("data-v") === "1") === real) x.classList.add("ok"); });
          if (ok) { good++; api.beep("ok"); api.later(next, 800); }
          else {
            b.classList.add("bad"); api.beep("bad");
            api.$("#after").innerHTML = '<div class="explain"><div>💡 ' + (real ? "Sí estaba bien: " : "El resultado correcto es ") + "<b>" + api.esc(g.as) + '</b></div><button class="btn" id="go">Seguir →</button></div>';
            api.$("#go").onclick = next; api.$("#go").focus();
          }
        };
      });
    }
    function next() { i++; if (i >= N) api.result(ctx, api.starsByRatio(good / N), "Acertaste " + good + " de " + N + "."); else showV(); }
    showV();
  };

  EJ.MATE_GAMES = GM;
})();

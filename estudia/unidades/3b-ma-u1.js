/* 3° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
/* Generadores de ejercicios de 3° básico para los juegos de cálculo (mate.js).
   Cada uno da { q: operación, a: respuesta, w: [errores típicos], pide?: texto bajo la operación }. */
(function () {
  var M = EJ.MATE = EJ.MATE || {}, G = M.gen = M.gen || {}, R = M.R;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* sumas de números hasta 1 000, con o sin reserva */
  G.b3_suma = function () { var a = ri(100, 699), b = ri(20, 999 - a); return { q: a + " + " + b, a: R(a + b), w: [R(a + b - 10), R(a + b + 10), R(a + b - 100)] }; };
  G.b3_resta = function () { var a = ri(200, 999), b = ri(20, a - 50); return { q: a + " − " + b, a: R(a - b), w: [R(a - b + 10), R(a - b - 10), R(a + b)] }; };
  /* componer un número con centenas, decenas y unidades */
  G.b3_posicion = function () {
    var c = ri(1, 9), d = ri(0, 9), u = ri(0, 9); if (c === d || d === u || c === u) return G.b3_posicion();
    var n = 100 * c + 10 * d + u;
    if (Math.random() < 0.5) return { q: c * 100 + " + " + d * 10 + " + " + u, a: R(n), w: [R(100 * c + 10 * u + d), R(100 * d + 10 * c + u)] };
    return { q: c + " C  " + d + " D  " + u + " U", pide: "Número = ?", a: R(n), w: [R(100 * u + 10 * d + c), R(100 * c + 10 * u + d)] };
  };
  /* valor de una cifra según su posición */
  G.b3_valor = function () {
    var c = ri(1, 9), d = ri(1, 9), u = ri(1, 9); if (c === d || d === u || c === u) return G.b3_valor();
    var n = 100 * c + 10 * d + u, k = ri(0, 2), dig = [c, d, u][k], val = dig * [100, 10, 1][k];
    return { q: "¿Cuánto vale el " + dig + " en " + n + "?", pide: "Vale = ?", a: R(val), w: [R(dig), R(dig * (k === 0 ? 10 : 100)), R(n)].filter(function (x) { return x.n !== val; }) };
  };
  /* cálculo mental con decenas y centenas */
  G.b3_mental = function () {
    if (Math.random() < 0.5) { var a = ri(1, 8) * 100 + pick([0, 10, 20, 30, 40, 50]), b = ri(1, (999 - a) / 100 | 0) * 100; if (b < 100) b = 100; if (a + b > 999) a = 300; return { q: a + " + " + b, a: R(a + b), w: [R(a + b / 10), R(a + b + 100)] }; }
    var x = ri(3, 9) * 100 + ri(0, 9) * 10, y = ri(1, 9) * 10; return { q: x + " − " + y, a: R(x - y), w: [R(x - y * 10 < 0 ? x + y : x - y * 10), R(x - y + 10)] };
  };
  /* contar de 2, 5, 10 o 100 en 100 */
  G.b3_secuencia = function () {
    var s = pick([2, 5, 10, 100]), a = s === 100 ? ri(1, 5) * 100 + pick([0, 0, 20, 50]) : s * ri(1, Math.floor((900 - 3 * s) / s));
    if (s === 10) a += pick([0, 0, 5]);
    return { q: a + ", " + (a + s) + ", " + (a + 2 * s) + ", ___", pide: "Sigue = ?", a: R(a + 3 * s), w: [R(a + 3 * s + 1), R(a + 2 * s + 1), R(a + 4 * s)] };
  };
})();
EJ.unidad({
  id: "3b-ma-u1",
  curso: "3b", asig: "ma", n: 1,
  titulo: "Números hasta 1 000, sumas, restas y cálculo mental",

  mate: {
    gen: ["b3_suma", "b3_resta", "b3_posicion", "b3_valor", "b3_mental", "b3_secuencia"],
    problemas: [
      { p: "En una biblioteca hay 245 cuentos y 132 libros de animales. ¿Cuántos libros hay en total?", r: "377", u: "libros", x: "245 + 132 = 377." },
      { p: "Un colegio tiene 386 estudiantes. Hoy faltaron 24. ¿Cuántos vinieron?", r: "362", u: "estudiantes", x: "386 − 24 = 362." },
      { p: "Martina juntó 158 láminas y su hermano 167. ¿Cuántas tienen entre los dos?", r: "325", u: "láminas", x: "158 + 167 = 325 (8 + 7 = 15, anoto 5 y llevo 1)." },
      { p: "Un bus lleva 600 kilómetros recorridos de un viaje de 900. ¿Cuántos kilómetros le faltan?", r: "300", u: "km", x: "900 − 600 = 300." },
      { p: "Una caja tiene 4 centenas, 3 decenas y 8 unidades de clips. ¿Cuántos clips hay?", r: "438", u: "clips", x: "400 + 30 + 8 = 438." },
      { p: "Pedro tenía $500 y gastó $230 en un jugo. ¿Cuánto dinero le queda?", r: "270", u: "pesos", x: "500 − 230 = 270." },
      { p: "Un granjero cosechó 312 manzanas el lunes y 275 el martes. ¿Cuántas cosechó en los dos días?", r: "587", u: "manzanas", x: "312 + 275 = 587." },
      { p: "En un estadio caben 950 personas y ya entraron 720. ¿Cuántas personas más pueden entrar?", r: "230", u: "personas", x: "950 − 720 = 230." }
    ]
  },

  conceptos: [
    { t: "CENTENA", d: "Grupo de 100 unidades", e: "💯" },
    { t: "DECENA", d: "Grupo de 10 unidades", e: "🔟" },
    { t: "UNIDAD", d: "La cifra de más a la derecha en un número", e: "1️⃣" },
    { t: "DÍGITO", d: "Cada uno de los signos del 0 al 9", e: "🔢" },
    { t: "MIL", d: "Lo que forman 10 centenas juntas", e: "🏆" },
    { t: "TABLA POSICIONAL", d: "Ordena las cifras en centenas, decenas y unidades", e: "📋" },
    { t: "RECTA NUMÉRICA", d: "Línea donde los números van de menor a mayor", e: "📏" },
    { t: "MAYOR", d: "Se escribe con el signo >", e: "🐊" },
    { t: "MENOR", d: "Se escribe con el signo <", e: "🐜" },
    { t: "ADICIÓN", d: "Otra forma de decir suma", e: "➕" },
    { t: "SUSTRACCIÓN", d: "Otra forma de decir resta", e: "➖" },
    { t: "SUMANDO", d: "Cada uno de los números que se suman", e: "✨" },
    { t: "RESERVA", d: "Cuando una columna suma más de 9 y se pasa 1 a la siguiente", e: "🎒" },
    { t: "CANJE", d: "En una resta, cambiar 1 decena por 10 unidades", e: "🔁" },
    { t: "ALGORITMO", d: "Pasos ordenados para resolver un cálculo", e: "⚙️" },
    { t: "ESTIMAR", d: "Calcular de forma aproximada", e: "🤔" },
    { t: "CONMUTATIVA", d: "Propiedad: el orden de los sumandos no cambia la suma", e: "🔀" },
    { t: "ASOCIATIVA", d: "Propiedad: puedo agrupar los sumandos como quiera", e: "🫂" }
  ],

  preguntas: [
    { p: "¿Cuántas centenas tiene el número 365?", o: ["3", "6", "5", "36"], x: "El 3 está en el lugar de las centenas: vale 300." },
    { p: "¿Qué número tiene 4 centenas, 2 decenas y 7 unidades?", o: ["427", "472", "247", "742"], x: "400 + 20 + 7 = 427." },
    { p: "¿Cuánto vale el 8 en el número 582?", o: ["80", "8", "800", "582"], x: "El 8 está en las decenas, así que vale 80." },
    { p: "10 centenas forman…", o: ["1 000", "100", "10", "110"], x: "10 grupos de 100 son 1 000." },
    { p: "¿Cómo se escribe con cifras «seiscientos cuatro»?", o: ["604", "640", "6004", "64"], x: "6 centenas, 0 decenas y 4 unidades: 604." },
    { p: "Cuenta de 100 en 100: 300, 400, 500, …", o: ["600", "501", "510", "700"], x: "Al contar de 100 en 100 cambia solo la centena: 500 + 100 = 600." },
    { p: "Cuenta de 10 en 10: 760, 770, 780, …", o: ["790", "781", "800", "880"], x: "Al contar de 10 en 10 cambia la decena: 780 + 10 = 790." },
    { p: "¿Qué signo va?  457 __ 475", o: ["<", ">", "="], x: "Las centenas son iguales, pero 5 decenas es menos que 7 decenas: 457 < 475." },
    { p: "¿Cuál es el número mayor?", o: ["930", "903", "399", "309"], x: "930 y 903 tienen 9 centenas, pero 930 tiene más decenas." },
    { p: "¿Qué número está entre 249 y 251?", o: ["250", "248", "252", "260"], x: "En la recta numérica, entre 249 y 251 está el 250." },
    { p: "345 + 132 = ?", o: ["477", "467", "487", "213"], x: "5 + 2 = 7, 4 + 3 = 7 y 3 + 1 = 4: 477." },
    { p: "268 + 157 = ?", o: ["425", "415", "325", "315"], x: "8 + 7 = 15: anoto 5 y llevo 1. 6 + 5 + 1 = 12: anoto 2 y llevo 1. 2 + 1 + 1 = 4." },
    { p: "586 − 243 = ?", o: ["343", "829", "353", "333"], x: "6 − 3 = 3, 8 − 4 = 4 y 5 − 2 = 3: 343." },
    { p: "520 − 180 = ?", o: ["340", "460", "440", "360"], x: "Se canjea 1 centena por 10 decenas: 12 − 8 = 4 decenas y 4 − 1 = 3 centenas." },
    { p: "Si 36 + 58 = 94, ¿cuánto es 58 + 36?", o: ["94", "22", "104", "84"], x: "Cambiar el orden de los sumandos no cambia la suma." },
    { p: "Para sumar 47 + 9 rápido, sumo 10 y después le resto…", o: ["1", "9", "10", "2"], x: "9 es 10 menos 1: 47 + 10 = 57 y 57 − 1 = 56." },
    { p: "300 + 400 = ?", o: ["700", "7 000", "70", "340"], x: "3 centenas más 4 centenas son 7 centenas: 700." },
    { p: "En un barrio 🏘️ hay 238 casas y 145 departamentos. ¿Cuántas viviendas hay?", o: ["383", "373", "93", "483"], x: "238 + 145 = 383." },
    { p: "Una panadería 🥖 tenía 500 panes y vendió 260. ¿Cuántos le quedan?", o: ["240", "340", "760", "260"], x: "500 − 260 = 240." },
    { p: "100 + 50 − 30 = ?", o: ["120", "180", "80", "20"], x: "Primero 100 + 50 = 150 y luego 150 − 30 = 120." }
  ],

  frases: [
    { f: "10 decenas forman 1 ___.", o: ["centena", "unidad", "decena"] },
    { f: "En 739, el dígito 3 está en las ___.", o: ["decenas", "centenas", "unidades"] },
    { f: "700 + 50 + 2 = ___", o: ["752", "7502", "725"] },
    { f: "El signo < se lee «es ___ que».", o: ["menor", "mayor", "igual"] },
    { f: "En la recta numérica, los números van de ___ a mayor.", o: ["menor", "igual", "mil"] },
    { f: "Cambiar el orden de los sumandos no cambia la ___.", o: ["suma", "resta", "centena"] },
    { f: "420 + 300 = ___", o: ["720", "450", "750"] },
    { f: "900 − 400 = ___", o: ["500", "1300", "400"] },
    { f: "Para restar 9, puedo restar 10 y sumar ___.", o: ["1", "9", "10"] },
    { f: "Después de 999 viene el ___.", o: ["1 000", "9 910", "100"] }
  ]
});

/* 3° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
/* Generadores de ejercicios de 3° básico para los juegos de cálculo (mate.js).
   Cada uno da { q: operación, a: respuesta, w: [errores típicos], pide?: texto bajo la operación }. */
(function () {
  var M = EJ.MATE = EJ.MATE || {}, G = M.gen = M.gen || {}, R = M.R;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  /* tablas del 7 y del 9 (y repaso de todas) */
  G.b3_tabla79 = function () { var a = pick([7, 9, 7, 9, 6, 8]), b = ri(2, 10); if (Math.random() < 0.5) { var t = a; a = b; b = t; } return { q: a + " • " + b, a: R(a * b), w: [R(a + b), R(a * b + 1), R(a * b - Math.max(a, b))] }; };
  G.b3_div79 = function () { var a = pick([7, 9]), b = ri(2, 10); return { q: a * b + " : " + a, a: R(b), w: [R(b + 1), R(b - 1), R(a * b - a)] }; };
  /* unidades de tiempo */
  G.b3_tiempo = function () {
    var t = ri(0, 3), n;
    if (t === 0) { n = ri(2, 5); return { q: n + " semanas", pide: "días = ?", a: R(7 * n), w: [R(5 * n), R(7 + n)] }; }
    if (t === 1) { n = pick([1, 2, 3]); var media = Math.random() < 0.5; return { q: n + (n === 1 ? " hora" : " horas") + (media ? " y media" : ""), pide: "minutos = ?", a: R(60 * n + (media ? 30 : 0)), w: [R(100 * n + (media ? 50 : 0)), R(60 * n + (media ? 50 : 0))] }; }
    if (t === 2) { n = ri(2, 6); return { q: n + " cuartos de hora", pide: "minutos = ?", a: R(15 * n), w: [R(25 * n), R(4 * n)] }; }
    var h = ri(1, 11), m1 = pick([0, 5, 10, 15, 20]), d = pick([10, 15, 20, 25, 30, 35]);
    function hh(m) { return h + ":" + (m < 10 ? "0" : "") + m; }
    return { q: "De las " + hh(m1) + " a las " + hh(m1 + d), pide: "minutos = ?", a: R(d), w: [R(d + 10), R(m1 + d)] };
  };
  /* lectura de pictogramas */
  G.b3_picto = function () {
    var v = pick([2, 5, 10]), n = ri(2, 6), e = pick(["⭐", "🍎", "⚽", "🐶", "🌼"]), s = "";
    for (var i = 0; i < n; i++) s += e;
    return { q: e + " = " + v + "   →   " + s, pide: "Total = ?", a: R(v * n), w: [R(n), R(v + n), R(v * (n + 1))] };
  };
})();
EJ.unidad({
  id: "3b-ma-u3",
  curso: "3b", asig: "ma", n: 3,
  titulo: "Tablas del 7 y del 9, el tiempo, gráficos y azar",

  mate: {
    gen: ["b3_tabla79", "b3_div79", "b3_tiempo", "b3_picto"],
    problemas: [
      { p: "Una semana tiene 7 días. ¿Cuántos días hay en 5 semanas?", r: "35", u: "días", x: "5 • 7 = 35." },
      { p: "Un equipo de béisbol tiene 9 jugadores. ¿Cuántos jugadores hay en 4 equipos?", r: "36", u: "jugadores", x: "4 • 9 = 36." },
      { p: "Se reparten 56 galletas en 7 bolsas iguales. ¿Cuántas galletas lleva cada bolsa?", r: "8", u: "galletas", x: "56 : 7 = 8, porque 7 • 8 = 56." },
      { p: "Un recreo dura 15 minutos. ¿Cuántos minutos duran 3 recreos?", r: "45", u: "minutos", x: "15 + 15 + 15 = 45." },
      { p: "Una película dura 1 hora y media. ¿Cuántos minutos son?", r: "90", u: "minutos", x: "1 hora = 60 minutos y media hora = 30: 60 + 30 = 90." },
      { p: "La clase empieza a las 8:00 y termina a las 8:45. ¿Cuántos minutos dura?", r: "45", u: "minutos", x: "De 8:00 a 8:45 pasan 45 minutos." },
      { p: "En un pictograma cada 🍎 vale 5 niños. Junto a «manzana» hay 6 🍎. ¿Cuántos niños eligieron manzana?", r: "30", u: "niños", x: "6 • 5 = 30." },
      { p: "Un año tiene 12 meses. ¿Cuántos meses hay en 2 años?", r: "24", u: "meses", x: "12 + 12 = 24." }
    ]
  },

  conceptos: [
    { t: "DIVISIÓN", d: "Operación para repartir o agrupar en partes iguales", e: "➗" },
    { t: "CALENDARIO", d: "Muestra los días, semanas y meses del año", e: "📅" },
    { t: "SEMANA", d: "Siete días seguidos", e: "🗓️" },
    { t: "MES", d: "Un año tiene doce", e: "🌙" },
    { t: "AÑO", d: "Dura 12 meses", e: "🎂" },
    { t: "HORA", d: "Dura 60 minutos", e: "⏰" },
    { t: "MINUTO", d: "Dura 60 segundos", e: "⏱️" },
    { t: "MINUTERO", d: "Manecilla larga del reloj", e: "🕐" },
    { t: "HORARIO", d: "Manecilla corta del reloj", e: "🕒" },
    { t: "DIGITAL", d: "Reloj que muestra la hora solo con números", e: "📟" },
    { t: "LÍNEA DE TIEMPO", d: "Ordena hechos según cuándo ocurrieron", e: "➡️" },
    { t: "ENCUESTA", d: "Preguntas para reunir opiniones de un grupo", e: "🙋" },
    { t: "DATOS", d: "Respuestas que se reúnen en una encuesta", e: "🗂️" },
    { t: "PICTOGRAMA", d: "Gráfico que usa símbolos para mostrar datos", e: "🖼️" },
    { t: "ESCALA", d: "Cuánto vale cada símbolo o cada marca de un gráfico", e: "🔎" },
    { t: "DIAGRAMA DE PUNTOS", d: "Gráfico donde cada dato es un punto sobre una línea", e: "⚫" },
    { t: "GRÁFICO DE BARRAS", d: "Compara datos con rectángulos de distinto largo", e: "📊" },
    { t: "ALEATORIO", d: "Juego cuyo resultado depende de la suerte", e: "🎲" }
  ],

  preguntas: [
    { p: "7 • 3 = ?", o: ["21", "10", "24", "73"], x: "7 veces 3: 3 + 3 + 3 + 3 + 3 + 3 + 3 = 21." },
    { p: "9 • 4 = ?", o: ["36", "13", "32", "94"], x: "9 veces 4 es 36." },
    { p: "9 • 9 = ?", o: ["81", "18", "99", "72"], x: "9 veces 9 es 81." },
    { p: "Una semana tiene 7 días. ¿Cuántos días hay en 4 semanas?", o: ["28", "11", "21", "32"], x: "4 grupos de 7: 4 • 7 = 28." },
    { p: "63 : 9 = ?", o: ["7", "9", "54", "6"], x: "63 : 9 = 7, porque 7 • 9 = 63." },
    { p: "Se reparten 35 láminas entre 7 amigos por igual. ¿Cuántas recibe cada uno?", o: ["5", "7", "28", "6"], x: "35 : 7 = 5, porque 7 • 5 = 35." },
    { p: "Tabla del 9: 9, 18, 27, 36, … ¿Qué número sigue?", o: ["45", "44", "38", "54"], x: "Se suma 9 cada vez: 36 + 9 = 45." },
    { p: "¿Cuántos meses tiene un año?", o: ["12", "10", "7", "30"], x: "De enero a diciembre hay 12 meses." },
    { p: "Si hoy es lunes, ¿qué día será en 2 días más?", o: ["Miércoles", "Martes", "Jueves", "Domingo"], x: "Lunes → martes → miércoles." },
    { p: "¿Cuántos minutos tiene una hora?", o: ["60", "100", "30", "12"], x: "Una hora dura 60 minutos." },
    { p: "La manecilla corta apunta al 3 y la larga al 12. ¿Qué hora es?", o: ["Las 3 en punto", "Las 12 y cuarto", "Las 3 y media", "Las 12 en punto"], x: "La corta marca la hora (3) y la larga en el 12 indica «en punto»." },
    { p: "Un reloj digital marca 8:30. ¿Qué hora es?", o: ["Las 8 y media", "Las 8 y cuarto", "Las 9 y media", "Las 8 en punto"], x: "30 minutos es media hora: las 8 y media." },
    { p: "¿Cuántos minutos son un cuarto de hora?", o: ["15", "25", "30", "4"], x: "60 minutos repartidos en 4 partes iguales: 15 minutos." },
    { p: "Una película 🎬 empieza a las 4:00 y dura 2 horas. ¿A qué hora termina?", o: ["6:00", "5:00", "2:00", "4:20"], x: "4 + 2 = 6: termina a las 6:00." },
    { p: "En una línea de tiempo que avanza hacia la derecha, ¿dónde va lo que pasó primero?", o: ["A la izquierda", "A la derecha", "En cualquier parte"], x: "Se ordena de lo más antiguo a lo más nuevo." },
    { p: "En un pictograma, cada ⭐ vale 2 niños. Junto a «fútbol» hay 4 ⭐. ¿Cuántos niños eligieron fútbol?", o: ["8", "4", "6", "2"], x: "4 estrellas de 2 niños cada una: 4 • 2 = 8." },
    { p: "Un gráfico de barras va de 5 en 5 y una barra llega a la tercera marca. ¿Qué valor muestra?", o: ["15", "3", "5", "8"], x: "5, 10, 15: la tercera marca vale 15." },
    { p: "En un diagrama de puntos, sobre el número 3 hay 4 puntos. ¿Qué significa?", o: ["4 personas respondieron 3", "3 personas respondieron 4", "7 personas respondieron"], x: "Cada punto es una respuesta, y se pone sobre el valor que se respondió." },
    { p: "Si lanzas una moneda 🪙 muchas veces, ¿qué suele pasar?", o: ["Cara y sello salen parecido", "Siempre sale cara", "Siempre sale sello"], x: "Cada lado tiene la misma posibilidad de salir." },
    { p: "En un juego aleatorio, ¿se puede saber antes quién ganará?", o: ["No, depende del azar", "Sí, siempre", "Sí, gana el mayor"], x: "En un juego de azar el resultado no se conoce hasta jugar." }
  ],

  frases: [
    { f: "7 • 8 = ___", o: ["56", "15", "54"] },
    { f: "9 • 6 = ___", o: ["54", "15", "56"] },
    { f: "72 : 9 = ___", o: ["8", "7", "9"] },
    { f: "Una semana tiene ___ días.", o: ["7", "5", "10"] },
    { f: "Una hora tiene ___ minutos.", o: ["60", "100", "24"] },
    { f: "La manecilla larga del reloj se llama ___.", o: ["minutero", "horario", "calendario"] },
    { f: "Media hora son ___ minutos.", o: ["30", "50", "15"] },
    { f: "Un ___ usa símbolos para mostrar datos.", o: ["pictograma", "calendario", "reloj"] },
    { f: "En un gráfico, la ___ dice cuánto vale cada marca.", o: ["escala", "encuesta", "semana"] },
    { f: "Un día tiene ___ horas.", o: ["24", "12", "60"] }
  ]
});

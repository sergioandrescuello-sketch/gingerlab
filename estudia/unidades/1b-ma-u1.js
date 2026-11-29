/* 1° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "1b-ma-u1",
  curso: "1b", asig: "ma", n: 1,
  titulo: "Números hasta 10, sumas y restas",

  conceptos: [
    { t: "CERO", d: "0", e: "⭕" },
    { t: "UNO", d: "1", e: "🍎" },
    { t: "DOS", d: "2", e: "🍎🍎" },
    { t: "TRES", d: "3", e: "🍎🍎🍎" },
    { t: "CUATRO", d: "4", e: "🍎🍎🍎🍎" },
    { t: "CINCO", d: "5", e: "🖐️" },
    { t: "SEIS", d: "6", e: "🖐️🍎" },
    { t: "SIETE", d: "7", e: "🖐️🍎🍎" },
    { t: "OCHO", d: "8", e: "🖐️🍎🍎🍎" },
    { t: "NUEVE", d: "9", e: "🖐️🍎🍎🍎🍎" },
    { t: "DIEZ", d: "10", e: "🖐️🖐️" },
    { t: "SUMA", d: "Juntar o agregar cantidades", e: "➕" },
    { t: "RESTA", d: "Quitar una cantidad", e: "➖" },
    { t: "PRIMERO", d: "El que va al comienzo de la fila", e: "🥇" },
    { t: "MAYOR", d: "El número que tiene más", e: "🐘" },
    { t: "MENOR", d: "El número que tiene menos", e: "🐭" },
    { t: "IGUAL", d: "Tienen la misma cantidad", e: "🟰" }
  ],

  preguntas: [
    { p: "¿Cuántas manzanas hay?  🍎🍎🍎🍎", o: ["4", "3", "5", "6"], x: "Cuenta de una en una: 1, 2, 3, 4." },
    { p: "¿Cuántas estrellas hay?  ⭐⭐⭐⭐⭐⭐⭐", o: ["7", "6", "8", "5"], x: "Hay 7 estrellas." },
    { p: "2 + 3 = ?", o: ["5", "4", "6", "1"], x: "Si juntas 2 y 3, tienes 5." },
    { p: "4 + 4 = ?", o: ["8", "7", "9", "6"], x: "4 y 4 más son 8." },
    { p: "6 + 0 = ?", o: ["6", "0", "7", "5"], x: "Si sumas 0, el número no cambia." },
    { p: "5 + 5 = ?", o: ["10", "9", "8", "11"], x: "Dos manos de 5 dedos son 10 dedos." },
    { p: "7 − 2 = ?", o: ["5", "9", "4", "6"], x: "Si a 7 le quitas 2, quedan 5." },
    { p: "9 − 4 = ?", o: ["5", "6", "4", "3"], x: "Si a 9 le quitas 4, quedan 5." },
    { p: "8 − 8 = ?", o: ["0", "8", "1", "2"], x: "Si quitas todo, no queda nada: 0." },
    { p: "3 − 0 = ?", o: ["3", "0", "2", "4"], x: "Si no quitas nada, quedan los mismos." },
    { p: "¿Cuál es el número mayor?", o: ["9", "6", "4", "7"], x: "El 9 es el que tiene más." },
    { p: "¿Cuál es el número menor?", o: ["2", "5", "8", "6"], x: "El 2 es el que tiene menos." },
    { p: "¿Qué número viene después del 7?", o: ["8", "6", "9", "5"], x: "…6, 7, 8…" },
    { p: "¿Qué número viene antes del 4?", o: ["3", "5", "2", "6"], x: "…2, 3, 4…" },
    { p: "El 10 se forma con 6 y…", o: ["4", "5", "3", "6"], x: "6 + 4 = 10." },
    { p: "El 5 se forma con 2 y…", o: ["3", "2", "4", "1"], x: "2 + 3 = 5." },
    { p: "Hay 6 globos 🎈 y se vuelan 2. ¿Cuántos quedan?", o: ["4", "8", "3", "5"], x: "6 − 2 = 4." },
    { p: "Tengo 3 lápices ✏️ y me regalan 4. ¿Cuántos tengo ahora?", o: ["7", "6", "1", "8"], x: "3 + 4 = 7." },
    { p: "En la fila 🐶 🐱 🐰 🐻, ¿quién está en el tercer lugar?", o: ["🐰", "🐱", "🐻", "🐶"], x: "Primero 🐶, segundo 🐱, tercero 🐰." },
    { p: "¿Cuántos dedos tiene una mano?", o: ["5", "10", "4", "6"], x: "Una mano tiene 5 dedos." }
  ],

  frases: [
    { f: "2 + 2 = ___", o: ["4", "3", "5"] },
    { f: "El número que viene después del 9 es el ___.", o: ["10", "8", "11"] },
    { f: "5 − 5 = ___", o: ["0", "5", "10"] },
    { f: "Si al 7 le sumo 1, obtengo ___.", o: ["8", "6", "9"] },
    { f: "El 8 se forma con 4 y ___.", o: ["4", "3", "5"] },
    { f: "El que llega primero queda en el ___ lugar.", o: ["primer", "último", "quinto"] },
    { f: "Si no tengo nada, tengo ___.", o: ["cero", "uno", "diez"] },
    { f: "Juntar cantidades es una ___.", o: ["suma", "resta", "fila"] },
    { f: "Quitar una cantidad es una ___.", o: ["resta", "suma", "fila"] },
    { f: "El 3 es ___ que el 7.", o: ["menor", "mayor", "igual"] }
  ]
});

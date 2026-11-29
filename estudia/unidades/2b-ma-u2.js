/* 2° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-ma-u2",
  curso: "2b", asig: "ma", n: 2,
  titulo: "Números hasta 100, balanzas y posiciones",

  conceptos: [
    { t: "SESENTA", d: "60", e: "🔟🔟🔟🔟🔟🔟" },
    { t: "SETENTA", d: "70", e: "🔟🔟🔟🔟🔟🔟🔟" },
    { t: "OCHENTA", d: "80", e: "🔟🔟🔟🔟🔟🔟🔟🔟" },
    { t: "NOVENTA", d: "90", e: "🔟🔟🔟🔟🔟🔟🔟🔟🔟" },
    { t: "CIEN", d: "100", e: "💯" },
    { t: "MIL", d: "1000", e: "🏟️" },
    { t: "ESTIMAR", d: "Decir una cantidad aproximada, sin contar todo", e: "🤔" },
    { t: "BALANZA", d: "Muestra si dos cantidades pesan lo mismo o no", e: "⚖️" },
    { t: "IGUALDAD", d: "Dos cantidades que valen lo mismo", e: "🟰" },
    { t: "DESIGUALDAD", d: "Dos cantidades que no valen lo mismo", e: "≠" },
    { t: "ARRIBA", d: "En lo alto, sobre otra cosa", e: "⬆️" },
    { t: "ABAJO", d: "En lo bajo, debajo de otra cosa", e: "⬇️" },
    { t: "DERECHA", d: "Hacia este lado ➡️", e: "👉" },
    { t: "IZQUIERDA", d: "Hacia este lado ⬅️", e: "👈" },
    { t: "ENTRE", d: "En medio de dos cosas", e: "🥪" },
    { t: "DELANTE", d: "Adelante, más cerca del comienzo de la fila", e: "🚶" },
    { t: "DETRÁS", d: "Atrás, tapado por otra cosa", e: "🙈" }
  ],

  preguntas: [
    { p: "¿Cómo se escribe «setenta y cuatro»?", o: ["74", "47", "70", "704"], x: "Setenta (70) y cuatro (4) forman el 74." },
    { p: "¿Qué número es «noventa y nueve»?", o: ["99", "90", "19", "909"], x: "9 decenas y 9 unidades: 99." },
    { p: "¿Qué número viene después del 99?", o: ["100", "90", "98", "1000"], x: "99 + 1 = 100, se lee cien." },
    { p: "Cuenta de 10 en 10: 54, 64, 74, …", o: ["84", "75", "94", "80"], x: "Se suma una decena cada vez: 74 + 10 = 84." },
    { p: "Cuenta de 100 en 100: 200, 300, 400, …", o: ["500", "410", "401", "600"], x: "400 + 100 = 500." },
    { p: "Cuenta de 2 en 2 hacia atrás: 85, 83, 81, …", o: ["79", "80", "77", "82"], x: "Se quita 2 cada vez: 81 − 2 = 79." },
    { p: "¿Qué signo va en  63 ⬜ 36?", o: [">", "<", "="], x: "63 tiene 6 decenas y 36 solo 3. 63 es mayor." },
    { p: "Para comparar 43 y 48 las decenas son iguales. ¿Qué miro después?", o: ["Las unidades", "Los colores", "Nada más"], x: "Si las decenas son iguales, se comparan las unidades: 3 < 8." },
    { p: "¿Qué lista está ordenada de menor a mayor?", o: ["52, 65, 75", "75, 65, 52", "65, 52, 75"], x: "52 es el más chico y 75 el más grande." },
    { p: "¿Cuántas decenas tiene el 80?", o: ["8", "0", "80", "10"], x: "80 son 8 grupos de 10." },
    { p: "6 decenas y 3 unidades son…", o: ["63", "36", "9", "603"], x: "60 + 3 = 63." },
    { p: "46 = 40 + ?", o: ["6", "4", "46", "10"], x: "46 se descompone en 40 y 6." },
    { p: "En el número 58, ¿cuánto vale el 5?", o: ["50", "5", "8", "58"], x: "El 5 está en las decenas, por eso vale 50." },
    { p: "Una balanza ⚖️ tiene 9 cubos en cada platillo. ¿Cómo queda?", o: ["Equilibrada", "Más baja a la izquierda", "Más baja a la derecha"], x: "Si hay lo mismo en los dos lados, la balanza queda pareja." },
    { p: "¿Qué es verdadero?", o: ["12 + 3 = 15", "12 + 3 = 13", "12 + 3 < 14"], x: "12 + 3 es 15." },
    { p: "10 + ? = 16. ¿Qué número falta?", o: ["6", "26", "10", "5"], x: "10 + 6 = 16." },
    { p: "En una fila caben 10 manzanas 🍎. Hay 3 filas llenas. ¿Cuántas estimas que hay?", o: ["30", "10", "100", "13"], x: "3 grupos de 10 son unas 30." },
    { p: "Ana está entre Leo y Ema. ¿Dónde está Ana?", o: ["Al medio", "Al final", "Arriba de ellos"], x: "Entre quiere decir en medio de los dos." },
    { p: "Un pájaro 🐦 vuela sobre la casa 🏠. ¿Dónde está el pájaro?", o: ["Arriba de la casa", "Debajo de la casa", "Dentro de la casa"], x: "Sobre la casa es lo mismo que arriba de ella." },
    { p: "Mira la fila  🐶 🐱 🐰. ¿Quién está a la derecha del 🐱?", o: ["🐰", "🐶", "Nadie"], x: "Mirando la fila, a la derecha ➡️ del 🐱 está el 🐰." }
  ],

  frases: [
    { f: "10 decenas forman el número ___.", o: ["100", "10", "1000"] },
    { f: "El número 85 se lee ochenta y ___.", o: ["cinco", "ocho", "quince"] },
    { f: "Contando de 5 en 5: 62, 67, 72, ___", o: ["77", "73", "82"] },
    { f: "Si los dos platillos tienen lo mismo, la balanza está ___.", o: ["equilibrada", "rota", "vacía"] },
    { f: "73 = 70 + ___", o: ["3", "7", "30"] },
    { f: "El número 47 tiene 4 ___ y 7 unidades.", o: ["decenas", "semanas", "metros"] },
    { f: "Decir una cantidad aproximada es ___.", o: ["estimar", "restar", "medir"] },
    { f: "Lo contrario de arriba es ___.", o: ["abajo", "derecha", "entre"] },
    { f: "Lo contrario de delante es ___.", o: ["detrás", "arriba", "izquierda"] },
    { f: "Después de 900 viene 1000, que se lee ___.", o: ["mil", "cien", "noventa"] }
  ]
});

/* 6° básico · Matemática · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-ma-u2",
  curso: "6b", asig: "ma", n: 2,
  titulo: "Patrones en tablas, expresiones algebraicas y ecuaciones",

  mate: {
    gen: ["s6_valor", "s6_ec_suma", "s6_ec_mult", "s6_secuencia"],
    problemas: [
      { p: "Una figura se arma con 3 palitos y cada figura nueva suma 3 más. ¿Cuántos palitos tiene la figura n.º 8?", r: "24", u: "palitos", x: "La regla es 3 · n. Para n = 8: 3 · 8 = 24." },
      { p: "Pienso un número, le sumo 15 y obtengo 42. ¿Qué número pensé?", r: "27", x: "x + 15 = 42, entonces x = 42 − 15 = 27." },
      { p: "El triple de un número es 36. ¿Cuál es el número?", r: "12", x: "3x = 36, entonces x = 36 : 3 = 12." },
      { p: "Una entrada al cine cuesta $3.500, así que n entradas cuestan 3 500 · n. ¿Cuánto pagan 4 personas?", r: "14000", u: "pesos", x: "3 500 · 4 = 14 000." },
      { p: "Martina tiene n láminas y le regalan 9. Ahora tiene 31. ¿Cuántas tenía?", r: "22", u: "láminas", x: "n + 9 = 31, entonces n = 31 − 9 = 22." },
      { p: "La regla de una secuencia es 5n − 2. ¿Cuál es el término n.º 6?", r: "28", x: "5 · 6 − 2 = 30 − 2 = 28." },
      { p: "Un número dividido por 4 da 9. ¿Cuál es el número?", r: "36", x: "x : 4 = 9, entonces x = 9 · 4 = 36." },
      { p: "En una balanza, 4 cajas iguales pesan lo mismo que 20 kg. ¿Cuánto pesa cada caja?", r: "5", u: "kg", x: "4x = 20, entonces x = 20 : 4 = 5." }
    ]
  },

  conceptos: [
    { t: "PATRÓN", d: "Regla que se repite y permite continuar una secuencia", e: "🔁" },
    { t: "SECUENCIA", d: "Lista ordenada de números o figuras que sigue una regla", e: "🔢" },
    { t: "TÉRMINO", d: "Cada uno de los elementos de una secuencia", e: "🧷" },
    { t: "TABLA", d: "Organiza en filas y columnas los valores que se relacionan", e: "📋" },
    { t: "VARIABLE", d: "Letra que representa un número que puede cambiar", e: "🔤" },
    { t: "INCÓGNITA", d: "Valor desconocido que se busca en una ecuación", e: "❓" },
    { t: "EXPRESIÓN ALGEBRAICA", d: "Combina números y letras con operaciones, como 3n + 2", e: "🧮" },
    { t: "EXPRESIÓN NUMÉRICA", d: "Tiene solo números y operaciones, como 4 + 5 · 2", e: "➗" },
    { t: "VALORIZAR", d: "Reemplazar la letra por un número y calcular el resultado", e: "🎯" },
    { t: "ECUACIÓN", d: "Igualdad con un valor desconocido", e: "🟰" },
    { t: "IGUALDAD", d: "Dos expresiones que tienen el mismo valor", e: "⚖️" },
    { t: "BALANZA", d: "Modelo que muestra una ecuación como dos platillos equilibrados", e: "🏋️" },
    { t: "SOLUCIÓN", d: "Número que hace verdadera una ecuación", e: "✅" },
    { t: "DOBLE", d: "Se escribe 2 · x o 2x", e: "✌️" },
    { t: "TRIPLE", d: "Se escribe 3 · x o 3x", e: "🥉" },
    { t: "MITAD", d: "Se escribe x : 2 o x/2", e: "🌓" },
    { t: "SUCESOR", d: "Número que viene justo después: se escribe n + 1", e: "⏭️" },
    { t: "ANTECESOR", d: "Número que viene justo antes: se escribe n − 1", e: "⏮️" }
  ],

  preguntas: [
    { p: "¿Qué número sigue en la secuencia 5, 9, 13, 17, …?", o: ["21", "20", "19", "25"], x: "La secuencia aumenta de 4 en 4: 17 + 4 = 21." },
    { p: "¿Qué número sigue en la secuencia 3, 6, 12, 24, …?", o: ["48", "30", "36", "27"], x: "Cada número es el doble del anterior: 24 · 2 = 48." },
    { p: "En una tabla, si la posición es 1, 2, 3, 4 y el valor es 3, 6, 9, 12, ¿cuál es la regla?", o: ["Multiplicar la posición por 3", "Sumar 2 a la posición", "Multiplicar la posición por 2", "Restar 3 a la posición"], x: "1 · 3 = 3, 2 · 3 = 6, 3 · 3 = 9… el valor es el triple de la posición." },
    { p: "Si la regla es 2n + 1, ¿cuál es el término de la posición 5?", o: ["11", "10", "7", "13"], x: "2 · 5 + 1 = 10 + 1 = 11." },
    { p: "¿Cómo se escribe «el triple de un número»?", o: ["3x", "x + 3", "x : 3", "x − 3"], x: "Triple significa multiplicar por 3: 3 · x = 3x." },
    { p: "¿Cómo se escribe «un número aumentado en 7»?", o: ["x + 7", "7x", "x − 7", "x : 7"], x: "Aumentar en 7 es sumar 7." },
    { p: "¿Cómo se escribe «la mitad de un número disminuida en 2»?", o: ["x : 2 − 2", "2x − 2", "x − 2 : 2", "2 − x"], x: "Primero la mitad (x : 2) y después se le restan 2." },
    { p: "¿Cuál de estas es una expresión algebraica?", o: ["4a + 1", "4 + 1", "4 · 5 − 1", "12 : 3"], x: "Tiene una letra (a) además de números y operaciones." },
    { p: "Si n = 4, ¿cuánto vale 5n − 3?", o: ["17", "23", "2", "51"], x: "5 · 4 = 20 y 20 − 3 = 17." },
    { p: "Si a = 6, ¿cuánto vale a : 2 + 4?", o: ["7", "5", "10", "1"], x: "6 : 2 = 3 y 3 + 4 = 7." },
    { p: "Cada entrada al cine 🎬 cuesta $3 000. ¿Qué expresión indica cuánto pagan n personas?", o: ["3 000 · n", "3 000 + n", "n − 3 000", "3 000 : n"], x: "Se multiplica el precio por la cantidad de personas." },
    { p: "¿Cuál es la solución de x + 8 = 15?", o: ["7", "23", "8", "15"], x: "x = 15 − 8 = 7. Comprobación: 7 + 8 = 15." },
    { p: "¿Cuál es la solución de x − 5 = 12?", o: ["17", "7", "60", "12"], x: "x = 12 + 5 = 17. Comprobación: 17 − 5 = 12." },
    { p: "¿Cuál es la solución de 4x = 28?", o: ["7", "24", "32", "112"], x: "x = 28 : 4 = 7. Comprobación: 4 · 7 = 28." },
    { p: "¿Cuál es la solución de 2x + 3 = 11?", o: ["4", "7", "5", "8"], x: "2x = 11 − 3 = 8, entonces x = 8 : 2 = 4." },
    { p: "En una balanza equilibrada hay una caja y 3 kg en un lado, y 10 kg en el otro. ¿Cuánto pesa la caja?", o: ["7 kg", "13 kg", "3 kg", "10 kg"], x: "La ecuación es x + 3 = 10, así que x = 7." },
    { p: "Si quito lo mismo de ambos platillos de una balanza equilibrada, ¿qué pasa?", o: ["Sigue equilibrada", "Se inclina a la izquierda", "Se inclina a la derecha", "Se rompe"], x: "Si se hace lo mismo a ambos lados, la igualdad se mantiene." },
    { p: "Pienso un número, le sumo 9 y obtengo 20. ¿Qué ecuación lo representa?", o: ["x + 9 = 20", "9x = 20", "x − 9 = 20", "x + 20 = 9"], x: "El número desconocido (x) más 9 da 20." },
    { p: "¿Cómo se comprueba que x = 6 es solución de 3x = 18?", o: ["Reemplazando: 3 · 6 = 18", "Sumando 3 + 6", "Restando 18 − 3", "No se puede comprobar"], x: "Al reemplazar x por 6, la igualdad se cumple." }
  ],

  frases: [
    { f: "En la secuencia 2, 4, 6, 8, el patrón es sumar ___.", o: ["2", "4", "1"] },
    { f: "La letra que representa un valor desconocido en una ecuación se llama ___.", o: ["incógnita", "igualdad", "tabla"] },
    { f: "«El doble de x» se escribe ___.", o: ["2x", "x + 2", "x : 2"] },
    { f: "El sucesor de n se escribe ___.", o: ["n + 1", "n − 1", "2n"] },
    { f: "Si b = 3, entonces 4b vale ___.", o: ["12", "7", "43"] },
    { f: "Una ecuación es una ___ con un valor desconocido.", o: ["igualdad", "secuencia", "fracción"] },
    { f: "La solución de x + 4 = 10 es x = ___.", o: ["6", "14", "4"] },
    { f: "La solución de 5x = 35 es x = ___.", o: ["7", "30", "40"] },
    { f: "Para resolver x − 3 = 9, se ___ 3 a ambos lados.", o: ["suma", "resta", "multiplica"] },
    { f: "Reemplazar la letra por un número y calcular es ___ la expresión.", o: ["valorizar", "simplificar", "ordenar"] }
  ]
});

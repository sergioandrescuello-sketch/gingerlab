/* 4° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-ma-u3",
  curso: "4b", asig: "ma", n: 3,
  titulo: "Fracciones y números decimales",

  mate: {
    gen: ["b4_fsuma", "b4_fresta", "b4_fequiv", "b4_dec", "b4_dsuma", "b4_fde"],
    problemas: [
      { p: "Una pizza tiene 8 trozos iguales. Ana come 3 y Luis 2. ¿Qué fracción de la pizza comieron?", r: "5/8", x: "3/8 + 2/8 = 5/8." },
      { p: "Una cinta se divide en 10 partes iguales y se usan 7. ¿Qué fracción de la cinta queda?", r: "3/10", x: "10/10 − 7/10 = 3/10." },
      { p: "De 24 globos, 1/4 son rojos. ¿Cuántos globos rojos hay?", r: "6", u: "globos", x: "24 : 4 = 6." },
      { p: "Un vaso tiene 0,5 litros de jugo y se le agregan 0,3 litros. ¿Cuántos litros tiene ahora?", r: "0,8", u: "litros", x: "5 décimos + 3 décimos = 8 décimos: 0,8." },
      { p: "Una botella tiene 1,75 litros y se toman 0,5 litros. ¿Cuántos litros quedan?", r: "1,25", u: "litros", x: "1,75 − 0,50 = 1,25." },
      { p: "Completa: 1/2 = ?/10. ¿Qué número va arriba?", r: "5", x: "De 2 a 10 se multiplica por 5: 1 • 5 = 5." },
      { p: "Escribe 35/100 como número decimal.", r: "0,35", x: "35 centésimos se escriben 0,35." },
      { p: "Un chocolate tiene 12 cuadritos. Te comes 2/3. ¿Cuántos cuadritos comiste?", r: "8", u: "cuadritos", x: "12 : 3 = 4, y 2 • 4 = 8." }
    ]
  },

  conceptos: [
    { t: "FRACCIÓN", d: "Parte de un entero dividido en partes iguales", e: "🍕" },
    { t: "NUMERADOR", d: "Número de arriba: cuántas partes se toman", e: "⬆️" },
    { t: "DENOMINADOR", d: "Número de abajo: en cuántas partes iguales se dividió el entero", e: "⬇️" },
    { t: "FRACCIÓN UNITARIA", d: "Fracción con numerador 1, como 1/5", e: "1️⃣" },
    { t: "FRACCIÓN PROPIA", d: "Su numerador es menor que el denominador; vale menos que 1", e: "🍰" },
    { t: "FRACCIÓN IMPROPIA", d: "Su numerador es mayor que el denominador; vale más que 1", e: "🍕🍕" },
    { t: "NÚMERO MIXTO", d: "Un número natural junto a una fracción propia, como 2 1/3", e: "🥧" },
    { t: "ENTERO", d: "El todo que se divide en partes iguales", e: "⭕" },
    { t: "MITAD", d: "1/2: una de dos partes iguales", e: "🌓" },
    { t: "TERCIO", d: "1/3: una de tres partes iguales", e: "🔺" },
    { t: "CUARTO", d: "1/4: una de cuatro partes iguales", e: "🍀" },
    { t: "DÉCIMO", d: "1/10, que se escribe 0,1", e: "🔟" },
    { t: "CENTÉSIMO", d: "1/100, que se escribe 0,01", e: "💯" },
    { t: "DECIMAL", d: "Número que usa una coma para mostrar partes de un entero", e: "🔢" },
    { t: "COMA", d: "Signo que separa los enteros de las partes decimales", e: "✒️" },
    { t: "RECTA NUMÉRICA", d: "Línea donde se ubican fracciones y decimales en orden", e: "📏" },
    { t: "TIRAS FRACCIONARIAS", d: "Material de tiras para comparar fracciones", e: "🎏" }
  ],

  preguntas: [
    { p: "¿Cuál es una fracción unitaria?", o: ["1/6", "2/6", "6/1", "5/6"], x: "Las fracciones unitarias tienen numerador 1." },
    { p: "¿Qué fracción es la mayor?", o: ["1/3", "1/5", "1/8", "1/10"], x: "Si el numerador es 1, mientras menos partes tenga el entero, más grande es cada parte." },
    { p: "¿Cuál es menor: 3/4 o 3/8?", o: ["3/8", "3/4", "Son iguales"], x: "Las dos toman 3 partes, pero los octavos son más pequeños que los cuartos." },
    { p: "¿Cuál es una fracción impropia?", o: ["7/4", "3/4", "1/4", "4/7"], x: "En 7/4 el numerador es mayor que el denominador: vale más que 1 entero." },
    { p: "¿Cuál es una fracción propia?", o: ["2/5", "5/2", "6/5", "9/4"], x: "En 2/5 el numerador es menor que el denominador: vale menos que 1." },
    { p: "7/4 escrito como número mixto es…", o: ["1 3/4", "3 1/4", "1 4/7", "7 1/4"], x: "4/4 forman 1 entero y sobran 3/4: 1 3/4." },
    { p: "2 1/3 escrito como fracción impropia es…", o: ["7/3", "6/3", "5/3", "3/7"], x: "2 enteros son 6/3, más 1/3, dan 7/3." },
    { p: "Una recta va de 0 a 1 y está dividida en 5 partes iguales. ¿Qué fracción marca la segunda raya?", o: ["2/5", "1/5", "5/2", "2/10"], x: "Cada parte es 1/5; dos partes son 2/5." },
    { p: "2/7 + 3/7 = ?", o: ["5/7", "5/14", "6/7", "1/7"], x: "Con igual denominador se suman solo los numeradores: 2 + 3 = 5." },
    { p: "5/8 − 2/8 = ?", o: ["3/8", "7/8", "3/16", "3/0"], x: "Con igual denominador se restan los numeradores: 5 − 2 = 3." },
    { p: "Una pizza 🍕 tiene 8 trozos iguales. Tú comes 3 y tu hermana 2. ¿Qué fracción comieron?", o: ["5/8", "3/8", "5/16", "1/8"], x: "3/8 + 2/8 = 5/8." },
    { p: "3/10 escrito como número decimal es…", o: ["0,3", "3,0", "0,03", "3,10"], x: "3 décimos se escriben 0,3." },
    { p: "45/100 escrito como número decimal es…", o: ["0,45", "4,5", "0,045", "45,0"], x: "45 centésimos se escriben 0,45: dos cifras después de la coma." },
    { p: "¿Cómo se lee 0,07?", o: ["Siete centésimos", "Siete décimos", "Siete enteros", "Setenta"], x: "El 7 está en la segunda cifra después de la coma: los centésimos." },
    { p: "¿Cuántos décimos forman 1 entero?", o: ["10", "100", "1", "5"], x: "10 décimos = 10/10 = 1." },
    { p: "¿Qué número es mayor?", o: ["0,8", "0,75", "0,08"], x: "0,8 es igual a 0,80, que es más que 0,75." },
    { p: "0,4 + 0,3 = ?", o: ["0,7", "0,07", "7", "0,12"], x: "4 décimos más 3 décimos son 7 décimos." },
    { p: "2,5 + 1,25 = ?", o: ["3,75", "3,30", "3,7", "4,75"], x: "Se ordenan las comas una bajo la otra: 2,50 + 1,25 = 3,75." },
    { p: "3,5 − 1,25 = ?", o: ["2,25", "2,35", "1,25", "2,3"], x: "3,50 − 1,25 = 2,25." },
    { p: "Una botella 🧃 tiene 1,5 litros de jugo y tomas 0,5 litros. ¿Cuánto queda?", o: ["1 litro", "2 litros", "0,5 litros", "1,25 litros"], x: "1,5 − 0,5 = 1." }
  ],

  frases: [
    { f: "En 3/8, el 8 es el ___.", o: ["denominador", "numerador", "entero"] },
    { f: "Una de dos partes iguales es una ___.", o: ["mitad", "décima", "centena"] },
    { f: "5/3 es una fracción ___.", o: ["impropia", "propia", "unitaria"] },
    { f: "1/4 es ___ que 1/2.", o: ["menor", "mayor", "igual"] },
    { f: "4/9 + 3/9 = ___", o: ["7/9", "7/18", "1/9"] },
    { f: "La fracción 1/10 se escribe ___ como decimal.", o: ["0,1", "1,0", "0,01"] },
    { f: "0,01 es un ___.", o: ["centésimo", "décimo", "entero"] },
    { f: "10 décimos forman 1 ___.", o: ["entero", "centésimo", "cuarto"] },
    { f: "En 4,6 el número 4 indica los ___.", o: ["enteros", "décimos", "centésimos"] },
    { f: "1,3 + 2,4 = ___", o: ["3,7", "3,4", "4,7"] }
  ]
});

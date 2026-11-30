/* 5° básico · Matemática · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-ma-u3",
  curso: "5b", asig: "ma", n: 3,
  titulo: "Fracciones, números decimales y álgebra",

  mate: {
    gen: ["g5_frac_igual", "g5_frac_suma", "g5_frac_equiv", "g5_impropia", "g5_frac_dec", "g5_dec_op", "g5_ec", "g5_expr"],
    problemas: [
      { p: "Lucas comió 2/8 de una torta y Sofía 3/8. ¿Qué fracción de la torta comieron?", r: "5/8", x: "2/8 + 3/8 = 5/8." },
      { p: "De una pizza quedaban 3/4. Martina comió 1/4. ¿Qué fracción queda ahora?", r: "1/2", x: "3/4 − 1/4 = 2/4, que es lo mismo que 1/2." },
      { p: "Una botella tiene 1,5 litros de jugo y otra 0,75 litros. ¿Cuántos litros hay en total?", r: "2,25", u: "litros", x: "1,50 + 0,75 = 2,25 litros." },
      { p: "Un saltador llegó a 3,45 m y otro a 2,9 m. ¿Cuántos metros más saltó el primero?", r: "0,55", u: "m", x: "3,45 − 2,90 = 0,55 m." },
      { p: "Tenía algunas fichas y gané 14. Ahora tengo 50. ¿Cuántas tenía?", r: "36", u: "fichas", x: "x + 14 = 50, entonces x = 50 − 14 = 36." },
      { p: "Gasté $350 y me quedaron $480. ¿Cuánto dinero tenía?", r: "830", u: "pesos", x: "x − 350 = 480, entonces x = 480 + 350 = 830." },
      { p: "Un queque se cortó en 10 trozos iguales y se comieron 7. ¿Qué parte se comieron, escrita como número decimal?", r: "0,7", x: "7/10 = 0,7." },
      { p: "Cada entrada cuesta $3.000. Van 4 personas y además pagan $2.000 de estacionamiento. ¿Cuánto pagan en total?", r: "14000", u: "pesos", x: "3 000 • 4 + 2 000 = 12 000 + 2 000 = 14 000." }
    ]
  },

  conceptos: [
    { t: "NUMERADOR", d: "Número de arriba: cuántas partes se toman", e: "⬆️" },
    { t: "DENOMINADOR", d: "Número de abajo: en cuántas partes iguales se divide el entero", e: "⬇️" },
    { t: "FRACCIÓN PROPIA", d: "Su numerador es menor que el denominador; vale menos que 1", e: "🍰" },
    { t: "FRACCIÓN IMPROPIA", d: "Su numerador es mayor que el denominador; vale más que 1", e: "🍕" },
    { t: "NÚMERO MIXTO", d: "Un número natural junto a una fracción, como 2 3/4", e: "🥧" },
    { t: "EQUIVALENTES", d: "Fracciones que valen lo mismo, como 1/2 y 2/4", e: "🟰" },
    { t: "AMPLIFICAR", d: "Multiplicar numerador y denominador por el mismo número", e: "🔍" },
    { t: "SIMPLIFICAR", d: "Dividir numerador y denominador por el mismo número", e: "✂️" },
    { t: "DÉCIMO", d: "1/10, que se escribe 0,1", e: "🔟" },
    { t: "CENTÉSIMO", d: "1/100, que se escribe 0,01", e: "💯" },
    { t: "MILÉSIMO", d: "1/1 000, que se escribe 0,001", e: "🔬" },
    { t: "COMA", d: "Signo que separa la parte entera de la parte decimal", e: "✒️" },
    { t: "VARIABLE", d: "Letra que representa un valor desconocido", e: "🔤" },
    { t: "EXPRESIÓN ALGEBRAICA", d: "Expresión con números, letras y operaciones, como 3a + 2", e: "🧮" },
    { t: "REDUCIR", d: "Juntar términos con la misma letra: a + 2a = 3a", e: "🧲" },
    { t: "ECUACIÓN", d: "Igualdad que tiene un valor desconocido", e: "⚖️" },
    { t: "INECUACIÓN", d: "Desigualdad con un valor desconocido; usa < o >", e: "🐊" },
    { t: "SOLUCIÓN", d: "Valor que hace verdadera una ecuación", e: "✅" }
  ],

  preguntas: [
    { p: "¿Qué fracción es equivalente a 2/3?", o: ["4/6", "3/2", "2/6", "4/9"], x: "Si multiplico arriba y abajo por 2: 2/3 = 4/6." },
    { p: "¿Cómo queda 6/8 simplificada?", o: ["3/4", "2/3", "6/4", "1/2"], x: "Divido el numerador y el denominador por 2: 6 : 2 = 3 y 8 : 2 = 4." },
    { p: "¿Cuál es mayor: 3/5 o 2/3?", o: ["2/3", "3/5", "Son iguales"], x: "Las paso a quinceavos: 3/5 = 9/15 y 2/3 = 10/15. Gana 2/3." },
    { p: "11/4 escrito como número mixto es…", o: ["2 3/4", "3 2/4", "2 1/4", "4 1/11"], x: "8/4 forman 2 enteros y sobran 3/4: 2 3/4." },
    { p: "3 2/5 escrito como fracción impropia es…", o: ["17/5", "6/5", "15/5", "32/5"], x: "3 enteros son 15/5. 15/5 + 2/5 = 17/5." },
    { p: "1/2 + 1/4 = ?", o: ["3/4", "2/6", "2/4", "1/6"], x: "1/2 es lo mismo que 2/4. 2/4 + 1/4 = 3/4." },
    { p: "5/6 − 1/3 = ?", o: ["1/2", "4/3", "4/6", "1/3"], x: "1/3 = 2/6. 5/6 − 2/6 = 3/6, que simplificado es 1/2." },
    { p: "Juan pintó 2/5 de un muro 🖌️ y Ana pintó 1/5. ¿Qué fracción del muro falta pintar?", o: ["2/5", "3/5", "1/5", "3/10"], x: "Entre los dos pintaron 3/5. El muro completo es 5/5: 5/5 − 3/5 = 2/5." },
    { p: "¿Cómo se escribe 7/10 como número decimal?", o: ["0,7", "0,07", "7,10", "7,0"], x: "7 décimos se escriben 0,7." },
    { p: "¿Qué número son 3 centésimos?", o: ["0,03", "0,3", "3,00", "0,003"], x: "Los centésimos van en el segundo lugar después de la coma: 0,03." },
    { p: "En 4,256, ¿en qué lugar está el 5?", o: ["Centésimos", "Décimos", "Milésimos", "Unidades"], x: "Después de la coma: 2 décimos, 5 centésimos y 6 milésimos." },
    { p: "¿Cuál es el número mayor?", o: ["0,8", "0,75", "0,079", "0,08"], x: "Comparo los décimos: 0,8 tiene 8 décimos, más que los demás." },
    { p: "Redondea 3,46 a la décima más cercana.", o: ["3,5", "3,4", "3", "4"], x: "Miro los centésimos: 6 es 5 o más, así que 3,4 sube a 3,5." },
    { p: "2,5 + 1,75 = ?", o: ["4,25", "3,25", "4,30", "1,00"], x: "Alineo las comas: 2,50 + 1,75 = 4,25." },
    { p: "7 − 2,35 = ?", o: ["4,65", "5,65", "4,35", "5,35"], x: "Escribo 7 como 7,00: 7,00 − 2,35 = 4,65." },
    { p: "1/4 escrito como número decimal es…", o: ["0,25", "0,4", "1,4", "0,14"], x: "1/4 = 25/100 = 0,25." },
    { p: "El triple de un número n se escribe…", o: ["3n", "n + 3", "n − 3", "n : 3"], x: "Triple es multiplicar por 3: 3 • n = 3n." },
    { p: "Reduce 4b + 3b − b", o: ["6b", "8b", "7b", "6"], x: "4b + 3b = 7b, y 7b − b = 6b." },
    { p: "Resuelve la ecuación x − 8 = 15", o: ["23", "7", "120", "15"], x: "¿Qué número menos 8 da 15? 15 + 8 = 23." },
    { p: "¿Cuál de estos números cumple la inecuación 3 + x < 7?", o: ["2", "4", "5", "9"], x: "3 + 2 = 5, que es menor que 7. Con 4 se obtiene 7, que no es menor que 7." }
  ],

  frases: [
    { f: "En la fracción 3/8, el 8 es el ___.", o: ["denominador", "numerador", "entero"] },
    { f: "1/2 y 3/6 son fracciones ___.", o: ["equivalentes", "impropias", "unitarias"] },
    { f: "Si el numerador es mayor que el denominador, la fracción es ___.", o: ["impropia", "propia", "unitaria"] },
    { f: "Para sumar fracciones con distinto denominador, primero se buscan fracciones ___.", o: ["equivalentes", "impropias", "mixtas"] },
    { f: "0,1 se lee un ___.", o: ["décimo", "centésimo", "milésimo"] },
    { f: "0,001 se lee un ___.", o: ["milésimo", "centésimo", "décimo"] },
    { f: "5/10 = ___", o: ["0,5", "0,05", "5,10"] },
    { f: "a + a + a se reduce a ___.", o: ["3a", "a + 3", "3"] },
    { f: "En la ecuación x + 4 = 10, la solución es x = ___.", o: ["6", "14", "40"] },
    { f: "Una ___ usa el signo < o el signo >.", o: ["inecuación", "ecuación", "fracción"] }
  ]
});

/* 8° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-ma-u1",
  curso: "8b", asig: "ma", n: 1,
  titulo: "Enteros, racionales, potencias, raíz cuadrada y variaciones porcentuales",

  mate: {
    gen: ["ent_mult", "ent_div", "ent_comb", "frac_suma", "frac_mult", "frac_div", "pot_mult", "pot_div", "pot_pot", "pot_val", "raiz", "porc", "porc_var"],
    problemas: [
      { p: "En la mañana la temperatura era −4 °C y al mediodía subió 11 °C. ¿Qué temperatura hubo al mediodía?", r: "7", u: "°C", x: "−4 + 11 = 7." },
      { p: "Un submarino está a −120 m. Sube 3 veces 25 m. ¿A qué altura queda?", r: "−45", u: "m", x: "Sube 3 · 25 = 75 m, y −120 + 75 = −45." },
      { p: "Ana comió 1/4 de una pizza y Beto 3/8. ¿Qué fracción de la pizza comieron entre los dos?", r: "5/8", x: "1/4 = 2/8, y 2/8 + 3/8 = 5/8." },
      { p: "Con 3/4 kg de harina se hacen 6 queques iguales. ¿Cuántos kg de harina lleva cada queque?", r: "1/8", u: "kg", x: "3/4 : 6 = 3/24 = 1/8." },
      { p: "Un terreno cuadrado tiene 144 m² de área. ¿Cuánto mide su lado?", r: "12", u: "m", x: "El lado es √144 = 12, porque 12 · 12 = 144." },
      { p: "Una bacteria se divide en 2 cada hora. Si hay 1 bacteria, ¿cuántas hay después de 6 horas?", r: "64", x: "2⁶ = 2 · 2 · 2 · 2 · 2 · 2 = 64." },
      { p: "Unas zapatillas cuestan $40.000 y tienen 25 % de descuento. ¿Cuánto se paga?", r: "30000", u: "pesos", x: "Se paga el 75 %: 40 000 · 0,75 = 30 000." },
      { p: "Un producto vale $5.000 sin IVA. ¿Cuánto vale con el 19 % de IVA?", r: "5950", u: "pesos", x: "5 000 · 1,19 = 5 950." }
    ]
  },

  conceptos: [
    { t: "ENTEROS", d: "Conjunto ℤ: los naturales, sus opuestos negativos y el cero", e: "ℤ" },
    { t: "RACIONALES", d: "Conjunto ℚ: números que se pueden escribir como fracción a/b, con b distinto de 0", e: "ℚ" },
    { t: "SIGNOS", d: "Regla que dice que − por − da +, y − por + da −", e: "±" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "✖️" },
    { t: "COCIENTE", d: "Resultado de una división", e: "➗" },
    { t: "INVERSO", d: "Número que multiplicado por otro da 1; el de 4/7 es 7/4", e: "🔄" },
    { t: "PERIÓDICO", d: "Decimal cuyas cifras se repiten sin fin, como 0,333…", e: "🔁" },
    { t: "POTENCIA", d: "Multiplicación abreviada de un número por sí mismo varias veces", e: "⚡" },
    { t: "BASE", d: "En una potencia, el número que se multiplica por sí mismo", e: "🧱" },
    { t: "EXPONENTE", d: "En una potencia, indica cuántas veces se repite la base", e: "🔝" },
    { t: "CUADRADO", d: "Potencia de exponente 2, como 5² = 25", e: "🟥" },
    { t: "RAÍZ", d: "La cuadrada de b es el número positivo que al cuadrado da b", e: "√" },
    { t: "PERFECTO", d: "Se le dice así a un cuadrado como 49, cuya raíz cuadrada es un número natural", e: "💎" },
    { t: "PORCENTAJE", d: "Cantidad de partes que se toman de un total de 100", e: "💯" },
    { t: "IVA", d: "Impuesto que en Chile se suma al precio de lo que compramos (19 %)", e: "🧾" },
    { t: "INTERÉS", d: "Dinero extra que se gana al ahorrar o se paga al pedir un préstamo", e: "🏦" },
    { t: "DESCUENTO", d: "Disminución porcentual de un precio", e: "🏷️" },
    { t: "AUMENTO", d: "Variación porcentual que hace crecer un valor inicial", e: "📈" }
  ],

  preguntas: [
    { p: "¿Cuánto es (−6) · (−4)?", o: ["24", "−24", "−10", "10"], x: "Menos por menos da más: 6 · 4 = 24." },
    { p: "¿Cuánto es 7 · (−8)?", o: ["−56", "56", "−15", "1"], x: "Más por menos da menos: 7 · 8 = 56, con signo −." },
    { p: "¿Cuánto es (−45) : 9?", o: ["−5", "5", "−36", "−54"], x: "Menos dividido por más da menos: 45 : 9 = 5, con signo −." },
    { p: "¿Cuánto es (−72) : (−8)?", o: ["9", "−9", "−64", "64"], x: "Menos dividido por menos da más: 72 : 8 = 9." },
    { p: "¿Qué signo tiene (−2) · (−3) · (−5)?", o: ["Negativo", "Positivo", "Ninguno, da 0", "Depende del orden"], x: "Hay tres factores negativos (cantidad impar), así que el producto es negativo: −30." },
    { p: "Un buzo 🤿 baja 3 metros cada minuto. ¿A qué altura está después de 5 minutos, si partió en 0?", o: ["−15 m", "15 m", "−8 m", "−2 m"], x: "Bajar se representa con negativo: 5 · (−3) = −15." },
    { p: "¿Cuál de estos números NO es racional?", o: ["√2", "0,25", "−3", "5/8"], x: "√2 no se puede escribir como fracción de enteros. Los otros sí: 0,25 = 1/4 y −3 = −3/1." },
    { p: "¿Qué fracción es igual a 0,75?", o: ["3/4", "7/5", "3/5", "75/10"], x: "0,75 = 75/100, y al simplificar por 25 queda 3/4." },
    { p: "¿Cuánto es 1/2 + 2/3?", o: ["7/6", "3/5", "3/6", "2/6"], x: "Con denominador común 6: 3/6 + 4/6 = 7/6." },
    { p: "¿Cuánto es (−2/5) · (3/4)?", o: ["−3/10", "3/10", "−5/9", "−8/15"], x: "Se multiplican numeradores y denominadores: −6/20, que simplificado es −3/10." },
    { p: "¿Cuánto es (2/3) : (4/9)?", o: ["3/2", "8/27", "2/3", "6/12"], x: "Se multiplica por el inverso: 2/3 · 9/4 = 18/12 = 3/2." },
    { p: "¿Cuánto es 2³ · 2⁴?", o: ["2⁷", "2¹²", "4⁷", "4¹²"], x: "Potencias de igual base que se multiplican: se conserva la base y se suman los exponentes." },
    { p: "¿Cuánto es 5⁶ : 5²?", o: ["5⁴", "5³", "5⁸", "1⁴"], x: "Potencias de igual base que se dividen: se restan los exponentes, 6 − 2 = 4." },
    { p: "¿A qué es igual 3² · 4²?", o: ["12²", "7²", "12⁴", "7⁴"], x: "Potencias de igual exponente: se multiplican las bases y se conserva el exponente, (3 · 4)² = 12²." },
    { p: "¿Cuánto es (2/3)²?", o: ["4/9", "4/6", "2/9", "4/3"], x: "Se elevan el numerador y el denominador: 2² = 4 y 3² = 9." },
    { p: "¿Cuánto es √81?", o: ["9", "8", "40,5", "18"], x: "9 · 9 = 81, por eso la raíz cuadrada de 81 es 9." },
    { p: "¿Entre qué números naturales está √30?", o: ["Entre 5 y 6", "Entre 4 y 5", "Entre 6 y 7", "Entre 15 y 16"], x: "5² = 25 y 6² = 36, y 30 está entre 25 y 36." },
    { p: "Un terreno cuadrado tiene 64 m² de área. ¿Cuánto mide su lado?", o: ["8 m", "16 m", "32 m", "4 m"], x: "El lado es la raíz cuadrada del área: √64 = 8." },
    { p: "Una polera cuesta $10 000 sin IVA. Con el 19 % de IVA, ¿cuánto cuesta?", o: ["$11 900", "$10 019", "$1 900", "$12 900"], x: "El 19 % de 10 000 es 1 900, y 10 000 + 1 900 = 11 900." },
    { p: "Un precio de $20 000 sube un 10 % y luego baja un 10 %. ¿Cuánto queda?", o: ["$19 800", "$20 000", "$22 000", "$18 000"], x: "Sube a 22 000; el 10 % de 22 000 es 2 200, y 22 000 − 2 200 = 19 800." }
  ],

  frases: [
    { f: "Al multiplicar dos números negativos, el resultado es ___.", o: ["positivo", "negativo", "cero"] },
    { f: "Para dividir fracciones se multiplica por el ___ de la segunda.", o: ["inverso", "opuesto", "cuadrado"] },
    { f: "Todo número entero también es un número ___.", o: ["racional", "periódico", "decimal finito"] },
    { f: "Al multiplicar potencias de igual base, los exponentes se ___.", o: ["suman", "restan", "multiplican"] },
    { f: "Al dividir potencias de igual base, los exponentes se ___.", o: ["restan", "suman", "dividen"] },
    { f: "En la potencia 7³, el número 7 es la ___.", o: ["base", "raíz", "potencia"] },
    { f: "La raíz cuadrada de 100 es ___.", o: ["10", "50", "1 000"] },
    { f: "El número 0,333… es un decimal ___.", o: ["periódico", "finito", "entero"] },
    { f: "Para agregar el 19 % de IVA, se multiplica el precio por ___.", o: ["1,19", "0,19", "19"] },
    { f: "Un descuento del 30 % significa pagar el ___ % del precio.", o: ["70", "30", "130"] }
  ]
});

/* 5° básico · Matemática · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-ma-u1",
  curso: "5b", asig: "ma", n: 1,
  titulo: "Grandes números, operaciones y patrones",

  mate: {
    gen: ["g5_mult", "g5_div", "g5_resto", "g5_ceros", "g5_orden", "g5_valor", "g5_redondeo", "g5_patron"],
    problemas: [
      { p: "Un estadio tiene 48 filas con 125 asientos cada una. ¿Cuántos asientos tiene en total?", r: "6000", u: "asientos", x: "48 • 125 = 6 000." },
      { p: "Una ciudad tenía 2 350 000 habitantes y llegaron 145 000 más. ¿Cuántos habitantes tiene ahora?", r: "2495000", u: "habitantes", x: "2 350 000 + 145 000 = 2 495 000." },
      { p: "Se reparten 936 láminas en partes iguales entre 4 amigos. ¿Cuántas recibe cada uno?", r: "234", u: "láminas", x: "936 : 4 = 234." },
      { p: "Una caja trae 24 lápices. ¿Cuántos lápices hay en 35 cajas?", r: "840", u: "lápices", x: "24 • 35 = 840." },
      { p: "Hay 75 estudiantes y en cada bus caben 8. ¿Cuántos buses se llenan completos?", r: "9", u: "buses", x: "75 : 8 = 9 y sobran 3 estudiantes, así que se llenan 9 buses." },
      { p: "Una bicicleta cuesta $189.000 y un casco $23.500. ¿Cuánto cuestan juntos?", r: "212500", u: "pesos", x: "189 000 + 23 500 = 212 500." },
      { p: "Un álbum tiene 360 láminas y Pedro ya pegó 287. ¿Cuántas le faltan?", r: "73", u: "láminas", x: "360 − 287 = 73." },
      { p: "Ana ahorra $1.500 cada semana. ¿Cuánto junta en 12 semanas?", r: "18000", u: "pesos", x: "1 500 • 12 = 18 000." }
    ]
  },

  conceptos: [
    { t: "MILLÓN", d: "Mil veces mil: 1 000 000", e: "💰" },
    { t: "PERÍODO", d: "Grupo de tres cifras que ayuda a leer números grandes", e: "🔢" },
    { t: "VALOR POSICIONAL", d: "Lo que vale un dígito según el lugar donde está", e: "📋" },
    { t: "FORMA DESARROLLADA", d: "Un número escrito como suma, como 2 000 000 + 300 000 + 40", e: "🧩" },
    { t: "REDONDEAR", d: "Aproximar un número a la decena, centena o mil más cercana", e: "🎯" },
    { t: "ESTIMAR", d: "Calcular un resultado aproximado sin hacer la cuenta exacta", e: "🤔" },
    { t: "FACTOR", d: "Cada uno de los números que se multiplican", e: "✖️" },
    { t: "PRODUCTO", d: "Resultado de una multiplicación", e: "🎁" },
    { t: "DIVIDENDO", d: "En una división, el número que se reparte", e: "🍬" },
    { t: "DIVISOR", d: "En una división, el número por el que se divide", e: "👥" },
    { t: "COCIENTE", d: "Resultado de una división", e: "➗" },
    { t: "RESTO", d: "Lo que sobra cuando una división no es exacta", e: "🧺" },
    { t: "CONMUTATIVA", d: "Propiedad: cambiar el orden de los factores no cambia el producto", e: "🔄" },
    { t: "ASOCIATIVA", d: "Propiedad: agrupar los factores de otra forma no cambia el producto", e: "🫂" },
    { t: "DISTRIBUTIVA", d: "Propiedad: 6 • 48 = 6 • 40 + 6 • 8", e: "🔀" },
    { t: "PARÉNTESIS", d: "Signos que indican qué operación se resuelve primero", e: "🥇" },
    { t: "SECUENCIA", d: "Lista ordenada de números que siguen una regla", e: "🪜" },
    { t: "PATRÓN", d: "Regla con la que se forma una secuencia", e: "🔁" },
    { t: "CALCULADORA", d: "Herramienta para comprobar cálculos con números grandes", e: "📱" }
  ],

  preguntas: [
    { p: "¿Cómo se lee el número 3 045 200?", o: ["Tres millones cuarenta y cinco mil doscientos", "Tres millones cuatrocientos cinco mil doscientos", "Trescientos cuatro mil quinientos dos", "Treinta millones cuarenta y cinco mil doscientos"], x: "3 millones, luego 045 mil y al final 200." },
    { p: "¿Cuánto vale el dígito 7 en el número 4 728 150?", o: ["700 000", "70 000", "7 000 000", "7 000"], x: "El 7 está en el lugar de las centenas de mil, así que vale 700 000." },
    { p: "¿Cómo se escribe con cifras «doce millones quinientos mil»?", o: ["12 500 000", "1 250 000", "12 500", "125 000 000"], x: "12 millones son 12 000 000; más 500 000 da 12 500 000." },
    { p: "¿Qué signo va?  54 980 300 __ 54 908 300", o: [">", "<", "="], x: "Hasta las centenas de mil son iguales; en las decenas de mil, 8 es más que 0." },
    { p: "Redondea 6 482 000 a la unidad de millón más cercana.", o: ["6 000 000", "7 000 000", "6 500 000", "6 400 000"], x: "6 482 000 está entre 6 y 7 millones; 482 000 es menos que la mitad (500 000), así que queda en 6 000 000." },
    { p: "Redondea 237 650 a la decena de mil más cercana.", o: ["240 000", "230 000", "238 000", "200 000"], x: "Miro la cifra de las unidades de mil: es 7, que es 5 o más, así que subo a 240 000." },
    { p: "¿Cuál es la mejor estimación de 398 • 21?", o: ["8 000", "800", "80 000", "6 000"], x: "398 es casi 400 y 21 es casi 20: 400 • 20 = 8 000." },
    { p: "240 • 30 = ?", o: ["7 200", "720", "72 000", "270"], x: "24 • 3 = 72 y luego agrego los dos ceros: 7 200." },
    { p: "23 • 14 = ?", o: ["322", "312", "332", "92"], x: "23 • 10 = 230 y 23 • 4 = 92. 230 + 92 = 322." },
    { p: "856 : 4 = ?", o: ["214", "204", "224", "241"], x: "800 : 4 = 200, 40 : 4 = 10 y 16 : 4 = 4. 200 + 10 + 4 = 214." },
    { p: "Al dividir 95 : 7, ¿cuáles son el cociente y el resto?", o: ["Cociente 13 y resto 4", "Cociente 13 y resto 2", "Cociente 12 y resto 11", "Cociente 14 y resto 0"], x: "7 • 13 = 91 y 95 − 91 = 4. El resto siempre es menor que el divisor." },
    { p: "8 + 4 • 5 = ?", o: ["28", "60", "17", "32"], x: "Primero la multiplicación: 4 • 5 = 20. Después 8 + 20 = 28." },
    { p: "(8 + 4) • 5 = ?", o: ["60", "28", "40", "17"], x: "Primero lo que está entre paréntesis: 8 + 4 = 12. Luego 12 • 5 = 60." },
    { p: "20 − 12 : 4 = ?", o: ["17", "2", "8", "23"], x: "Primero la división: 12 : 4 = 3. Después 20 − 3 = 17." },
    { p: "Usando 6 • 48 = 6 • 40 + 6 • 8, ¿cuánto es 6 • 48?", o: ["288", "248", "240", "54"], x: "6 • 40 = 240 y 6 • 8 = 48. 240 + 48 = 288." },
    { p: "¿Qué propiedad se usa en 25 • 7 • 4 = 25 • 4 • 7?", o: ["Conmutativa", "Distributiva", "Ninguna, el resultado cambia"], x: "Solo se cambió el orden de los factores, y el producto sigue igual: 700." },
    { p: "¿Qué número sigue en la secuencia 4, 12, 36, 108, …?", o: ["324", "216", "144", "112"], x: "Cada número se multiplica por 3: 108 • 3 = 324." },
    { p: "¿Cuál es el patrón de la secuencia 1 000, 950, 900, 850, …?", o: ["Restar 50", "Sumar 50", "Restar 100", "Dividir por 2"], x: "Cada número es 50 menos que el anterior." },
    { p: "Un camión 🚚 lleva 15 cajas con 24 botellas cada una y se rompen 18. ¿Cuántas botellas quedan sanas?", o: ["342", "360", "378", "57"], x: "15 • 24 = 360 botellas. 360 − 18 = 342." },
    { p: "¿Cuántos ceros tiene mil millones escrito con cifras?", o: ["9", "6", "12", "3"], x: "1 000 000 000: son tres períodos de tres ceros." }
  ],

  frases: [
    { f: "Un millón se escribe con un 1 y ___ ceros.", o: ["6", "5", "7"] },
    { f: "En 86 401 000, el 6 está en el lugar de las unidades de ___.", o: ["millón", "mil", "centena"] },
    { f: "Al multiplicar por 1 000 se agregan ___ ceros al número.", o: ["3", "2", "4"] },
    { f: "45 • 10 = ___", o: ["450", "4 500", "55"] },
    { f: "En una división, el número que se reparte es el ___.", o: ["dividendo", "divisor", "cociente"] },
    { f: "El resultado de una división se llama ___.", o: ["cociente", "producto", "factor"] },
    { f: "Primero se resuelven las operaciones que están dentro de los ___.", o: ["paréntesis", "factores", "períodos"] },
    { f: "Las multiplicaciones y divisiones se resuelven ___ que las sumas y restas.", o: ["antes", "después", "nunca"] },
    { f: "En la secuencia 7, 14, 21, 28, el patrón es sumar ___.", o: ["7", "14", "2"] },
    { f: "Calcular un resultado aproximado se llama ___.", o: ["estimar", "dividir", "ordenar"] }
  ]
});

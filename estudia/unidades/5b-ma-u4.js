/* 5° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-ma-u4",
  curso: "5b", asig: "ma", n: 4,
  titulo: "Tablas, gráficos, promedio y probabilidades",

  mate: {
    gen: ["g5_promedio", "g5_votos", "g5_dif", "g5_tallo"],
    problemas: [
      { p: "Sofía tuvo las notas 5, 6, 7 y 6. ¿Cuál es su promedio?", r: "6", x: "5 + 6 + 7 + 6 = 24 y 24 : 4 = 6." },
      { p: "Un jugador anotó 3, 5, 0 y 4 goles en cuatro partidos. ¿Cuál es su promedio de goles?", r: "3", u: "goles", x: "3 + 5 + 0 + 4 = 12 y 12 : 4 = 3. El partido con 0 también cuenta." },
      { p: "En una votación hubo: fútbol 12, básquetbol 8 y vóleibol 5. ¿Cuántos estudiantes votaron?", r: "25", u: "estudiantes", x: "12 + 8 + 5 = 25." },
      { p: "En un gráfico de barras, perros tiene 14 votos y gatos 9. ¿Cuántos votos más tiene perros?", r: "5", u: "votos", x: "14 − 9 = 5." },
      { p: "En un diagrama de tallo y hojas aparece: tallo 4 | hojas 1 3 8. ¿Cuál es el mayor de esos datos?", r: "48", x: "El tallo da las decenas y la hoja la unidad: 41, 43 y 48. El mayor es 48." },
      { p: "Las temperaturas de 3 días fueron 12, 15 y 18 °C. ¿Cuál fue la temperatura promedio?", r: "15", u: "°C", x: "12 + 15 + 18 = 45 y 45 : 3 = 15." },
      { p: "En una bolsa hay 5 bolitas rojas, 3 azules y 2 verdes. ¿Cuántas bolitas hay en total?", r: "10", u: "bolitas", x: "5 + 3 + 2 = 10." },
      { p: "El promedio de 3 números es 10. Dos de ellos son 8 y 9. ¿Cuál es el tercero?", r: "13", x: "La suma debe ser 10 • 3 = 30, y 30 − 8 − 9 = 13." }
    ]
  },

  conceptos: [
    { t: "DATOS", d: "Información que se reúne para analizarla", e: "🗂️" },
    { t: "ENCUESTA", d: "Preguntas que se hacen a varias personas para reunir datos", e: "📝" },
    { t: "TABLA", d: "Organiza los datos en filas y columnas", e: "📋" },
    { t: "FRECUENCIA", d: "Cantidad de veces que se repite un dato", e: "🔁" },
    { t: "CONTEO", d: "Forma de registrar datos con marcas o palotes", e: "✋" },
    { t: "GRÁFICO DE BARRAS", d: "Muestra datos con barras de distinto largo", e: "📊" },
    { t: "GRÁFICO DE LÍNEAS", d: "Muestra cómo cambia un dato a lo largo del tiempo", e: "📈" },
    { t: "ESCALA", d: "Números de un eje que indican cuánto vale cada marca", e: "📏" },
    { t: "PROMEDIO", d: "Suma de los datos dividida por la cantidad de datos", e: "⚖️" },
    { t: "MEDIA ARITMÉTICA", d: "Otro nombre del promedio", e: "🟰" },
    { t: "TALLO", d: "Parte izquierda del diagrama: las primeras cifras de cada dato", e: "🌿" },
    { t: "HOJAS", d: "Parte derecha del diagrama: la última cifra de cada dato", e: "🍃" },
    { t: "PROBABILIDAD", d: "Qué tan posible es que ocurra algo", e: "🎲" },
    { t: "SEGURO", d: "Suceso que siempre ocurre", e: "✅" },
    { t: "IMPOSIBLE", d: "Suceso que nunca puede ocurrir", e: "🚫" },
    { t: "POSIBLE", d: "Suceso que puede ocurrir o no", e: "🤞" },
    { t: "AZAR", d: "Lo que pasa sin que se pueda saber antes", e: "🎰" },
    { t: "RESULTADO", d: "Lo que sale al hacer un experimento, como un 4 en un dado", e: "🎯" },
    { t: "EXPERIMENTO ALEATORIO", d: "Experiencia en la que no se sabe qué saldrá, como lanzar una moneda", e: "🪙" }
  ],

  preguntas: [
    { p: "Sofía tiene las notas 5, 6, 7 y 6. ¿Cuál es su promedio?", o: ["6", "7", "24", "5"], x: "5 + 6 + 7 + 6 = 24 y hay 4 notas: 24 : 4 = 6." },
    { p: "¿Cuál es el promedio de 10, 20 y 30?", o: ["20", "60", "30", "10"], x: "10 + 20 + 30 = 60 y 60 : 3 = 20." },
    { p: "Un jugador ⚽ anotó 3, 5, 0 y 4 goles en cuatro partidos. ¿Cuál es su promedio de goles?", o: ["3", "4", "12", "2"], x: "3 + 5 + 0 + 4 = 12. El partido con 0 también cuenta: 12 : 4 = 3." },
    { p: "Para calcular un promedio, ¿qué se hace primero?", o: ["Sumar todos los datos", "Buscar el dato mayor", "Restar los datos"], x: "Primero se suman los datos y después se divide por cuántos son." },
    { p: "¿Qué gráfico conviene para mostrar la temperatura de cada día durante una semana? 🌡️", o: ["Gráfico de líneas", "Diagrama de tallo y hojas", "Ninguno"], x: "El gráfico de líneas muestra bien cómo sube o baja un dato con el tiempo." },
    { p: "En una tabla, la frecuencia de un dato indica…", o: ["Cuántas veces se repite", "Si es el mayor", "Su lugar en la lista"], x: "La frecuencia es la cantidad de veces que aparece un dato." },
    { p: "En un gráfico de barras la escala va de 10 en 10. Una barra llega justo a la mitad entre 30 y 40. ¿Qué valor muestra?", o: ["35", "30", "40", "34"], x: "La mitad entre 30 y 40 es 35." },
    { p: "En un curso votaron: fútbol 12, básquetbol 8 y vóleibol 5. ¿Cuántos estudiantes votaron?", o: ["25", "20", "12", "17"], x: "12 + 8 + 5 = 25 estudiantes." },
    { p: "En un diagrama de tallo y hojas aparece: tallo 3 | hojas 2 5 8. ¿Qué datos son?", o: ["32, 35 y 38", "3, 2, 5 y 8", "23, 53 y 83", "325 y 8"], x: "El tallo da las decenas y cada hoja, la unidad: 32, 35 y 38." },
    { p: "¿Cómo se anota el dato 47 en un diagrama de tallo y hojas?", o: ["Tallo 4 y hoja 7", "Tallo 7 y hoja 4", "Tallo 47 y hoja 0"], x: "La primera cifra va en el tallo y la última en la hoja." },
    { p: "Un diagrama tiene: tallo 2 | 1 4 4 9 y tallo 3 | 0 2. ¿Cuántos datos hay?", o: ["6", "2", "4", "8"], x: "Cada hoja es un dato: 4 hojas en el tallo 2 y 2 hojas en el tallo 3." },
    { p: "Un diagrama tiene: tallo 1 | 5 8 y tallo 2 | 0 3 7. ¿Cuál es el dato mayor?", o: ["27", "18", "72", "20"], x: "El tallo mayor es 2 y su hoja mayor es 7: el dato es 27." },
    { p: "Al lanzar un dado 🎲 común, ¿cuántos resultados posibles hay?", o: ["6", "5", "12", "1"], x: "Puede salir 1, 2, 3, 4, 5 o 6." },
    { p: "Al lanzar un dado común, sacar un 7 es…", o: ["Imposible", "Seguro", "Posible"], x: "El dado común no tiene cara con 7." },
    { p: "Al lanzar un dado común, sacar un número menor que 7 es…", o: ["Seguro", "Imposible", "Poco posible"], x: "Todas las caras (1 a 6) son menores que 7, así que siempre pasa." },
    { p: "En una bolsa hay 5 bolitas rojas 🔴 y 2 azules 🔵. Sin mirar, ¿qué es más probable sacar?", o: ["Una roja", "Una azul", "Las dos son igual de probables"], x: "Hay más bolitas rojas que azules." },
    { p: "En una bolsa hay 3 bolitas verdes y 3 amarillas. ¿Qué color es más probable sacar?", o: ["Los dos son igual de probables", "Verde", "Amarillo"], x: "Hay la misma cantidad de cada color." },
    { p: "Al lanzar un dado, ¿qué es más probable?", o: ["Sacar un número par", "Sacar un 6", "Sacar un 1"], x: "Hay 3 números pares (2, 4 y 6), pero solo un 6 y solo un 1." },
    { p: "Al lanzar una moneda 🪙, ¿cuáles son los resultados posibles?", o: ["Cara o sello", "Solo cara", "Cara, sello y canto siempre"], x: "Una moneda tiene dos lados: cara y sello." },
    { p: "Si lanzas dos monedas a la vez, ¿cuántos resultados posibles hay?", o: ["4", "2", "3", "6"], x: "Cara-cara, cara-sello, sello-cara y sello-sello: 4 resultados." }
  ],

  frases: [
    { f: "El promedio se obtiene sumando los datos y dividiendo por la ___ de datos.", o: ["cantidad", "suma", "mitad"] },
    { f: "El promedio de 4 y 8 es ___.", o: ["6", "12", "4"] },
    { f: "Un gráfico de ___ muestra cómo cambia un dato con el tiempo.", o: ["líneas", "tallo", "conteo"] },
    { f: "En un diagrama de tallo y hojas, la última cifra de cada dato va en las ___.", o: ["hojas", "barras", "filas"] },
    { f: "La cantidad de veces que se repite un dato es su ___.", o: ["frecuencia", "escala", "promedio"] },
    { f: "Para reunir datos de muchas personas se hace una ___.", o: ["encuesta", "ecuación", "escala"] },
    { f: "Que salga sello al lanzar una moneda es un suceso ___.", o: ["posible", "seguro", "imposible"] },
    { f: "Sacar una bolita azul de una bolsa que solo tiene bolitas rojas es ___.", o: ["imposible", "seguro", "posible"] },
    { f: "Un dado común tiene ___ resultados posibles.", o: ["6", "5", "12"] },
    { f: "Lanzar un dado es un experimento ___.", o: ["aleatorio", "seguro", "imposible"] }
  ]
});

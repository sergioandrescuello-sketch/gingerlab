/* 4° básico · Matemática · Unidad 5
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-ma-u5",
  curso: "4b", asig: "ma", n: 5,
  titulo: "Encuestas, gráficos y experimentos aleatorios",

  mate: {
    gen: ["b4_total", "b4_dif", "b4_picto", "b4_picto_inv", "b4_dado"],
    problemas: [
      { p: "En una encuesta, 12 niños eligieron perro, 9 gato y 4 pez. ¿Cuántos respondieron?", r: "25", u: "niños", x: "12 + 9 + 4 = 25." },
      { p: "Fútbol tuvo 15 votos y básquetbol 8. ¿Cuántos votos más tuvo fútbol?", r: "7", u: "votos", x: "15 − 8 = 7." },
      { p: "En un pictograma cada ⭐ vale 3. ¿Cuánto valen 5 ⭐?", r: "15", x: "5 • 3 = 15." },
      { p: "Cada 🌳 vale 5 árboles. ¿Cuántos 🌳 se dibujan para 35 árboles?", r: "7", u: "🌳", x: "35 : 5 = 7." },
      { p: "Lanzas un dado. ¿Cuántos resultados posibles hay?", r: "6", u: "resultados", x: "Puede salir 1, 2, 3, 4, 5 o 6." },
      { p: "Lanzas un dado. ¿Cuántos resultados son números pares?", r: "3", u: "resultados", x: "Los pares son 2, 4 y 6." },
      { p: "Una ruleta tiene 8 partes iguales: 5 rojas y el resto azules. ¿Cuántas partes son azules?", r: "3", u: "partes", x: "8 − 5 = 3." },
      { p: "Lanzas una moneda y un dado al mismo tiempo. ¿Cuántos resultados posibles hay?", r: "12", u: "resultados", x: "Cara con 1 al 6 y sello con 1 al 6: 6 + 6 = 12." }
    ]
  },

  conceptos: [
    { t: "ENCUESTA", d: "Preguntas que se hacen a varias personas para reunir información", e: "📋" },
    { t: "DATOS", d: "Información que se reúne para estudiarla", e: "🗂️" },
    { t: "TABLA DE CONTEO", d: "Registra los datos con palitos o marcas", e: "✏️" },
    { t: "TABLA DE FRECUENCIA", d: "Registra con números cuántas veces aparece cada dato", e: "🔢" },
    { t: "FRECUENCIA", d: "Cantidad de veces que se repite un dato", e: "🔁" },
    { t: "GRÁFICO DE BARRAS", d: "Muestra los datos con barras de distinto largo", e: "📊" },
    { t: "PICTOGRAMA", d: "Gráfico que usa dibujos para mostrar datos", e: "🌳" },
    { t: "SIMBOLOGÍA", d: "Indica cuánto vale cada dibujo de un pictograma", e: "🔑" },
    { t: "CONCLUSIÓN", d: "Idea que se saca al analizar los resultados", e: "💡" },
    { t: "ALEATORIO", d: "Experimento cuyo resultado no se puede saber antes", e: "🎲" },
    { t: "AZAR", d: "Cuando lo que pasa depende de la suerte", e: "🍀" },
    { t: "DADO", d: "Cubo con puntos del 1 al 6 que se lanza", e: "🎯" },
    { t: "MONEDA", d: "Al lanzarla puede salir cara o sello", e: "🪙" },
    { t: "RESULTADO", d: "Lo que sale al hacer un experimento", e: "✅" },
    { t: "SEGURO", d: "Lo que siempre va a ocurrir", e: "💯" },
    { t: "POSIBLE", d: "Lo que puede ocurrir o no", e: "🤞" },
    { t: "IMPOSIBLE", d: "Lo que nunca puede ocurrir", e: "🚫" }
  ],

  preguntas: [
    { p: "En una encuesta sobre reciclaje ♻️, 12 niños eligieron papel, 8 plástico y 5 vidrio. ¿Cuántos respondieron?", o: ["25", "20", "17", "13"], x: "12 + 8 + 5 = 25." },
    { p: "En esa misma encuesta, ¿qué material eligieron más?", o: ["Papel", "Plástico", "Vidrio"], x: "Papel tiene la mayor frecuencia: 12." },
    { p: "¿Cuántos niños más eligieron papel que vidrio?", o: ["7", "17", "4", "5"], x: "12 − 5 = 7." },
    { p: "En una tabla de conteo hay un grupo de 5 palitos (4 y uno cruzado) y 3 palitos más. ¿Cuánto es?", o: ["8", "5", "3", "9"], x: "El grupo vale 5: 5 + 3 = 8." },
    { p: "En un pictograma, cada 🌳 representa 2 árboles plantados. Si un curso tiene 🌳🌳🌳🌳, ¿cuántos plantó?", o: ["8", "4", "6", "2"], x: "4 dibujos • 2 árboles = 8." },
    { p: "Si cada ♻️ vale 5 botellas, ¿cuántos ♻️ se dibujan para 20 botellas?", o: ["4", "5", "20", "15"], x: "20 : 5 = 4." },
    { p: "En un gráfico de barras, la barra más larga muestra…", o: ["El dato con mayor frecuencia", "El dato con menor frecuencia", "El título del gráfico"], x: "Mientras más larga la barra, más veces se repite el dato." },
    { p: "¿Qué pregunta sirve para una encuesta?", o: ["¿Cómo llegas al colegio?", "¿Cuánto es 2 + 2?", "¿Cuántas patas tiene un perro?"], x: "En una encuesta las respuestas cambian según la persona." },
    { p: "¿Qué debe tener un gráfico de barras?", o: ["Título, nombres en los ejes y barras", "Solo colores", "Solo un número"], x: "Sin título ni nombres en los ejes no se entiende qué muestra." },
    { p: "Lanzar un dado y ver qué número sale es un experimento…", o: ["Aleatorio", "Seguro", "Imposible"], x: "No se puede saber antes qué número va a salir." },
    { p: "¿Cuál NO es un experimento aleatorio?", o: ["Soltar una piedra y ver si cae", "Lanzar una moneda", "Sacar sin mirar una bolita de una bolsa con bolitas de colores"], x: "Una piedra que se suelta siempre cae: ya sabemos el resultado." },
    { p: "Al lanzar una moneda 🪙, ¿qué resultados pueden salir?", o: ["Cara o sello", "Solo cara", "Un número del 1 al 6"], x: "Una moneda tiene dos lados: cara y sello." },
    { p: "Al lanzar un dado común, ¿cuántos resultados distintos pueden salir?", o: ["6", "2", "1", "12"], x: "Puede salir 1, 2, 3, 4, 5 o 6." },
    { p: "Sacar una bolita roja de una bolsa que solo tiene bolitas azules es…", o: ["Imposible", "Seguro", "Posible"], x: "No hay bolitas rojas, así que nunca puede pasar." },
    { p: "Que salga un número menor que 7 al lanzar un dado común es…", o: ["Seguro", "Imposible", "Posible"], x: "Todas las caras del dado son menores que 7." },
    { p: "Que salga un 5 al lanzar un dado común es…", o: ["Posible", "Seguro", "Imposible"], x: "Puede salir o no: depende del azar." },
    { p: "Si lanzas un dado 10 veces y luego otras 10 veces, ¿obtendrás los mismos resultados?", o: ["No necesariamente", "Sí, siempre", "Nunca sale ningún número"], x: "En un experimento aleatorio los resultados cambian de una vez a otra." },
    { p: "Un gráfico muestra que al lanzar una moneda salió cara 7 veces y sello 5 veces. ¿Cuántos lanzamientos se hicieron?", o: ["12", "7", "5", "2"], x: "7 + 5 = 12." },
    { p: "En una tabla de frecuencia, la frecuencia indica…", o: ["Cuántas veces se repite un dato", "El nombre del dato", "La fecha de la encuesta"], x: "La frecuencia es la cantidad de veces que aparece cada respuesta." },
    { p: "Para comparar las respuestas de dos cursos en una encuesta conviene…", o: ["Poner los resultados de ambos en una misma tabla o gráfico", "Mirar solo un curso", "Borrar los datos"], x: "Así se ve fácilmente en qué se parecen y en qué se diferencian." }
  ],

  frases: [
    { f: "Para reunir opiniones de varias personas se hace una ___.", o: ["encuesta", "suma", "rotación"] },
    { f: "La ___ indica cuántas veces se repite un dato.", o: ["frecuencia", "fracción", "moneda"] },
    { f: "Un gráfico que usa dibujos se llama ___.", o: ["pictograma", "transportador", "cronómetro"] },
    { f: "En un gráfico de barras, la barra más ___ muestra el dato que más se repite.", o: ["larga", "corta", "delgada"] },
    { f: "En una tabla de conteo, cada grupo de palitos con uno cruzado vale ___.", o: ["5", "10", "2"] },
    { f: "Después de analizar un gráfico, escribimos una ___.", o: ["conclusión", "ecuación", "medida"] },
    { f: "Al lanzar una moneda puede salir cara o ___.", o: ["sello", "seis", "dado"] },
    { f: "Un dado común tiene ___ caras.", o: ["6", "4", "10"] },
    { f: "Un experimento cuyo resultado no se sabe antes es ___.", o: ["aleatorio", "seguro", "exacto"] },
    { f: "Que salga un 8 en un dado común es ___.", o: ["imposible", "seguro", "posible"] }
  ]
});

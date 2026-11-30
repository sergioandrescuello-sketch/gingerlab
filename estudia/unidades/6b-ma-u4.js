/* 6° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-ma-u4",
  curso: "6b", asig: "ma", n: 4,
  titulo: "Diagramas, gráficos y experimentos aleatorios",

  mate: {
    gen: ["s6_frel", "s6_circ", "s6_circ_falta", "s6_tallo", "s6_resultados"],
    problemas: [
      { p: "Se lanzó un dado 30 veces y salió el 6 en 5 ocasiones. ¿Cuál es la frecuencia relativa del 6?", r: "1/6", x: "5 de 30 lanzamientos: 5/30 = 1/6." },
      { p: "En un gráfico circular de 60 personas, el sector del helado de chocolate es el 50 %. ¿Cuántas personas lo prefieren?", r: "30", u: "personas", x: "La mitad de 60 es 30." },
      { p: "En un gráfico circular hay tres sectores: 45 %, 30 % y el resto. ¿Qué porcentaje es el resto?", r: "25", u: "%", x: "Todo el círculo es 100 %: 100 − 45 − 30 = 25." },
      { p: "Se lanzan una moneda y un dado. ¿Cuántos resultados posibles hay?", r: "12", u: "resultados", x: "2 resultados de la moneda por 6 del dado: 2 · 6 = 12." },
      { p: "En un diagrama de tallo y hojas, la fila «4 | 2 5 9» muestra tres datos. ¿Cuál es el mayor?", r: "49", x: "Tallo 4 y hoja 9 forman el 49." },
      { p: "Se lanzó una moneda 50 veces y salió sello 20 veces. ¿Cuál es la frecuencia relativa de sello en decimal?", r: "0,4", x: "20/50 = 2/5 = 0,4." },
      { p: "Una ruleta tiene 4 colores y se gira dos veces. ¿Cuántos resultados posibles hay?", r: "16", u: "resultados", x: "4 · 4 = 16." },
      { p: "En un curso de 20 estudiantes, 8 prefieren el básquetbol. ¿Qué porcentaje es?", r: "40", u: "%", x: "8/20 = 40/100 = 40 %." }
    ]
  },

  conceptos: [
    { t: "DATOS", d: "Información que se reúne para responder una pregunta", e: "🗂️" },
    { t: "ENCUESTA", d: "Preguntas que se hacen a varias personas para reunir datos", e: "📝" },
    { t: "DIAGRAMA DE PUNTOS", d: "Muestra cada dato como un punto sobre una recta numérica", e: "⚫" },
    { t: "TALLO Y HOJAS", d: "Diagrama que separa cada número en decenas (tallo) y unidades (hojas)", e: "🌿" },
    { t: "TALLO", d: "En ese diagrama, la parte de las decenas", e: "🪵" },
    { t: "HOJAS", d: "En ese diagrama, la parte de las unidades", e: "🍃" },
    { t: "BARRAS DOBLES", d: "Gráfico que compara dos grupos con dos barras por categoría", e: "📊" },
    { t: "CIRCULAR", d: "Gráfico con forma de círculo dividido en sectores", e: "🥧" },
    { t: "SECTOR", d: "Cada parte de un gráfico circular", e: "🍕" },
    { t: "SIMBOLOGÍA", d: "Recuadro que explica qué representa cada color de un gráfico", e: "🎨" },
    { t: "ALEATORIO", d: "Que no se puede predecir; depende del azar", e: "🎲" },
    { t: "DETERMINÍSTICO", d: "Experimento cuyo resultado se puede saber de antemano", e: "🔒" },
    { t: "RESULTADO", d: "Lo que se obtiene al realizar un experimento", e: "🎯" },
    { t: "SUCESO", d: "Uno o varios resultados posibles de un experimento", e: "⭐" },
    { t: "FRECUENCIA", d: "Cantidad de veces que se repite un resultado o dato", e: "🔁" },
    { t: "FRECUENCIA RELATIVA", d: "Frecuencia de un resultado dividida por el total de repeticiones", e: "➗" },
    { t: "DIAGRAMA DE ÁRBOL", d: "Esquema con ramas que muestra todos los resultados posibles", e: "🌳" },
    { t: "TENDENCIA", d: "Valor al que se acercan los resultados cuando se repite muchas veces un experimento", e: "📈" }
  ],

  preguntas: [
    { p: "En un diagrama de tallo y hojas, el tallo 3 con la hoja 7 representa el número…", o: ["37", "73", "3,7", "10"], x: "El tallo indica las decenas (3) y la hoja las unidades (7)." },
    { p: "En un diagrama de tallo y hojas, ¿qué números indica la fila «2 | 1 4 8»?", o: ["21, 24 y 28", "2, 1, 4 y 8", "12, 42 y 82", "214 y 8"], x: "Cada hoja se junta con el tallo 2: 21, 24 y 28." },
    { p: "En un diagrama de puntos, ¿qué indica una columna con 5 puntos sobre el número 8?", o: ["Que el dato 8 se repite 5 veces", "Que el dato 5 se repite 8 veces", "Que hay 13 datos", "Que el 8 es el menor"], x: "Cada punto es un dato; 5 puntos sobre el 8 significan 5 veces el 8." },
    { p: "Si quieres comparar los deportes favoritos de niñas y niños en un mismo gráfico, ¿cuál conviene?", o: ["Gráfico de barras dobles", "Diagrama de árbol", "Gráfico circular", "Tallo y hojas"], x: "Las barras dobles permiten comparar dos grupos en cada categoría." },
    { p: "¿Para qué sirve mejor un gráfico circular?", o: ["Para ver qué parte del total representa cada categoría", "Para ver cómo cambia algo en el tiempo", "Para listar números uno a uno", "Para medir ángulos"], x: "El círculo completo es el total y cada sector es una parte." },
    { p: "En un gráfico circular, la mitad del círculo representa…", o: ["el 50 % del total", "el 25 % del total", "el 100 % del total", "el 10 % del total"], x: "La mitad de 100 % es 50 %." },
    { p: "Si un sector de un gráfico circular es el 25 %, ¿qué parte del círculo es?", o: ["Un cuarto", "La mitad", "Un tercio", "Un décimo"], x: "25 % = 1/4 del círculo." },
    { p: "En un gráfico circular de 40 estudiantes, el sector del fútbol es el 50 %. ¿Cuántos prefieren fútbol?", o: ["20", "50", "40", "10"], x: "El 50 % de 40 es la mitad: 20." },
    { p: "¿Cuál de estos es un experimento aleatorio?", o: ["Lanzar un dado 🎲", "Soltar una piedra y ver si cae", "Sumar 2 + 2", "Mirar qué día sigue al lunes"], x: "No se puede saber de antemano qué número saldrá en el dado." },
    { p: "¿Cuál de estos es un experimento determinístico?", o: ["Calentar agua y ver si sube su temperatura", "Lanzar una moneda", "Sacar una bolita sin mirar", "Girar una ruleta"], x: "Al calentar agua, se sabe que su temperatura sube." },
    { p: "Al lanzar un dado común, ¿cuántos resultados posibles hay?", o: ["6", "1", "12", "2"], x: "Puede salir 1, 2, 3, 4, 5 o 6." },
    { p: "Al lanzar dos monedas 🪙, ¿cuántos resultados posibles hay?", o: ["4", "2", "3", "6"], x: "Cara-cara, cara-sello, sello-cara y sello-sello." },
    { p: "Al lanzar tres monedas, ¿cuántos resultados posibles hay?", o: ["8", "6", "3", "9"], x: "Un diagrama de árbol muestra 2 · 2 · 2 = 8 resultados." },
    { p: "Se lanzó una moneda 20 veces y salió cara 8 veces. ¿Cuál es la frecuencia relativa de cara?", o: ["8/20", "8/12", "20/8", "12/20"], x: "Frecuencia relativa = veces que salió cara : total de lanzamientos = 8/20." },
    { p: "Si un resultado tiene frecuencia relativa 1/2, ¿qué porcentaje de las veces ocurrió?", o: ["50 %", "12 %", "25 %", "2 %"], x: "1/2 = 50/100 = 50 %." },
    { p: "Si se lanza una moneda muchísimas veces, la frecuencia relativa de cara tiende a…", o: ["1/2", "1", "0", "1/6"], x: "Hay dos resultados igual de posibles, así que se acerca a la mitad." },
    { p: "Al lanzar un dado muchísimas veces, la frecuencia relativa de sacar un 4 tiende a…", o: ["1/6", "1/4", "4/6", "1/2"], x: "El 4 es uno de los 6 resultados igual de posibles." },
    { p: "¿Qué pasa con la frecuencia relativa si repetimos un experimento pocas veces?", o: ["Puede alejarse bastante de lo esperado", "Siempre es exacta", "Siempre vale 0", "Siempre vale 1"], x: "Con pocas repeticiones los resultados varían mucho; con muchas, se estabilizan." },
    { p: "En una bolsa hay 3 bolitas rojas y 1 azul. Al sacar una sin mirar, ¿qué color es más probable?", o: ["Rojo", "Azul", "Ambos igual", "Ninguno"], x: "Hay más bolitas rojas que azules." }
  ],

  frases: [
    { f: "En un diagrama de tallo y hojas, las unidades se anotan en las ___.", o: ["hojas", "tallos", "barras"] },
    { f: "Un gráfico de barras ___ compara dos grupos a la vez.", o: ["dobles", "circulares", "de puntos"] },
    { f: "En un gráfico circular, el círculo completo representa el ___ %.", o: ["100", "50", "360"] },
    { f: "Cada parte de un gráfico circular se llama ___.", o: ["sector", "tallo", "barra"] },
    { f: "Un experimento cuyo resultado no se puede predecir es ___.", o: ["aleatorio", "determinístico", "seguro"] },
    { f: "Al lanzar una moneda, los resultados posibles son cara y ___.", o: ["sello", "número", "dado"] },
    { f: "La cantidad de veces que se repite un resultado es su ___.", o: ["frecuencia", "tendencia", "simbología"] },
    { f: "Para mostrar todos los resultados posibles se puede usar un diagrama de ___.", o: ["árbol", "barras", "puntos"] },
    { f: "Si salió 6 en 3 de 12 lanzamientos, su frecuencia relativa es ___.", o: ["3/12", "12/3", "6/12"] },
    { f: "Al repetir muchas veces un experimento, la frecuencia relativa se ___.", o: ["estabiliza", "duplica", "borra"] }
  ]
});

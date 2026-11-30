/* 8° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-ma-u4",
  curso: "8b", asig: "ma", n: 4,
  titulo: "Gráficos, cuartiles, percentiles, conteo y probabilidades",

  mate: {
    gen: ["media", "mediana", "rango", "cuartil", "conteo", "prob"],
    problemas: [
      { p: "Las notas de Tomás son 5,5; 6,0; 4,8 y 6,5. ¿Cuál es su promedio?", r: "5,7", x: "5,5 + 6,0 + 4,8 + 6,5 = 22,8, y 22,8 : 4 = 5,7." },
      { p: "Edades de un grupo: 12, 15, 13, 14, 12, 16 y 13. ¿Cuál es la mediana?", r: "13", u: "años", x: "Ordenadas: 12, 12, 13, 13, 14, 15, 16. El dato del centro es 13." },
      { p: "En un curso de 32 estudiantes, 8 prefieren el básquetbol. ¿Qué porcentaje es?", r: "25", u: "%", x: "8 de 32 es 8/32 = 1/4, que es el 25 %." },
      { p: "Se lanzan dos dados. ¿Cuántos resultados posibles hay?", r: "36", x: "6 resultados de un dado por 6 del otro: 6 · 6 = 36." },
      { p: "En una rifa hay 20 números y 3 tienen premio. ¿Cuál es la probabilidad de ganar con un número? (escríbela como fracción)", r: "3/20", x: "Casos favorables sobre casos posibles: 3/20." },
      { p: "Una clave tiene 2 letras (de 5 posibles) y luego 2 dígitos (del 0 al 9). ¿Cuántas claves distintas hay?", r: "2500", u: "claves", x: "5 · 5 · 10 · 10 = 2 500." },
      { p: "Datos ordenados: 2, 4, 5, 7, 8, 10, 11 y 13. ¿Cuál es el tercer cuartil (Q₃)?", r: "10,5", x: "La mitad de arriba es 8, 10, 11, 13; su mediana es (10 + 11) : 2 = 10,5." },
      { p: "Al lanzar un dado, ¿cuál es la probabilidad de obtener un número mayor que 4? (como fracción)", r: "1/3", x: "Sirven el 5 y el 6: 2/6 = 1/3." },
      { p: "En un gráfico circular, ¿cuántos grados ocupa un sector que representa el 30 %?", r: "108", u: "grados", x: "El 30 % de 360° es 0,3 · 360 = 108°." }
    ]
  },

  conceptos: [
    { t: "BARRAS", d: "Gráfico para comparar frecuencias de variables cualitativas o cuantitativas discretas", e: "📊" },
    { t: "HISTOGRAMA", d: "Gráfico de barras contiguas en que cada barra representa un intervalo de valores", e: "📶" },
    { t: "CIRCULAR", d: "Gráfico en que el círculo completo es el total y cada sector un porcentaje", e: "🥧" },
    { t: "LÍNEAS", d: "Gráfico que muestra cómo cambia una variable a lo largo del tiempo", e: "📈" },
    { t: "INTERVALO", d: "Grupo de valores entre un mínimo y un máximo, usado para agrupar datos", e: "📏" },
    { t: "MARCA DE CLASE", d: "Punto medio de un intervalo de datos agrupados", e: "🎯" },
    { t: "FRECUENCIA", d: "Cantidad de veces que se repite un dato", e: "🔁" },
    { t: "CUARTIL", d: "Cada uno de los tres valores que dividen los datos ordenados en cuatro grupos iguales", e: "4️⃣" },
    { t: "PERCENTIL", d: "Cada uno de los valores que dividen los datos ordenados en 100 partes iguales", e: "💯" },
    { t: "MEDIANA", d: "Dato central de los datos ordenados; es igual al segundo cuartil", e: "⚖️" },
    { t: "MUESTRA", d: "Parte de la población que se estudia", e: "🧪" },
    { t: "POBLACIÓN", d: "Conjunto completo de elementos sobre los que se quiere saber algo", e: "👥" },
    { t: "CONTEO", d: "Técnica para saber cuántos resultados o combinaciones hay", e: "🧮" },
    { t: "ÁRBOL", d: "Diagrama con ramas que muestra todas las combinaciones posibles", e: "🌳" },
    { t: "SUCESO", d: "Uno o más resultados de un experimento aleatorio", e: "🎲" },
    { t: "LAPLACE", d: "Regla: probabilidad = casos favorables dividido por casos posibles", e: "🧑‍🏫" },
    { t: "ALEATORIO", d: "Experimento cuyo resultado no se puede saber antes de hacerlo", e: "🎰" },
    { t: "IMPOSIBLE", d: "Suceso que nunca ocurre; su probabilidad es 0", e: "🚫" }
  ],

  preguntas: [
    { p: "¿Qué gráfico conviene para mostrar cómo cambió la temperatura cada hora durante un día?", o: ["Gráfico de líneas", "Gráfico circular", "Histograma", "Gráfico de barras"], x: "El gráfico de líneas muestra bien cómo varía algo a lo largo del tiempo." },
    { p: "¿Qué gráfico conviene para mostrar los votos de una elección de presidente de curso?", o: ["Gráfico de barras", "Gráfico de líneas", "Histograma", "Ninguno"], x: "Los candidatos son una variable cualitativa; las barras permiten comparar sus votos." },
    { p: "¿Qué gráfico conviene para las estaturas de un curso agrupadas en intervalos?", o: ["Histograma", "Gráfico de líneas", "Gráfico circular", "Pictograma"], x: "La estatura es una variable continua; el histograma muestra intervalos con barras contiguas." },
    { p: "En un gráfico circular, el 25 % de los datos ocupa un sector de…", o: ["90°", "25°", "45°", "180°"], x: "El círculo completo mide 360° y el 25 % es un cuarto: 360 : 4 = 90." },
    { p: "¿Cuál es la marca de clase del intervalo [10, 20)?", o: ["15", "10", "20", "30"], x: "La marca de clase es el punto medio: (10 + 20) : 2 = 15." },
    { p: "¿En cuántos grupos dividen los cuartiles a los datos ordenados?", o: ["En 4", "En 3", "En 10", "En 100"], x: "Hay tres cuartiles (Q₁, Q₂ y Q₃) que dejan cuatro grupos con la misma cantidad de datos." },
    { p: "¿A qué medida es igual el segundo cuartil (Q₂)?", o: ["A la mediana", "A la moda", "Al promedio", "Al rango"], x: "Q₂ deja la mitad de los datos a cada lado, igual que la mediana." },
    { p: "¿A qué percentil corresponde el primer cuartil (Q₁)?", o: ["P₂₅", "P₁", "P₅₀", "P₇₅"], x: "Q₁ deja bajo él el 25 % de los datos, igual que el percentil 25." },
    { p: "Si un puntaje está en el percentil 90, ¿qué significa?", o: ["Que el 90 % de los puntajes es menor o igual a él", "Que sacó 90 puntos", "Que acertó el 90 % de las preguntas", "Que el 90 % sacó más que él"], x: "Un percentil indica qué porcentaje de los datos queda bajo ese valor, no el puntaje en sí." },
    { p: "¿Cuál es la mediana de 4, 7, 9, 12 y 15?", o: ["9", "7", "12", "9,4"], x: "Con los datos ordenados, el del centro es 9." },
    { p: "¿Cuál es la mediana de 2, 5, 8 y 10?", o: ["6,5", "5", "8", "6,25"], x: "Hay dos datos centrales, 5 y 8; su promedio es 6,5." },
    { p: "Con los datos ordenados 3, 5, 6, 8, 9, 11, 12 y 14, ¿cuál es el primer cuartil?", o: ["5,5", "5", "6", "8,5"], x: "8 · 1/4 = 2, número entero: se promedian los datos de las posiciones 2 y 3, (5 + 6) : 2 = 5,5." },
    { p: "Antes de calcular un cuartil, ¿qué hay que hacer con los datos?", o: ["Ordenarlos de menor a mayor", "Sumarlos", "Promediarlos", "Elegir los mayores"], x: "Los cuartiles y percentiles son medidas de posición: dependen del orden de los datos." },
    { p: "Hay 3 poleras 👕 y 4 pantalones 👖. ¿Cuántas tenidas distintas se pueden formar?", o: ["12", "7", "34", "3"], x: "Por el principio multiplicativo: 3 · 4 = 12." },
    { p: "Una clave tiene 3 dígitos, cada uno del 0 al 9. ¿Cuántas claves distintas existen?", o: ["1 000", "30", "999", "720"], x: "Cada posición tiene 10 opciones: 10 · 10 · 10 = 1 000." },
    { p: "Se lanza una moneda 🪙 y un dado 🎲. ¿Cuántos resultados posibles hay?", o: ["12", "8", "6", "2"], x: "La moneda tiene 2 resultados y el dado 6: 2 · 6 = 12." },
    { p: "Al lanzar un dado, ¿cuál es la probabilidad de obtener un número par?", o: ["1/2", "1/3", "1/6", "2/3"], x: "Casos favorables: 2, 4 y 6 (3 casos). Casos posibles: 6. 3/6 = 1/2." },
    { p: "En una bolsa hay 3 bolitas rojas y 5 azules. ¿Cuál es la probabilidad de sacar una roja?", o: ["3/8", "3/5", "5/8", "1/3"], x: "Hay 3 casos favorables de 8 posibles." },
    { p: "Al lanzar dos monedas, ¿cuál es la probabilidad de obtener dos caras?", o: ["1/4", "1/2", "1/3", "2/4"], x: "Los resultados posibles son CC, CS, SC y SS (4); solo CC es favorable." },
    { p: "¿Entre qué valores está siempre la probabilidad de un suceso?", o: ["Entre 0 y 1", "Entre 1 y 100", "Entre −1 y 1", "Entre 0 y 10"], x: "0 es un suceso imposible y 1 un suceso seguro. También se puede expresar de 0 % a 100 %." }
  ],

  frases: [
    { f: "Para mostrar cómo cambia algo en el tiempo se usa un gráfico de ___.", o: ["líneas", "torta", "puntos sueltos"] },
    { f: "En un histograma, cada barra representa un ___ de valores.", o: ["intervalo", "porcentaje", "suceso"] },
    { f: "El punto medio de un intervalo se llama marca de ___.", o: ["clase", "frecuencia", "posición"] },
    { f: "Los cuartiles dividen los datos ordenados en ___ grupos iguales.", o: ["cuatro", "tres", "diez"] },
    { f: "El percentil 50 es igual a la ___.", o: ["mediana", "moda", "media"] },
    { f: "Para calcular medidas de posición, primero hay que ___ los datos.", o: ["ordenar", "sumar", "borrar"] },
    { f: "Si hay 2 opciones y luego 5 opciones, en total hay ___ combinaciones.", o: ["10", "7", "25"] },
    { f: "La probabilidad según Laplace es casos favorables dividido por casos ___.", o: ["posibles", "imposibles", "repetidos"] },
    { f: "Un suceso que nunca ocurre tiene probabilidad ___.", o: ["0", "1", "1/2"] },
    { f: "Un suceso seguro tiene probabilidad ___.", o: ["1", "0", "100"] }
  ]
});

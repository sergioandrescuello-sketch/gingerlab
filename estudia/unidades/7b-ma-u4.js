/* 7° básico · Matemática · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-ma-u4",
  curso: "7b", asig: "ma", n: 4,
  titulo: "Población, muestra, tablas, gráficos y probabilidades",

  mate: {
    gen: ["frec_rel", "sector", "frec_acum", "prob_dado", "prob"],
    problemas: [
      { p: "En una encuesta a 25 personas, 10 prefieren el verano. ¿Qué porcentaje es?", r: "40", u: "%", x: "10 : 25 = 0,4, que es el 40 %." },
      { p: "Las frecuencias de una tabla son 5, 8, 4 y 3. ¿Cuántos datos hay en total?", r: "20", u: "datos", x: "5 + 8 + 4 + 3 = 20." },
      { p: "En un gráfico circular, ¿cuántos grados mide un sector que representa el 20 %?", r: "72", u: "grados", x: "El 20 % de 360° es 0,2 · 360 = 72°." },
      { p: "En un gráfico circular, un sector mide 180°. ¿Qué porcentaje representa?", r: "50", u: "%", x: "180° es la mitad de 360°, o sea el 50 %." },
      { p: "Al lanzar un dado, ¿cuál es la probabilidad de obtener un número menor que 5? (como fracción)", r: "2/3", x: "Sirven 1, 2, 3 y 4: 4/6 = 2/3." },
      { p: "En una bolsa hay 4 bolitas rojas y 6 azules. ¿Cuál es la probabilidad de sacar una azul? (como fracción)", r: "3/5", x: "6 azules de 10 bolitas: 6/10 = 3/5." },
      { p: "Se lanzan una moneda y un dado. ¿Cuántos resultados posibles hay?", r: "12", u: "resultados", x: "2 resultados de la moneda por 6 del dado: 2 · 6 = 12." },
      { p: "Una moneda se lanzó 50 veces y salió cara 27 veces. ¿Cuál fue la frecuencia relativa de cara, en %?", r: "54", u: "%", x: "27 : 50 = 0,54, que es el 54 %." }
    ]
  },

  conceptos: [
    { t: "POBLACIÓN", d: "Conjunto completo de personas o cosas que se quiere estudiar", e: "👥" },
    { t: "MUESTRA", d: "Parte de la población que se elige para hacer el estudio", e: "🧪" },
    { t: "VARIABLE ESTADÍSTICA", d: "Característica que se observa y que cambia entre los elementos de la población", e: "🔎" },
    { t: "CUALITATIVA", d: "Variable que se expresa con palabras, como el color favorito", e: "🎨" },
    { t: "CUANTITATIVA", d: "Variable que se expresa con números, como la edad", e: "🔢" },
    { t: "FRECUENCIA", d: "Número de veces que se repite un dato", e: "🔁" },
    { t: "ACUMULADA", d: "Frecuencia que suma la de un dato con la de todos los anteriores", e: "📚" },
    { t: "RELATIVA", d: "Frecuencia que se obtiene dividiendo las veces de un dato por el total de datos", e: "➗" },
    { t: "BARRAS", d: "Gráfico que compara cantidades usando rectángulos", e: "📊" },
    { t: "CIRCULAR", d: "Gráfico que muestra las partes de un total como sectores de un círculo", e: "🥧" },
    { t: "LÍNEAS", d: "Gráfico que muestra cómo cambia un dato a lo largo del tiempo", e: "📈" },
    { t: "ALEATORIO", d: "Experimento cuyo resultado no se puede predecir con seguridad", e: "🎲" },
    { t: "DETERMINISTA", d: "Experimento cuyo resultado se conoce antes de hacerlo", e: "🪨" },
    { t: "ESPACIO MUESTRAL", d: "Conjunto de todos los resultados posibles de un experimento", e: "🗂️" },
    { t: "SUCESO", d: "Uno o varios resultados del espacio muestral que nos interesan", e: "🎯" },
    { t: "LAPLACE", d: "Regla que dice: probabilidad = casos favorables dividido por casos posibles", e: "📜" },
    { t: "SEGURO", d: "Suceso que siempre ocurre; su probabilidad es 1", e: "✅" },
    { t: "IMPOSIBLE", d: "Suceso que nunca ocurre; su probabilidad es 0", e: "🚫" }
  ],

  preguntas: [
    { p: "Se quiere saber el deporte favorito de los alumnos de un colegio y se pregunta a 50 de ellos. ¿Qué son esos 50 alumnos?", o: ["La muestra", "La población", "La variable", "La frecuencia"], x: "Son una parte de la población elegida para el estudio, es decir, la muestra." },
    { p: "¿Cuál de estas variables es cuantitativa?", o: ["Número de hermanos", "Color de ojos", "Comida favorita", "Comuna donde vive"], x: "El número de hermanos se expresa con un número." },
    { p: "¿Cuál de estas variables es cualitativa?", o: ["Animal favorito", "Estatura", "Edad", "Cantidad de mascotas"], x: "El animal favorito se responde con palabras, no con números." },
    { p: "¿Qué es un muestreo aleatorio simple?", o: ["Elegir la muestra al azar, donde todos tienen la misma opción", "Preguntar solo a los amigos", "Preguntar a toda la población", "Elegir solo a los mayores"], x: "En el muestreo aleatorio simple, cada elemento tiene la misma posibilidad de ser elegido." },
    { p: "En los datos 3, 5, 3, 4, 3, 5, ¿cuál es la frecuencia absoluta del 3?", o: ["3", "1", "2", "6"], x: "El 3 aparece tres veces." },
    { p: "Un dato se repite 5 veces en un total de 20 datos. ¿Cuál es su frecuencia relativa porcentual?", o: ["25 %", "5 %", "20 %", "4 %"], x: "5 : 20 = 0,25, y 0,25 · 100 = 25 %." },
    { p: "¿Cuánto suman todas las frecuencias relativas porcentuales de una tabla?", o: ["100 %", "50 %", "Depende de los datos", "1 %"], x: "Las frecuencias relativas juntas representan el total, que es el 100 %." },
    { p: "En una tabla, las frecuencias absolutas son 4, 6 y 5. ¿Cuál es la frecuencia acumulada del tercer dato?", o: ["15", "5", "11", "10"], x: "Se suman todas hasta ese dato: 4 + 6 + 5 = 15." },
    { p: "¿Qué gráfico conviene para mostrar cómo cambió la temperatura durante una semana 🌡️?", o: ["Gráfico de líneas", "Gráfico circular", "Tabla de conteo", "Ninguno"], x: "El gráfico de líneas muestra bien los cambios a lo largo del tiempo." },
    { p: "¿Qué gráfico conviene para mostrar qué parte del total representa cada respuesta?", o: ["Gráfico circular", "Gráfico de líneas", "Plano cartesiano", "Recta numérica"], x: "El gráfico circular muestra las partes de un total." },
    { p: "En un gráfico circular, un sector representa el 25 %. ¿Cuántos grados mide?", o: ["90°", "25°", "45°", "180°"], x: "El círculo completo mide 360°, y el 25 % de 360 es 90." },
    { p: "¿Cuál de estos es un experimento aleatorio?", o: ["Lanzar una moneda 🪙", "Soltar una piedra y ver si cae", "Calentar hielo y ver si se derrite", "Sumar 2 + 2"], x: "No se sabe de antemano si saldrá cara o sello." },
    { p: "¿Cuál es el espacio muestral al lanzar una moneda?", o: ["{cara, sello}", "{cara}", "{1, 2}", "{1, 2, 3, 4, 5, 6}"], x: "Los únicos resultados posibles son cara y sello." },
    { p: "Al lanzar un dado 🎲, ¿cuál es la probabilidad de obtener un 4?", o: ["1/6", "4/6", "1/4", "1/2"], x: "Hay 1 caso favorable de 6 posibles." },
    { p: "Al lanzar un dado, ¿cuál es la probabilidad de obtener un número par?", o: ["1/2", "1/6", "1/3", "2/3"], x: "Hay 3 pares (2, 4 y 6) de 6 resultados: 3/6 = 1/2." },
    { p: "En una bolsa hay 3 bolitas rojas y 7 azules. ¿Cuál es la probabilidad de sacar una roja?", o: ["3/10", "3/7", "7/10", "1/3"], x: "Hay 3 rojas de un total de 10 bolitas." },
    { p: "¿Cuál es la probabilidad de sacar un 7 al lanzar un dado común?", o: ["0", "1/7", "1/6", "1"], x: "Un dado común no tiene el 7, así que es un suceso imposible." },
    { p: "¿Entre qué valores está siempre una probabilidad?", o: ["Entre 0 y 1", "Entre 1 y 10", "Entre −1 y 1", "Entre 0 y 6"], x: "0 es imposible, 1 es seguro, y todo lo demás está entre ellos." },
    { p: "Si se lanza una moneda muchísimas veces, ¿qué pasa con la frecuencia relativa de «cara»?", o: ["Se acerca a 1/2", "Llega a 1", "Se aleja de 1/2", "Queda en 0"], x: "Con muchas repeticiones, la frecuencia relativa se acerca a la probabilidad teórica." },
    { p: "En una ruleta, el sector rojo es más grande que el azul. ¿Qué es más probable?", o: ["Que salga rojo", "Que salga azul", "Las dos son igual de probables", "Ninguna puede salir"], x: "El color con más espacio en la ruleta tiene más posibilidades de salir." }
  ],

  frases: [
    { f: "Una parte de la población que se elige para estudiar se llama ___.", o: ["muestra", "variable", "suceso"] },
    { f: "La estatura es una variable ___.", o: ["cuantitativa", "cualitativa", "aleatoria"] },
    { f: "La cantidad de veces que se repite un dato es su frecuencia ___.", o: ["absoluta", "relativa", "acumulada"] },
    { f: "Para mostrar partes de un total se usa un gráfico ___.", o: ["circular", "de líneas", "cartesiano"] },
    { f: "Lanzar un dado es un experimento ___.", o: ["aleatorio", "determinista", "imposible"] },
    { f: "Todos los resultados posibles forman el espacio ___.", o: ["muestral", "cartesiano", "circular"] },
    { f: "La probabilidad de un suceso seguro es ___.", o: ["1", "0", "1/2"] },
    { f: "La probabilidad de un suceso imposible es ___.", o: ["0", "1", "100"] },
    { f: "Según la regla de Laplace, se dividen los casos favorables por los casos ___.", o: ["posibles", "imposibles", "repetidos"] },
    { f: "La probabilidad de sacar cara al lanzar una moneda es ___.", o: ["1/2", "1/3", "1"] }
  ]
});

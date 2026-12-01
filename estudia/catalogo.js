/* Catálogo de «Estudia jugando» · Gin/Ger Lab
   Para agregar una unidad nueva:
   1. Sube su archivo a la carpeta unidades/ (por ejemplo unidades/1b-cn-u2.js).
   2. En la lista de abajo, cambia esa unidad de  lista:false  a  lista:true.  */
window.EJ = window.EJ || {};

EJ.ASIG = {
  le: { nombre: "Lenguaje", emoji: "📖", c: "#e8467c", c2: "#ff8db3" },
  ma: { nombre: "Matemática", emoji: "🔢", c: "#2f7cf6", c2: "#7fb3ff" },
  cn: { nombre: "Ciencias Naturales", emoji: "🌱", c: "#1fa463", c2: "#6fd8a2" },
  hi: { nombre: "Historia, Geografía y Cs. Sociales", corto: "Historia", emoji: "🗺️", c: "#f47b2a", c2: "#ffb27a" },
  en: { nombre: "Inglés", emoji: "🇬🇧", c: "#7a4ff0", c2: "#b59bff" },
  bi: { nombre: "Biología", emoji: "🧬", c: "#0f9d8a", c2: "#5fd3c2" },
  fi: { nombre: "Física", emoji: "🧲", c: "#3b5bdb", c2: "#8ea2ff" },
  qu: { nombre: "Química", emoji: "⚗️", c: "#c2255c", c2: "#f783ac" },
  cc: { nombre: "Ciencias para la Ciudadanía", emoji: "🌍", c: "#2b8a3e", c2: "#8ce99a" },
  ec: { nombre: "Educación Ciudadana", emoji: "🗳️", c: "#e67700", c2: "#ffc078" },
  fl: { nombre: "Filosofía", emoji: "🤔", c: "#5f3dc4", c2: "#b197fc" }
};

/* u = [número, título, emoji, lista] */
EJ.CURSOS = [
  { id: "1b", nombre: "1° básico", nivel: "basica", asig: {
    ma: [[1, "Números hasta 10, sumas y restas", "🖐️", true], [2, "Formas, números hasta 20 y patrones", "🔷", false], [3, "Sumas y restas hasta 20", "➕", false], [4, "Datos, medidas y figuras", "📏", false]],
    cn: [[1, "Los sentidos y el cuidado del cuerpo", "👃", true], [2, "¿Qué seres vivos me rodean?", "🐞", false], [3, "¿Cómo son los materiales que nos rodean?", "🧱", false], [4, "¿Qué efectos provoca el Sol en nuestro planeta?", "☀️", false]],
    hi: [[1, "Contamos historias", "📅", true], [2, "Vivimos en comunidad", "🏘️", false], [3, "Chile y sus paisajes", "🏔️", false], [4, "Diversidad cultural en Chile y el mundo", "🌎", false]],
    le: [[1, "Unidad 1", "🔤", false], [2, "Unidad 2", "📝", false], [3, "Unidad 3", "📚", false], [4, "Unidad 4", "✏️", false]]
  } },
  { id: "2b", nombre: "2° básico", nivel: "basica", asig: {
    ma: [[1, "Números hasta 50, sumas, restas y calendario", "📅", true], [2, "Números hasta 100, balanzas y posiciones", "⚖️", true], [3, "Sumas y restas hasta 100, medidas, figuras y la hora", "📏", true], [4, "Multiplicación, patrones, gráficos y azar", "📊", true]],
    cn: [[1, "Cuidemos nuestro cuerpo", "🫀", true], [2, "Animales en peligro", "🐋", true], [3, "El agua, fuente de vida", "💧", true], [4, "El tiempo atmosférico", "🌦️", true]],
    hi: [[1, "Los paisajes chilenos", "🏔️", true], [2, "Los pueblos originarios en Chile", "🪶", true], [3, "Chile, una sociedad mestiza y multicultural", "🌎", true], [4, "Vivimos en comunidad", "🤝", true]],
    le: [[1, "¿Para qué sirve la imaginación?", "💭", true], [2, "¿Cómo miramos el mundo?", "👀", true], [3, "¿Cómo nos relacionamos con los demás?", "🤝", true], [4, "¿Es bueno ser curioso?", "🔍", true]]
  } },
  { id: "3b", nombre: "3° básico", nivel: "basica", asig: {
    ma: [[1, "Números hasta 1 000, sumas, restas y cálculo mental", "💯", true], [2, "Patrones, multiplicación, división, figuras 3D y perímetro", "🧊", true], [3, "Tablas del 7 y del 9, el tiempo, gráficos y azar", "⏰", true], [4, "Problemas, fracciones, ubicación, ángulos y masa", "🍕", true]],
    cn: [[1, "El sistema solar", "🪐", true], [2, "Descubriendo la luz y el sonido", "💡", true], [3, "Las plantas", "🌿", true], [4, "Alimentación saludable", "🥗", true]],
    hi: [[1, "Conocemos el planeta Tierra", "🌍", true], [2, "Los antiguos griegos y su legado", "🏛️", true], [3, "Los antiguos romanos y su legado", "🏟️", true], [4, "Aportamos a la vida en comunidad", "🤝", true]],
    le: [[1, "Un abrazo a la infancia", "🤗", true], [2, "¡Salgamos a jugar!", "🪁", true], [3, "Lo mejor de mí", "💌", true], [4, "La experiencia me enseña", "🦊", true], [5, "Voces de niñas", "👧", true]]
  } },
  { id: "4b", nombre: "4° básico", nivel: "basica", asig: {
    ma: [[1, "Números hasta 10 000, operaciones y ecuaciones", "🧮", true], [2, "Ángulos, vistas de figuras 3D, ubicación y movimientos de figuras", "📐", true], [3, "Fracciones y números decimales", "🍕", true], [4, "La hora, el tiempo, longitud, área y volumen", "⏱️", true], [5, "Encuestas, gráficos y experimentos aleatorios", "🎲", true]],
    cn: [[1, "La Tierra en movimiento", "🌋", true], [2, "La materia y las fuerzas", "⚖️", true], [3, "Sistema locomotor y sistema nervioso", "🦴", true], [4, "¿Cómo son los ecosistemas?", "🌳", true]],
    hi: [[1, "Paisajes y recursos naturales de América", "🌎", true], [2, "Las grandes civilizaciones americanas: mayas, aztecas e incas", "🌽", true], [3, "Legado y presente de los pueblos originarios de América", "🪶", true], [4, "Democracia, derechos y participación en Chile", "🗳️", true]],
    le: [[1, "El poder de los libros", "📚", true], [2, "Cada uno es especial", "🦒", true], [3, "Hay lugar para todos", "🌈", true], [4, "Voces de los pueblos", "🗿", true], [5, "Y ahora… ¿qué hago?", "🤔", true]]
  } },
  { id: "5b", nombre: "5° básico", nivel: "basica", asig: {
    ma: [[0, "De los miles a los millones", "☀️", true], [1, "Grandes números, operaciones y patrones", "🧮", true], [2, "Medidas de longitud, rectas, área y plano cartesiano", "📐", true], [3, "Fracciones, números decimales y álgebra", "🍕", true], [4, "Tablas, gráficos, promedio y probabilidades", "📊", true]],
    cn: [[0, "De la materia al agua del planeta", "☀️", true], [1, "El agua en el planeta", "🌊", true], [2, "Seres vivos y alimentación", "🥗", true], [3, "¿Cómo prevenir enfermedades?", "🦠", true], [4, "La electricidad en nuestra vida", "💡", true]],
    hi: [[0, "De América a Chile", "☀️", true], [1, "El territorio chileno y sus características", "🏔️", true], [2, "Expansión y dominio europeo en América", "⛵", true], [3, "La Colonia", "🏛️", true], [4, "Derechos, deberes y participación", "🗳️", true]],
    le: [[0, "Leer, contar y opinar", "☀️", true], [1, "La unión hace la fuerza", "⚽", true], [2, "Emociones que sanan", "💖", true], [3, "Coexistir en armonía", "🌳", true], [4, "Un mundo en movimiento", "🦋", true]]
  } },
  { id: "6b", nombre: "6° básico", nivel: "basica", asig: {
    ma: [[1, "Operaciones, múltiplos, fracciones, decimales y porcentajes", "➗", true], [2, "Patrones en tablas, expresiones algebraicas y ecuaciones", "⚖️", true], [3, "Ángulos, triángulos, teselaciones, área y volumen", "📐", true], [4, "Diagramas, gráficos y experimentos aleatorios", "📊", true]],
    cn: [[2, "La Tierra y los seres vivos", "🌎", true], [3, "Energía y recursos energéticos", "⚡", true], [4, "La materia que nos rodea", "🧊", true]],
    hi: [[1, "Organización política y derechos fundamentales en Chile", "🏛️", true], [2, "Chile en el siglo XIX: Independencia, República y territorio", "🇨🇱", true], [3, "Chile en el siglo XX: democracia, dictadura y transición", "🗳️", true], [4, "Ambientes naturales y regiones de Chile", "🏔️", true]],
    le: [[1, "El poder de la aventura, la imaginación y la creatividad", "🧭", true], [2, "El medioambiente y su protección", "🌳", true], [3, "El ser humano y su vínculo con el cosmos", "🌌", true], [4, "Respetar las diferencias y la igualdad de derechos", "🤝", true]]
  } },
  { id: "7b", nombre: "7° básico", nivel: "basica", asig: {
    ma: [[1, "Números enteros, fracciones, decimales y porcentajes", "➖", true], [2, "Lenguaje algebraico y proporcionalidad", "⚖️", true], [3, "Plano cartesiano, vectores, círculo y construcciones geométricas", "⭕", true], [4, "Población, muestra, tablas, gráficos y probabilidades", "🎲", true]],
    cn: [[1, "La materia en nuestras vidas", "🧪", true], [2, "Las fuerzas y la Tierra", "🌋", true], [3, "¿Cómo se defiende nuestro cuerpo?", "🛡️", true]],
    hi: [[1, "Primeras sociedades agrícolas y civilizaciones", "🌾", true], [2, "La Antigüedad clásica", "🏛️", true], [3, "La Edad Media", "🏰", true], [4, "Civilizaciones de América", "🌽", true]],
    le: [[1, "¿Qué me hace sentir bien?", "💖", true], [2, "¿Cómo construimos comunidad?", "🤝", true], [3, "Somos naturaleza", "🐋", true], [4, "¿Qué nos cuenta el mundo?", "📰", true]]
  } },
  { id: "8b", nombre: "8° básico", nivel: "basica", asig: {
    ma: [[1, "Enteros, racionales, potencias, raíz cuadrada y variaciones porcentuales", "√", true], [2, "Expresiones algebraicas, ecuaciones, inecuaciones y funciones", "📈", true], [3, "Teorema de Pitágoras, transformaciones isométricas, prismas y cilindros", "📐", true], [4, "Gráficos, cuartiles, percentiles, conteo y probabilidades", "🎲", true]],
    cn: [[1, "Nutrición y salud", "🫁", true], [2, "Célula: unidad de vida", "🦠", true], [3, "La energía en nuestro planeta", "⚡", true], [4, "La materia más allá de lo visible", "⚛️", true]],
    hi: [[1, "La Edad Moderna", "🖋️", true], [2, "Sociedad colonial", "⛪", true], [3, "Ideas ilustradas y revoluciones", "💡", true], [4, "La región en América y Chile", "🗺️", true]],
    le: [[1, "¿Dónde empieza el amor?", "💞", true], [2, "¿Es todo como parece?", "🎭", true], [3, "¿Qué queda del pasado?", "🏺", true], [4, "¿Hacia dónde va el futuro?", "🚀", true]]
  } },
  { id: "1m", nombre: "1° medio", nivel: "media" },
  { id: "2m", nombre: "2° medio", nivel: "media" },
  { id: "3m", nombre: "3° medio", nivel: "media" },
  { id: "4m", nombre: "4° medio", nivel: "media" }
];

EJ.JUEGOS = [
  { id: "quiz", nombre: "Cuestionario", emoji: "❓", desc: "Elige la respuesta correcta" },
  { id: "memo", nombre: "Memorice", emoji: "🃏", desc: "Encuentra las parejas" },
  { id: "une", nombre: "Une líneas", emoji: "🔗", desc: "Une cada palabra con su pareja" },
  { id: "frase", nombre: "Completa la frase", emoji: "✍️", desc: "Elige la palabra que falta" },
  { id: "ahorcado", nombre: "Ahorcado", emoji: "🌼", desc: "Adivina la palabra letra por letra" },
  { id: "letras", nombre: "Palabra desordenada", emoji: "🔀", desc: "Ordena las letras" },
  { id: "tarjetas", nombre: "Tarjetas de repaso", emoji: "📇", desc: "Repasa antes de jugar", estudio: true }
];


/* Matemática con juegos de ejercicios (ver mate.js), sin Tarjetas de repaso. Agrega aquí cada curso que ya tenga ejercicios en sus unidades. */
EJ.MATE = EJ.MATE || {};
EJ.MATE["7b"] = true;
EJ.MATE["8b"] = true;
EJ.MATE["3b"] = true;
EJ.MATE["5b"] = true;
EJ.MATE["6b"] = true;
EJ.JUEGOS_MA = [
  { id: "reloj", nombre: "Contra el reloj", emoji: "⏱️", desc: "Resuelve todo lo que puedas en 60 segundos" },
  { id: "problemas", nombre: "Problemas cortos", emoji: "🧩", desc: "Lee, calcula y escribe el resultado" },
  { id: "empareja", nombre: "Empareja", emoji: "🔗", desc: "Une cada operación con su resultado" },
  { id: "memoop", nombre: "Memorice de operaciones", emoji: "🃏", desc: "Encuentra la operación y su resultado" },
  { id: "vf", nombre: "¿Verdadero o falso?", emoji: "✅", desc: "Decide si el resultado está bien" },
  { id: "quiz", nombre: "Cuestionario", emoji: "❓", desc: "Elige la respuesta correcta" }
];

/* Mini libros para imprimir, por curso y asignatura */
EJ.LIBROS = {
  "3b-ma": [
    { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 4 unidades", emoji: "📘", pdf: "libros/3b-ma-libro1.pdf", imprimir: "libros/3b-ma-libro1-imprimir.pdf" },
    { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 4 unidades", emoji: "📗", pdf: "libros/3b-ma-libro2.pdf", imprimir: "libros/3b-ma-libro2-imprimir.pdf" },
    { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/3b-ma-libro3-soluciones.pdf", imprimir: "libros/3b-ma-libro3-soluciones-imprimir.pdf" }
  ],
  "7b-ma": [
    { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 4 unidades", emoji: "📘", pdf: "libros/7b-ma-libro1.pdf", imprimir: "libros/7b-ma-libro1-imprimir.pdf" },
    { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 4 unidades", emoji: "📗", pdf: "libros/7b-ma-libro2.pdf", imprimir: "libros/7b-ma-libro2-imprimir.pdf" },
    { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/7b-ma-libro3-soluciones.pdf", imprimir: "libros/7b-ma-libro3-soluciones-imprimir.pdf" }
  ],
  "8b-ma": [
    { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 4 unidades", emoji: "📘", pdf: "libros/8b-ma-libro1.pdf", imprimir: "libros/8b-ma-libro1-imprimir.pdf" },
    { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 4 unidades", emoji: "📗", pdf: "libros/8b-ma-libro2.pdf", imprimir: "libros/8b-ma-libro2-imprimir.pdf" },
    { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/8b-ma-libro3-soluciones.pdf", imprimir: "libros/8b-ma-libro3-soluciones-imprimir.pdf" }
  ],
  "5b-ma": [
    { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 4 unidades", emoji: "📘", pdf: "libros/5b-ma-libro1.pdf", imprimir: "libros/5b-ma-libro1-imprimir.pdf" },
    { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 4 unidades", emoji: "📗", pdf: "libros/5b-ma-libro2.pdf", imprimir: "libros/5b-ma-libro2-imprimir.pdf" },
    { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/5b-ma-libro3-soluciones.pdf", imprimir: "libros/5b-ma-libro3-soluciones-imprimir.pdf" }
  ],
  "6b-ma": [
    { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 4 unidades", emoji: "📘", pdf: "libros/6b-ma-libro1.pdf", imprimir: "libros/6b-ma-libro1-imprimir.pdf" },
    { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 4 unidades", emoji: "📗", pdf: "libros/6b-ma-libro2.pdf", imprimir: "libros/6b-ma-libro2-imprimir.pdf" },
    { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/6b-ma-libro3-soluciones.pdf", imprimir: "libros/6b-ma-libro3-soluciones-imprimir.pdf" }
  ]
};

/* Matemática 4° básico: juegos de ejercicios y mini libros */
EJ.MATE["4b"] = true;
EJ.LIBROS["4b-ma"] = [
  { titulo: "Libro 1 · Ejercicios", desc: "30 ejercicios de las 5 unidades", emoji: "📘", pdf: "libros/4b-ma-libro1.pdf", imprimir: "libros/4b-ma-libro1-imprimir.pdf" },
  { titulo: "Libro 2 · Ejercicios", desc: "Otros 30 ejercicios de las 5 unidades", emoji: "📗", pdf: "libros/4b-ma-libro2.pdf", imprimir: "libros/4b-ma-libro2-imprimir.pdf" },
  { titulo: "Libro 3 · Soluciones", desc: "Los 60 ejercicios resueltos paso a paso", emoji: "📙", pdf: "libros/4b-ma-libro3-soluciones.pdf", imprimir: "libros/4b-ma-libro3-soluciones-imprimir.pdf" }
];

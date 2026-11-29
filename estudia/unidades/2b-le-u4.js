/* 2° básico · Lenguaje y Comunicación · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-le-u4",
  curso: "2b", asig: "le", n: 4,
  titulo: "¿Es bueno ser curioso?",

  conceptos: [
    { t: "CURIOSO", d: "Que tiene ganas de aprender lo que no conoce", e: "🧐" },
    { t: "ASOMBRO", d: "Lo que sentimos cuando algo nos sorprende", e: "😮" },
    { t: "PREGUNTA", d: "La hacemos para saber más; empieza con ¿", e: "❔" },
    { t: "ASTRONAUTA", d: "Persona que viaja al espacio", e: "🚀" },
    { t: "LUNA", d: "Satélite de la Tierra que brilla de noche", e: "🌙" },
    { t: "REFLEJO", d: "Imagen que vemos en el agua o en un espejo", e: "🌊" },
    { t: "RÉCORD", d: "La mejor marca lograda en algo", e: "🏆" },
    { t: "TEATRO", d: "Lugar donde actores representan una historia", e: "🎭" },
    { t: "DRAMATIZAR", d: "Actuar una historia como si fueras el personaje", e: "🎬" },
    { t: "CAPERUCITA", d: "Niña de capa roja que visita a su abuelita", e: "👧" },
    { t: "LOBO", d: "Personaje feroz de muchos cuentos", e: "🐺" },
    { t: "PULPO", d: "Animal marino con ocho brazos y tres corazones", e: "🐙" },
    { t: "TIBURÓN", d: "Pez cazador con varias filas de dientes", e: "🦈" },
    { t: "AMPOLLETA", d: "Objeto que da luz cuando se enciende su filamento", e: "💡" },
    { t: "CASETE", d: "Cinta antigua donde se grababa música", e: "📼" },
    { t: "SINGULAR", d: "Cuando nombramos uno solo: gato, casa", e: "👤" },
    { t: "PLURAL", d: "Cuando nombramos más de uno: gatos, casas", e: "👥" },
    { t: "GUATA", d: "Palabra de pueblos originarios que significa estómago", e: "🍽️" }
  ],

  preguntas: [
    { p: "¿Qué significa ser curioso?", o: ["Tener ganas de aprender cosas nuevas", "No querer saber nada", "Estar siempre aburrido"], x: "La curiosidad nos lleva a preguntar y descubrir." },
    { p: "¿En qué año caminaron por primera vez astronautas sobre la Luna?", o: ["1969", "2019", "1810", "2000"], x: "Fue el 20 de julio de 1969, en la misión Apolo 11." },
    { p: "¿Quién fue el primer astronauta en caminar sobre la Luna?", o: ["Neil Armstrong", "Cristóbal Colón", "Arturo Prat"], x: "Neil Armstrong bajó primero; luego lo siguió Edwin Aldrin." },
    { p: "¿Cuántos corazones tiene un pulpo?", o: ["3", "1", "2", "8"], x: "¡El pulpo tiene tres corazones!" },
    { p: "¿Para qué cambia de color el pulpo?", o: ["Para camuflarse", "Para bailar", "Para dormir"], x: "Así se confunde con las rocas y espera a sus presas." },
    { p: "¿Qué palabra está en plural?", o: ["Gatos", "Gato", "Mesa", "Flor"], x: "Plural es más de uno: gatos." },
    { p: "¿Qué palabra está en singular?", o: ["Árbol", "Árboles", "Niños", "Casas"], x: "Singular es uno solo: árbol." },
    { p: "¿Qué frase está bien escrita?", o: ["Las casas blancas", "La casas blanco", "Los casa blancas"], x: "Todas las palabras deben concordar: femenino y plural." },
    { p: "¿Qué frase está bien escrita?", o: ["El perro negro", "La perro negra", "Los perro negro"], x: "Todas las palabras deben concordar: masculino y singular." },
    { p: "Hacerme preguntas mientras leo me ayuda a…", o: ["Entender mejor el texto", "Leer sin pensar", "Olvidar la historia"], x: "Por ejemplo: ¿qué pasará? ¿qué significa esta palabra?" },
    { p: "¿Qué es relacionar un texto con mis experiencias?", o: ["Pensar si me ha pasado algo parecido", "Copiar el texto", "Saltarme páginas"], x: "Así entiendo mejor lo que sienten los personajes." },
    { p: "En el cuento de Caperucita Roja, ¿quién se disfraza de abuelita?", o: ["El lobo", "El cazador", "La mamá"], x: "El lobo se pone la ropa de la abuela para engañar a la niña." },
    { p: "¿Qué es un récord?", o: ["La mejor marca lograda en algo", "Un tipo de pan", "Un instrumento musical"], x: "Por ejemplo: resolver un cubo mágico en el menor tiempo." },
    { p: "¿Qué significa asombrarse?", o: ["Sorprenderse", "Aburrirse", "Dormirse"], x: "Nos asombramos con algo nuevo o increíble." },
    { p: "Para dramatizar a un personaje debo…", o: ["Hablar y moverme como él", "Leer en silencio", "Quedarme sentado sin hablar"], x: "También ayuda vestirse como el personaje y hablar fuerte." },
    { p: "¿Qué tiene dentro una ampolleta que brilla y da luz?", o: ["Un filamento", "Agua", "Arena"], x: "La corriente calienta el filamento y este brilla." },
    { p: "¿Qué significa la palabra «guata»?", o: ["Estómago", "Cabeza", "Pie"], x: "Es una palabra que heredamos de los pueblos originarios." },
    { p: "¿Qué encontramos en un artículo informativo?", o: ["Datos reales y curiosos", "Hechizos y dragones", "Solo chistes"], x: "Los artículos informativos enseñan cosas que son verdad." },
    { p: "¿Qué objeto antiguo se usaba para escuchar música grabada?", o: ["El casete", "El celular", "La tablet"], x: "Antes de los celulares, la música se grababa en cintas." }
  ],

  frases: [
    { f: "Una persona ___ quiere aprender lo que no conoce.", o: ["curiosa", "aburrida", "dormida"] },
    { f: "Los ___ viajan al espacio en naves.", o: ["astronautas", "bomberos", "carteros"] },
    { f: "El pulpo tiene ___ corazones.", o: ["tres", "dos", "ocho"] },
    { f: "«Gatos» está en ___ porque nombra a varios.", o: ["plural", "singular", "mayúscula"] },
    { f: "Decimos «las flores ___».", o: ["rojas", "rojo", "roja"] },
    { f: "Decimos «el niño ___».", o: ["contento", "contentos", "contentas"] },
    { f: "Caperucita llevaba comida a su ___.", o: ["abuelita", "maestra", "vecina"] },
    { f: "Cuando algo nos sorprende sentimos ___.", o: ["asombro", "sueño", "hambre"] },
    { f: "En el ___ los actores representan historias.", o: ["teatro", "banco", "mercado"] },
    { f: "El tiburón tiene varias filas de ___.", o: ["dientes", "alas", "patas"] }
  ]
});

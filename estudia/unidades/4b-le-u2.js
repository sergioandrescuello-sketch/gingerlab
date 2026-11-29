/* 4° básico · Lenguaje y Comunicación · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-le-u2",
  curso: "4b", asig: "le", n: 2,
  titulo: "Cada uno es especial",

  conceptos: [
    { t: "POEMA", d: "Texto literario que expresa emociones e ideas, casi siempre en verso", e: "📜" },
    { t: "VERSO", d: "Cada una de las líneas de un poema", e: "✍️" },
    { t: "ESTROFA", d: "Grupo de versos dentro de un poema", e: "🧱" },
    { t: "RIMA", d: "Sonidos que se repiten al final de los versos", e: "🎵" },
    { t: "ENTONACIÓN", d: "Forma de subir y bajar la voz al leer para mostrar sentimientos", e: "🎤" },
    { t: "VISUALIZAR", d: "Imaginar los seres, lugares y sentimientos de los que habla un texto", e: "🧠" },
    { t: "ARTÍCULO", d: "Texto informativo con título, introducción y párrafos con datos sobre un tema", e: "📰" },
    { t: "INTRODUCCIÓN", d: "Primer párrafo de un artículo, que presenta el tema", e: "🚪" },
    { t: "SUBTÍTULO", d: "Título más pequeño que ordena la información dentro de un texto", e: "🔖" },
    { t: "PREFIJO", d: "Parte que se agrega antes de la raíz, como semi- en semiacuático", e: "⬅️" },
    { t: "SUFIJO", d: "Parte que se agrega después de la raíz, como -oso en venenoso", e: "➡️" },
    { t: "RAÍZ", d: "Parte de la palabra que lleva su significado principal", e: "🌱" },
    { t: "DERIVADA", d: "Palabra formada por una raíz más un prefijo o un sufijo", e: "🧩" },
    { t: "HÁBITAT", d: "Lugar donde vive y se desarrolla un animal o una planta", e: "🏞️" },
    { t: "ENDÉMICO", d: "Que vive de forma natural solo en un lugar del mundo", e: "📍" },
    { t: "ABAZONES", d: "Bolsas de piel en la boca que algunos animales usan para guardar comida", e: "🐹" },
    { t: "FÁBULA", d: "Narración breve, casi siempre con animales, que deja una enseñanza", e: "🦊" },
    { t: "MORALEJA", d: "Enseñanza que deja una fábula", e: "💡" }
  ],

  preguntas: [
    { p: "¿Qué es un poema?", o: ["Un texto que expresa emociones e ideas con un lenguaje especial", "Una noticia del diario", "Una lista de compras", "Un texto con instrucciones"], x: "Los poemas usan el lenguaje figurado y casi siempre se escriben en verso." },
    { p: "¿Cómo se llama cada línea de un poema?", o: ["Verso", "Estrofa", "Párrafo", "Título"], x: "Varios versos juntos forman una estrofa." },
    { p: "¿Qué es una estrofa?", o: ["Un grupo de versos", "Una sola letra", "El nombre del poeta", "El dibujo del poema"], x: "Los poemas suelen dividirse en estrofas separadas por un espacio." },
    { p: "¿Para qué sirve visualizar al leer un poema?", o: ["Para imaginar lo que expresa y comprenderlo mejor", "Para leer más rápido", "Para no tener que leerlo", "Para contar las palabras"], x: "Visualizar es formar imágenes en la mente con lo que dicen los versos." },
    { p: "¿Por qué dos personas pueden leer el mismo poema con distinta entonación?", o: ["Porque cada una lo siente e interpreta a su manera", "Porque uno de los dos lo leyó mal", "Porque el poema cambió", "Porque no sabían leer"], x: "La entonación se relaciona con las ideas y sentimientos que cada lector percibe." },
    { p: "En «Las gafas de la jirafa», ¿qué le pasaba a la jirafa Rafaela sin sus anteojos?", o: ["Confundía unas cosas con otras", "Volaba muy alto", "Cantaba muy fuerte", "Se quedaba dormida"], x: "Desde tan arriba no veía bien y lo mezclaba todo." },
    { p: "¿Qué defienden los poemas de Gloria Fuertes sobre el burro?", o: ["Que no es justo burlarse de él, porque trabaja mucho", "Que el burro es el más rápido de todos", "Que los burros van a la escuela", "Que el burro es un animal salvaje"], x: "Los poemas nos invitan a no usar «burro» como insulto." },
    { p: "¿Qué es un artículo informativo?", o: ["Un texto que entrega datos sobre un tema", "Un cuento de hadas", "Una canción de cuna", "Un chiste"], x: "Su propósito es que el lector sepa más sobre el tema." },
    { p: "¿Qué parte del artículo presenta el tema y motiva a leer?", o: ["La introducción", "La última imagen", "La fuente", "La fecha"], x: "Después vienen los párrafos con datos más específicos." },
    { p: "¿Para qué sirven los subtítulos en un artículo?", o: ["Para ordenar la información por temas", "Para decorar la página", "Para que el texto sea más largo", "Para poner rimas"], x: "Cada subtítulo anuncia de qué tratará esa parte." },
    { p: "¿Dónde vive de forma natural el ornitorrinco?", o: ["En el este de Australia y en Tasmania", "En el desierto de Atacama", "En el Polo Norte", "En la selva amazónica"], x: "Es endémico de esa zona: no vive en ningún otro lugar en estado natural." },
    { p: "¿Qué tiene de sorprendente el ornitorrinco?", o: ["Es un mamífero que pone huevos", "Es un pez que vuela", "Es un ave sin plumas que maúlla", "Es un insecto gigante"], x: "Además, los machos tienen espolones con veneno en las patas traseras." },
    { p: "¿Qué significa «venenoso»?", o: ["Que tiene veneno", "Que no tiene veneno", "Que está lleno de agua", "Que es medio animal"], x: "Viene de veneno + el sufijo -oso, que indica que tiene esa cualidad." },
    { p: "¿Qué significa el prefijo semi- en «semiacuático»?", o: ["Medio o casi", "Muy grande", "Sin nada", "Otra vez"], x: "Un animal semiacuático vive en parte en el agua y en parte fuera de ella." },
    { p: "¿Dónde vive el suricato?", o: ["En desiertos del sur de África", "En los hielos de la Antártica", "En los bosques de Chile", "En el fondo del mar"], x: "Habita los desiertos de Kalahari y de Namib, en grupos grandes." },
    { p: "¿Qué conector introduce una idea que contradice o limita la anterior?", o: ["pero", "además", "también", "es decir"], x: "Ejemplo: viven en todo el océano, pero se juntan donde hay alimento." },
    { p: "¿Qué conector sirve para explicar mejor la idea anterior?", o: ["es decir", "pero", "sin embargo", "luego"], x: "«Es decir» y «esto es» introducen una explicación." },
    { p: "En la fábula del ciervo y la fuente, ¿qué lo salvó del perro?", o: ["Sus patas delgadas", "Sus cuernos enramados", "Un cazador", "Un río profundo"], x: "Los cuernos que tanto admiraba se le enredaban en las ramas." },
    { p: "¿Qué enseña la fábula del ciervo?", o: ["Lo que parece feo puede ser muy útil", "Hay que mirarse siempre al espejo", "Los perros son malos", "Hay que tener cuernos grandes"], x: "No debemos dejarnos llevar solo por las apariencias." },
    { p: "Al exponer frente al curso, ¿qué es recomendable?", o: ["Hablar claro y apoyarse con imágenes", "Leer en voz muy baja", "Darle la espalda al público", "Hablar lo más rápido posible"], x: "Las fotos o dibujos ayudan a explicar y mantienen la atención." }
  ],

  frases: [
    { f: "Cada línea de un poema se llama ___.", o: ["verso", "párrafo", "capítulo"] },
    { f: "Un grupo de versos forma una ___.", o: ["estrofa", "noticia", "moraleja"] },
    { f: "La ___ es la enseñanza de una fábula.", o: ["moraleja", "rima", "raíz"] },
    { f: "El ___ es el lugar donde vive un animal.", o: ["hábitat", "verso", "sufijo"] },
    { f: "El ornitorrinco es un mamífero que pone ___.", o: ["huevos", "plumas", "semillas"] },
    { f: "En «venenoso», -oso es un ___.", o: ["sufijo", "prefijo", "verso"] },
    { f: "En «semiacuático», semi- es un ___.", o: ["prefijo", "sufijo", "título"] },
    { f: "El primer párrafo de un artículo es la ___.", o: ["introducción", "moraleja", "estrofa"] },
    { f: "El suricato vive en el ___.", o: ["desierto", "océano", "polo"] },
    { f: "La cola del ornitorrinco se parece a la de un ___.", o: ["castor", "caballo", "pájaro"] }
  ]
});

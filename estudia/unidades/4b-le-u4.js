/* 4° básico · Lenguaje y Comunicación · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-le-u4",
  curso: "4b", asig: "le", n: 4,
  titulo: "Voces de los pueblos",

  conceptos: [
    { t: "MITO", d: "Relato sagrado que explica cómo un pueblo entendía el origen del mundo", e: "🌌" },
    { t: "LEYENDA", d: "Relato sobre un lugar o una tradición que mezcla hechos reales con imaginados", e: "🏔️" },
    { t: "ORAL", d: "Forma de transmitir relatos hablando, de los mayores a los niños", e: "🗣️" },
    { t: "AMBIENTE", d: "Espacio donde se desarrolla una historia: físico, sicológico y social", e: "🏞️" },
    { t: "ESCENARIO", d: "Lugar donde suceden los hechos; es el ambiente físico", e: "🗺️" },
    { t: "ATMÓSFERA", d: "Clima de emociones de una historia; es el ambiente sicológico", e: "🌤️" },
    { t: "COSTUMBRES", d: "Formas de vivir de una sociedad, que forman el ambiente social", e: "🏘️" },
    { t: "CONTEXTO", d: "Palabras y oraciones que rodean a una palabra y ayudan a entenderla", e: "🔍" },
    { t: "SINÓNIMO", d: "Palabra que significa lo mismo o casi lo mismo que otra", e: "🟰" },
    { t: "ACEPCIÓN", d: "Cada uno de los significados que puede tener una palabra", e: "📘" },
    { t: "DICCIONARIO", d: "Libro donde buscamos el significado de las palabras", e: "📕" },
    { t: "CRONOLÓGICO", d: "Orden en que los hechos ocurrieron en el tiempo", e: "⏳" },
    { t: "PRETÉRITO", d: "Tiempo verbal para contar hechos pasados, como soñaba o llegó", e: "⌛" },
    { t: "FUNDACIÓN", d: "Creación de una ciudad, como la de Santiago junto al río Mapocho", e: "🏰" },
    { t: "PEHUÉN", d: "Nombre mapuche de la araucaria, el árbol que da piñones", e: "🌲" },
    { t: "MACHI", d: "Persona sabia del pueblo mapuche que sana y guía ceremonias", e: "🌿" },
    { t: "RAPANUI", d: "Pueblo de Isla de Pascua, cuyo dios creador es Make-Make", e: "🗿" },
    { t: "CÓMIC", d: "Historia contada con dibujos en viñetas y globos de diálogo", e: "💬" }
  ],

  preguntas: [
    { p: "¿Cómo se transmitían los mitos y las leyendas en sus orígenes?", o: ["De forma oral, de generación en generación", "Por correo electrónico", "En diarios impresos", "Por televisión"], x: "Los mayores los contaban a los niños, y así cambiaban un poco con cada versión." },
    { p: "¿Qué es un mito?", o: ["Un relato sagrado sobre el origen del mundo y de un pueblo", "Una noticia reciente", "Un texto que enseña a cocinar", "Un poema sobre animales"], x: "Los mitos muestran cómo los pueblos entendían su existencia." },
    { p: "¿En qué se diferencia una leyenda de un mito?", o: ["Habla de un lugar o tradición y mezcla hechos reales con imaginados", "Siempre ocurre en otro planeta", "Es un texto científico", "No tiene personajes"], x: "Las leyendas se basan en algo real de una localidad y le agregan elementos imaginados." },
    { p: "¿Qué es el ambiente físico de una narración?", o: ["El lugar donde ocurren los hechos", "Lo que sienten los personajes", "El nombre del autor", "La moraleja"], x: "El ambiente sicológico son las emociones, y el social, las costumbres de la época." },
    { p: "Si en una historia todos viven en paz y armonía, ¿qué ambiente describe eso?", o: ["El sicológico", "El físico", "El numérico"], x: "El ambiente sicológico es el clima emocional de la historia." },
    { p: "En la leyenda «Las campanas de Rere», ¿qué hicieron con el oro y la plata?", o: ["Los fundieron para hacer las campanas de la iglesia", "Los enterraron en el bosque", "Los regalaron a los buscadores", "Los tiraron al río"], x: "Así protegieron su pueblo de los buscadores de oro." },
    { p: "Según «Las campanas de Rere», ¿cuál era la verdadera riqueza del pueblo?", o: ["La amistad y la armonía entre mapuche y españoles", "Sus joyas de plata", "Sus utensilios de oro", "Sus caminos de piedra"], x: "Las campanas quedaron como símbolo de la unión del pueblo." },
    { p: "En el mito rapanui, ¿qué vio Make-Make en una calabaza con agua?", o: ["El reflejo de su propio rostro", "Un pez dorado", "Una estrella fugaz", "Un mapa de la isla"], x: "Esa imagen le dio la idea de crear un ser parecido a él." },
    { p: "En el mito mapuche de la creación, ¿qué eran el sol y la luna?", o: ["Ventanas por las que miraban el Poderoso y la madre del joven", "Dos piedras de un volcán", "Dos aves gigantes", "Dos ríos"], x: "De día miraba el Poderoso (el sol) y de noche la madre (la luna)." },
    { p: "En la leyenda del pehuén, ¿por qué al principio nadie comía piñones?", o: ["Porque creían que eran venenosos", "Porque eran muy pequeños", "Porque no había árboles", "Porque eran de piedra"], x: "Un anciano les enseñó a hervirlos o tostarlos y así se salvaron del hambre." },
    { p: "¿Qué es un relato histórico?", o: ["Un texto que narra hechos reales del pasado en orden", "Un cuento inventado sobre dragones", "Un poema con rimas", "Un texto que da instrucciones"], x: "Entrega fechas, lugares, causas y consecuencias." },
    { p: "Al leer un relato histórico, ¿qué conviene destacar?", o: ["Fechas, nombres, hechos y lugares", "Solo los dibujos", "Las palabras más largas", "Las comas"], x: "Así puedes relacionar los datos y entender mejor lo ocurrido." },
    { p: "¿En qué valle fundó Pedro de Valdivia la ciudad de Santiago?", o: ["En el valle del Mapocho", "En el valle del Elqui", "En el desierto de Atacama", "En la isla de Chiloé"], x: "Eligió ese lugar por su agua, sus cultivos y su buena ubicación." },
    { p: "¿Qué es una acepción?", o: ["Cada significado distinto de una palabra", "Un tipo de leyenda", "Una letra muda", "Un signo de puntuación"], x: "Una palabra puede tener una, dos o más acepciones según el contexto." },
    { p: "Si los antiguos habitantes sabían de «irrigación», ¿qué sabían hacer?", o: ["Regar sus terrenos", "Hacer joyas", "Construir barcos", "Hablar otro idioma"], x: "Esa es la acepción que corresponde al contexto de los cultivos." },
    { p: "¿Cuál es un sinónimo de «en vano»?", o: ["Inútilmente", "Rápidamente", "Felizmente", "En un vaso"], x: "Buscar en vano es buscar sin encontrar nada." },
    { p: "¿Cuál está bien escrita?", o: ["cultivaban", "cultivavan", "cultibaban", "cultivavam"], x: "Los verbos terminados en -ar forman el pasado con -aba, siempre con b." },
    { p: "¿Cuál de estas palabras se escribe con v por ser un adjetivo?", o: ["brava", "soñaba", "caminaba", "llegaba"], x: "Adjetivos como brava, esclava u octava terminan en -ava con v." },
    { p: "En «Valdivia soñaba con descubrir territorios», ¿qué expresa el verbo soñaba?", o: ["Una acción del pasado sin inicio ni fin claros", "Una acción del futuro", "Una orden", "Una pregunta"], x: "Es el pretérito imperfecto; para hacer avanzar la historia se usa el perfecto simple, como llegó." },
    { p: "Para exponer con apoyo de imágenes, ¿qué conviene usar?", o: ["Mapas, pinturas o fotografías relacionadas con el tema", "Cualquier dibujo aunque no tenga relación", "Ninguna imagen", "Solo textos muy largos"], x: "Las imágenes deben complementar o aclarar lo que explicas." }
  ],

  frases: [
    { f: "El ___ explica cómo un pueblo entendía el origen del mundo.", o: ["mito", "afiche", "titular"] },
    { f: "Las leyendas mezclan hechos reales con elementos ___.", o: ["imaginados", "científicos", "matemáticos"] },
    { f: "Los mitos y leyendas se contaban primero en forma ___.", o: ["oral", "digital", "escrita"] },
    { f: "El lugar donde ocurre una historia es el ambiente ___.", o: ["físico", "sicológico", "social"] },
    { f: "Las emociones de los personajes forman el ambiente ___.", o: ["sicológico", "físico", "geográfico"] },
    { f: "Un relato histórico cuenta los hechos en orden ___.", o: ["cronológico", "alfabético", "inventado"] },
    { f: "Pedro de Valdivia fundó la ciudad de ___.", o: ["Santiago", "Arica", "Punta Arenas"] },
    { f: "El pehuén es el árbol que da ___.", o: ["piñones", "manzanas", "nueces"] },
    { f: "Cada significado de una palabra es una ___.", o: ["acepción", "estrofa", "leyenda"] },
    { f: "Los verbos como «cantaba» terminan en -aba con ___.", o: ["b", "v", "h"] }
  ]
});

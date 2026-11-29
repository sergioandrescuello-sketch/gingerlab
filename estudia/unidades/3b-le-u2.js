/* 3° básico · Lenguaje y Comunicación · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-le-u2",
  curso: "3b", asig: "le", n: 2,
  titulo: "¡Salgamos a jugar!",

  conceptos: [
    { t: "POEMA", d: "Texto literario que expresa sentimientos con un lenguaje especial", e: "📜" },
    { t: "VERSO", d: "Cada una de las líneas de un poema", e: "✒️" },
    { t: "ESTROFA", d: "Grupo de versos separado de otro por un espacio", e: "🧱" },
    { t: "RIMA", d: "Cuando dos versos terminan con sonidos parecidos", e: "🎵" },
    { t: "RITMO", d: "La música que se siente al leer un poema en voz alta", e: "🥁" },
    { t: "POETA", d: "Persona que escribe poemas", e: "🖋️" },
    { t: "INSTRUCTIVO", d: "Texto que explica paso a paso cómo hacer algo", e: "📋" },
    { t: "PASOS", d: "Partes ordenadas de un instructivo, del primero al último", e: "👣" },
    { t: "MATERIALES", d: "Lo que se necesita para hacer lo que explica un instructivo", e: "🧰" },
    { t: "ADJETIVO", d: "Palabra que dice cómo es un sustantivo", e: "🎨" },
    { t: "DICCIONARIO", d: "Libro donde buscamos qué significan las palabras", e: "📖" },
    { t: "TROMPO", d: "Juguete que baila girando sobre su punta", e: "🌀" },
    { t: "VOLANTÍN", d: "Juguete de papel que se eleva con el viento atado a un hilo", e: "🪁" },
    { t: "RONDA", d: "Juego en que niños y niñas giran tomados de las manos", e: "🫶" },
    { t: "COLUMPIO", d: "Asiento colgado que se mueve hacia adelante y hacia atrás", e: "🎠" },
    { t: "DIÉRESIS", d: "Dos puntitos sobre la ü para que suene, como en pingüino", e: "🐧" },
    { t: "INTERPRETAR", d: "Explicar con tus palabras lo que quiere decir un verso", e: "💡" },
    { t: "ALFABÉTICO", d: "Orden de las palabras según las letras del abecedario", e: "🔤" }
  ],

  preguntas: [
    { p: "¿Qué es un poema?", o: ["Un texto que expresa sentimientos con lenguaje especial", "Un texto con pasos para armar algo", "Una noticia del día", "Una carta formal"], x: "Los poemas juegan con las palabras, el sonido y el ritmo." },
    { p: "¿Cómo se llama cada línea de un poema?", o: ["Verso", "Párrafo", "Capítulo", "Titular"], x: "Los poemas se escriben en versos; los cuentos, en párrafos." },
    { p: "¿Qué es una estrofa?", o: ["Un grupo de versos", "Una sola letra", "El nombre del poeta"], x: "Las estrofas se separan con un espacio en blanco." },
    { p: "¿Qué palabras riman?", o: ["Canción y corazón", "Sol y mesa", "Gato y lápiz", "Luna y perro"], x: "Riman porque terminan con el mismo sonido: -ón." },
    { p: "¿Qué es el lenguaje figurado?", o: ["Usar palabras con un sentido distinto al de siempre", "Escribir con dibujos", "Hablar en otro idioma", "Escribir solo números"], x: "Decir que un volantín es «un pájaro de papel» es lenguaje figurado." },
    { p: "Si un poema dice que el volantín es «un pájaro de papel», ¿qué quiere decir?", o: ["Que vuela alto como un pájaro", "Que tiene plumas de verdad", "Que canta en las mañanas"], x: "El poeta compara el volantín con un pájaro porque ambos vuelan." },
    { p: "¿Cuál es una buena estrategia para entender un poema?", o: ["Relacionarlo con lo que sabes o has vivido", "Leer solo el título", "Saltarse los versos difíciles"], x: "Si has jugado al trompo, entiendes mejor un poema sobre el trompo." },
    { p: "¿Para qué sirve un texto instructivo?", o: ["Para explicar cómo hacer algo paso a paso", "Para contar un sueño", "Para expresar amor", "Para informar una noticia"], x: "Los instructivos ordenan los pasos desde el inicio hasta el final." },
    { p: "¿Qué tienen los instructivos?", o: ["Materiales y pasos ordenados", "Rimas y estrofas", "Titular y bajada", "Vocativo y firma"], x: "Además suelen tener imágenes que ayudan a entender cada paso." },
    { p: "¿Para qué sirven las imágenes en un instructivo?", o: ["Para entender mejor cada paso", "Solo para adornar", "Para que no se lea"], x: "Ver el dibujo del paso ayuda a hacerlo bien." },
    { p: "¿Qué pasa si un instructivo tiene los pasos desordenados?", o: ["Es difícil hacer bien la tarea", "Queda más fácil", "No pasa nada"], x: "El orden de los pasos es muy importante." },
    { p: "En «los pies separados», ¿cuál es el adjetivo?", o: ["separados", "los", "pies"], x: "«Separados» dice cómo están los pies." },
    { p: "¿Qué grupo está bien escrito?", o: ["la espalda derecha", "la espalda derecho", "las espalda derecha"], x: "El adjetivo concuerda con el sustantivo en género y número." },
    { p: "¿Qué palabra está bien escrita?", o: ["juguete", "jugete", "guguete"], x: "Para que la g suene suave con e, escribimos gue: ju-gue-te." },
    { p: "¿En qué palabra se pronuncia la u?", o: ["Pingüino", "Guitarra", "Guiso", "Hoguera"], x: "La diéresis (ü) indica que la u sí suena." },
    { p: "¿Cómo suena la g en «girasol»?", o: ["Fuerte, como la j", "Suave, como en gato", "No suena"], x: "Con e y con i, la g suena fuerte: gente, girasol." },
    { p: "¿Qué palabra va primero en orden alfabético?", o: ["diminuto", "fragante", "infinita", "suave"], x: "D va antes que F, I y S en el abecedario." },
    { p: "¿Qué podemos hacer si no conocemos una palabra?", o: ["Buscarla en el diccionario", "Ignorarla siempre", "Borrarla del libro"], x: "El diccionario nos da su significado y sinónimos." },
    { p: "¿Cómo debe ser el lenguaje de un instructivo?", o: ["Claro, sencillo y directo", "Lleno de rimas", "Muy largo y confuso"], x: "Así cualquier persona puede seguir las instrucciones." }
  ],

  frases: [
    { f: "Cada línea de un poema se llama ___.", o: ["verso", "párrafo", "estrofa"] },
    { f: "Un grupo de versos forma una ___.", o: ["estrofa", "noticia", "receta"] },
    { f: "«Sol» y «caracol» tienen ___.", o: ["rima", "conflicto", "firma"] },
    { f: "Un instructivo indica los ___ en orden.", o: ["pasos", "versos", "titulares"] },
    { f: "Para que la u suene en «cigüeña» usamos la ___.", o: ["diéresis", "coma", "tilde"] },
    { f: "Los ___ dicen cómo son los sustantivos.", o: ["adjetivos", "artículos", "verbos"] },
    { f: "Una persona que escribe poemas es un ___.", o: ["poeta", "cartero", "lector"] },
    { f: "El ___ baila girando sobre su punta.", o: ["trompo", "volantín", "columpio"] },
    { f: "En «guitarra» la letra u no se ___.", o: ["pronuncia", "escribe", "dibuja"] },
    { f: "Ordenar palabras según el abecedario es ordenarlas en orden ___.", o: ["alfabético", "numérico", "de tamaño"] }
  ]
});

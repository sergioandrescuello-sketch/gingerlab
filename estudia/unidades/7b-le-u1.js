/* 7° básico · Lengua y Literatura · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-le-u1",
  curso: "7b", asig: "le", n: 1,
  titulo: "¿Qué me hace sentir bien?",

  conceptos: [
    { t: "IDENTIDAD", d: "Conjunto de rasgos, gustos y vivencias que hacen a cada persona única", e: "🪞" },
    { t: "TEMA", d: "Idea central de un relato, que se resume en una frase o concepto breve", e: "🎯" },
    { t: "INTERPRETAR", d: "Explicar el sentido de una lectura después de analizar sus elementos", e: "🧠" },
    { t: "SÍNTESIS", d: "Resumen con palabras propias de los hechos más importantes", e: "📝" },
    { t: "CONFLICTO", d: "Problema que rompe el equilibrio inicial y mantiene la intriga", e: "⚡" },
    { t: "DESENLACE", d: "Momento final en que el problema se resuelve y aparece un nuevo orden", e: "🏁" },
    { t: "PROTAGONISTA", d: "Personaje principal, que participa en casi todo y suele cambiar", e: "⭐" },
    { t: "SECUNDARIO", d: "Personaje que aparece en algunos hechos y ayuda o se opone al principal", e: "👥" },
    { t: "MOTIVACIÓN", d: "Razón u objetivo que mueve a un personaje a actuar", e: "🔥" },
    { t: "ROBOT", d: "Máquina programada que, en el cuento de Asimov, acompaña a Jimmy en la Luna", e: "🤖" },
    { t: "AFIJO", d: "Partícula que se agrega a la raíz de una palabra y cambia su significado", e: "🧩" },
    { t: "BIOGRAFÍA", d: "Relato de la vida de una persona, útil para entender la obra de un autor", e: "📜" },
    { t: "FUENTE", d: "Libro, artículo o persona de donde obtenemos información al investigar", e: "📚" },
    { t: "REPORTAJE", d: "Texto periodístico que informa en profundidad sobre un hecho", e: "📰" },
    { t: "ACTUALIDAD", d: "Requisito periodístico: el hecho informado es reciente", e: "🕐" },
    { t: "PROXIMIDAD", d: "Requisito periodístico: el hecho ocurre cerca de quienes lo reciben", e: "📍" },
    { t: "IMPLÍCITO", d: "Propósito que no se dice directamente y hay que deducir con pistas", e: "🔎" },
    { t: "COHERENCIA", d: "Cualidad de un texto cuyas ideas se relacionan todas con el mismo tema", e: "🧵" },
    { t: "CONCORDANCIA", d: "Acuerdo en número y persona entre el sujeto y el verbo", e: "🤝" }
  ],

  preguntas: [
    { p: "¿Qué es el tema de un relato?", o: ["La idea central, expresada en una frase o concepto breve", "El nombre del protagonista", "La cantidad de párrafos", "El lugar donde se publicó"], x: "Por ejemplo: la amistad, la libertad o la identidad." },
    { p: "Para identificar el tema, ¿qué conviene hacer después de una primera lectura?", o: ["Analizar el título y resumir la historia con mis palabras", "Contar las palabras difíciles", "Leer solo el final", "Mirar las ilustraciones y nada más"], x: "El título y la síntesis de los hechos dan pistas de lo que trata principalmente el relato." },
    { p: "En el cuento del monje y el general, ¿por qué el monje recibe al general al final?", o: ["Porque se presenta como su viejo amigo y no con su cargo", "Porque llega con su ejército", "Porque le trae un regalo caro", "Porque el monje se rinde de cansancio"], x: "Al dejar de lado su título, el general vuelve a ser quien era: su amigo de infancia." },
    { p: "¿Qué objeto le recuerda al general su infancia?", o: ["Un caballito de madera", "Una espada antigua", "Una carta", "Un tambor"], x: "El juguete le trae a la memoria la aldea donde jugaba de niño." },
    { p: "En «El mejor amigo de un muchacho», ¿dónde vive Jimmy?", o: ["En una ciudad construida en la Luna", "En una granja en la Tierra", "En un barco", "En Marte"], x: "Nació en la Luna y nunca ha visitado la Tierra." },
    { p: "¿Cuál es el conflicto de Jimmy en ese cuento?", o: ["Su padre quiere cambiar a Robutt por un perro de verdad", "Se pierde en un cráter para siempre", "Pierde su traje espacial", "No quiere ir a la escuela"], x: "Jimmy defiende que Robutt es su perro, aunque sea una máquina." },
    { p: "Un personaje que no sabe si decir la verdad o callar vive un conflicto…", o: ["consigo mismo", "con un animal", "con la naturaleza", "con un robot"], x: "Es una contradicción interna entre dos deseos opuestos." },
    { p: "Dos personajes que quieren conseguir lo mismo tienen un conflicto…", o: ["entre personajes", "con un elemento externo", "consigo mismos", "sin solución"], x: "Se enfrentan porque desean lo mismo o cosas opuestas." },
    { p: "¿Cuál es el orden de la secuencia narrativa?", o: ["Situación inicial, conflicto y desenlace", "Desenlace, conflicto y situación inicial", "Conflicto, desenlace y situación inicial"], x: "Primero se presenta todo, luego se rompe el equilibrio y al final se establece un nuevo orden." },
    { p: "Para conocer cómo es un personaje, ¿en qué te puedes fijar?", o: ["En lo que dicen de él, lo que dice y lo que hace", "Solo en su nombre", "En el número de la página", "En el título del libro"], x: "El narrador, los diálogos y las acciones entregan pistas sobre su forma de ser." },
    { p: "¿Qué diferencia al personaje principal de los secundarios?", o: ["Participa en casi todos los hechos y suele cambiar por el conflicto", "Aparece solo al final", "Nunca habla", "Siempre es un animal"], x: "Los secundarios participan en algunos hechos y cambian poco." },
    { p: "En «Amigos por el viento», ¿con qué compara la narradora una crisis en su vida?", o: ["Con un viento que desordena y arrasa", "Con una fiesta", "Con un río tranquilo", "Con una montaña"], x: "La comparación muestra cómo un cambio fuerte lo revuelve todo." },
    { p: "Si en «desolación» reconoces el prefijo des-, ¿qué te ayuda a entender?", o: ["Que indica negación o lo contrario de la palabra base", "Que la palabra es un verbo", "Que es un nombre propio", "Que se escribe con mayúscula"], x: "Fijarse en la raíz y los afijos ayuda a descubrir el significado de palabras nuevas." },
    { p: "¿Qué poeta chilena escribió sobre el valle de Elqui donde creció?", o: ["Gabriela Mistral", "Violeta Parra", "Isabel Allende", "Marcela Paz"], x: "Nació en Vicuña, vivió en Montegrande y ganó el Premio Nobel en 1945." },
    { p: "¿Cuál es el primer paso para investigar sobre un autor o autora?", o: ["Delimitar el tema de investigación", "Escribir la conclusión", "Copiar una página web", "Elegir la portada"], x: "Luego se buscan fuentes, se toman apuntes y se relaciona la información." },
    { p: "¿Qué busca un reportaje?", o: ["Informar en profundidad sobre un hecho real", "Inventar una historia de fantasía", "Vender un producto", "Contar un chiste"], x: "Se basa en hechos confirmados en distintas fuentes y evita dar opiniones." },
    { p: "Una noticia sobre una ley que cambiará la vida de muchas personas cumple el requisito de…", o: ["trascendencia", "rima", "proximidad", "ficción"], x: "La trascendencia se refiere a las consecuencias del hecho en la sociedad." },
    { p: "El propósito implícito de un texto periodístico…", o: ["debe inferirse a partir de pistas", "aparece siempre en el título", "no existe", "es igual al nombre del diario"], x: "El explícito se reconoce por el género, el título y el medio; el implícito se deduce." },
    { p: "En «Los jóvenes comparten una estética», ¿por qué el verbo está en plural?", o: ["Porque concuerda con el sujeto «los jóvenes»", "Porque está en pasado", "Porque es una pregunta", "Porque es un error"], x: "Sujeto y verbo deben coincidir en número y persona." },
    { p: "Un texto tiene coherencia temática cuando…", o: ["todas sus ideas se relacionan con el tema tratado", "tiene muchas palabras difíciles", "cada párrafo habla de algo distinto", "no tiene título"], x: "Cada párrafo aporta algo al mismo tema." }
  ],

  frases: [
    { f: "El ___ de un relato se puede expresar con un concepto como «la amistad».", o: ["tema", "título", "autor"] },
    { f: "El ___ rompe el equilibrio inicial y mantiene la intriga.", o: ["conflicto", "desenlace", "índice"] },
    { f: "En el ___ se resuelve el problema y aparece un nuevo orden.", o: ["desenlace", "conflicto", "prólogo"] },
    { f: "La razón que mueve a un personaje a actuar es su ___.", o: ["motivación", "biografía", "estrofa"] },
    { f: "Robutt es un perro ___ programado con inteligencia artificial.", o: ["robot", "verdadero", "pintado"] },
    { f: "Para investigar, primero hay que ___ el tema.", o: ["delimitar", "olvidar", "dibujar"] },
    { f: "El ___ informa en profundidad sobre un hecho real.", o: ["reportaje", "poema", "cuento"] },
    { f: "Un propósito ___ se deduce a partir de pistas del texto.", o: ["implícito", "explícito", "escrito"] },
    { f: "El sujeto y el verbo deben tener ___ en número y persona.", o: ["concordancia", "rima", "ritmo"] },
    { f: "Gabriela Mistral recordaba con cariño el valle de ___.", o: ["Elqui", "Aconcagua", "Maipo"] }
  ]
});

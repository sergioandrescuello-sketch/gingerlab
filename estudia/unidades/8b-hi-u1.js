/* 8° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "8b-hi-u1",
  curso: "8b", asig: "hi", n: 1,
  titulo: "La Edad Moderna",

  conceptos: [
    { t: "HUMANISMO", d: "Movimiento intelectual que puso al ser humano en el centro y volvió a estudiar a los clásicos", e: "📜" },
    { t: "RENACIMIENTO", d: "Movimiento artístico que retomó los modelos de la Antigüedad griega y romana", e: "🎨" },
    { t: "PERSPECTIVA", d: "Técnica que da sensación de profundidad en una pintura plana", e: "🖼️" },
    { t: "MECENAS", d: "Persona poderosa que financiaba el trabajo de artistas y sabios", e: "💰" },
    { t: "REFORMA", d: "Movimiento religioso del siglo XVI que dividió a la Iglesia cristiana de Occidente", e: "⛪" },
    { t: "LUTERO", d: "Monje alemán que en 1517 criticó la venta de indulgencias", e: "✒️" },
    { t: "JESUITAS", d: "Orden religiosa clave en la respuesta de la Iglesia católica a la Reforma", e: "✝️" },
    { t: "IMPRENTA", d: "Invento de tipos móviles que permitió copiar libros rápido y en gran cantidad", e: "📚" },
    { t: "GUTENBERG", d: "Inventor alemán de la imprenta de tipos móviles, a mediados del siglo XV", e: "🔠" },
    { t: "HELIOCENTRISMO", d: "Idea de que la Tierra y los planetas giran alrededor del Sol", e: "☀️" },
    { t: "GALILEO", d: "Científico italiano que observó el cielo con un telescopio", e: "🔭" },
    { t: "NEWTON", d: "Científico inglés que explicó la ley de gravitación universal", e: "🍎" },
    { t: "MÉTODO", d: "Camino ordenado de observar, experimentar y comprobar que usa la ciencia", e: "🧪" },
    { t: "ABSOLUTISMO", d: "Forma de gobierno en que el rey concentra todo el poder", e: "👑" },
    { t: "BUROCRACIA", d: "Conjunto de funcionarios que administran el Estado", e: "🗂️" },
    { t: "EJÉRCITO", d: "Fuerza armada permanente y pagada por el Estado moderno", e: "⚔️" },
    { t: "IMPUESTOS", d: "Pagos obligatorios que financiaban a la corte, la burocracia y las guerras", e: "🪙" },
    { t: "MERCANTILISMO", d: "Idea económica de que la riqueza de un reino se mide en oro y plata acumulados", e: "⚖️" },
    { t: "INFLACIÓN", d: "Alza general de los precios, como la causada por la llegada masiva de plata americana", e: "📈" },
    { t: "SOBERANÍA", d: "Poder que una autoridad ejerce sobre un territorio y su población", e: "🏰" }
  ],

  preguntas: [
    { p: "¿Aproximadamente entre qué siglos se ubica la Edad Moderna en Europa?", o: ["Entre los siglos XV y XVIII", "Entre los siglos V y X", "Entre los siglos XIX y XXI"], x: "La Edad Moderna va más o menos desde el siglo XV hasta fines del siglo XVIII." },
    { p: "¿Para qué sirve dividir la historia en períodos?", o: ["Para ordenar el pasado y estudiarlo mejor", "Para saber el clima de cada época", "Para que todos los países tengan la misma historia"], x: "Periodizar es una herramienta para organizar el tiempo; cada periodización es una propuesta que se puede discutir." },
    { p: "¿Qué valoraban los humanistas?", o: ["Las capacidades del ser humano y el estudio de los clásicos", "Solo la vida en el campo", "Olvidar por completo la cultura antigua"], x: "El humanismo confiaba en el ser humano y volvió a leer a los autores griegos y latinos." },
    { p: "¿Qué buscaban los artistas del Renacimiento?", o: ["Representar la realidad con proporción y armonía, como en la Antigüedad", "Pintar solo figuras planas sin fondo", "Dejar de pintar personas"], x: "El arte renacentista imitó los modelos clásicos y usó técnicas como la perspectiva." },
    { p: "¿Qué criticó Martín Lutero en 1517?", o: ["La venta de indulgencias por parte de la Iglesia", "La invención de la imprenta", "Los viajes a América"], x: "Lutero cuestionó prácticas de la Iglesia, como vender el perdón de los pecados." },
    { p: "¿Cuál fue una consecuencia de la Reforma protestante?", o: ["La división de los cristianos de Europa occidental en varias iglesias", "La unión de todas las religiones del mundo", "El fin de las monarquías"], x: "Tras la Reforma surgieron iglesias protestantes separadas de la católica." },
    { p: "¿Cómo respondió la Iglesia católica a la Reforma?", o: ["Con la Contrarreforma, que reafirmó su doctrina y creó nuevas órdenes", "Desapareciendo de Europa", "Adoptando todas las ideas de Lutero"], x: "La Reforma católica o Contrarreforma reorganizó a la Iglesia; los jesuitas tuvieron un papel destacado." },
    { p: "¿Por qué la imprenta cambió la difusión de las ideas?", o: ["Porque los libros se hicieron más rápido, más baratos y en mayor número", "Porque prohibió la lectura", "Porque solo imprimía mapas"], x: "Antes se copiaba a mano; con los tipos móviles las ideas circularon mucho más." },
    { p: "¿Qué propuso Copérnico sobre el universo?", o: ["Que la Tierra gira alrededor del Sol", "Que el Sol gira alrededor de la Tierra", "Que la Tierra es plana y no se mueve"], x: "Copérnico defendió el heliocentrismo, una idea que cambió la visión del cosmos." },
    { p: "¿Qué caracteriza a la revolución científica?", o: ["Explicar la naturaleza con observación, experimentos y matemáticas", "Creer solo en lo que dicen los libros antiguos", "Rechazar cualquier instrumento"], x: "Entre los siglos XVI y XVIII se formaron las bases de la ciencia moderna." },
    { p: "¿Qué rasgo tuvo el Estado moderno?", o: ["Un poder centralizado en el rey, con burocracia y ejército profesional", "Muchos señores feudales sin un poder central", "Ausencia total de impuestos"], x: "El rey fue concentrando el poder que antes estaba repartido entre los señores feudales." },
    { p: "¿Para qué necesitaba el rey una burocracia?", o: ["Para administrar el reino, cobrar impuestos y aplicar leyes", "Para pintar retratos de la corte", "Para viajar al extranjero"], x: "Los funcionarios permitieron que el poder del rey llegara a todo el territorio." },
    { p: "¿Qué se entiende por absolutismo?", o: ["Un sistema en que el rey tiene todo el poder sin límites de otras instituciones", "Un sistema en que el pueblo elige a sus autoridades", "Un sistema sin gobierno"], x: "En el absolutismo el monarca concentraba el poder y decía gobernar por voluntad divina." },
    { p: "Según el mercantilismo, ¿cómo se enriquecía un reino?", o: ["Acumulando metales preciosos y exportando más de lo que importaba", "Importando todo lo posible", "Regalando su oro a otros reinos"], x: "Para los mercantilistas la riqueza era el oro y la plata acumulados." },
    { p: "¿Qué fue la revolución de los precios?", o: ["Una fuerte alza de precios en Europa por la llegada de plata americana", "Una baja de precios por falta de dinero", "Una protesta de comerciantes"], x: "Al llegar tanta plata desde América, el dinero valió menos y los precios subieron." },
    { p: "¿Qué impulsó la expansión europea por los océanos?", o: ["La búsqueda de nuevas rutas comerciales y riquezas", "El deseo de abandonar Europa para siempre", "La prohibición de navegar en el Mediterráneo por el papa"], x: "Los reinos buscaban rutas hacia Asia y nuevos recursos; así llegaron a América y otras tierras." },
    { p: "¿Qué símbolo usaban los reyes para mostrar su poder?", o: ["Palacios, retratos, coronas y ceremonias", "Casas pequeñas y sencillas", "Ningún tipo de símbolo"], x: "La imagen del rey se cuidaba con grandes palacios, retratos y rituales." },
    { p: "¿Qué ciudad italiana fue un gran centro del Renacimiento?", o: ["Florencia", "Londres", "Moscú"], x: "Florencia, con familias mecenas como los Médici, fue cuna del Renacimiento." }
  ],

  frases: [
    { f: "El ___ revaloró a los autores clásicos griegos y latinos.", o: ["humanismo", "feudalismo", "mercantilismo"] },
    { f: "Gutenberg inventó la ___ de tipos móviles.", o: ["imprenta", "brújula", "pólvora"] },
    { f: "Copérnico planteó que la Tierra gira alrededor del ___.", o: ["Sol", "Luna", "mar"] },
    { f: "En 1517, ___ publicó sus críticas a la Iglesia.", o: ["Lutero", "Newton", "Galileo"] },
    { f: "Los ___ tuvieron un papel destacado en la Reforma católica.", o: ["jesuitas", "vikingos", "faraones"] },
    { f: "El Estado moderno se apoyó en una burocracia y un ___ profesional.", o: ["ejército", "teatro", "mercado"] },
    { f: "En el ___ el rey concentra todo el poder.", o: ["absolutismo", "parlamento", "cabildo"] },
    { f: "El mercantilismo medía la riqueza en oro y ___.", o: ["plata", "trigo", "lana"] },
    { f: "La llegada de plata americana provocó una alza de los ___ en Europa.", o: ["precios", "ríos", "castillos"] },
    { f: "Los artistas renacentistas usaron la ___ para dar profundidad.", o: ["perspectiva", "imprenta", "brújula"] }
  ]
});

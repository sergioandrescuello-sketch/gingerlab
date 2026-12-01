/* Escuela de verano · Gin/Ger Lab
   Un «paso» une el curso que terminó con el que viene.
   Por asignatura: repasa = unidades del curso que terminó (se juegan en Estudia jugando),
   prepara = Unidad 1 del curso siguiente (o la primera disponible),
   ideas = lo que conviene tener fresco, puente = unidad puente propia (unidad 0 del curso nuevo),
   viene = mini lecciones «Lo que viene» (t, txt, ej), cuadernillo = PDF para imprimir.
   Textos propios: no copiar los libros. */
window.EV = window.EV || {};

EV.PASOS = [
  { de: "1b", a: "2b", asig: {
    le: { repasa: ["1b-le-u4"], prepara: "2b-le-u1",
      ideas: ["Leer palabras y oraciones cortas", "Escribir su nombre y frases simples", "Contar con sus palabras un cuento que escuchó"] },
    ma: { repasa: ["1b-ma-u1", "1b-ma-u3"], prepara: "2b-ma-u1",
      ideas: ["Contar, leer y escribir números hasta 20 y más", "Sumar y restar con objetos o con los dedos", "Los días de la semana y los meses"] },
    cn: { repasa: ["1b-cn-u1"], prepara: "2b-cn-u1",
      ideas: ["Los cinco sentidos y para qué sirve cada uno", "Hábitos de higiene: lavarse las manos y los dientes", "Comer sano y moverse todos los días"] },
    hi: { repasa: ["1b-hi-u3"], prepara: "2b-hi-u1",
      ideas: ["Paisajes de Chile: cordillera, mar, desierto, lagos", "Derecha e izquierda, cerca y lejos", "Un mapa es un dibujo de un lugar visto desde arriba"] }
  } },
  { de: "2b", a: "3b", asig: {
    le: { repasa: ["2b-le-u4"], prepara: "3b-le-u1",
      ideas: ["Un cuento tiene inicio, desarrollo y final", "Singular y plural", "Mayúscula al empezar y punto al terminar"] },
    ma: { repasa: ["2b-ma-u2", "2b-ma-u3"], prepara: "3b-ma-u1",
      ideas: ["Decenas y unidades en números hasta 100", "Sumas y restas hasta 100", "Cálculo mental con dobles y decenas"] },
    cn: { repasa: ["2b-cn-u4"], prepara: "3b-cn-u1",
      ideas: ["El Sol nos da luz y calor", "Las cuatro estaciones del año", "La atmósfera rodea la Tierra"] },
    hi: { repasa: ["2b-hi-u1"], prepara: "3b-hi-u1",
      ideas: ["Los puntos cardinales: norte, sur, este y oeste", "Leer un mapa con su simbología", "Océanos y paisajes de Chile"] }
  } },
  { de: "3b", a: "4b", asig: {
    le: { repasa: ["3b-le-u4"], prepara: "4b-le-u1",
      ideas: ["Personajes: cómo son por fuera y por dentro", "La enseñanza de una fábula", "Buscar la idea principal de un párrafo"] },
    ma: { repasa: ["3b-ma-u1", "3b-ma-u2"], prepara: "4b-ma-u1",
      ideas: ["Números hasta 1 000 y su valor posicional", "Las tablas de multiplicar", "Sumas y restas con reserva"] },
    cn: { repasa: ["3b-cn-u1"], prepara: "4b-cn-u1",
      ideas: ["La Tierra es un planeta del sistema solar", "Rotación y traslación", "Por qué hay día y noche"] },
    hi: { repasa: ["3b-hi-u1"], prepara: "4b-hi-u1",
      ideas: ["Continentes y océanos", "Ecuador, hemisferios, paralelos y meridianos", "Climas y paisajes del mundo"] }
  } },
  { de: "4b", a: "5b", cuadernillo: "cuadernillos/verano-4b-5b.pdf", asig: {
    le: { repasa: ["4b-le-u5"], prepara: "5b-le-u1", puente: "5b-le-u0",
      ideas: ["Causa y consecuencia en una historia", "Quién cuenta la historia: el narrador", "Dar una opinión con razones"],
      viene: [
        { t: "Opinar con razones", txt: "En 5° no basta con decir «me gusta» o «no me gusta»: se aprende a explicar por qué, con razones y ejemplos.", ej: "«Este libro me gustó porque el final me sorprendió y los personajes parecen reales.»" },
        { t: "Novelas y cómics", txt: "Vas a leer historias más largas, divididas en capítulos, y también cómics, donde la historia avanza viñeta a viñeta.", ej: "En un cómic, lo que dice un personaje va en un globo; lo que piensa, en una nube." },
        { t: "Hablar frente a otros", txt: "Prepararás presentaciones orales. Importa el tono de voz, el ritmo y mirar al público.", ej: "Ensaya en voz alta frente a alguien de tu familia antes de presentar." }
      ] },
    ma: { repasa: ["4b-ma-u1", "4b-ma-u3"], prepara: "5b-ma-u1", puente: "5b-ma-u0",
      ideas: ["Números hasta 10 000, redondear y estimar", "Multiplicar y dividir", "Fracciones y decimales simples"],
      viene: [
        { t: "Hasta los millones", txt: "En 4° llegaste a 10 000. En 5° los números crecen hasta los millones y se leen por grupos de tres cifras.", ej: "4 308 520 se lee «cuatro millones trescientos ocho mil quinientos veinte»." },
        { t: "Multiplicar con ceros", txt: "Si ya sabes 7 • 8 = 56, puedes calcular rápido 70 • 8, 700 • 8 o 70 • 80: solo agregas los ceros.", ej: "70 • 80 = 5 600, porque 7 • 8 = 56 y hay dos ceros." },
        { t: "Orden de las operaciones", txt: "Cuando hay varias operaciones juntas, primero se resuelven los paréntesis, después multiplicaciones y divisiones, y al final sumas y restas.", ej: "4 + 3 • 2 = 4 + 6 = 10 (no 14)." }
      ] },
    cn: { repasa: ["4b-cn-u2", "4b-cn-u4"], prepara: "5b-cn-u1", puente: "5b-cn-u0",
      ideas: ["Estados de la materia: sólido, líquido y gas", "Los ecosistemas y sus seres vivos", "Cuidar los recursos naturales"],
      viene: [
        { t: "La hidrósfera", txt: "Es toda el agua del planeta: océanos, ríos, lagos, glaciares y el agua que hay bajo el suelo.", ej: "La mayor parte del agua de la Tierra es salada y está en los océanos." },
        { t: "El ciclo del agua", txt: "Usa lo que aprendiste de los estados de la materia: el agua se evapora, se condensa en nubes y vuelve a caer como lluvia o nieve.", ej: "Las gotitas en un espejo después de la ducha son vapor que se condensó." },
        { t: "Agua dulce, un tesoro", txt: "Solo una pequeña parte del agua es dulce, y mucha está congelada en glaciares. Por eso hay que cuidarla.", ej: "Cerrar la llave al lavarse los dientes ahorra varios litros cada vez." }
      ] },
    hi: { repasa: ["4b-hi-u1"], prepara: "5b-hi-u1", puente: "5b-hi-u0",
      ideas: ["Latitud y longitud", "Climas y paisajes de América", "Recursos renovables y no renovables"],
      viene: [
        { t: "De América a Chile", txt: "En 4° recorriste los paisajes de América. En 5° miras de cerca el territorio de Chile, desde el altiplano hasta los hielos del sur.", ej: "Los Andes, que viste en América, recorren todo Chile de norte a sur." },
        { t: "Las cinco zonas naturales", txt: "Chile se divide en Norte Grande, Norte Chico, Zona Central, Zona Sur y Zona Austral, cada una con su clima y paisaje.", ej: "Norte Grande: desierto de Atacama. Zona Austral: glaciares y fiordos." },
        { t: "Vivir con la naturaleza", txt: "Conocerás los recursos de cada zona y cómo prepararse ante terremotos, tsunamis o sequías.", ej: "Ante un sismo fuerte en la costa, hay que ir a una zona alta." }
      ] }
  } },
  { de: "5b", a: "6b", asig: {
    le: { repasa: ["5b-le-u4"], prepara: "6b-le-u1",
      ideas: ["Ambiente y costumbres de una narración", "Comentar un texto con argumentos", "Sinónimos para no repetir palabras"] },
    ma: { repasa: ["5b-ma-u1", "5b-ma-u3"], prepara: "6b-ma-u1",
      ideas: ["Multiplicar y dividir números grandes", "Fracciones y números decimales", "Orden de las operaciones con paréntesis"] },
    cn: { repasa: ["5b-cn-u1", "5b-cn-u2"], prepara: "6b-cn-u2",
      ideas: ["El agua del planeta: la hidrósfera", "Célula, tejido, órgano y sistema", "Nutrientes de los alimentos"] },
    hi: { repasa: ["5b-hi-u4"], prepara: "6b-hi-u1",
      ideas: ["Derechos y deberes de las personas", "La Constitución", "Formas de participar en la comunidad"] }
  } },
  { de: "6b", a: "7b", asig: {
    le: { repasa: ["6b-le-u4"], prepara: "7b-le-u1",
      ideas: ["Argumentar y debatir con respeto", "Hacer un resumen", "Conflicto y desenlace de un relato"] },
    ma: { repasa: ["6b-ma-u1", "6b-ma-u2"], prepara: "7b-ma-u1",
      ideas: ["Fracciones, decimales y porcentajes", "Múltiplos y factores", "Ecuaciones simples"] },
    cn: { repasa: ["6b-cn-u4"], prepara: "7b-cn-u1",
      ideas: ["La materia está hecha de partículas", "Cambios de estado", "Masa y volumen"] },
    hi: { repasa: ["6b-hi-u4"], prepara: "7b-hi-u1",
      ideas: ["Climas y ríos influyen en dónde vive la gente", "Ubicarse con latitud y longitud", "Leer una línea de tiempo"] }
  } },
  { de: "7b", a: "8b", asig: {
    le: { repasa: ["7b-le-u4"], prepara: "8b-le-u1",
      ideas: ["Ritmo y rima en la poesía", "Distinguir noticia, opinión y publicidad", "Inferir lo que el texto no dice"] },
    ma: { repasa: ["7b-ma-u1", "7b-ma-u2"], prepara: "8b-ma-u1",
      ideas: ["Números enteros y la recta numérica", "Porcentajes, descuentos y aumentos", "Lenguaje algebraico"] },
    cn: { repasa: ["7b-cn-u3"], prepara: "8b-cn-u1",
      ideas: ["Microorganismos: bacterias, virus y hongos", "Cómo se defiende el cuerpo", "Hábitos de vida saludable"] },
    hi: { repasa: ["7b-hi-u3"], prepara: "8b-hi-u1",
      ideas: ["Feudalismo: nobleza, clero y campesinos", "Ciudades, burguesía y comercio", "Cambios que anuncian una nueva época"] }
  } }
];

/* Plan de 4 semanas: un día por asignatura y el viernes de reto libre */
EV.SEMANAS = [
  { n: 1, foco: "repasa", txt: "Repasar lo del curso que terminó" },
  { n: 2, foco: "repasa", txt: "Repasar y jugar otra vez lo que costó" },
  { n: 3, foco: "prepara", txt: "Asomarse a la Unidad 1 del curso nuevo" },
  { n: 4, foco: "prepara", txt: "Prepararse y mezclar todo" }
];
EV.DIAS = [["Lun", "le"], ["Mar", "ma"], ["Mié", "cn"], ["Jue", "hi"], ["Vie", "reto"]];

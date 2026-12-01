/* Escuela de verano · Gin/Ger Lab
   Un «paso» une el curso que terminó con el que viene.
   Por asignatura: repasa = unidades del curso que terminó (se juegan en Estudia jugando),
   prepara = Unidad 1 del curso siguiente (o la primera disponible),
   ideas = lo que conviene tener fresco, casa = una actividad corta para hacer en familia.
   Textos propios: no copiar los libros. */
window.EV = window.EV || {};

EV.PASOS = [
  { de: "1b", a: "2b", asig: {
    le: { repasa: ["1b-le-u4"], prepara: "2b-le-u1",
      ideas: ["Leer palabras y oraciones cortas", "Escribir su nombre y frases simples", "Contar con sus palabras un cuento que escuchó"],
      casa: "Lean un cuento antes de dormir y pídanle que invente otro final." },
    ma: { repasa: ["1b-ma-u1", "1b-ma-u3"], prepara: "2b-ma-u1",
      ideas: ["Contar, leer y escribir números hasta 20 y más", "Sumar y restar con objetos o con los dedos", "Los días de la semana y los meses"],
      casa: "Lancen dos dados y gana quien diga primero la suma." },
    cn: { repasa: ["1b-cn-u1"], prepara: "2b-cn-u1",
      ideas: ["Los cinco sentidos y para qué sirve cada uno", "Hábitos de higiene: lavarse las manos y los dientes", "Comer sano y moverse todos los días"],
      casa: "Después de saltar o correr, tómenle juntos el pulso en la muñeca." },
    hi: { repasa: ["1b-hi-u3"], prepara: "2b-hi-u1",
      ideas: ["Paisajes de Chile: cordillera, mar, desierto, lagos", "Derecha e izquierda, cerca y lejos", "Un mapa es un dibujo de un lugar visto desde arriba"],
      casa: "En un paseo, nombren todo lo que ven: cerro, río, mar, plaza o calle." }
  } },
  { de: "2b", a: "3b", asig: {
    le: { repasa: ["2b-le-u4"], prepara: "3b-le-u1",
      ideas: ["Un cuento tiene inicio, desarrollo y final", "Singular y plural", "Mayúscula al empezar y punto al terminar"],
      casa: "Después de leer, pregúntenle cómo empezó, qué problema hubo y cómo se resolvió." },
    ma: { repasa: ["2b-ma-u2", "2b-ma-u3"], prepara: "3b-ma-u1",
      ideas: ["Decenas y unidades en números hasta 100", "Sumas y restas hasta 100", "Cálculo mental con dobles y decenas"],
      casa: "Jueguen a la tiendita con precios de hasta 100 pesos y den vuelto." },
    cn: { repasa: ["2b-cn-u4"], prepara: "3b-cn-u1",
      ideas: ["El Sol nos da luz y calor", "Las cuatro estaciones del año", "La atmósfera rodea la Tierra"],
      casa: "Miren la Luna varias noches seguidas y dibujen cómo cambia su forma." },
    hi: { repasa: ["2b-hi-u1"], prepara: "3b-hi-u1",
      ideas: ["Los puntos cardinales: norte, sur, este y oeste", "Leer un mapa con su simbología", "Océanos y paisajes de Chile"],
      casa: "Dibujen el plano de la pieza o del barrio y marquen dónde sale el Sol." }
  } },
  { de: "3b", a: "4b", asig: {
    le: { repasa: ["3b-le-u4"], prepara: "4b-le-u1",
      ideas: ["Personajes: cómo son por fuera y por dentro", "La enseñanza de una fábula", "Buscar la idea principal de un párrafo"],
      casa: "Vayan a una biblioteca y que elija un libro solo por su portada." },
    ma: { repasa: ["3b-ma-u1", "3b-ma-u2"], prepara: "4b-ma-u1",
      ideas: ["Números hasta 1 000 y su valor posicional", "Las tablas de multiplicar", "Sumas y restas con reserva"],
      casa: "Dos minutos de tablas al día, en el auto o cantadas." },
    cn: { repasa: ["3b-cn-u1"], prepara: "4b-cn-u1",
      ideas: ["La Tierra es un planeta del sistema solar", "Rotación y traslación", "Por qué hay día y noche"],
      casa: "Con una linterna y una naranja, muestren cómo se forma el día y la noche." },
    hi: { repasa: ["3b-hi-u1"], prepara: "4b-hi-u1",
      ideas: ["Continentes y océanos", "Ecuador, hemisferios, paralelos y meridianos", "Climas y paisajes del mundo"],
      casa: "Busquen Chile en un mapa del mundo y nombren los continentes." }
  } },
  { de: "4b", a: "5b", asig: {
    le: { repasa: ["4b-le-u5"], prepara: "5b-le-u1",
      ideas: ["Causa y consecuencia en una historia", "Quién cuenta la historia: el narrador", "Dar una opinión con razones"],
      casa: "Vean una película juntos y que dé su opinión con dos razones." },
    ma: { repasa: ["4b-ma-u1", "4b-ma-u3"], prepara: "5b-ma-u1",
      ideas: ["Números hasta 10 000, redondear y estimar", "Multiplicar y dividir", "Fracciones y decimales simples"],
      casa: "En el supermercado, que estime cuánto suman tres productos antes de pagar." },
    cn: { repasa: ["4b-cn-u2", "4b-cn-u4"], prepara: "5b-cn-u1",
      ideas: ["Estados de la materia: sólido, líquido y gas", "Los ecosistemas y sus seres vivos", "Cuidar los recursos naturales"],
      casa: "Midan cuánta agua usan en un día y busquen dos formas de ahorrar." },
    hi: { repasa: ["4b-hi-u1"], prepara: "5b-hi-u1",
      ideas: ["Latitud y longitud", "Climas y paisajes de América", "Recursos renovables y no renovables"],
      casa: "Tracen en un mapa de Chile un viaje imaginario de norte a sur." }
  } },
  { de: "5b", a: "6b", asig: {
    le: { repasa: ["5b-le-u4"], prepara: "6b-le-u1",
      ideas: ["Ambiente y costumbres de una narración", "Comentar un texto con argumentos", "Sinónimos para no repetir palabras"],
      casa: "Que lleve un diario de viaje o de vacaciones con una página por semana." },
    ma: { repasa: ["5b-ma-u1", "5b-ma-u3"], prepara: "6b-ma-u1",
      ideas: ["Multiplicar y dividir números grandes", "Fracciones y números decimales", "Orden de las operaciones con paréntesis"],
      casa: "Repartan una pizza o una torta en partes iguales y hablen de fracciones." },
    cn: { repasa: ["5b-cn-u1", "5b-cn-u2"], prepara: "6b-cn-u2",
      ideas: ["El agua del planeta: la hidrósfera", "Célula, tejido, órgano y sistema", "Nutrientes de los alimentos"],
      casa: "Planten una semilla y anoten cada día cómo crece con luz y agua." },
    hi: { repasa: ["5b-hi-u4"], prepara: "6b-hi-u1",
      ideas: ["Derechos y deberes de las personas", "La Constitución", "Formas de participar en la comunidad"],
      casa: "Organicen una votación familiar para elegir el panorama del fin de semana." }
  } },
  { de: "6b", a: "7b", asig: {
    le: { repasa: ["6b-le-u4"], prepara: "7b-le-u1",
      ideas: ["Argumentar y debatir con respeto", "Hacer un resumen", "Conflicto y desenlace de un relato"],
      casa: "Elijan un tema de la casa y hagan un pequeño debate de dos minutos por lado." },
    ma: { repasa: ["6b-ma-u1", "6b-ma-u2"], prepara: "7b-ma-u1",
      ideas: ["Fracciones, decimales y porcentajes", "Múltiplos y factores", "Ecuaciones simples"],
      casa: "Calculen juntos el descuento de una oferta: ¿cuánto es el 20 %?" },
    cn: { repasa: ["6b-cn-u4"], prepara: "7b-cn-u1",
      ideas: ["La materia está hecha de partículas", "Cambios de estado", "Masa y volumen"],
      casa: "Mezclen agua con sal y con arena, y busquen cómo separarlas." },
    hi: { repasa: ["6b-hi-u4"], prepara: "7b-hi-u1",
      ideas: ["Climas y ríos influyen en dónde vive la gente", "Ubicarse con latitud y longitud", "Leer una línea de tiempo"],
      casa: "Hagan una línea de tiempo de la familia con fechas y fotos." }
  } },
  { de: "7b", a: "8b", asig: {
    le: { repasa: ["7b-le-u4"], prepara: "8b-le-u1",
      ideas: ["Ritmo y rima en la poesía", "Distinguir noticia, opinión y publicidad", "Inferir lo que el texto no dice"],
      casa: "Busquen juntos una noticia y conversen si la fuente es confiable." },
    ma: { repasa: ["7b-ma-u1", "7b-ma-u2"], prepara: "8b-ma-u1",
      ideas: ["Números enteros y la recta numérica", "Porcentajes, descuentos y aumentos", "Lenguaje algebraico"],
      casa: "Revisen una boleta y calculen cuánto del total es IVA." },
    cn: { repasa: ["7b-cn-u3"], prepara: "8b-cn-u1",
      ideas: ["Microorganismos: bacterias, virus y hongos", "Cómo se defiende el cuerpo", "Hábitos de vida saludable"],
      casa: "Armen juntos un menú saludable para un día y revisen sus nutrientes." },
    hi: { repasa: ["7b-hi-u3"], prepara: "8b-hi-u1",
      ideas: ["Feudalismo: nobleza, clero y campesinos", "Ciudades, burguesía y comercio", "Cambios que anuncian una nueva época"],
      casa: "Vean un documental o película de época y comenten qué cambió desde la Edad Media." }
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

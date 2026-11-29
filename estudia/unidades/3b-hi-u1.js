/* 3° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-hi-u1",
  curso: "3b", asig: "hi", n: 1,
  titulo: "Conocemos el planeta Tierra",

  conceptos: [
    { t: "CUADRÍCULA", d: "Líneas verticales y horizontales que forman cuadros o celdas", e: "🔲" },
    { t: "PLANO", d: "Dibujo de un lugar visto desde arriba", e: "🏠" },
    { t: "FILA", d: "En una cuadrícula, se nombra con una letra", e: "➡️" },
    { t: "COLUMNA", d: "En una cuadrícula, se nombra con un número", e: "⬇️" },
    { t: "SIMBOLOGÍA", d: "Explica qué representa cada símbolo de un plano o mapa", e: "🔣" },
    { t: "ECUADOR", d: "Línea imaginaria que divide la Tierra en dos mitades iguales", e: "🌐" },
    { t: "HEMISFERIO", d: "Cada una de las dos mitades de la Tierra separadas por el ecuador", e: "🌗" },
    { t: "MERIDIANO", d: "Línea imaginaria que va de un polo al otro", e: "📏" },
    { t: "PARALELO", d: "Línea imaginaria en forma de círculo que rodea la Tierra", e: "⭕" },
    { t: "TRÓPICO", d: "Línea imaginaria entre el ecuador y un círculo polar", e: "☀️" },
    { t: "POLO", d: "Cada extremo del eje de la Tierra, el norte o el sur", e: "🧊" },
    { t: "PLANISFERIO", d: "Mapa que muestra toda la Tierra sobre una superficie plana", e: "🗺️" },
    { t: "CONTINENTE", d: "Gran extensión de tierra separada de otras por océanos", e: "🌎" },
    { t: "OCÉANO", d: "Enorme masa de agua salada que rodea los continentes", e: "🌊" },
    { t: "CLIMA", d: "Temperatura y lluvias que tiene un lugar durante mucho tiempo", e: "🌡️" },
    { t: "PAISAJE", d: "Lugar donde se mezclan elementos naturales y culturales", e: "🏞️" },
    { t: "RELIEVE", d: "Formas de la superficie terrestre, como cerros, valles e islas", e: "⛰️" },
    { t: "OASIS", d: "Lugar con agua y plantas en medio del desierto", e: "🌴" },
    { t: "SABANA", d: "Paisaje cálido con una estación de lluvias y otra seca", e: "🦒" },
    { t: "TUNDRA", d: "Paisaje frío donde las plantas crecen solo en una estación corta", e: "❄️" }
  ],

  preguntas: [
    { p: "Si apuntas con tu mano derecha hacia el este, ¿qué punto cardinal queda frente a ti?", o: ["El norte", "El sur", "El oeste"], x: "Con la derecha al este, al frente tienes el norte y a tu espalda el sur." },
    { p: "En Chile continental, ¿hacia qué punto cardinal está la cordillera de los Andes?", o: ["Hacia el este", "Hacia el oeste", "Hacia el sur"], x: "En casi todo Chile continental, la cordillera queda al este y el mar al oeste." },
    { p: "En una cuadrícula, ¿dónde está la celda C4?", o: ["En la fila C y la columna 4", "En la fila 4 y la columna C", "En la fila C y la columna C"], x: "Las filas se nombran con letras y las columnas con números." },
    { p: "¿Para qué sirve la simbología de un plano?", o: ["Para saber qué representa cada símbolo", "Para medir la temperatura", "Para saber la hora"], x: "La simbología explica qué significa cada dibujo o color del plano." },
    { p: "En un plano, cada cuadro es una cuadra. Si avanzas tres cuadros hacia arriba y la rosa de los vientos marca el norte arriba, ¿qué hiciste?", o: ["Caminé tres cuadras al norte", "Caminé tres cuadras al sur", "Caminé una cuadra al este"], x: "Los puntos cardinales indican la dirección y los cuadros indican la distancia." },
    { p: "¿Qué línea imaginaria divide la Tierra en hemisferio norte y hemisferio sur?", o: ["La línea del ecuador", "El trópico de Cáncer", "El meridiano de Greenwich", "El círculo polar ártico"], x: "El ecuador pasa por la parte más ancha de la Tierra y la divide en dos mitades." },
    { p: "¿Cuál es el meridiano más importante?", o: ["El meridiano de Greenwich", "El trópico de Capricornio", "La línea del ecuador"], x: "Los meridianos van de polo a polo y el más conocido es el de Greenwich." },
    { p: "¿En qué hemisferio está Chile?", o: ["En el hemisferio sur", "En el hemisferio norte"], x: "Todo Chile está al sur de la línea del ecuador." },
    { p: "¿Qué línea imaginaria cruza el norte de Chile continental?", o: ["El trópico de Capricornio", "El trópico de Cáncer", "El círculo polar ártico"], x: "El trópico de Capricornio pasa por la Región de Antofagasta." },
    { p: "¿Por qué al hemisferio norte se le llama hemisferio continental?", o: ["Porque tiene más tierra firme que el sur", "Porque tiene más océanos", "Porque no tiene montañas"], x: "En el norte hay más continentes, y en el sur hay más agua de océanos." },
    { p: "¿Cuál es el continente con más habitantes?", o: ["Asia", "Europa", "Oceanía", "América"], x: "Asia es el continente más poblado del mundo." },
    { p: "¿Cuál es el océano más grande del planeta?", o: ["El Pacífico", "El Atlántico", "El Índico", "El Glacial Ártico"], x: "El Pacífico es el más grande y baña las costas de Chile." },
    { p: "¿Qué océano rodea la Antártica?", o: ["El Austral", "El Índico", "El Glacial Ártico"], x: "El océano Austral rodea la Antártica y es muy frío." },
    { p: "¿Por qué existen distintas zonas climáticas?", o: ["Porque los rayos del Sol no llegan igual a toda la Tierra", "Porque la Luna calienta solo algunos lugares", "Porque en algunos lugares hay más ríos"], x: "Por la forma de la Tierra y la inclinación de su eje, el Sol calienta más unas zonas que otras." },
    { p: "¿Cómo llegan los rayos del Sol a la zona cálida?", o: ["Verticales o perpendiculares", "Muy inclinados", "Casi no llegan"], x: "Por eso en la zona cálida hace calor todo el año." },
    { p: "¿Dónde están las zonas frías?", o: ["Cerca de los polos", "Junto a la línea del ecuador", "Entre los dos trópicos"], x: "Allí los rayos del Sol llegan muy inclinados y hace frío todo el año." },
    { p: "¿Qué zona climática tiene temperaturas moderadas y cuatro estaciones bien marcadas?", o: ["La zona templada", "La zona cálida", "La zona fría"], x: "En las zonas templadas los rayos llegan inclinados y se notan primavera, verano, otoño e invierno." },
    { p: "¿Cuál de estos es un elemento cultural de un paisaje?", o: ["Un puente", "Un río", "Un volcán", "Un bosque"], x: "Los elementos culturales los construye el ser humano; los naturales vienen de la naturaleza." },
    { p: "En la zona fría de Siberia, ¿con qué hacen sus viviendas y ropa los nenets?", o: ["Con pieles de animales", "Con hojas de palmera", "Con vidrio"], x: "Las pieles abrigan mucho y les ayudan a soportar el frío extremo." },
    { p: "¿Qué zonas climáticas hay en el territorio de Chile?", o: ["Las tres: cálida, templada y fría", "Solo la zona templada", "Solo la zona fría"], x: "Chile tiene paisajes de las tres zonas, desde el desierto del norte hasta la Antártica." }
  ],

  frases: [
    { f: "La rosa de los vientos muestra los puntos ___.", o: ["cardinales", "imaginarios", "climáticos"] },
    { f: "Una ___ está formada por líneas verticales y horizontales.", o: ["cuadrícula", "frontera", "montaña"] },
    { f: "La línea del ___ divide la Tierra en dos hemisferios.", o: ["ecuador", "trópico", "meridiano"] },
    { f: "Los ___ son líneas imaginarias que van de un polo al otro.", o: ["meridianos", "paralelos", "trópicos"] },
    { f: "Chile está en el hemisferio ___.", o: ["sur", "norte"] },
    { f: "El océano más grande del planeta es el ___.", o: ["Pacífico", "Índico", "Atlántico"] },
    { f: "En la zona ___ hace calor todo el año.", o: ["cálida", "fría", "templada"] },
    { f: "En la zona templada se notan las cuatro ___ del año.", o: ["estaciones", "semanas", "lunas"] },
    { f: "Un paisaje tiene elementos naturales y elementos ___.", o: ["culturales", "imaginarios", "polares"] },
    { f: "En la zona fría casi siempre cae ___ en vez de lluvia.", o: ["nieve", "arena", "ceniza"] }
  ]
});

/* 4° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-hi-u1",
  curso: "4b", asig: "hi", n: 1,
  titulo: "Paisajes y recursos naturales de América",

  conceptos: [
    { t: "AMÉRICA", d: "Continente entre los océanos Pacífico y Atlántico, donde está Chile", e: "🌎" },
    { t: "PAISAJE", d: "Lo que vemos de un territorio desde un lugar, con elementos naturales y humanos", e: "🏞️" },
    { t: "CLIMA", d: "Temperatura y lluvias que tiene un lugar durante muchos años", e: "🌦️" },
    { t: "RELIEVE", d: "Formas de la superficie terrestre, como montañas, valles y llanuras", e: "⛰️" },
    { t: "LATITUD", d: "Distancia en grados entre un lugar y la línea del ecuador", e: "↕️" },
    { t: "LONGITUD", d: "Distancia en grados entre un lugar y el meridiano de Greenwich", e: "↔️" },
    { t: "PARALELOS", d: "Líneas imaginarias horizontales que rodean la Tierra", e: "🟰" },
    { t: "MERIDIANOS", d: "Líneas imaginarias verticales que van de polo a polo", e: "🌐" },
    { t: "TUNDRA", d: "Paisaje frío y llano, con nieve y solo hierbas pequeñas", e: "❄️" },
    { t: "TAIGA", d: "Bosque frío, con nieve en invierno", e: "🌲" },
    { t: "DESIERTO", d: "Paisaje muy seco, casi sin lluvias ni plantas", e: "🏜️" },
    { t: "SELVA", d: "Paisaje caluroso y lluvioso, con muchísimas plantas y animales", e: "🌴" },
    { t: "SABANA", d: "Gran llanura cálida con hierba abundante y pocos árboles bajos", e: "🦒" },
    { t: "ESTEPA", d: "Paisaje seco con poca lluvia, viento y plantas resistentes", e: "🌾" },
    { t: "PRADERA", d: "Llanura templada cubierta de pastos", e: "🐄" },
    { t: "ADAPTACIÓN", d: "Cambiar nuestra forma de vivir para ajustarnos al entorno", e: "🧥" },
    { t: "RENOVABLE", d: "Recurso que la naturaleza vuelve a producir en poco tiempo", e: "♻️" },
    { t: "COBRE", d: "Metal del que Chile tiene las mayores reservas del mundo", e: "🟠" },
    { t: "LITIO", d: "Mineral de Chile, Argentina y Bolivia que se usa en baterías", e: "🔋" },
    { t: "RECICLAR", d: "Usar un material de desecho para fabricar algo nuevo", e: "🗑️" }
  ],

  preguntas: [
    { p: "¿Qué lugar ocupa América entre los continentes más grandes?", o: ["El segundo, después de Asia", "El primero", "El último"], x: "América es enorme: va desde cerca del polo norte hasta el extremo sur de Chile." },
    { p: "¿En cuántas grandes regiones se divide América?", o: ["Tres: del Norte, Central y el Caribe, y del Sur", "Dos: del Este y del Oeste", "Cinco"], x: "Chile está en América del Sur." },
    { p: "¿Cuántos países forman América?", o: ["35", "12", "100"], x: "Son 35 países de distintos tamaños, entre ellos Chile." },
    { p: "Decir que Centroamérica está al norte de Sudamérica es una ubicación…", o: ["Relativa", "Absoluta", "Imposible"], x: "La ubicación relativa usa otros lugares y los puntos cardinales como referencia." },
    { p: "¿Qué se necesita para dar la ubicación absoluta de un lugar?", o: ["Su latitud y su longitud", "El nombre de un lugar vecino", "Su número de habitantes"], x: "La ubicación absoluta usa coordenadas en grados, con paralelos y meridianos." },
    { p: "¿Cuál es el paralelo 0°?", o: ["La línea del ecuador", "El meridiano de Greenwich", "El círculo polar"], x: "El ecuador divide la Tierra en hemisferio norte y hemisferio sur." },
    { p: "¿Cómo son los paisajes fríos de América?", o: ["Con temperaturas bajas y nieve", "Calurosos y muy lluviosos", "Secos y arenosos"], x: "Están sobre todo en el extremo norte, cerca del círculo polar." },
    { p: "¿Qué paisaje tiene estaciones bien marcadas y tierras buenas para cultivar?", o: ["El mediterráneo", "La tundra", "El desierto"], x: "El centro de Chile tiene un paisaje mediterráneo." },
    { p: "¿Qué paisaje tiene abundantes lluvias, mucho calor y una enorme variedad de vida?", o: ["La selva tropical", "La estepa fría", "El paisaje polar"], x: "Un ejemplo es la selva del Amazonas, en Brasil." },
    { p: "¿Qué paisaje de Chile es uno de los más secos del mundo?", o: ["El desierto de Atacama", "El bosque de Neltume", "La isla de Chiloé"], x: "En el desierto casi no llueve y hay muy poca vegetación." },
    { p: "En un paisaje de montaña, ¿qué pasa al subir?", o: ["La temperatura baja", "Hace más calor", "Aparecen más árboles"], x: "A mayor altura, más frío y menos vegetación. En las cumbres suele haber nieve." },
    { p: "¿Cuál de estos es un elemento cultural de un paisaje?", o: ["Un camino", "Un río", "Un volcán"], x: "Los elementos culturales son los que hicieron las personas: casas, caminos, cultivos." },
    { p: "¿Dónde vive la mayoría de la población de América?", o: ["En ciudades", "En el campo", "En el mar"], x: "Tres de cada cuatro personas viven en áreas urbanas." },
    { p: "¿Qué idioma se habla en la mayoría de los países de América?", o: ["Español", "Francés", "Holandés"], x: "También se hablan inglés, portugués, francés y lenguas originarias como el quechua o el guaraní." },
    { p: "¿Cuál es un ejemplo de transformar el entorno?", o: ["Construir un teleférico para subir los cerros de una ciudad", "Ponerse abrigo cuando hace frío", "Dormir siesta en verano"], x: "Transformar es cambiar el entorno; adaptarse es cambiar nuestra forma de vida." },
    { p: "¿Cuál de estos recursos es NO renovable?", o: ["El petróleo", "Los peces", "La madera de los bosques"], x: "El petróleo, el carbón, el gas y los minerales tardaron millones de años en formarse y se pueden agotar." },
    { p: "¿Qué país tiene las mayores reservas de petróleo del mundo?", o: ["Venezuela", "Chile", "Uruguay"], x: "Chile, en cambio, destaca por el cobre y el litio." },
    { p: "¿Qué industria transforma los árboles en madera y papel?", o: ["La forestal", "La textil", "La electrónica"], x: "La textil hace telas con lana o algodón, y la electrónica usa metales como el cobre." },
    { p: "¿Qué significa reducir?", o: ["Consumir menos para producir menos basura", "Tirar todo a la basura", "Comprar más cosas"], x: "Las tres erres son reducir, reutilizar y reciclar." },
    { p: "¿Qué árbol es sagrado para el pueblo mapuche?", o: ["La araucaria", "El eucalipto", "El pino"], x: "Comunidades como la de Quinquén cuidan las araucarias para que no desaparezcan." }
  ],

  frases: [
    { f: "Chile está en América del ___.", o: ["Sur", "Norte", "Centro"] },
    { f: "La línea imaginaria que divide la Tierra en norte y sur se llama ___.", o: ["ecuador", "Greenwich", "trópico"] },
    { f: "La ___ es un bosque frío con nieve en invierno.", o: ["taiga", "sabana", "selva"] },
    { f: "La ___ es una gran llanura cálida con mucha hierba.", o: ["sabana", "tundra", "taiga"] },
    { f: "Las casas, los caminos y los cultivos son elementos ___ del paisaje.", o: ["culturales", "naturales", "climáticos"] },
    { f: "Los peces y los árboles son recursos ___.", o: ["renovables", "no renovables", "minerales"] },
    { f: "Chile tiene las mayores reservas de ___ del mundo.", o: ["cobre", "café", "petróleo"] },
    { f: "Dar un nuevo uso a un frasco vacío es ___.", o: ["reutilizar", "reducir", "contaminar"] },
    { f: "El desarrollo ___ cuida los recursos para las generaciones futuras.", o: ["sostenible", "rápido", "costero"] },
    { f: "Para los aymaras, la ___ es un árbol muy importante que usan como medicina.", o: ["queñoa", "palmera", "araucaria"] }
  ]
});

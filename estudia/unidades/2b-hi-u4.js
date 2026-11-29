/* 2° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-hi-u4",
  curso: "2b", asig: "hi", n: 4,
  titulo: "Vivimos en comunidad",

  conceptos: [
    { t: "NORMA", d: "Regla que seguimos para convivir bien", e: "📏" },
    { t: "CONVIVENCIA", d: "Vivir y compartir en armonía con los demás", e: "🤗" },
    { t: "RESPETO", d: "Tratar bien a los demás y escucharlos", e: "🙏" },
    { t: "OPINIÓN", d: "Lo que piensas sobre algo", e: "💭" },
    { t: "ESPACIO PÚBLICO", d: "Lugar abierto a todas las personas", e: "🌳" },
    { t: "PLAZA", d: "Espacio público con juegos y árboles", e: "🛝" },
    { t: "BASURERO", d: "Donde debemos botar la basura", e: "🗑️" },
    { t: "RECICLAR", d: "Separar residuos para hacer cosas nuevas", e: "♻️" },
    { t: "PATRIMONIO", d: "Lo valioso que una comunidad cuida para el futuro", e: "🏛️" },
    { t: "MUSEO", d: "Lugar que guarda y muestra el patrimonio cultural", e: "🖼️" },
    { t: "CONAF", d: "Institución que cuida bosques y parques nacionales", e: "🌲" },
    { t: "TRANSPORTE", d: "Servicio para ir de un lugar a otro", e: "🚌" },
    { t: "METRO", d: "Tren de la ciudad que muchas veces va bajo tierra", e: "🚇" },
    { t: "AVIÓN", d: "Medio de transporte que viaja por el aire", e: "✈️" },
    { t: "BARCO", d: "Medio de transporte que viaja por el mar", e: "🚢" },
    { t: "RADIO", d: "Medio de comunicación que se escucha", e: "📻" },
    { t: "DIARIO", d: "Medio de comunicación impreso en papel", e: "📰" },
    { t: "COMERCIO", d: "Actividad de comprar y vender productos", e: "🛒" },
    { t: "FERIA", d: "Lugar donde se compran frutas y verduras frescas", e: "🍎" },
    { t: "BIEN COMÚN", d: "Lo que hace bien a toda la comunidad", e: "🫶" }
  ],

  preguntas: [
    { p: "¿Para qué sirven las normas?", o: ["Para convivir bien y cuidarnos", "Para pelear más", "Para no compartir"], x: "Las normas nos ayudan a respetarnos y a evitar peligros." },
    { p: "¿Por dónde debemos cruzar la calle?", o: ["Por el paso habilitado", "Por cualquier parte", "Corriendo entre los autos"], x: "Cruzar por el paso de cebra o con semáforo nos protege." },
    { p: "¿Cómo debemos estar en la biblioteca?", o: ["En silencio", "Gritando", "Jugando a la pelota"], x: "El silencio ayuda a que todos puedan leer tranquilos." },
    { p: "¿Qué haces para pedir la palabra en clases?", o: ["Levanto la mano", "Grito más fuerte", "Interrumpo al resto"], x: "Levantar la mano permite que todos hablen por turnos." },
    { p: "¿Qué norma ayuda a aprender mejor en la sala?", o: ["Escuchar con atención", "Conversar mientras otro explica", "Olvidar los materiales"], x: "Escuchar, participar y traer los materiales nos ayuda a aprender." },
    { p: "¿Qué significa fundamentar una opinión?", o: ["Explicar por qué piensas algo", "Decir que sí a todo", "Quedarse callado"], x: "Por ejemplo: «Pienso que no es buena idea, porque va a llover»." },
    { p: "¿Cómo se llaman las normas antiguas del pueblo Mapuche?", o: ["Admapu", "Wiphala", "Ruka"], x: "El admapu reúne tradiciones y normas heredadas de los antepasados." },
    { p: "¿En qué se basan las normas del pueblo Aymara?", o: ["En respetar a los mayores y trabajar en comunidad", "En competir para ganar siempre", "En no compartir con nadie"], x: "También cuidan sus tradiciones entre todos." },
    { p: "¿Qué acción ayuda a cuidar el medioambiente?", o: ["Separar la basura y reciclar", "Dejar la luz prendida", "Botar papeles al suelo"], x: "Reciclar y reutilizar disminuye la basura." },
    { p: "¿Cuál de estos lugares es un espacio público?", o: ["Una plaza", "Tu dormitorio", "La casa de tu vecino"], x: "Las plazas, parques y playas están abiertos a todas las personas." },
    { p: "¿Qué hacemos con la basura al visitar una playa?", o: ["Nos la llevamos o la botamos en un basurero", "La enterramos en la arena", "La dejamos en el agua"], x: "Así la playa sigue limpia para todos." },
    { p: "¿Por qué no se deben pintar ni abrir los grifos?", o: ["Porque los bomberos los necesitan en emergencias", "Porque son de un vecino", "Porque se ven feos"], x: "Los grifos dan agua para apagar incendios." },
    { p: "¿Qué es el patrimonio?", o: ["Lo valioso que una comunidad debe cuidar", "La basura de la casa", "Un juego del patio"], x: "Hay patrimonio natural y patrimonio cultural." },
    { p: "¿Cuál es un ejemplo de patrimonio natural?", o: ["Un parque nacional", "Un museo", "Una biblioteca"], x: "El patrimonio natural es parte de la naturaleza." },
    { p: "¿Qué institución cuida el patrimonio cultural con museos y bibliotecas?", o: ["El Ministerio de las Culturas", "El Ministerio del Medio Ambiente", "El supermercado"], x: "Su nombre completo es Ministerio de las Culturas, las Artes y el Patrimonio." },
    { p: "¿Qué es el bien común?", o: ["Lo que beneficia a toda la comunidad", "Lo que solo me sirve a mí", "Un tipo de comercio"], x: "Los servicios como el transporte aportan al bien común." },
    { p: "¿Cuál es un medio de transporte aéreo?", o: ["El avión", "El barco", "El bus"], x: "Los transportes aéreos viajan por el aire." },
    { p: "¿Cuál es un medio de transporte marítimo?", o: ["El ferry", "El metro", "El taxi"], x: "Los transportes marítimos viajan por el agua." },
    { p: "¿Para qué sirven los medios de comunicación?", o: ["Para informar y entretener", "Para trasladar personas", "Para cultivar la tierra"], x: "La radio, la televisión, el diario e internet son medios de comunicación." },
    { p: "¿Dónde comprarías frutas y verduras frescas?", o: ["En la feria", "En la farmacia", "En la librería"], x: "La feria es un comercio donde se venden alimentos frescos." }
  ],

  frases: [
    { f: "Las ___ nos ayudan a convivir bien.", o: ["normas", "peleas", "basuras"] },
    { f: "En la biblioteca guardamos ___.", o: ["silencio", "comida", "ruido"] },
    { f: "Para hablar en clases, levanto la ___.", o: ["mano", "mochila", "silla"] },
    { f: "La basura se bota en el ___.", o: ["basurero", "pasto", "mar"] },
    { f: "Una plaza es un espacio ___.", o: ["público", "privado", "secreto"] },
    { f: "Los museos cuidan el patrimonio ___.", o: ["cultural", "natural", "marino"] },
    { f: "El avión es un medio de transporte ___.", o: ["aéreo", "marítimo", "terrestre"] },
    { f: "La radio es un medio de ___.", o: ["comunicación", "transporte", "comercio"] },
    { f: "En el ___ compramos y vendemos productos.", o: ["comercio", "transporte", "museo"] },
    { f: "Separar la basura para hacer cosas nuevas es ___.", o: ["reciclar", "ensuciar", "gastar"] }
  ]
});

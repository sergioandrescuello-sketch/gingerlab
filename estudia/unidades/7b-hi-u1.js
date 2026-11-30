/* 7° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-hi-u1",
  curso: "7b", asig: "hi", n: 1,
  titulo: "Primeras sociedades agrícolas y civilizaciones",

  conceptos: [
    { t: "AGRICULTURA", d: "Cultivo de la tierra para obtener alimentos", e: "🌾" },
    { t: "GANADERÍA", d: "Cría de animales para aprovechar su carne, leche, lana o fuerza", e: "🐑" },
    { t: "REVOLUCIÓN", d: "Cambio profundo que transforma por completo la vida de una sociedad", e: "🔄" },
    { t: "PALEOLÍTICO", d: "Período más largo de la prehistoria, de cazadores y recolectores", e: "🦣" },
    { t: "NEOLÍTICO", d: "Período en que los grupos humanos comenzaron a cultivar y criar animales", e: "🌱" },
    { t: "NÓMADE", d: "Forma de vida de quien se traslada de un lugar a otro sin vivienda fija", e: "🚶" },
    { t: "SEDENTARIZACIÓN", d: "Proceso por el que un grupo humano se queda a vivir en un lugar fijo", e: "🏡" },
    { t: "BANDA", d: "Grupo pequeño de familias que vivía de la caza y la recolección", e: "👨‍👩‍👧" },
    { t: "ALDEA", d: "Poblado pequeño de las primeras comunidades agrícolas", e: "🛖" },
    { t: "EXCEDENTE", d: "Lo que se produce de más, por sobre lo que la comunidad necesita", e: "📦" },
    { t: "COMERCIO", d: "Intercambio de bienes y servicios entre personas o pueblos", e: "🤝" },
    { t: "CERÁMICA", d: "Vasijas de barro cocido que servían para guardar alimentos", e: "🏺" },
    { t: "TRASHUMANCIA", d: "Traslado periódico con los animales entre lugares de pastoreo conocidos", e: "🐐" },
    { t: "FUENTE", d: "Cualquier huella del pasado que sirve para estudiarlo", e: "🔎" },
    { t: "CIVILIZACIÓN", d: "Sociedad compleja con ciudades, Estado, escritura y grupos sociales distintos", e: "🏛️" },
    { t: "CIUDAD", d: "Asentamiento grande y permanente, centro de gobierno, culto y comercio", e: "🏙️" },
    { t: "ESTADO", d: "Organización con autoridad que gobierna a la población de un territorio", e: "👑" },
    { t: "CUNEIFORME", d: "Escritura con forma de cuñas creada en Mesopotamia", e: "✍️" },
    { t: "METALURGIA", d: "Técnica de fundir y trabajar metales como el cobre y el bronce", e: "⚒️" },
    { t: "POLITEÍSMO", d: "Creencia en muchos dioses, propia de las primeras civilizaciones", e: "🙏" }
  ],

  preguntas: [
    { p: "¿Por qué se habla de una «revolución» neolítica?", o: ["Porque la agricultura y la ganadería cambiaron por completo la vida humana", "Porque hubo una gran guerra entre aldeas", "Porque se inventaron las máquinas a vapor"], x: "No fue una guerra: fue un cambio profundo en la forma de alimentarse, vivir y organizarse." },
    { p: "¿Cómo conseguían su alimento los grupos del Paleolítico?", o: ["Cazando, pescando y recolectando", "Cultivando grandes campos de trigo", "Comprando en mercados de la ciudad"], x: "En el Paleolítico aún no existía la agricultura: se vivía de la caza, la pesca y la recolección." },
    { p: "¿Qué cambio trajo la agricultura a la forma de vida?", o: ["Muchos grupos se volvieron sedentarios", "Todos los grupos se volvieron nómades", "Las personas dejaron de vivir en grupo"], x: "Para cuidar los cultivos había que quedarse cerca de ellos, así nacieron las aldeas." },
    { p: "¿Qué es un excedente?", o: ["Lo que se produce de más, por sobre lo necesario", "Una herramienta de piedra", "Una ceremonia religiosa"], x: "El excedente es lo que sobra; permitió guardar alimentos e intercambiarlos." },
    { p: "¿Para qué servía principalmente la cerámica en el Neolítico?", o: ["Para almacenar y conservar alimentos", "Para cazar animales grandes", "Para escribir leyes"], x: "Con más cosechas hubo que guardar comida, y las vasijas de barro ayudaron a hacerlo." },
    { p: "¿Qué hizo crecer el comercio entre las comunidades neolíticas?", o: ["La existencia de excedentes para intercambiar", "La invención de las tarjetas de crédito", "La desaparición de las aldeas"], x: "Cuando sobraban productos, se podían cambiar por otros que la comunidad no tenía." },
    { p: "¿En qué se diferencia el cambio climático actual de los cambios de clima del pasado?", o: ["Es mucho más rápido y lo causa principalmente la actividad humana", "Es más lento y tiene solo causas naturales", "No existe ninguna diferencia"], x: "Los cambios antiguos tardaron siglos y fueron naturales; el actual es acelerado y lo provocan los seres humanos." },
    { p: "¿Qué pueblos originarios de Chile mantienen la práctica de la trashumancia?", o: ["Collas y pehuenches", "Solo el pueblo rapanui", "Ningún pueblo la practica hoy"], x: "Collas y pehuenches se trasladan durante el año con sus animales entre lugares conocidos." },
    { p: "¿Qué técnica permite saber la antigüedad de un resto arqueológico?", o: ["La datación radiométrica", "La prospección", "La entrevista"], x: "La datación radiométrica analiza los restos para estimar cuántos años tienen." },
    { p: "¿Cuál de estas es una fuente histórica?", o: ["Una vasija de barro de hace 5.000 años", "Un cuento inventado hoy sobre dinosaurios", "Un juego de computador de fantasía"], x: "Una fuente es una huella real del pasado que da información sobre él." },
    { p: "¿Junto a qué se desarrollaron las primeras civilizaciones?", o: ["Junto a grandes ríos", "En medio de desiertos sin agua", "Sobre glaciares"], x: "Los ríos daban agua para regar y tierras fértiles para cultivar." },
    { p: "¿Entre qué ríos se ubicaba Mesopotamia?", o: ["Tigris y Éufrates", "Nilo y Amazonas", "Indo y Amarillo"], x: "«Mesopotamia» significa «entre ríos»: el Tigris y el Éufrates." },
    { p: "¿En torno a qué río se desarrolló la civilización egipcia?", o: ["El Nilo", "El Tigris", "El Indo"], x: "Las crecidas del Nilo dejaban tierra fértil a sus orillas." },
    { p: "¿Dónde se habría desarrollado por primera vez la escritura?", o: ["En Mesopotamia", "En Grecia", "En Roma"], x: "En Mesopotamia surgió la escritura cuneiforme, al principio para llevar cuentas." },
    { p: "¿Qué civilización temprana surgió en Mesoamérica?", o: ["La olmeca", "La chavín", "La egipcia"], x: "Los olmecas fueron una civilización temprana de Mesoamérica; Chavín se desarrolló en los Andes." },
    { p: "¿Qué tienen en común las civilizaciones?", o: ["Ciudades, Estado y escritura", "Vivir solo de la caza", "No tener creencias religiosas"], x: "Una civilización es una sociedad compleja con ciudades, gobierno organizado y registros escritos." },
    { p: "¿Qué es una sociedad estratificada?", o: ["Una sociedad dividida en grupos con distinto poder y riqueza", "Una sociedad donde todos tienen lo mismo", "Una sociedad que vive bajo tierra"], x: "En las civilizaciones había gobernantes, sacerdotes, guerreros, artesanos, campesinos y esclavos." },
    { p: "¿Qué rey de Babilonia mandó escribir un famoso código de leyes?", o: ["Hammurabi", "Julio César", "Carlomagno"], x: "El Código de Hammurabi es una de las colecciones de leyes escritas más antiguas." },
    { p: "¿Qué metal se obtiene al mezclar cobre y estaño?", o: ["Bronce", "Oro", "Plata"], x: "El bronce es una mezcla de cobre y estaño, más dura que el cobre solo." },
    { p: "¿Cómo eran las religiones de las primeras civilizaciones?", o: ["Politeístas, con muchos dioses", "Monoteístas, con un solo dios", "No tenían religión"], x: "Mesopotamia y Egipto adoraban a muchos dioses ligados a la naturaleza." }
  ],

  frases: [
    { f: "Gracias a la agricultura, muchos grupos se volvieron ___.", o: ["sedentarios", "nómades", "cazadores"] },
    { f: "En el Paleolítico se vivía de la caza, la pesca y la ___.", o: ["recolección", "industria", "minería"] },
    { f: "Mesopotamia se ubicaba entre los ríos Tigris y ___.", o: ["Éufrates", "Nilo", "Indo"] },
    { f: "La civilización egipcia creció a orillas del río ___.", o: ["Nilo", "Tigris", "Amarillo"] },
    { f: "La escritura de Mesopotamia se llama ___.", o: ["cuneiforme", "jeroglífica", "romana"] },
    { f: "Producir más de lo necesario genera un ___.", o: ["excedente", "impuesto", "déficit"] },
    { f: "La mezcla de cobre y estaño forma el ___.", o: ["bronce", "hierro", "acero"] },
    { f: "Collas y pehuenches practican la ___ con sus animales.", o: ["trashumancia", "navegación", "pesca"] },
    { f: "La región de Mesopotamia y Egipto se conoce como Creciente ___.", o: ["Fértil", "Seco", "Helado"] },
    { f: "Las primeras civilizaciones creían en muchos dioses: eran ___.", o: ["politeístas", "monoteístas", "ateas"] }
  ]
});

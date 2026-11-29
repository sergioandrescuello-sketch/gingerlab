/* 5° básico · Lenguaje y Comunicación · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "5b-le-u3",
  curso: "5b", asig: "le", n: 3,
  titulo: "Coexistir en armonía",

  conceptos: [
    { t: "SENTIDOS", d: "Vista, oído, olfato, gusto y tacto, que los poemas despiertan con sus imágenes", e: "👂" },
    { t: "CALIGRAMA", d: "Poema cuyas palabras forman el dibujo de aquello que nombra", e: "🌲" },
    { t: "VIÑETA", d: "Cada recuadro de un cómic, con su imagen y a veces con texto", e: "🖼️" },
    { t: "GLOBO", d: "Espacio de un cómic donde se escriben los diálogos o pensamientos", e: "🗯️" },
    { t: "ONOMATOPEYA", d: "Palabra que imita un sonido, como ¡plaf! o ¡ring!", e: "💥" },
    { t: "ACTITUD", d: "Forma en que un personaje se dispone frente a lo que le pasa", e: "🧭" },
    { t: "ACCIÓN", d: "Hecho que realiza un personaje y que hace avanzar la historia", e: "🏃" },
    { t: "TEMA", d: "Idea central de un texto: de qué se trata", e: "🎯" },
    { t: "WANGARI", d: "Activista de Kenia que movilizó a miles de mujeres para plantar árboles", e: "🌳" },
    { t: "DEFORESTACIÓN", d: "Pérdida de bosques por la tala o los incendios", e: "🪓" },
    { t: "COMPOST", d: "Abono que se forma con restos de frutas, verduras y hojas secas", e: "🍂" },
    { t: "RECICLAJE", d: "Transformar un residuo para que se pueda volver a usar", e: "♻️" },
    { t: "ECOLADRILLO", d: "Botella de plástico rellena con envoltorios limpios que sirve para construir", e: "🧱" },
    { t: "PEWEN", d: "Nombre mapuche de la araucaria", e: "🌲" },
    { t: "TINAJA", d: "Gran vasija de greda para guardar agua, como las de la cultura diaguita", e: "🏺" },
    { t: "SOLAR", d: "Energía que viene del sol y que ilumina y calienta el agua en Esquiña", e: "☀️" },
    { t: "ENDÉMICA", d: "Especie que vive solo en un lugar del mundo", e: "🗿" },
    { t: "MISTRAL", d: "Poeta chilena, Premio Nobel de Literatura, que escribió «Plantando el árbol»", e: "✍️" }
  ],

  preguntas: [
    { p: "¿A qué se dirige principalmente el lenguaje poético?", o: ["A las emociones, sensaciones y vivencias del lector", "A dar instrucciones paso a paso", "A informar el precio de las cosas", "A contar noticias del día"], x: "Por eso al leer un poema nos preguntamos qué sentidos activa y qué emociones transmite." },
    { p: "Para analizar el lenguaje poético, ¿qué conviene preguntarse?", o: ["Qué sentidos activa, qué estado de ánimo transmite y qué imagen sugiere", "Cuántas páginas tiene el libro", "Cuánto cuesta el libro", "Quién lo imprimió"], x: "Dibujar lo que expresan los versos también ayuda a imaginar la escena." },
    { p: "En el poema «Transformación», ¿qué siente el hablante?", o: ["Que se convierte en árbol y entiende su tristeza", "Que es un pájaro que vuela lejos", "Que está en una gran ciudad", "Que tiene mucha hambre"], x: "La vida del árbol «invade» la vida de quien habla, y se siente parte de él." },
    { p: "En «Plantando el árbol», ¿qué promete la hablante al árbol?", o: ["Protegerlo del hacha, del frío, de los insectos y de las lluvias fuertes", "Cortarlo cuando crezca", "Venderlo en el mercado", "Olvidarlo para siempre"], x: "La poeta Gabriela Mistral ve el acto de plantar como algo lleno de amor." },
    { p: "En el poema de Gioconda Belli, ¿qué les pasará a los «árboles eléctricos»?", o: ["Se apagarán, se oxidarán y terminarán como chatarra", "Vivirán más que los árboles de verdad", "Darán frutos dulces", "Se convertirán en bosques"], x: "En cambio, los árboles verdaderos durarán por generaciones." },
    { p: "¿Qué es un caligrama?", o: ["Un poema cuyas palabras forman un dibujo", "Una carta formal", "Un cómic sin dibujos", "Una receta de cocina"], x: "El poeta chileno Vicente Huidobro fue uno de sus grandes exponentes." },
    { p: "En un cómic, ¿dónde encontramos principalmente la información textual?", o: ["En los globos de diálogo y pensamiento", "En los colores del fondo", "En el borde de la hoja", "En la portada del libro"], x: "Los recursos gráficos están en las ilustraciones de cada viñeta." },
    { p: "¿Qué es una viñeta?", o: ["Cada recuadro que forma un cómic", "El autor del cómic", "La última página del libro", "Un tipo de rima"], x: "La viñeta es la unidad mínima del cómic: combina imagen y, a veces, texto." },
    { p: "¿Quién fue Wangari Maathai?", o: ["Una ecologista de Kenia que impulsó la plantación de millones de árboles", "Una nadadora chilena", "Una poeta japonesa", "Una reina de Europa"], x: "Creó el Movimiento del Cinturón Verde junto a mujeres de su país." },
    { p: "¿Qué premio recibió Wangari Maathai en 2004?", o: ["El Premio Nobel de la Paz", "El Premio Nobel de Literatura", "Un Oscar de cine", "Una medalla olímpica"], x: "Fue la primera mujer africana en recibirlo." },
    { p: "¿Qué hizo Wangari para defender el parque Uhuru?", o: ["Escribió cartas a gobiernos, a la prensa y a instituciones del mundo", "Construyó una torre en el parque", "Se fue a vivir a otro país", "Vendió el parque"], x: "Con su lucha y la de muchas mujeres, el gobierno terminó cediendo." },
    { p: "¿Cuál es la diferencia entre actitud y acción de un personaje?", o: ["La actitud es su disposición frente a algo; la acción es lo que hace", "Son exactamente lo mismo", "La acción es su ropa y la actitud su nombre", "La actitud solo aparece en los poemas"], x: "Ambas nos dan pistas sobre cómo es el personaje." },
    { p: "Según el texto de Elicura Chihuailaf, ¿qué toma de la tierra el pueblo mapuche?", o: ["Solo lo indispensable", "Todo lo que pueda vender", "Nada, porque no la usa", "Solo el oro"], x: "La naturaleza es el centro de su cultura; por eso la cuidan y respetan." },
    { p: "¿Qué significa We Tripantu?", o: ["Nueva salida del sol", "Fin del verano", "Fiesta del mar", "Gran tormenta"], x: "Marca el inicio del ciclo anual mapuche, con las lluvias del invierno." },
    { p: "¿Qué hizo el pueblo de Esquiña para tener luz y agua caliente?", o: ["Aprovechar la energía solar", "Quemar mucha leña", "Traer agua en camiones", "Construir una represa"], x: "Se convirtió en un pueblo que funciona con energía del sol." },
    { p: "¿Para qué instaló tinajas la comunidad de Chalinga?", o: ["Para almacenar agua, porque en la zona escasea", "Para guardar juguetes", "Para cultivar peces", "Para decorar la plaza"], x: "Además, las pintaron con diseños tradicionales diaguitas." },
    { p: "¿Qué problema busca resolver el proyecto en Rapa Nui?", o: ["La pérdida de la flora nativa de la isla", "La falta de turistas", "El exceso de nieve", "La falta de colegios"], x: "Cultivaron especies originarias en un vivero y repararon antiguas estructuras agrícolas." },
    { p: "Para comprender un texto no literario, ¿qué preguntas clave ayudan?", o: ["¿Qué?, ¿quién?, ¿cuándo?, ¿dónde?, ¿cómo? y ¿por qué?", "¿Cuántas rimas tiene?", "¿De qué color es la portada?", "¿Quién es el villano?"], x: "Con ellas extraemos la información explícita; luego inferimos lo implícito." },
    { p: "¿Qué residuos sirven para hacer compost?", o: ["Cáscaras de frutas y verduras, pasto y hojas secas", "Pilas y baterías", "Botellas de vidrio", "Latas de bebida"], x: "Los restos orgánicos se transforman en abono para las plantas." },
    { p: "Según la serie educativa, ¿qué es lo primero para ayudar contra la contaminación?", o: ["Ser consumidores conscientes y responsables", "Comprar más cosas", "Botar la basura en la calle", "Usar más bolsas plásticas"], x: "Antes de reciclar, conviene pensar qué compramos y cuánto desechamos." }
  ],

  frases: [
    { f: "El lenguaje ___ despierta los sentidos y las emociones.", o: ["poético", "numérico", "técnico"] },
    { f: "Un ___ es un poema que forma un dibujo con sus palabras.", o: ["caligrama", "decálogo", "titular"] },
    { f: "Cada recuadro de un cómic es una ___.", o: ["viñeta", "estrofa", "página"] },
    { f: "Los diálogos de un cómic van dentro de los ___.", o: ["globos", "versos", "márgenes"] },
    { f: "Wangari Maathai creó el Movimiento del Cinturón ___.", o: ["Verde", "Azul", "Rojo"] },
    { f: "La ___ es la pérdida de bosques por tala o incendios.", o: ["deforestación", "migración", "resiliencia"] },
    { f: "Con restos de frutas y hojas secas se puede hacer ___.", o: ["compost", "plástico", "vidrio"] },
    { f: "En Esquiña aprovechan la energía ___.", o: ["solar", "nuclear", "del carbón"] },
    { f: "La comunidad de Chalinga guarda agua en ___ diaguitas.", o: ["tinajas", "mochilas", "cajas"] },
    { f: "En mapuzugun, la araucaria se llama ___.", o: ["pewen", "rewe", "foie"] }
  ]
});

/* 4° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "4b-cn-u1",
  curso: "4b", asig: "cn", n: 1,
  titulo: "La Tierra en movimiento",

  conceptos: [
    { t: "GEÓSFERA", d: "Parte sólida de la Tierra, formada por tres capas", e: "🌍" },
    { t: "CORTEZA", d: "Capa más externa y fría de la Tierra, donde vivimos", e: "🪨" },
    { t: "MANTO", d: "Capa que está bajo la corteza, muy caliente y espesa", e: "♨️" },
    { t: "NÚCLEO", d: "Capa del centro de la Tierra, hecha sobre todo de hierro", e: "⚙️" },
    { t: "MAGMA", d: "Roca derretida que está bajo la superficie", e: "🌡️" },
    { t: "LAVA", d: "Magma que sale a la superficie durante una erupción", e: "🔥" },
    { t: "LITÓSFERA", d: "La corteza junto con la parte de arriba del manto", e: "🥚" },
    { t: "PLACA", d: "Cada gran pieza en que se divide la litósfera", e: "🧩" },
    { t: "SISMO", d: "Movimiento brusco del suelo cuando se libera energía", e: "📳" },
    { t: "TERREMOTO", d: "Sismo muy fuerte que puede causar daños", e: "🏚️" },
    { t: "EPICENTRO", d: "Punto de la superficie justo encima de donde empieza un sismo", e: "🎯" },
    { t: "HIPOCENTRO", d: "Lugar bajo tierra donde se inicia un sismo", e: "⬇️" },
    { t: "SISMÓGRAFO", d: "Instrumento que registra los movimientos del suelo", e: "📈" },
    { t: "TSUNAMI", d: "Olas gigantes causadas por un sismo bajo el mar", e: "🌊" },
    { t: "VOLCÁN", d: "Abertura de la corteza por donde salen magma, gases y cenizas", e: "🌋" },
    { t: "CRÁTER", d: "Boca del volcán por donde sale el material", e: "🕳️" },
    { t: "CENIZA", d: "Polvo fino que lanza un volcán al hacer erupción", e: "🌫️" },
    { t: "CORDILLERA", d: "Cadena de montañas que se forma cuando las placas chocan", e: "🏔️" },
    { t: "EVACUAR", d: "Salir de un lugar peligroso hacia una zona segura", e: "🏃" },
    { t: "MODELO", d: "Representación que nos ayuda a explicar algo que no podemos ver", e: "🧪" }
  ],

  preguntas: [
    { p: "¿Cuál es la capa más externa de la Tierra?", o: ["La corteza", "El núcleo", "El manto"], x: "La corteza es la capa de afuera, la más delgada y fría. Sobre ella vivimos." },
    { p: "¿Cuál es la capa que está en el centro de la Tierra?", o: ["El núcleo", "La corteza", "El manto"], x: "El núcleo es la capa más interna y la más caliente." },
    { p: "¿Qué pasa con la temperatura mientras más profundo vamos dentro de la Tierra?", o: ["Aumenta", "Disminuye", "Se mantiene igual"], x: "Hacia el centro hace cada vez más calor: el núcleo es la capa más caliente." },
    { p: "¿De qué está formado principalmente el núcleo de la Tierra?", o: ["De hierro y otros metales", "De hielo", "De arena", "De agua"], x: "El núcleo está hecho sobre todo de hierro y otros metales." },
    { p: "¿Qué capa está entre la corteza y el núcleo?", o: ["El manto", "La lava", "La atmósfera"], x: "El orden desde afuera hacia adentro es: corteza, manto y núcleo." },
    { p: "¿Cómo podemos estudiar las capas de la Tierra si nadie ha llegado al centro?", o: ["Con modelos y mediciones de los científicos", "Excavando hasta el núcleo", "Mirando con una lupa", "No se puede saber nada"], x: "Nadie ha podido excavar tan profundo, por eso los científicos usan modelos y datos indirectos." },
    { p: "¿Qué son las placas tectónicas?", o: ["Grandes piezas en que se divide la litósfera", "Platos que se usan en la cocina", "Nubes muy grandes", "Montañas de hielo"], x: "La litósfera no es una sola pieza: está dividida como un gran rompecabezas." },
    { p: "¿Por qué se mueven las placas tectónicas?", o: ["Porque están sobre el manto, que se mueve muy lento", "Porque las empuja el viento", "Porque las mueven los ríos", "No se mueven nunca"], x: "Las placas descansan sobre el manto y se desplazan muy lentamente, unos pocos centímetros al año." },
    { p: "¿Cómo se llama el límite donde dos placas se separan?", o: ["Divergente", "Convergente", "Transformante"], x: "En los límites divergentes las placas se alejan y sube magma desde el manto." },
    { p: "¿Cómo se llama el límite donde dos placas chocan?", o: ["Convergente", "Divergente", "Transformante"], x: "En los límites convergentes las placas se acercan y una puede hundirse bajo la otra." },
    { p: "¿Cómo se produce un sismo?", o: ["Las placas acumulan energía al empujarse y la liberan de golpe", "El mar golpea muy fuerte la playa", "Llueve demasiado", "Pasan camiones por la calle"], x: "Cuando las placas se traban, juntan energía; al soltarse de repente, el suelo vibra." },
    { p: "¿Qué es el epicentro de un sismo?", o: ["El punto de la superficie justo encima de donde empezó", "El lugar bajo tierra donde empezó", "El volcán más cercano", "La ciudad más dañada"], x: "El lugar bajo tierra es el hipocentro; el punto de arriba, en la superficie, es el epicentro." },
    { p: "¿Qué instrumento registra los sismos?", o: ["El sismógrafo", "El termómetro", "El telescopio", "La balanza"], x: "El sismógrafo detecta hasta los movimientos más pequeños del suelo." },
    { p: "¿Qué mide la escala de Mercalli?", o: ["Los daños y lo que sienten las personas", "La temperatura del suelo", "La altura de las olas", "El tamaño de los volcanes"], x: "Mercalli describe la intensidad según los efectos; la de Richter mide la energía liberada." },
    { p: "¿Qué puede provocar un tsunami?", o: ["Un sismo fuerte bajo el fondo del mar", "Una lluvia suave", "Un día de mucho calor", "La luna llena"], x: "El movimiento del fondo marino empuja una enorme cantidad de agua y forma olas gigantes." },
    { p: "Después de un terremoto fuerte, el mar se recoge de repente. ¿Qué debes hacer?", o: ["Ir rápido a un lugar alto, lejos de la costa", "Acercarte a mirar", "Bañarte en la playa", "Quedarte en la orilla esperando"], x: "Que el mar se retire es una señal de tsunami. Hay que evacuar a la zona segura." },
    { p: "Si hay un sismo mientras estás en la sala de clases, ¿qué es lo más seguro?", o: ["Agacharse, cubrirse y afirmarse, lejos de las ventanas", "Correr por las escaleras", "Pararse junto a la ventana", "Subirse a una silla"], x: "Protegerse en el lugar evita golpes con objetos que caen. Luego se evacúa con calma." },
    { p: "¿Qué sale de un volcán durante una erupción?", o: ["Lava, gases y cenizas", "Solo agua", "Arena de playa", "Nieve"], x: "El magma sube por el volcán y sale como lava, junto con gases y cenizas." },
    { p: "¿Por qué en Chile hay tantos sismos y volcanes?", o: ["Porque está donde se encuentran dos placas tectónicas", "Porque es un país muy largo", "Porque tiene mucho mar", "Porque hace frío en el sur"], x: "Frente a Chile la placa de Nazca choca con la Sudamericana y se mete bajo ella." },
    { p: "¿Dónde ocurrió el terremoto más fuerte registrado en la historia?", o: ["En Valdivia, Chile, en 1960", "En la Antártica", "En el desierto del Sahara", "En la Luna"], x: "El terremoto de Valdivia de 1960 es el más fuerte medido con instrumentos." }
  ],

  frases: [
    { f: "La corteza es la capa más ___ de la Tierra.", o: ["externa", "interna", "caliente"] },
    { f: "El núcleo está formado principalmente por ___.", o: ["hierro", "madera", "hielo"] },
    { f: "La litósfera está dividida en placas ___.", o: ["tectónicas", "de vidrio", "solares"] },
    { f: "Cuando las placas chocan, acumulan ___ que luego se libera.", o: ["energía", "agua", "luz"] },
    { f: "El punto de la superficie sobre el inicio de un sismo es el ___.", o: ["epicentro", "hipocentro", "cráter"] },
    { f: "Los sismos se registran con un ___.", o: ["sismógrafo", "termómetro", "telescopio"] },
    { f: "Un sismo bajo el mar puede provocar un ___.", o: ["tsunami", "arcoíris", "eclipse"] },
    { f: "El magma que sale a la superficie se llama ___.", o: ["lava", "ceniza", "granito"] },
    { f: "Ante una alerta de tsunami hay que ir a una zona ___.", o: ["alta", "baja", "cerca del mar"] },
    { f: "La cordillera de los ___ se formó por el choque de placas.", o: ["Andes", "Alpes", "Pirineos"] }
  ]
});

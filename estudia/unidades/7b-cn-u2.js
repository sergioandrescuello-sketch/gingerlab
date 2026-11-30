/* 7° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "7b-cn-u2",
  curso: "7b", asig: "cn", n: 2,
  titulo: "Las fuerzas y la Tierra",

  conceptos: [
    { t: "FUERZA", d: "Interacción que puede cambiar el movimiento o la forma de un cuerpo", e: "💪" },
    { t: "NEWTON", d: "Unidad con la que se mide la fuerza", e: "🍎" },
    { t: "PESO", d: "Fuerza con que la Tierra atrae a un cuerpo hacia su centro", e: "⚖️" },
    { t: "MASA", d: "Cantidad de materia de un cuerpo; no cambia si vas a la Luna", e: "🧱" },
    { t: "ROCE", d: "Fuerza que se opone al deslizamiento entre dos superficies", e: "🛷" },
    { t: "NORMAL", d: "Fuerza que hace una superficie sobre un cuerpo apoyado en ella", e: "📚" },
    { t: "ELÁSTICA", d: "Fuerza de un resorte o elástico que intenta volver a su forma", e: "🪀" },
    { t: "TENSIÓN", d: "Fuerza que se transmite a lo largo de una cuerda tirante", e: "🪢" },
    { t: "DINAMÓMETRO", d: "Instrumento con un resorte que sirve para medir fuerzas", e: "📏" },
    { t: "PLACAS", d: "Grandes bloques en que está dividida la capa externa de la Tierra", e: "🧩" },
    { t: "PANGEA", d: "Supercontinente que existía antes de que los continentes se separaran", e: "🗺️" },
    { t: "WEGENER", d: "Científico que propuso la deriva continental", e: "🧭" },
    { t: "SUBDUCCIÓN", d: "Cuando una placa se hunde bajo otra, como la de Nazca bajo la Sudamericana", e: "⬇️" },
    { t: "SISMO", d: "Movimiento brusco de la corteza por la liberación de energía", e: "🫨" },
    { t: "EPICENTRO", d: "Punto de la superficie justo sobre el lugar donde se origina un sismo", e: "🎯" },
    { t: "VOLCÁN", d: "Abertura de la corteza por donde sale magma, gases y cenizas", e: "🌋" },
    { t: "MAGMA", d: "Roca fundida que está bajo la superficie terrestre", e: "🔥" },
    { t: "CLIMA", d: "Condiciones del tiempo atmosférico de un lugar durante muchos años", e: "🌦️" },
    { t: "LATITUD", d: "Distancia de un lugar al ecuador, que influye en su temperatura", e: "🌐" },
    { t: "INVERNADERO", d: "Efecto por el que ciertos gases retienen el calor en la atmósfera", e: "🏭" }
  ],

  preguntas: [
    { p: "¿Qué puede provocar una fuerza sobre un cuerpo?", o: ["Cambiar su movimiento o su forma", "Solo cambiar su color", "Cambiar su masa", "Nada"], x: "Una fuerza puede iniciar, detener o desviar un movimiento, o deformar un cuerpo." },
    { p: "¿En qué unidad se mide la fuerza?", o: ["Newton", "Litro", "Metro", "Grado Celsius"], x: "La unidad de fuerza es el newton (N)." },
    { p: "¿Qué diferencia hay entre masa y peso?", o: ["La masa es la cantidad de materia y el peso es la fuerza de atracción de la Tierra", "Son exactamente lo mismo", "El peso nunca cambia", "La masa se mide en newton"], x: "En la Luna tu masa es la misma, pero pesas menos porque la Luna te atrae con menos fuerza." },
    { p: "¿Por qué es más fácil deslizarse sobre hielo que sobre pasto?", o: ["Porque hay menos roce", "Porque hay más roce", "Porque el hielo empuja", "Porque desaparece el peso"], x: "Las superficies lisas producen menos fuerza de roce." },
    { p: "Un libro está quieto sobre una mesa. ¿Qué fuerza hace la mesa sobre él?", o: ["La fuerza normal", "La fuerza de roce", "La tensión", "La fuerza elástica"], x: "La mesa empuja hacia arriba con la fuerza normal y equilibra el peso." },
    { p: "Si empujas un carro con 60 N hacia la derecha y otra persona con 80 N hacia la izquierda, ¿hacia dónde se mueve?", o: ["Hacia la izquierda, con una fuerza neta de 20 N", "Hacia la derecha, con 140 N", "No se mueve nunca", "Hacia arriba"], x: "Las fuerzas opuestas se restan: 80 − 60 = 20 N hacia la izquierda." },
    { p: "¿Qué instrumento mide fuerzas usando un resorte?", o: ["Dinamómetro", "Termómetro", "Barómetro", "Sismógrafo"], x: "El resorte se estira más cuanto mayor es la fuerza." },
    { p: "¿Qué dice la ley de Hooke?", o: ["El estiramiento de un resorte aumenta con la fuerza aplicada", "Todo cae a la misma velocidad", "Los gases se expanden con el calor", "La Tierra gira alrededor del Sol"], x: "A más fuerza, más se estira el resorte, mientras no se pase de su límite." },
    { p: "¿Qué propuso Alfred Wegener?", o: ["Que los continentes estuvieron unidos y se fueron separando", "Que la Tierra es plana", "Que los volcanes no existen", "Que la Luna produce los sismos"], x: "Su idea se llama deriva continental y hablaba de un supercontinente, Pangea." },
    { p: "¿Qué evidencia usó Wegener para su idea?", o: ["Fósiles y rocas iguales en continentes separados por el mar", "Fotografías satelitales", "Videos de sismos", "Mapas del clima actual"], x: "Encontró fósiles del mismo ser vivo y rocas iguales en Sudamérica y África." },
    { p: "¿Qué ocurre en un límite convergente de placas?", o: ["Las placas chocan o una se hunde bajo otra", "Las placas se separan", "Las placas se deslizan de lado", "Las placas desaparecen"], x: "Así se formaron la cordillera de los Andes y el Himalaya." },
    { p: "¿Por qué en Chile hay tantos sismos?", o: ["Porque la placa de Nazca se hunde bajo la Sudamericana", "Porque hay muchos ríos", "Por el viento fuerte", "Porque Chile es angosto"], x: "La subducción acumula energía que se libera en forma de sismos." },
    { p: "¿Qué mueve las placas tectónicas?", o: ["Corrientes de convección del manto", "Las mareas del océano", "El viento", "La lluvia"], x: "El material caliente del manto sube y el frío baja, arrastrando las placas." },
    { p: "¿Qué mide la escala de Mercalli?", o: ["La intensidad o los efectos de un sismo en un lugar", "La temperatura del magma", "La altura de un volcán", "La velocidad del viento"], x: "Mercalli describe lo que sienten las personas y los daños; la magnitud mide la energía liberada." },
    { p: "¿Cómo se llama el magma cuando sale a la superficie?", o: ["Lava", "Ceniza", "Cráter", "Manto"], x: "Al salir por el cráter, el magma pasa a llamarse lava." },
    { p: "¿Cuál es la diferencia entre tiempo atmosférico y clima?", o: ["El tiempo es lo que pasa hoy; el clima es el promedio de muchos años", "Son lo mismo", "El clima cambia cada hora", "El tiempo dura 30 años"], x: "Un día de lluvia es tiempo atmosférico; que una zona sea lluviosa es su clima." },
    { p: "¿Por qué los polos son más fríos que el ecuador?", o: ["Porque los rayos del Sol llegan más inclinados", "Porque están más lejos de la Luna", "Porque tienen más volcanes", "Porque no hay aire"], x: "A mayor latitud, la luz del Sol se reparte en más superficie y calienta menos." },
    { p: "¿Cuál es un gas de efecto invernadero?", o: ["Dióxido de carbono", "Nitrógeno puro del aire", "Helio de un globo", "Vapor de un perfume"], x: "El CO₂, el metano y el óxido nitroso retienen calor en la atmósfera." },
    { p: "¿Cuál es una consecuencia del calentamiento global?", o: ["El derretimiento de los glaciares", "Que haya más ozono", "Que la Tierra gire más rápido", "Que desaparezcan los sismos"], x: "Al subir la temperatura, los glaciares pierden hielo y sube el nivel del mar." },
    { p: "¿Qué acción ayuda a mitigar el cambio climático?", o: ["Usar transporte público o bicicleta", "Dejar luces encendidas", "Quemar basura", "Talar bosques"], x: "Al quemar menos combustible se emiten menos gases de efecto invernadero." }
  ],

  frases: [
    { f: "La fuerza se mide en ___.", o: ["newton", "litros", "grados"] },
    { f: "El ___ es la fuerza con que la Tierra nos atrae.", o: ["peso", "roce", "volumen"] },
    { f: "La fuerza de ___ se opone al deslizamiento.", o: ["roce", "tensión", "gravedad"] },
    { f: "Con un ___ se pueden medir fuerzas.", o: ["dinamómetro", "termómetro", "telescopio"] },
    { f: "Hace millones de años los continentes formaban ___.", o: ["Pangea", "Europa", "Oceanía"] },
    { f: "La placa de Nazca se hunde bajo la Sudamericana: eso se llama ___.", o: ["subducción", "erosión", "evaporación"] },
    { f: "El punto de la superficie sobre el origen de un sismo es el ___.", o: ["epicentro", "cráter", "ecuador"] },
    { f: "El magma que sale de un volcán se llama ___.", o: ["lava", "arena", "hielo"] },
    { f: "El ___ es el estado del tiempo de un lugar durante muchos años.", o: ["clima", "relieve", "sismo"] },
    { f: "El dióxido de carbono es un gas de efecto ___.", o: ["invernadero", "lupa", "espejo"] }
  ]
});

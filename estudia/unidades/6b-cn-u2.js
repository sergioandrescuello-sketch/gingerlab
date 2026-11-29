/* 6° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "6b-cn-u2",
  curso: "6b", asig: "cn", n: 2,
  titulo: "La Tierra y los seres vivos",

  conceptos: [
    { t: "ATMÓSFERA", d: "Capa de gases que envuelve a nuestro planeta", e: "🌬️" },
    { t: "HIDRÓSFERA", d: "Toda el agua de la Tierra, en cualquiera de sus estados", e: "💧" },
    { t: "LITÓSFERA", d: "Capa rígida formada por la corteza y la parte alta del manto", e: "🪨" },
    { t: "BIÓSFERA", d: "Zona del planeta donde se desarrolla la vida", e: "🌿" },
    { t: "TROPÓSFERA", d: "Capa más baja de la atmósfera, donde se forman las nubes y la lluvia", e: "☁️" },
    { t: "ESTRATÓSFERA", d: "Capa de la atmósfera donde se encuentra el ozono", e: "🛫" },
    { t: "OZONO", d: "Gas que filtra gran parte de los rayos ultravioleta del Sol", e: "🛡️" },
    { t: "SUELO", d: "Capa delgada de la superficie donde crecen las plantas", e: "🌱" },
    { t: "EROSIÓN", d: "Desgaste y pérdida de material del suelo por el viento, el agua o las personas", e: "🏜️" },
    { t: "MICROPLÁSTICO", d: "Trocito diminuto de plástico que contamina el mar", e: "🧴" },
    { t: "FOTOSÍNTESIS", d: "Proceso en que plantas y algas fabrican su alimento usando la luz", e: "☀️" },
    { t: "GLUCOSA", d: "Azúcar que fabrican las plantas durante la fotosíntesis", e: "🍬" },
    { t: "ESTOMAS", d: "Aberturas pequeñitas de las hojas por donde entra el dióxido de carbono", e: "🍃" },
    { t: "OXÍGENO", d: "Gas que liberan las plantas y que usamos para respirar", e: "🫁" },
    { t: "AUTÓTROFO", d: "Ser vivo capaz de fabricar su propio alimento", e: "🌻" },
    { t: "HETERÓTROFO", d: "Ser vivo que se nutre comiendo a otros organismos", e: "🐺" },
    { t: "PRODUCTOR", d: "Organismo que está en el primer eslabón de una cadena alimentaria", e: "🌾" },
    { t: "CONSUMIDOR", d: "Organismo que obtiene materia y energía al comer a otros", e: "🦊" },
    { t: "HERBÍVORO", d: "Consumidor que se alimenta de plantas, como el guanaco", e: "🦙" },
    { t: "TRAMA", d: "Varias cadenas alimentarias conectadas entre sí", e: "🕸️" }
  ],

  preguntas: [
    { p: "¿Qué capa de la Tierra está formada por gases?", o: ["La atmósfera", "La hidrósfera", "La litósfera"], x: "La atmósfera es la capa de gases que rodea al planeta y nos da el oxígeno." },
    { p: "¿Qué forma la hidrósfera?", o: ["Toda el agua del planeta", "Solo los ríos", "Las rocas y los minerales"], x: "La hidrósfera incluye océanos, ríos, lagos, hielo y aguas subterráneas." },
    { p: "¿Qué parte de la Tierra incluye a todos los seres vivos?", o: ["La biósfera", "El núcleo", "La estratósfera"], x: "La biósfera es la zona del planeta donde hay vida." },
    { p: "¿En qué capa de la atmósfera ocurren la lluvia y el viento?", o: ["En la tropósfera", "En la exósfera", "En la mesósfera"], x: "La tropósfera es la capa más baja y en ella ocurren los fenómenos del tiempo atmosférico." },
    { p: "¿Para qué nos sirve la capa de ozono?", o: ["Filtra los rayos ultravioleta del Sol", "Produce la lluvia", "Forma las montañas"], x: "El ozono protege a los seres vivos de los rayos ultravioleta, que son dañinos." },
    { p: "¿Cuál es la principal causa de la contaminación del aire?", o: ["Quemar combustibles fósiles", "La fotosíntesis de las plantas", "La lluvia"], x: "Al quemar carbón, petróleo y gas natural se liberan gases que alteran la atmósfera." },
    { p: "¿Qué porcentaje del agua de la Tierra es salada?", o: ["Cerca del 97 %", "Cerca del 50 %", "Cerca del 3 %"], x: "Casi toda el agua está en los océanos y es salada. Solo un 3 % es dulce." },
    { p: "¿Qué son los microplásticos?", o: ["Pedacitos muy pequeños de plástico", "Plantas del fondo del mar", "Un tipo de pez"], x: "El sol y las olas rompen el plástico en trozos diminutos que dañan la vida marina." },
    { p: "¿Qué forma la litósfera?", o: ["La corteza y la parte superior del manto", "El núcleo y el manto", "El agua y el aire"], x: "La litósfera es la capa rígida externa, dividida en placas tectónicas." },
    { p: "¿De qué está compuesto el suelo?", o: ["Minerales, materia orgánica, aire y agua", "Solo de arena", "Solo de agua"], x: "Entre las partículas del suelo hay espacios con aire y agua, y viven muchos microorganismos." },
    { p: "¿Qué es la erosión?", o: ["El desgaste y pérdida de material del suelo", "La formación de nubes", "El crecimiento de las plantas"], x: "La erosión desgasta el suelo y cambia lentamente el paisaje." },
    { p: "¿Cuál de estas actividades humanas aumenta la erosión?", o: ["Talar los bosques", "Plantar árboles", "Cubrir el suelo con pasto"], x: "Sin plantas que lo protejan, el viento y la lluvia arrastran el suelo con más facilidad." },
    { p: "¿Qué necesita una planta para hacer fotosíntesis?", o: ["Luz, agua y dióxido de carbono", "Oxígeno y azúcar", "Oscuridad y frío"], x: "Con luz, agua y dióxido de carbono la planta fabrica glucosa y libera oxígeno." },
    { p: "¿Qué gas liberan las plantas durante la fotosíntesis?", o: ["Oxígeno", "Dióxido de carbono", "Ozono"], x: "Las plantas liberan oxígeno, que usan los animales y ellas mismas para respirar." },
    { p: "¿Por dónde entra el dióxido de carbono a la planta?", o: ["Por los estomas de las hojas", "Por las flores", "Por el tallo"], x: "Los estomas son pequeñas aberturas que están sobre todo en la cara de abajo de las hojas." },
    { p: "¿Qué descubrió Priestley al encerrar un ratón junto a una planta?", o: ["Que las plantas producen oxígeno", "Que los ratones hacen fotosíntesis", "Que las plantas necesitan oscuridad"], x: "El ratón sobrevivió porque la planta liberaba el oxígeno que él necesitaba." },
    { p: "¿Cuál de estos seres vivos es un productor?", o: ["Una planta de festuca", "Un puma", "Un guanaco"], x: "Los productores fabrican su alimento con la fotosíntesis, como las plantas y las algas." },
    { p: "En la cadena pasto → guanaco → puma, ¿qué es el puma?", o: ["Un consumidor secundario", "Un productor", "Un consumidor primario"], x: "El puma come al guanaco, que es herbívoro. Por eso está en el tercer eslabón." },
    { p: "¿Por qué una trama trófica muestra mejor la naturaleza que una sola cadena?", o: ["Porque los animales comen más de un tipo de alimento", "Porque tiene menos organismos", "Porque no incluye productores"], x: "En un ecosistema hay varios productores y los consumidores se alimentan de distintos organismos." },
    { p: "¿Qué puede pasar si se introduce una especie nueva que come lo mismo que otra?", o: ["Compiten y se altera la trama trófica", "No pasa nada", "Aumentan todos los organismos"], x: "La nueva especie puede dejar sin alimento a las que ya vivían allí, como pasó con la trucha arcoíris." }
  ],

  frases: [
    { f: "La capa de gases que rodea la Tierra se llama ___.", o: ["atmósfera", "hidrósfera", "litósfera"] },
    { f: "La mayor parte del agua del planeta está en los ___.", o: ["océanos", "ríos", "glaciares"] },
    { f: "El ___ protege a los seres vivos de los rayos ultravioleta.", o: ["ozono", "suelo", "vapor"] },
    { f: "El viento y la lluvia provocan la ___ del suelo.", o: ["erosión", "fotosíntesis", "evaporación"] },
    { f: "La parte delgada de la litósfera donde crecen las plantas es el ___.", o: ["suelo", "núcleo", "manto"] },
    { f: "En la fotosíntesis, la planta fabrica ___.", o: ["glucosa", "plástico", "ozono"] },
    { f: "Las plantas liberan ___ que usamos para respirar.", o: ["oxígeno", "humo", "polvo"] },
    { f: "Los seres vivos que fabrican su propio alimento son ___.", o: ["autótrofos", "heterótrofos", "carnívoros"] },
    { f: "Toda cadena alimentaria comienza con un ___.", o: ["productor", "depredador", "consumidor"] },
    { f: "El guanaco es un ___ porque come plantas.", o: ["herbívoro", "productor", "carnívoro"] }
  ]
});

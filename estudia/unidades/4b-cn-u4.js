/* 4° básico · Ciencias Naturales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "4b-cn-u4",
  curso: "4b", asig: "cn", n: 4,
  titulo: "¿Cómo son los ecosistemas?",

  conceptos: [
    { t: "ECOSISTEMA", d: "Lugar donde seres vivos y no vivos se relacionan", e: "🏞️" },
    { t: "BIÓTICO", d: "Componente vivo de un ecosistema, como un animal o un hongo", e: "🐾" },
    { t: "ABIÓTICO", d: "Componente no vivo, como el agua, la luz o el suelo", e: "🪨" },
    { t: "HÁBITAT", d: "Lugar donde vive un ser vivo", e: "🏡" },
    { t: "ADAPTACIÓN", d: "Característica que ayuda a un ser vivo a vivir en su ambiente", e: "🦎" },
    { t: "CACTUS", d: "Planta del desierto con espinas y un tallo que guarda agua", e: "🌵" },
    { t: "HIBERNAR", d: "Pasar el invierno en un sueño profundo para ahorrar energía", e: "💤" },
    { t: "MIGRAR", d: "Viajar muy lejos cuando cambia la estación del año", e: "🕊️" },
    { t: "PRODUCTOR", d: "Ser vivo que fabrica su propio alimento, como las plantas", e: "🌿" },
    { t: "CONSUMIDOR", d: "Ser vivo que se alimenta de otros seres vivos", e: "🍽️" },
    { t: "HERBÍVORO", d: "Animal que se alimenta solo de plantas", e: "🐇" },
    { t: "CARNÍVORO", d: "Animal que se alimenta de otros animales", e: "🐆" },
    { t: "OMNÍVORO", d: "Animal que come tanto plantas como animales", e: "🦊" },
    { t: "DESCOMPONEDOR", d: "Hongos y bacterias que convierten restos en nutrientes del suelo", e: "🍄" },
    { t: "FOTOSÍNTESIS", d: "Proceso con que las plantas fabrican alimento usando la luz", e: "🌞" },
    { t: "CADENA", d: "Esquema en línea que muestra quién se come a quién", e: "🔗" },
    { t: "TRAMA", d: "Varias cadenas alimentarias conectadas entre sí", e: "🕸️" },
    { t: "DESIERTO", d: "Ecosistema con muy poca agua, como el de Atacama", e: "🏜️" },
    { t: "HUEMUL", d: "Ciervo nativo del sur de Chile que está en peligro", e: "🦌" },
    { t: "CONTAMINAR", d: "Ensuciar el agua, el aire o el suelo y dañar el ecosistema", e: "🗑️" }
  ],

  preguntas: [
    { p: "¿Qué es un ecosistema?", o: ["Un lugar donde seres vivos y no vivos se relacionan", "Solo un grupo de animales", "Solo un bosque muy grande", "Una ciudad sin plantas"], x: "Puede ser grande como un desierto o pequeño como un charco." },
    { p: "¿Cuál de estos es un componente abiótico?", o: ["La luz del sol", "Un hongo", "Un pájaro", "Un árbol"], x: "Abiótico significa sin vida: el agua, la luz, el aire y las rocas." },
    { p: "¿Cuál de estos es un componente biótico?", o: ["Una lombriz", "El viento", "Una roca", "El agua"], x: "Biótico significa vivo: plantas, animales, hongos y bacterias." },
    { p: "¿Puede un charco ser un ecosistema?", o: ["Sí, si tiene seres vivos que se relacionan con el agua y el suelo", "No, porque es muy pequeño", "No, porque no tiene árboles", "Solo si tiene peces grandes"], x: "Los ecosistemas pueden ser de cualquier tamaño." },
    { p: "Una planta deja de recibir agua por varios días. ¿Qué le pasará?", o: ["Se marchitará", "Crecerá más rápido", "Cambiará a color azul", "No le pasará nada"], x: "Los seres vivos dependen de los componentes abióticos, como el agua." },
    { p: "¿Qué es una adaptación?", o: ["Una característica que ayuda a sobrevivir en un ambiente", "Un cambio de casa", "Un tipo de alimento", "Un juego de animales"], x: "Puede ser del cuerpo, del funcionamiento interno o de la conducta." },
    { p: "¿Por qué el cactus tiene espinas en lugar de hojas anchas?", o: ["Para perder menos agua en el desierto", "Para verse bonito", "Para atraer la lluvia", "Para nadar mejor"], x: "Además guarda agua en su tallo grueso y tiene raíces que la absorben rápido." },
    { p: "¿Para qué le sirven al pato sus patas palmeadas?", o: ["Para nadar con facilidad", "Para trepar árboles", "Para cavar túneles", "Para atrapar insectos en el aire"], x: "La piel entre los dedos funciona como un remo." },
    { p: "Algunas aves viajan miles de kilómetros cuando cambia la estación. ¿Qué tipo de adaptación es?", o: ["De conducta", "Del cuerpo", "No es una adaptación"], x: "Migrar es un comportamiento que les ayuda a encontrar alimento y buen clima." },
    { p: "¿Para qué hiberna el monito del monte en invierno?", o: ["Para ahorrar energía cuando hay poco alimento", "Para jugar", "Para cambiar de color", "Para crecer más rápido"], x: "Durante la hibernación su cuerpo funciona muy lento y gasta muy poca energía." },
    { p: "¿Qué seres vivos son productores?", o: ["Las plantas y las algas", "Los leones", "Los hongos", "Las personas"], x: "Fabrican su alimento con la luz del sol mediante la fotosíntesis." },
    { p: "¿Cuál de estos animales es herbívoro?", o: ["El conejo", "El puma", "La araña", "El águila"], x: "El conejo se alimenta de pasto y otras plantas." },
    { p: "Un animal come frutos, insectos y huevos. ¿Cómo se llama?", o: ["Omnívoro", "Herbívoro", "Productor", "Descomponedor"], x: "Los omnívoros comen tanto plantas como animales." },
    { p: "¿Qué hacen los descomponedores, como los hongos?", o: ["Transforman restos de seres vivos en nutrientes para el suelo", "Fabrican alimento con la luz", "Cazan animales grandes", "Contaminan el agua"], x: "Gracias a ellos los nutrientes vuelven al suelo y las plantas los usan otra vez." },
    { p: "¿Con qué tipo de ser vivo comienza siempre una cadena alimentaria?", o: ["Con un productor", "Con un carnívoro", "Con un descomponedor", "Con un omnívoro"], x: "Los productores, como las plantas, son la base de toda la energía de la cadena." },
    { p: "En la cadena pasto → conejo → zorro, ¿qué pasaría con los zorros si desaparecen los conejos?", o: ["Tendrían menos alimento", "Tendrían más alimento", "No les pasaría nada", "Empezarían a fabricar su alimento"], x: "En un ecosistema todos dependen de todos: si falta un eslabón, los demás se afectan." },
    { p: "¿Cómo es el desierto de Atacama?", o: ["Muy seco, con días calurosos y noches frías", "Lleno de lagos y bosques", "Cubierto de hielo todo el año", "Con lluvia todos los días"], x: "Es uno de los desiertos más secos del mundo, pero tiene seres vivos adaptados." },
    { p: "¿Qué animales viven en el altiplano chileno?", o: ["Llamas, alpacas y vicuñas", "Pingüinos y focas", "Jirafas y cebras", "Huemules y pudúes"], x: "Están adaptados a la altura y al frío del altiplano." },
    { p: "¿Por qué la basura plástica en el mar es un problema?", o: ["Los animales pueden confundirla con comida y enfermar", "Hace que el agua sea más limpia", "Ayuda a los peces a esconderse", "No es un problema"], x: "El plástico tarda muchísimos años en degradarse y daña a la vida marina." },
    { p: "¿Qué puedes hacer para cuidar un ecosistema cuando sales de paseo?", o: ["Llevarte tu basura y no dañar plantas ni animales", "Dejar la basura en el suelo", "Arrancar flores", "Hacer fogatas en cualquier lugar"], x: "Dejar el lugar como lo encontraste ayuda a proteger a sus seres vivos." }
  ],

  frases: [
    { f: "Los componentes ___ son los que no tienen vida.", o: ["abióticos", "bióticos", "carnívoros"] },
    { f: "El lugar donde vive un ser vivo es su ___.", o: ["hábitat", "cadena", "sombra"] },
    { f: "Las plantas son ___ porque fabrican su alimento.", o: ["productores", "consumidores", "descomponedores"] },
    { f: "Un animal que solo come plantas es ___.", o: ["herbívoro", "carnívoro", "omnívoro"] },
    { f: "Los hongos son ___ que devuelven nutrientes al suelo.", o: ["descomponedores", "productores", "herbívoros"] },
    { f: "El cactus guarda agua en su ___.", o: ["tallo", "flor", "semilla"] },
    { f: "Algunas aves ___ miles de kilómetros cuando cambia la estación.", o: ["migran", "hibernan", "florecen"] },
    { f: "Una cadena alimentaria comienza con un ___.", o: ["productor", "carnívoro", "descomponedor"] },
    { f: "El desierto de ___ es uno de los más secos del mundo.", o: ["Atacama", "Valdivia", "Chiloé"] },
    { f: "Varias cadenas conectadas forman una ___ alimentaria.", o: ["trama", "fila", "caja"] }
  ]
});

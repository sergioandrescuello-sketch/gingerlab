/* 3° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "3b-cn-u2",
  curso: "3b", asig: "cn", n: 2,
  titulo: "Descubriendo la luz y el sonido",

  conceptos: [
    { t: "LUZ", d: "Forma de energía que nos permite ver", e: "💡" },
    { t: "LINTERNA", d: "Fuente de luz artificial que llevamos en la mano", e: "🔦" },
    { t: "LUCIÉRNAGA", d: "Insecto que es una fuente de luz natural", e: "🪲" },
    { t: "SOMBRA", d: "Zona oscura que aparece cuando un objeto tapa la luz", e: "👤" },
    { t: "OPACO", d: "Material que no deja pasar la luz, como la madera", e: "🧱" },
    { t: "TRANSPARENTE", d: "Material que deja pasar la luz y se ve claro a través, como el vidrio", e: "🪟" },
    { t: "TRANSLÚCIDO", d: "Material que deja pasar un poco de luz, pero se ve borroso", e: "🌫️" },
    { t: "PRISMA", d: "Pieza de vidrio que separa la luz blanca en colores", e: "🔺" },
    { t: "ARCOÍRIS", d: "Arco de colores que aparece cuando la luz cruza gotas de agua", e: "🌈" },
    { t: "ESPEJO", d: "Superficie lisa que refleja casi toda la luz", e: "🪞" },
    { t: "REFLEXIÓN", d: "Cuando la luz o el sonido rebotan en una superficie", e: "↩️" },
    { t: "SONIDO", d: "Se produce cuando algo vibra", e: "🔊" },
    { t: "VIBRACIÓN", d: "Movimiento rápido de ida y vuelta que produce sonido", e: "〰️" },
    { t: "ECO", d: "Sonido que rebota y vuelve a nuestros oídos", e: "🏔️" },
    { t: "INTENSIDAD", d: "Cualidad del sonido que lo hace fuerte o débil", e: "📢" },
    { t: "TONO", d: "Cualidad del sonido que lo hace agudo o grave", e: "🎵" },
    { t: "TIMBRE", d: "Cualidad que nos deja reconocer quién o qué suena", e: "🎻" },
    { t: "AGUDO", d: "Sonido fino, como el silbido de un pajarito", e: "🐦" },
    { t: "GRAVE", d: "Sonido grueso, como el de un tambor grande", e: "🥁" },
    { t: "RUIDO", d: "Sonido molesto que, si es muy fuerte, daña los oídos", e: "🚧" }
  ],

  preguntas: [
    { p: "¿Cuál de estas es una fuente de luz natural?", o: ["El Sol", "Una ampolleta", "Una linterna", "Un televisor"], x: "El Sol da luz sin que las personas lo hayan fabricado." },
    { p: "¿Cuál de estas es una fuente de luz artificial?", o: ["Una ampolleta", "Una estrella", "Una luciérnaga", "Un rayo"], x: "Las ampolletas las fabrican las personas, por eso su luz es artificial." },
    { p: "¿Cómo viaja la luz?", o: ["En línea recta y hacia todos lados", "Dando curvas como una serpiente", "Solo hacia arriba", "Muy lento, como un caracol"], x: "La luz avanza en línea recta, muy rápido y en todas direcciones." },
    { p: "¿Por qué se forma una sombra?", o: ["Porque un objeto bloquea el paso de la luz", "Porque la luz se hace negra", "Porque el objeto se enfría", "Porque hace viento"], x: "La luz viaja en línea recta y no puede rodear el objeto, así que detrás queda una zona oscura." },
    { p: "¿Qué material es transparente?", o: ["El vidrio de una ventana", "Un trozo de madera", "Un cartón", "Una piedra"], x: "A través del vidrio pasa la luz y se ve claro." },
    { p: "¿Qué material es opaco?", o: ["El cartón", "El vidrio", "El agua limpia", "El celofán transparente"], x: "El cartón no deja pasar la luz." },
    { p: "Por un papel mantequilla pasa algo de luz, pero se ve borroso. ¿Cómo es ese material?", o: ["Translúcido", "Transparente", "Opaco"], x: "Los materiales translúcidos dejan pasar solo parte de la luz." },
    { p: "Si acercas un objeto a la linterna, ¿qué le pasa a su sombra?", o: ["Se hace más grande", "Se hace más pequeña", "Desaparece", "Cambia de color"], x: "Mientras más cerca de la luz, más luz tapa el objeto y más grande es la sombra." },
    { p: "¿De qué está formada la luz blanca del Sol?", o: ["De muchos colores juntos", "Solo de color amarillo", "De humo", "De agua"], x: "Con un prisma se ve que la luz blanca tiene todos los colores del arcoíris." },
    { p: "¿Qué pasa con la luz cuando choca con un espejo?", o: ["Rebota, se refleja", "Desaparece", "Se vuelve sonido", "Se queda pegada"], x: "El espejo es liso y refleja la luz." },
    { p: "Una pelota roja se ve roja porque…", o: ["refleja el color rojo de la luz", "absorbe el color rojo", "tiene luz propia", "está caliente"], x: "Un objeto refleja su color y absorbe los demás." },
    { p: "¿Por qué una polera negra se calienta más al sol?", o: ["Porque absorbe toda la luz", "Porque refleja toda la luz", "Porque es más pesada", "Porque es transparente"], x: "Lo negro absorbe todos los colores y esa energía se convierte en calor." },
    { p: "¿Qué es la contaminación lumínica?", o: ["Exceso de luz artificial que no deja ver las estrellas", "Basura que brilla", "La luz del Sol en verano", "Una linterna sin pilas"], x: "Demasiada luz en las ciudades tapa el cielo nocturno y altera el sueño de personas y animales." },
    { p: "¿Cómo se produce el sonido?", o: ["Cuando algo vibra", "Cuando algo se enfría", "Cuando hay luz", "Cuando algo se queda quieto"], x: "Si tocas un elástico estirado, vibra y suena; si se detiene, el sonido se acaba." },
    { p: "¿Por dónde puede viajar el sonido?", o: ["Por el aire, el agua y los sólidos", "Solo por el aire", "Solo por el agua", "Solo por cables"], x: "Por eso escuchas al pegar la oreja a una mesa, o bajo el agua en la piscina." },
    { p: "La sirena de los bomberos suena muy fuerte. ¿Qué cualidad del sonido es alta?", o: ["La intensidad", "El timbre", "El color", "El tamaño"], x: "La intensidad es el volumen: fuerte o débil." },
    { p: "El canto de un pajarito es fino. ¿Cómo es su tono?", o: ["Agudo", "Grave", "Opaco", "Sin tono"], x: "Los sonidos finos son agudos; los gruesos, graves." },
    { p: "¿Qué nos permite saber que suena una guitarra y no un piano?", o: ["El timbre", "La intensidad", "La sombra", "La luz"], x: "Cada fuente sonora tiene su propio timbre, como una huella." },
    { p: "¿Qué es el eco?", o: ["Un sonido que rebota y vuelve", "Un sonido que viene del espacio", "Un instrumento musical", "Un tipo de luz"], x: "El sonido choca con una superficie dura, como un cerro, y regresa a nuestros oídos." },
    { p: "¿Qué ayuda a que no se escuche tanto ruido en una sala?", o: ["Cubrir las paredes con cortinas o cojines", "Poner espejos", "Pintar las paredes de blanco", "Abrir todas las ventanas a la calle"], x: "Los materiales blandos absorben el sonido." }
  ],

  frases: [
    { f: "El Sol es una fuente de luz ___.", o: ["natural", "artificial", "apagada"] },
    { f: "La luz viaja en línea ___.", o: ["recta", "curva", "quebrada"] },
    { f: "Cuando un objeto tapa la luz se forma una ___.", o: ["sombra", "burbuja", "nube"] },
    { f: "El vidrio de la ventana es un material ___.", o: ["transparente", "opaco", "blando"] },
    { f: "Un ___ separa la luz blanca en colores.", o: ["prisma", "tambor", "imán"] },
    { f: "El espejo ___ la luz.", o: ["refleja", "come", "apaga"] },
    { f: "El sonido se produce cuando algo ___.", o: ["vibra", "brilla", "duerme"] },
    { f: "El sonido de un tambor grande es ___.", o: ["grave", "agudo", "transparente"] },
    { f: "Un sonido que rebota y vuelve se llama ___.", o: ["eco", "rayo", "arcoíris"] },
    { f: "La ___ indica si un sonido es fuerte o débil.", o: ["intensidad", "sombra", "luz"] }
  ]
});

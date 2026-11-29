/* 2° básico · Ciencias Naturales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "2b-cn-u1",
  curso: "2b", asig: "cn", n: 1,
  titulo: "Cuidemos nuestro cuerpo",

  conceptos: [
    { t: "CORAZÓN", d: "Órgano que bombea la sangre a todo el cuerpo", e: "❤️" },
    { t: "PULMONES", d: "Órganos que se llenan de aire cuando respiramos", e: "🫁" },
    { t: "ESTÓMAGO", d: "Órgano que deshace la comida en trozos pequeños", e: "🍽️" },
    { t: "HUESOS", d: "Partes duras que sostienen y protegen el cuerpo", e: "🦴" },
    { t: "MÚSCULOS", d: "Son blandos y elásticos y nos ayudan a movernos", e: "💪" },
    { t: "COLUMNA", d: "La columna vertebral, el gran sostén del cuerpo", e: "🧍" },
    { t: "COSTILLAS", d: "Huesos que protegen el corazón y los pulmones", e: "🛡️" },
    { t: "FÉMUR", d: "Hueso largo del muslo", e: "🦵" },
    { t: "ARTICULACIÓN", d: "Lugar donde se unen dos huesos, como la rodilla", e: "🔩" },
    { t: "TENDONES", d: "Unen algunos músculos con los huesos", e: "🔗" },
    { t: "BÍCEPS", d: "Músculo del brazo que se pone duro al doblarlo", e: "🏋️" },
    { t: "TÓRAX", d: "Parte del tronco donde están el corazón y los pulmones", e: "👕" },
    { t: "PULSO", d: "Lo tomamos en la muñeca para contar los latidos", e: "⏱️" },
    { t: "OXÍGENO", d: "Gas del aire que el cuerpo necesita para vivir", e: "🌬️" },
    { t: "ÓRGANO", d: "Parte del cuerpo que cumple una función", e: "🫀" },
    { t: "RADIOGRAFÍA", d: "Foto de los huesos tomada con rayos X", e: "🩻" },
    { t: "EJERCICIO", d: "Actividad física que fortalece el cuerpo", e: "🏃" },
    { t: "BAILAR", d: "Actividad divertida que acelera el corazón", e: "💃" }
  ],

  preguntas: [
    { p: "¿Qué órgano bombea la sangre a todo el cuerpo?", o: ["El corazón", "El estómago", "Los pulmones", "El fémur"], x: "El corazón funciona como una bomba que mueve la sangre por todo el cuerpo." },
    { p: "¿Qué órganos usamos para respirar?", o: ["Los pulmones", "El estómago", "Los huesos", "Los tendones"], x: "Los pulmones se llenan de aire cuando inspiramos." },
    { p: "¿Qué hace el estómago con la comida?", o: ["La deshace en trozos más pequeños", "La convierte en aire", "La guarda para siempre", "La saca por la nariz"], x: "El estómago ayuda a digerir: transforma la comida en trozos más pequeños." },
    { p: "Después de saltar 20 veces, ¿cómo late tu corazón?", o: ["Más rápido", "Más lento", "Se detiene", "Igual que siempre"], x: "Al moverte, el corazón late más rápido." },
    { p: "Cuando tomas mucho aire, ¿qué le pasa a tu tórax?", o: ["Se hace más grande", "Se hace más pequeño", "No cambia"], x: "Al inspirar, los pulmones se llenan y el tórax se agranda." },
    { p: "¿Qué protegen las costillas?", o: ["El corazón y los pulmones", "Los pies", "Las orejas", "Los dientes"], x: "Las costillas forman una especie de jaula que cuida el corazón y los pulmones." },
    { p: "¿Qué parte del cuerpo es el sostén que nos mantiene erguidos?", o: ["La columna vertebral", "El estómago", "La nariz", "El corazón"], x: "La columna vertebral sostiene el cuerpo." },
    { p: "¿Qué unen las articulaciones?", o: ["Los huesos", "Los ojos", "Los dientes", "El pelo"], x: "En las articulaciones, como el codo o la rodilla, se juntan los huesos." },
    { p: "¿Cómo son los músculos?", o: ["Blandos y elásticos", "Duros como piedra", "Transparentes", "De metal"], x: "Los músculos son blandos y elásticos, y junto a los huesos permiten el movimiento." },
    { p: "¿Qué une algunos músculos con los huesos?", o: ["Los tendones", "Las uñas", "Las costillas", "Los pulmones"], x: "Los tendones son como cuerdas que unen músculos y huesos." },
    { p: "¿Qué pueden hacer los músculos?", o: ["Contraerse y relajarse", "Ver y oír", "Digerir la comida", "Bombear sangre"], x: "Al doblar el brazo, el músculo se contrae; al estirarlo, se relaja." },
    { p: "¿Qué músculos usas para sonreír?", o: ["Los de la cara", "Los de las piernas", "Los de la espalda"], x: "Los músculos de la cara nos permiten sonreír y hacer gestos." },
    { p: "¿Qué músculos usas para cruzar los brazos?", o: ["Los de las extremidades", "Los de la cara", "Los del estómago"], x: "Brazos y piernas son las extremidades." },
    { p: "¿Para qué sirve una radiografía?", o: ["Para ver los huesos por dentro", "Para escuchar música", "Para medir el frío", "Para pesar comida"], x: "Con rayos X se puede fotografiar el interior del cuerpo." },
    { p: "Al hacer deporte, ¿por qué respiras más rápido?", o: ["Para que llegue más oxígeno al cuerpo", "Porque tienes sueño", "Para enfriar la comida", "Porque el aire se acaba"], x: "Al moverte, el cuerpo necesita más oxígeno, por eso respiras y tu corazón late más rápido." },
    { p: "¿Qué actividad hace latir más rápido el corazón?", o: ["Bailar", "Ver televisión", "Dormir", "Leer sentado"], x: "Bailar mueve todo el cuerpo y acelera el corazón." },
    { p: "¿Cuántas veces a la semana, como mínimo, es bueno hacer actividad física?", o: ["Tres veces", "Una vez al año", "Nunca", "Una vez al mes"], x: "Se recomienda moverse al menos tres veces por semana y comer sano." },
    { p: "¿Qué logras con la actividad física frecuente?", o: ["Fortalecer corazón, huesos y músculos", "Enfermarte más", "Tener menos energía", "Perder los dientes"], x: "Moverse seguido te mantiene sano, de buen ánimo y con energía." },
    { p: "¿Dónde está el corazón?", o: ["En el pecho, dentro del tórax", "En la cabeza", "En el pie", "En la mano"], x: "El corazón está en el tórax, protegido por las costillas." }
  ],

  frases: [
    { f: "El ___ bombea la sangre a todo el cuerpo.", o: ["corazón", "estómago", "fémur"] },
    { f: "Respiramos gracias a los ___.", o: ["pulmones", "huesos", "tendones"] },
    { f: "El ___ deshace los alimentos en trozos pequeños.", o: ["estómago", "corazón", "pulmón"] },
    { f: "Las ___ protegen el corazón y los pulmones.", o: ["costillas", "uñas", "orejas"] },
    { f: "La columna ___ es el sostén del cuerpo.", o: ["vertebral", "musical", "pequeña"] },
    { f: "Los ___ son blandos y elásticos.", o: ["músculos", "huesos", "dientes"] },
    { f: "Los tendones unen músculos con ___.", o: ["huesos", "nubes", "pelos"] },
    { f: "Las articulaciones unen los ___.", o: ["huesos", "ojos", "dedos de los pies"] },
    { f: "Al bailar, mi corazón late más ___.", o: ["rápido", "lento", "bajito"] },
    { f: "Hacer actividad física me mantiene ___.", o: ["saludable", "enfermo", "cansado"] }
  ]
});

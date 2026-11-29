/* 4° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "4b-cn-u3",
  curso: "4b", asig: "cn", n: 3,
  titulo: "Sistema locomotor y sistema nervioso",

  conceptos: [
    { t: "HUESO", d: "Estructura dura que sostiene y protege el cuerpo", e: "🦴" },
    { t: "MÚSCULO", d: "Órgano que se contrae y se relaja para movernos", e: "💪" },
    { t: "TENDÓN", d: "Cordón resistente que une un músculo con un hueso", e: "🔗" },
    { t: "LIGAMENTO", d: "Une un hueso con otro hueso y da firmeza a la articulación", e: "🪢" },
    { t: "ARTICULACIÓN", d: "Lugar donde se juntan dos o más huesos, como la rodilla", e: "🦵" },
    { t: "CRÁNEO", d: "Huesos de la cabeza que protegen el encéfalo", e: "💀" },
    { t: "COSTILLAS", d: "Huesos que protegen el corazón y los pulmones", e: "🫁" },
    { t: "COLUMNA", d: "Fila de huesos de la espalda que sostiene el tronco", e: "🧍" },
    { t: "VÉRTEBRA", d: "Cada uno de los huesos pequeños de la columna", e: "🔘" },
    { t: "BÍCEPS", d: "Músculo del brazo que se contrae para doblarlo", e: "🏋️" },
    { t: "TRÍCEPS", d: "Músculo del brazo que se contrae para estirarlo", e: "🤸" },
    { t: "CORAZÓN", d: "Músculo que trabaja solo, sin que lo pensemos", e: "❤️" },
    { t: "ENCÉFALO", d: "Formado por el cerebro, el cerebelo y el tronco encefálico", e: "🧠" },
    { t: "CEREBRO", d: "Parte del encéfalo que dirige los movimientos que decidimos", e: "💭" },
    { t: "MÉDULA", d: "Cordón dentro de la columna que lleva mensajes y produce reflejos", e: "🧵" },
    { t: "NERVIOS", d: "Fibras que llevan mensajes desde y hacia todo el cuerpo", e: "⚡" },
    { t: "NEURONA", d: "Célula del sistema nervioso que transmite señales", e: "🔌" },
    { t: "ESTÍMULO", d: "Algo del ambiente que el cuerpo puede percibir, como un ruido", e: "🔔" },
    { t: "REFLEJO", d: "Respuesta rápida y automática que no pensamos", e: "😵" },
    { t: "CALCIO", d: "Mineral que mantiene fuertes los huesos", e: "🥛" }
  ],

  preguntas: [
    { p: "¿Qué estructuras forman el sistema locomotor?", o: ["Huesos, músculos y articulaciones", "Corazón y pulmones", "Ojos y oídos", "Estómago e intestinos"], x: "Junto con tendones y ligamentos, permiten que el cuerpo se mueva." },
    { p: "¿Para qué sirven los huesos?", o: ["Para sostener el cuerpo y proteger órganos", "Para digerir los alimentos", "Para respirar", "Para ver los colores"], x: "Los huesos dan forma al cuerpo, lo sostienen y protegen órganos importantes." },
    { p: "¿Qué huesos protegen el encéfalo?", o: ["Los del cráneo", "Las costillas", "Los de la pierna", "Los de la mano"], x: "El cráneo es como un casco natural para el encéfalo." },
    { p: "¿Qué órganos protegen las costillas?", o: ["El corazón y los pulmones", "Los ojos", "El cerebro", "Los riñones y la vejiga"], x: "Las costillas forman una especie de jaula que cubre el corazón y los pulmones." },
    { p: "¿Qué une un músculo con un hueso?", o: ["Un tendón", "Un ligamento", "Una vértebra", "Un nervio"], x: "Los tendones transmiten el tirón del músculo al hueso." },
    { p: "¿Qué une un hueso con otro hueso?", o: ["Un ligamento", "Un tendón", "Un músculo", "La piel"], x: "Los ligamentos mantienen firmes las articulaciones." },
    { p: "¿Qué es una articulación?", o: ["El lugar donde se unen dos o más huesos", "Un hueso muy largo", "Un tipo de músculo", "Una parte del cerebro"], x: "Las rodillas, los codos y los hombros son articulaciones." },
    { p: "Cuando doblas el brazo, ¿qué hace el bíceps?", o: ["Se contrae y se acorta", "Se rompe", "Se estira hasta el doble", "No hace nada"], x: "El bíceps se contrae, tira del hueso del antebrazo y el brazo se dobla." },
    { p: "¿Por qué los músculos trabajan en pares, como el bíceps y el tríceps?", o: ["Porque un músculo solo puede tirar, no empujar", "Porque uno descansa siempre", "Porque son iguales", "Porque así pesan menos"], x: "Uno tira para doblar y el otro tira para estirar." },
    { p: "¿Cuál de estos músculos funciona sin que lo pensemos?", o: ["El corazón", "El bíceps", "Los músculos de los dedos", "Los músculos de la pierna"], x: "El corazón es un músculo involuntario: late todo el día sin que se lo pidamos." },
    { p: "¿Qué alimentos ayudan a tener huesos fuertes?", o: ["Leche, yogur y queso", "Bebidas con mucha azúcar", "Papas fritas", "Dulces"], x: "Los lácteos tienen calcio, un mineral que necesitan los huesos." },
    { p: "¿Cuál es una buena postura para estudiar sentado?", o: ["Espalda apoyada y pies en el suelo", "Encorvado sobre la mesa", "Acostado de lado", "Con las piernas cruzadas sobre la silla"], x: "Una buena postura cuida la columna y los músculos de la espalda." },
    { p: "¿Qué es un estímulo?", o: ["Algo del ambiente que el cuerpo puede percibir", "Un hueso del oído", "Un tipo de alimento", "Un músculo de la cara"], x: "La luz, un sonido, un olor o el calor son estímulos." },
    { p: "¿Qué hace el sistema nervioso?", o: ["Recibe información, la procesa y prepara una respuesta", "Bombea la sangre", "Digiere la comida", "Fabrica los huesos"], x: "Gracias a él reaccionamos a lo que pasa a nuestro alrededor." },
    { p: "¿Qué partes forman el encéfalo?", o: ["El cerebro, el cerebelo y el tronco encefálico", "Los huesos y los músculos", "El corazón y los pulmones", "Los ojos y la nariz"], x: "El encéfalo está dentro del cráneo y es el centro de control del cuerpo." },
    { p: "¿Qué protege a la médula espinal?", o: ["Las vértebras de la columna", "Las costillas", "El cráneo", "La piel de los brazos"], x: "La médula va por dentro de la columna vertebral." },
    { p: "Retiras la mano rápido de una olla caliente sin pensarlo. ¿Qué tipo de respuesta es?", o: ["Involuntaria, un reflejo", "Voluntaria", "No es una respuesta"], x: "Los reflejos los coordina la médula espinal y nos protegen sin tener que pensar." },
    { p: "Ves venir una pelota y decides atraparla. ¿Qué tipo de respuesta es?", o: ["Voluntaria", "Involuntaria", "Un reflejo"], x: "Atrapar la pelota es una acción que decides: la dirige el cerebro." },
    { p: "¿Cuál de estas es una respuesta involuntaria?", o: ["Parpadear cuando algo se acerca a tus ojos", "Escribir tu nombre", "Patear una pelota", "Levantar la mano en clases"], x: "Parpadear así es automático y protege tus ojos." },
    { p: "¿Qué ayuda a cuidar el sistema nervioso?", o: ["Dormir bien y usar casco al andar en bicicleta", "Dormir muy poco", "Pasar el día sin moverse", "Andar en bicicleta sin casco"], x: "El descanso, el ejercicio y protegerse la cabeza mantienen sano el sistema nervioso." }
  ],

  frases: [
    { f: "Los huesos sostienen el cuerpo y ___ los órganos.", o: ["protegen", "pintan", "enfrían"] },
    { f: "Los tendones unen los músculos con los ___.", o: ["huesos", "ojos", "pulmones"] },
    { f: "El ___ protege el encéfalo.", o: ["cráneo", "codo", "tobillo"] },
    { f: "Los músculos se contraen y se ___.", o: ["relajan", "rompen", "derriten"] },
    { f: "El corazón es un músculo ___.", o: ["involuntario", "voluntario", "de hueso"] },
    { f: "La médula espinal está protegida por la ___ vertebral.", o: ["columna", "caja", "cadena"] },
    { f: "Los ___ llevan mensajes por todo el cuerpo.", o: ["nervios", "tendones", "huesos"] },
    { f: "Retirar la mano de algo caliente es un ___.", o: ["reflejo", "juego", "sueño"] },
    { f: "Para tener huesos fuertes necesitamos ___.", o: ["calcio", "azúcar", "sal"] },
    { f: "Dormir bien ayuda a que el ___ funcione bien.", o: ["cerebro", "codo", "cabello"] }
  ]
});

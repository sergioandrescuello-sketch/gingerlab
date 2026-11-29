/* 5° básico · Ciencias Naturales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "5b-cn-u2",
  curso: "5b", asig: "cn", n: 2,
  titulo: "Seres vivos y alimentación",

  conceptos: [
    { t: "CÉLULA", d: "Unidad más pequeña de la vida; forma a todos los seres vivos", e: "🔬" },
    { t: "TEJIDO", d: "Grupo de células que trabajan juntas en una misma tarea", e: "🧵" },
    { t: "ÓRGANO", d: "Estructura formada por varios tejidos, como el corazón o una hoja", e: "🫀" },
    { t: "SISTEMA", d: "Conjunto de órganos que trabajan coordinados en una función", e: "⚙️" },
    { t: "ORGANISMO", d: "Ser vivo completo: el nivel más complejo de organización", e: "🦙" },
    { t: "UNICELULAR", d: "Ser vivo formado por una sola célula", e: "🦠" },
    { t: "PLURICELULAR", d: "Ser vivo formado por muchas células, como un árbol", e: "🌳" },
    { t: "MICROSCOPIO", d: "Instrumento para ver cosas diminutas, como las células", e: "🔭" },
    { t: "NEURONA", d: "Célula especializada en llevar mensajes en el cuerpo", e: "🧠" },
    { t: "NUTRIENTE", d: "Sustancia de los alimentos que el cuerpo necesita", e: "🍽️" },
    { t: "CARBOHIDRATOS", d: "Nutrientes que dan energía rápida, como el arroz y la papa", e: "🍚" },
    { t: "PROTEÍNAS", d: "Nutrientes que construyen y reparan tejidos, como en el huevo", e: "🥚" },
    { t: "LÍPIDOS", d: "Grasas que guardan energía de reserva, como en la palta", e: "🥑" },
    { t: "VITAMINAS", d: "Nutrientes que regulan el cuerpo, abundantes en frutas", e: "🍊" },
    { t: "FIBRA", d: "Ayuda al movimiento del intestino; está en verduras y legumbres", e: "🥦" },
    { t: "CALORÍA", d: "Unidad con que se mide la energía de los alimentos", e: "🔥" },
    { t: "QUINUA", d: "Semilla nutritiva cultivada por el pueblo aymara en el altiplano", e: "🌾" },
    { t: "OBESIDAD", d: "Exceso de grasa en el cuerpo por comer de más y moverse poco", e: "⚖️" },
    { t: "DESNUTRICIÓN", d: "Falta de nutrientes por comer poco o mal", e: "🥣" }
  ],

  preguntas: [
    { p: "¿Qué tienen en común un guanaco, un árbol y una bacteria?", o: ["Todos están formados por células", "Todos tienen huesos", "Todos hacen fotosíntesis", "Todos son visibles a simple vista"], x: "La célula es la unidad básica de todos los seres vivos." },
    { p: "¿Cómo se llama un ser vivo formado por una sola célula?", o: ["Unicelular", "Pluricelular", "Órgano", "Sistema"], x: "Las bacterias y muchos protozoos son unicelulares: su única célula hace todas las funciones vitales." },
    { p: "¿Qué necesitas para observar una célula?", o: ["Un microscopio", "Un telescopio", "Unos binoculares", "Nada, se ven a simple vista"], x: "Las células son tan pequeñas que solo se ven con microscopio." },
    { p: "¿Cuál es el orden correcto, de lo más simple a lo más complejo?", o: ["Célula, tejido, órgano, sistema, organismo", "Órgano, célula, sistema, tejido, organismo", "Organismo, sistema, órgano, tejido, célula", "Tejido, célula, organismo, órgano, sistema"], x: "Las células forman tejidos, los tejidos forman órganos, los órganos forman sistemas y estos, un organismo." },
    { p: "El estómago está formado por varios tejidos. ¿Qué nivel de organización es?", o: ["Un órgano", "Una célula", "Un tejido", "Un organismo"], x: "Un órgano reúne distintos tejidos que cooperan en una tarea, como digerir." },
    { p: "Una hoja de una planta, ¿qué nivel de organización es?", o: ["Un órgano", "Una célula", "Un sistema", "Un organismo"], x: "La hoja está formada por distintos tejidos, igual que los órganos de los animales." },
    { p: "«Un ladrillo es a una casa como una ___ es a un organismo.» ¿Qué palabra falta?", o: ["Célula", "Montaña", "Comida", "Ventana"], x: "Así como los ladrillos construyen una casa, las células construyen a los seres vivos." },
    { p: "¿Qué alimentos son ricos en carbohidratos?", o: ["Arroz, pastas y papas", "Aceite y frutos secos", "Carne y pescado", "Agua y sal"], x: "Los carbohidratos entregan energía de uso inmediato para correr, jugar y pensar." },
    { p: "¿Para qué sirven principalmente las proteínas?", o: ["Para construir y reparar los tejidos", "Para darnos sed", "Solo para dar sabor", "Para enfriar el cuerpo"], x: "Por eso ayudan, por ejemplo, a que un hueso fracturado se recupere." },
    { p: "¿Cuál de estos alimentos es rico en lípidos?", o: ["La palta", "La lechuga", "La manzana", "El agua"], x: "Los lípidos o grasas guardan energía de reserva; están en aceites, paltas y frutos secos." },
    { p: "James Lind curó a marineros con escorbuto. ¿Qué les dio de comer?", o: ["Naranjas y limones", "Pan duro", "Agua de mar", "Carne salada"], x: "Los cítricos aportan vitamina C, cuya falta causa el escorbuto." },
    { p: "¿Qué nutriente aporta más energía por cada gramo?", o: ["Los lípidos", "Las proteínas", "Los carbohidratos", "Las vitaminas"], x: "Un gramo de grasa entrega cerca de 9 kilocalorías, más del doble que los carbohidratos o las proteínas." },
    { p: "Nicolás entrena básquetbol dos horas al día y su hermano casi no se mueve. ¿Quién necesita más energía?", o: ["Nicolás, porque hace más actividad física", "Su hermano", "Los dos necesitan exactamente lo mismo", "Ninguno necesita energía"], x: "El requerimiento energético aumenta con la actividad física." },
    { p: "¿Qué es una dieta equilibrada?", o: ["Comer alimentos variados en cantidades adecuadas", "Comer solo frutas", "Comer mucho de lo que más me gusta", "Saltarse comidas"], x: "Así el cuerpo recibe todos los nutrientes que necesita." },
    { p: "¿Qué recomienda «El Plato de Tu Vida»?", o: ["Comer más verduras y frutas, tomar agua y hacer actividad física", "Comer más dulces que verduras", "Reemplazar el agua por bebidas", "Comer solo carne"], x: "Es la guía chilena de alimentación saludable que reemplazó a la pirámide." },
    { p: "¿Qué es la malnutrición?", o: ["Comer de forma desequilibrada: incluye la desnutrición y la obesidad", "Comer siempre a la misma hora", "Comer solo de noche", "Tomar mucha agua"], x: "Tanto la falta como el exceso de ciertos alimentos dañan la salud." },
    { p: "¿Qué cultivo es muy valorado por el pueblo aymara por crecer en suelos pobres y climas duros?", o: ["La quinua", "El plátano", "El cacao", "La piña"], x: "La quinua, junto con la papa y el maíz, es parte central de su alimentación." },
    { p: "¿Qué información entrega la etiqueta nutricional de un alimento?", o: ["La energía y los nutrientes por porción", "El nombre del dueño de la tienda", "El precio en otros países", "El clima del día"], x: "Leerla nos ayuda a elegir alimentos más saludables." }
  ],

  frases: [
    { f: "La ___ es la unidad básica de los seres vivos.", o: ["célula", "piedra", "molécula"] },
    { f: "Un grupo de células que trabajan juntas forma un ___.", o: ["tejido", "sistema", "planeta"] },
    { f: "Varios órganos que trabajan coordinados forman un ___.", o: ["sistema", "tejido", "nutriente"] },
    { f: "Las bacterias son seres ___.", o: ["unicelulares", "pluricelulares", "gigantes"] },
    { f: "Las células se observan con un ___.", o: ["microscopio", "telescopio", "espejo"] },
    { f: "Los ___ dan energía rápida, como el pan y el arroz.", o: ["carbohidratos", "minerales", "lípidos"] },
    { f: "Las ___ ayudan a construir y reparar el cuerpo.", o: ["proteínas", "grasas", "bebidas"] },
    { f: "Las frutas y verduras son ricas en ___.", o: ["vitaminas", "grasas", "plásticos"] },
    { f: "La energía de los alimentos se mide en ___.", o: ["calorías", "litros", "metros"] },
    { f: "Si haces más ejercicio, necesitas más ___.", o: ["energía", "sueño", "sal"] }
  ]
});

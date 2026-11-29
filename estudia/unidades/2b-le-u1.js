/* 2° básico · Lenguaje y Comunicación · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-le-u1",
  curso: "2b", asig: "le", n: 1,
  titulo: "¿Para qué sirve la imaginación?",

  conceptos: [
    { t: "IMAGINACIÓN", d: "Nos permite crear ideas e imágenes en la mente", e: "💭" },
    { t: "PERSONAJE", d: "Quien vive las aventuras de una historia", e: "🧒" },
    { t: "CUENTO", d: "Historia inventada con inicio, desarrollo y final", e: "📕" },
    { t: "LEYENDA", d: "Historia antigua de un pueblo que se cuenta de abuelos a nietos", e: "🏔️" },
    { t: "HISTORIETA", d: "Historia contada con dibujos en viñetas y globos de diálogo", e: "💬" },
    { t: "AFICHE", d: "Cartel con una imagen grande y poco texto para avisar o invitar", e: "🪧" },
    { t: "INSTRUCTIVO", d: "Texto con materiales y pasos para hacer algo o jugar", e: "📋" },
    { t: "TÍTULO", d: "Nombre de un texto que nos da una pista de qué trata", e: "🏷️" },
    { t: "ADJETIVO", d: "Palabra que dice cómo es algo: suave, grande, alegre", e: "🎨" },
    { t: "INICIO", d: "Parte de la historia donde conocemos a los personajes", e: "🚀" },
    { t: "DESENLACE", d: "Parte final de la historia, donde se resuelve el problema", e: "🏁" },
    { t: "CAMUFLAJE", d: "Tener los colores del lugar para no ser visto", e: "🦎" },
    { t: "DEPREDADOR", d: "Animal que caza a otros para alimentarse", e: "🐆" },
    { t: "PRESA", d: "Animal que es cazado por otro", e: "🐇" },
    { t: "CENTINELA", d: "Guardián que vigila mientras los demás descansan", e: "👀" },
    { t: "REUTILIZAR", d: "Darle un nuevo uso a algo que ya usamos", e: "♻️" },
    { t: "REBAÑO", d: "Grupo de animales que andan juntos, como ovejas o llamas", e: "🐑" },
    { t: "MAYÚSCULA", d: "Letra grande con la que empieza una oración", e: "🔠" },
    { t: "PUNTO", d: "Signo que va al final de una oración", e: "⏺️" }
  ],

  preguntas: [
    { p: "¿Cuál de estas palabras es un adjetivo?", o: ["Peludo", "Gato", "Correr", "Mesa"], x: "«Peludo» dice cómo es algo. Eso hacen los adjetivos." },
    { p: "En «el perro pequeño», ¿qué palabra dice cómo es el perro?", o: ["Pequeño", "Perro", "El"], x: "«Pequeño» es el adjetivo: describe al perro." },
    { p: "¿Cuál es una característica física de un personaje?", o: ["Tiene orejas largas", "Es generoso", "Es valiente", "Es amable"], x: "Las características físicas se ven: tamaño, color, ropa, orejas…" },
    { p: "¿Cuál es una característica de la forma de ser de un personaje?", o: ["Es generoso", "Tiene pelo rubio", "Usa botas", "Es alto"], x: "La forma de ser es cómo actúa: generoso, tímido, chistoso…" },
    { p: "¿Para qué sirve un instructivo?", o: ["Para explicar paso a paso cómo hacer algo", "Para contar un chiste", "Para describir un sueño", "Para saludar"], x: "El instructivo dice qué materiales usar y qué pasos seguir." },
    { p: "¿Qué texto tiene una imagen grande y poco texto para invitar a algo?", o: ["El afiche", "El poema", "La leyenda", "El cuento"], x: "El afiche se pega en la pared para que todos lo vean." },
    { p: "¿Para qué sirve un artículo informativo?", o: ["Para dar datos reales sobre un tema", "Para contar una historia inventada", "Para hacer rimas", "Para dar órdenes"], x: "El artículo informativo nos enseña cosas que son verdad." },
    { p: "¿Qué parte de una historia viene primero?", o: ["El inicio", "El desarrollo", "El desenlace"], x: "Primero el inicio, luego el desarrollo y al final el desenlace." },
    { p: "¿En qué parte del cuento se resuelve el problema?", o: ["En el desenlace", "En el inicio", "En el título"], x: "El desenlace es el final de la historia." },
    { p: "¿Qué es una leyenda?", o: ["Una historia antigua que se transmite de generación en generación", "Una receta de cocina", "Una noticia de hoy", "Una lista de compras"], x: "Las leyendas suelen explicar algo de la naturaleza o de un pueblo." },
    { p: "¿Para qué se camuflan algunos animales?", o: ["Para esconderse", "Para verse más grandes en el espejo", "Para dormir más", "Para nadar más rápido"], x: "Con el camuflaje se confunden con el lugar y no los ven." },
    { p: "¿Qué hace un depredador?", o: ["Caza a otros animales", "Es cazado por otros", "Solo come pasto"], x: "El animal cazado se llama presa." },
    { p: "¿Cuál es un ejemplo de reutilizar?", o: ["Usar una botella como macetero", "Botar una lata en la calle", "Comprar más bolsas", "Romper un juguete"], x: "Reutilizar es darle un nuevo uso a las cosas." },
    { p: "¿Cómo debe empezar una oración?", o: ["Con mayúscula", "Con un punto", "Con un número"], x: "La oración empieza con mayúscula y termina con punto." },
    { p: "¿Qué ponemos al final de una oración?", o: ["Un punto", "Una mayúscula", "Un dibujo"], x: "El punto nos avisa que la oración terminó." },
    { p: "¿En qué palabra suena la letra U?", o: ["Pingüino", "Guitarra", "Guerra"], x: "Los dos puntitos sobre la ü hacen que la u suene: pin-güi-no." },
    { p: "¿Qué palabra está bien escrita?", o: ["Queso", "Keso", "Cueso"], x: "Queso se escribe con que." },
    { p: "¿Qué palabra está bien escrita?", o: ["Cebra", "Sebra", "Quebra"], x: "Cebra se escribe con ce." },
    { p: "¿Para qué sirve la imagen de un afiche?", o: ["Ayuda a entender el mensaje", "Para tapar las letras", "No sirve para nada"], x: "Mirando la imagen y leyendo el texto podemos inferir el mensaje." }
  ],

  frases: [
    { f: "Los adjetivos sirven para ___ cómo son las cosas.", o: ["describir", "borrar", "cantar"] },
    { f: "Una oración comienza con ___.", o: ["mayúscula", "punto", "número"] },
    { f: "Al final de una oración va un ___.", o: ["punto", "título", "dibujo"] },
    { f: "El camaleón cambia el ___ de su piel para esconderse.", o: ["color", "tamaño", "sonido"] },
    { f: "El animal que caza a otro se llama ___.", o: ["depredador", "presa", "rebaño"] },
    { f: "El final de un cuento se llama ___.", o: ["desenlace", "inicio", "título"] },
    { f: "Un ___ explica los pasos para jugar o hacer algo.", o: ["instructivo", "poema", "chiste"] },
    { f: "Los dos puntitos de «pingüino» hacen que la u se ___.", o: ["pronuncie", "borre", "esconda"] },
    { f: "Las llamas viven en grupos llamados ___.", o: ["rebaños", "enjambres", "cardúmenes"] },
    { f: "Usar una lata vieja como florero es ___.", o: ["reutilizar", "ensuciar", "romper"] }
  ]
});

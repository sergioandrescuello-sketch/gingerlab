/* 3° básico · Lenguaje y Comunicación · Unidad 5
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "3b-le-u5",
  curso: "3b", asig: "le", n: 5,
  titulo: "Voces de niñas",

  conceptos: [
    { t: "LEYENDA", d: "Relato antiguo de un pueblo que se cuenta de generación en generación", e: "🏔️" },
    { t: "TRADICIONAL", d: "Cuento antiguo que no tiene autor conocido y pasa de boca en boca", e: "👵" },
    { t: "ACERTIJO", d: "Pregunta difícil que hay que adivinar pensando mucho", e: "🧩" },
    { t: "BIOGRAFÍA", d: "Texto que cuenta la vida real de una persona", e: "👩‍🔬" },
    { t: "HECHO", d: "Algo que ocurrió de verdad en un lugar y momento", e: "📌" },
    { t: "SINÓNIMO", d: "Palabra que significa lo mismo o casi lo mismo que otra", e: "🟰" },
    { t: "CONTEXTO", d: "Las palabras cercanas que dan pistas sobre el significado de otra", e: "🔍" },
    { t: "RELEER", d: "Volver a leer cuando pierdes el hilo de la historia", e: "🔁" },
    { t: "DESPUÉS", d: "Palabra que ordena los hechos: indica lo que pasó más tarde", e: "⏭️" },
    { t: "PRIMERO", d: "Palabra para contar lo que ocurrió al comienzo", e: "1️⃣" },
    { t: "FINALMENTE", d: "Palabra para contar lo último que ocurrió", e: "🏁" },
    { t: "VALIENTE", d: "Que enfrenta con decisión las situaciones difíciles", e: "🦁" },
    { t: "BRAILLE", d: "Sistema de escritura con puntos en relieve para personas ciegas", e: "👆" },
    { t: "SELK'NAM", d: "Pueblo originario que vivió en Tierra del Fuego", e: "🪶" },
    { t: "SEDA", d: "Tela fina hecha con el hilo de un gusano, de la antigua China", e: "🐛" },
    { t: "IGUALDAD", d: "Que niñas y niños, mujeres y hombres tengan los mismos derechos", e: "⚖️" },
    { t: "EXPONER", d: "Contar un tema al curso con voz clara y buen volumen", e: "🎤" },
    { t: "PROTAGONISTA", d: "Personaje principal de una historia", e: "🌟" }
  ],

  preguntas: [
    { p: "¿Qué es una leyenda?", o: ["Un relato antiguo de un pueblo que se transmite de generación en generación", "Una noticia de hoy", "Una carta a un amigo", "Una receta"], x: "Las leyendas suelen explicar el origen de algo de la naturaleza." },
    { p: "¿Qué es una biografía?", o: ["Un texto que cuenta la vida real de una persona", "Un cuento inventado", "Un poema con rimas", "Un instructivo"], x: "La biografía cuenta hechos reales y dice dónde y cuándo ocurrieron." },
    { p: "¿En qué se diferencia una biografía de una leyenda?", o: ["La biografía cuenta hechos reales", "La biografía siempre tiene animales que hablan", "La leyenda siempre es una noticia"], x: "La leyenda mezcla lo real con lo imaginario." },
    { p: "¿Qué es un sinónimo de «furioso»?", o: ["Enojado", "Feliz", "Tranquilo", "Dormido"], x: "Los sinónimos significan lo mismo o casi lo mismo." },
    { p: "¿Qué es un sinónimo de «desanimado»?", o: ["Triste", "Contento", "Valiente"], x: "Desanimado es alguien que perdió el ánimo." },
    { p: "Si no conoces una palabra, ¿qué te puede ayudar?", o: ["Fijarte en el contexto, es decir, las palabras que la rodean", "Saltarte el texto completo", "Cerrar el libro"], x: "También puedes buscar su raíz, prefijo o sufijo, o preguntar." },
    { p: "¿Qué puedes hacer si pierdes el hilo de un cuento?", o: ["Releer la parte que no entendiste", "Inventar el final", "Leer solo los dibujos"], x: "Releer es una buena estrategia para comprender." },
    { p: "¿Qué palabras sirven para ordenar los hechos de un relato?", o: ["Primero, después, finalmente", "Rojo, verde, azul", "Mesa, silla, cama"], x: "Se llaman conectores de orden o de tiempo." },
    { p: "¿Qué palabra usarías para contar lo último que pasó?", o: ["Finalmente", "Primero", "Al comienzo"], x: "«Finalmente» y «al final» cierran el relato." },
    { p: "¿Quién fue Helen Keller?", o: ["Una mujer ciega y sorda que aprendió a leer, escribir y comunicarse", "Una reina de la antigua China", "Una pintora de afiches"], x: "Con esfuerzo y la ayuda de su maestra, logró grandes cosas." },
    { p: "¿Quién ayudó a Helen Keller a comunicarse?", o: ["Su maestra, Anne Sullivan", "Un compañero de curso", "Un rey"], x: "Anne Sullivan también había tenido problemas de visión." },
    { p: "¿Qué es el braille?", o: ["Una escritura con puntos en relieve que se lee con los dedos", "Un idioma de China", "Un tipo de poema"], x: "Las personas ciegas leen tocando los puntitos." },
    { p: "¿Dónde vivía el pueblo selk'nam?", o: ["En Tierra del Fuego, en el extremo sur", "En el desierto de Atacama", "En la Isla de Pascua"], x: "Cazaban guanacos y recolectaban mariscos y frutos como el calafate." },
    { p: "Según un relato de la antigua China, ¿qué se obtiene del gusano de seda?", o: ["Un hilo para tejer tela", "Miel", "Leche"], x: "Con ese hilo se teje la seda, una tela fina y suave." },
    { p: "¿Qué pronombre usas para referirte a la protagonista sin repetir su nombre?", o: ["Ella", "Nosotros", "Ustedes"], x: "Los pronombres evitan repetir el mismo nombre." },
    { p: "¿Qué ayuda al exponer frente al curso?", o: ["Hablar con voz clara y usar gestos", "Hablar muy despacio y bajito", "Mirar siempre el suelo"], x: "Un buen volumen hace que todos te escuchen." },
    { p: "¿Qué significa que niñas y niños tengan igualdad?", o: ["Que tienen los mismos derechos y oportunidades", "Que se visten igual", "Que tienen el mismo nombre"], x: "Todas las personas merecen el mismo respeto." },
    { p: "¿Qué es un acertijo?", o: ["Una pregunta difícil que hay que adivinar", "Una canción de cuna", "Una noticia"], x: "Para resolverlo hay que pensar con ingenio." },
    { p: "¿Qué es una protagonista?", o: ["El personaje principal de la historia", "La persona que vende el libro", "El último personaje en aparecer"], x: "La historia gira en torno a la protagonista." }
  ],

  frases: [
    { f: "La ___ cuenta la vida real de una persona.", o: ["biografía", "fábula", "leyenda"] },
    { f: "Las leyendas pasan de ___ en generación.", o: ["generación", "página", "capítulo"] },
    { f: "«Enojado» es ___ de «furioso».", o: ["sinónimo", "pronombre", "sufijo"] },
    { f: "Para ordenar un relato usamos: primero, ___ y finalmente.", o: ["después", "porque", "mesa"] },
    { f: "Si no entiendo una parte, la vuelvo a ___.", o: ["leer", "borrar", "dibujar"] },
    { f: "Helen Keller aprendió a leer con el sistema ___.", o: ["braille", "solar", "decimal"] },
    { f: "Los selk'nam vivían en Tierra del ___.", o: ["Fuego", "Agua", "Viento"] },
    { f: "Con el hilo del gusano se teje la ___.", o: ["seda", "lana", "madera"] },
    { f: "Las palabras cercanas que dan pistas forman el ___.", o: ["contexto", "titular", "vocativo"] },
    { f: "Al ___ un tema, hablamos con voz clara.", o: ["exponer", "dormir", "esconder"] }
  ]
});

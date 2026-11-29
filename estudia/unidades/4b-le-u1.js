/* 4° básico · Lenguaje y Comunicación · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-le-u1",
  curso: "4b", asig: "le", n: 1,
  titulo: "El poder de los libros",

  conceptos: [
    { t: "PERSONAJE", d: "Ser inventado que participa en una historia y realiza acciones", e: "🎭" },
    { t: "PROTAGONISTA", d: "Personaje principal: la historia gira en torno a él o ella", e: "🦸" },
    { t: "SECUNDARIO", d: "Personaje que ayuda al protagonista o le pone obstáculos", e: "👥" },
    { t: "APARIENCIA", d: "Cómo se ve un personaje por fuera: sus características físicas", e: "👀" },
    { t: "PERSONALIDAD", d: "Forma de ser de un personaje: sus características sicológicas", e: "💭" },
    { t: "SUBRAYAR", d: "Marcar con una línea lo importante mientras leemos", e: "✏️" },
    { t: "FIGURADO", d: "Sentido de una expresión que no significa lo mismo que sus palabras sueltas", e: "🎈" },
    { t: "INFOGRAFÍA", d: "Texto que informa combinando palabras, imágenes, gráficos y colores", e: "📊" },
    { t: "INSTRUCTIVO", d: "Texto que explica paso a paso cómo hacer algo", e: "📋" },
    { t: "CONECTOR", d: "Palabra que une ideas, como luego, después o además", e: "🔗" },
    { t: "CONCORDANCIA", d: "Acuerdo entre palabras en género y número, como «la profesora cariñosa»", e: "🤝" },
    { t: "BIBLIOTECA", d: "Lugar donde se guardan libros para leer o pedir prestados", e: "🏛️" },
    { t: "BOOKTUBER", d: "Persona que comparte opiniones sobre libros en videos por internet", e: "🎥" },
    { t: "NOVELA", d: "Narración más larga que un cuento, organizada en capítulos", e: "📗" },
    { t: "AUTOR", d: "Persona que escribe un libro, un cuento o un poema", e: "🖋️" },
    { t: "SIRENA", d: "Ser imaginario con cuerpo de mujer y cola de pez", e: "🧜" },
    { t: "FAUNO", d: "Ser de las creencias romanas con cuerpo de hombre y patas de cabra", e: "🐐" },
    { t: "LECTURA", d: "Acción de leer, que nos permite imaginar y conocer el mundo", e: "📖" }
  ],

  preguntas: [
    { p: "¿Qué es el protagonista de un cuento?", o: ["El personaje principal de la historia", "El que escribe el cuento", "El lugar donde ocurre todo", "El último personaje en aparecer"], x: "La historia gira alrededor del protagonista." },
    { p: "¿Qué hacen los personajes secundarios?", o: ["Ayudan al protagonista o le ponen obstáculos", "Escriben el título del libro", "Siempre son los más importantes"], x: "Se relacionan con el protagonista y pueden ayudarlo o impedirle lograr lo que quiere." },
    { p: "¿Cuál es una característica sicológica?", o: ["Ser valiente", "Tener orejas pequeñas", "Ser muy alto", "Tener el pelo negro"], x: "Las sicológicas muestran la forma de ser; las físicas, la apariencia." },
    { p: "¿Cuál es una característica física?", o: ["Tener grandes garras", "Ser curioso", "Ser amable", "Ser orgulloso"], x: "Las características físicas se ven por fuera: tamaño, color, forma." },
    { p: "¿Qué estrategia ayuda a descubrir cómo es un personaje?", o: ["Subrayar lo que se dice de él y lo que hace", "Leer solo la última página", "Mirar solo los dibujos", "Saltarse los diálogos"], x: "Los rasgos y las acciones del personaje nos dicen cómo es." },
    { p: "Si alguien lee «a tropezones», ¿cómo lee?", o: ["Con mucha dificultad, deteniéndose a cada rato", "Corriendo por el patio", "Muy rápido y sin errores", "En silencio y acostado"], x: "Es una expresión en sentido figurado: nadie se cae, pero la lectura avanza con tropiezos." },
    { p: "¿Qué quiere decir que alguien «tiene las pilas puestas»?", o: ["Que tiene energía y entusiasmo", "Que es un robot", "Que está muy cansado", "Que perdió sus juguetes"], x: "No habla de pilas de verdad: es lenguaje figurado." },
    { p: "Si Matilda estaba «devorando» libros, ¿qué hacía?", o: ["Leía muchos libros con muchas ganas", "Se comía las páginas", "Rompía los libros", "Escondía los libros"], x: "Devorar libros significa leer mucho y con entusiasmo." },
    { p: "En el cuento de Alicia Morel, ¿para qué quería ir a la escuela el Cururo?", o: ["Para volverse sabio", "Para buscar comida", "Para esconderse de la Lagartija", "Para jugar a la pelota"], x: "El Cururo soñaba con ser el más sabio del bosque." },
    { p: "¿Qué hizo el Cururo con el libro de la profesora?", o: ["Se lo comió entero", "Se lo llevó a su casa para leerlo", "Lo escondió bajo la tierra", "Lo regaló a Tuco"], x: "Pensó que así aprendería más rápido, y todo el bosque terminó creyendo que era sabio." },
    { p: "¿Qué sintió Tuco por la lectura al final del cuento del Cururo?", o: ["Se interesó por la historia que leían en clase", "La odió todavía más", "Se quedó dormido", "Se cambió de escuela"], x: "Al principio prefería los dibujos, pero la aventura del libro lo atrapó." },
    { p: "En el fragmento de «Matilda», ¿adónde iba la niña cada tarde?", o: ["A la biblioteca del pueblo", "Al bingo con su madre", "A la playa", "A la casa de una amiga"], x: "Allí leyó todos los libros infantiles y pidió libros para adultos." },
    { p: "¿Qué es una infografía?", o: ["Un texto que informa con palabras e imágenes", "Un cuento con final feliz", "Un poema con rimas", "Una carta a un amigo"], x: "Usa dibujos, gráficos, colores y distintos tipos de letra para destacar ideas." },
    { p: "Para comprender una infografía, ¿en qué debes fijarte?", o: ["En las palabras y también en las imágenes", "Solo en el título", "Solo en los colores", "Solo en el número de página"], x: "Las palabras y las imágenes se complementan." },
    { p: "¿Qué hace un booktuber?", o: ["Comenta y recomienda libros en videos", "Vende libros en una feria", "Imprime diarios", "Arregla computadores"], x: "La palabra viene del inglés book (libro) y de YouTube." },
    { p: "¿Qué conector sirve para agregar una idea nueva?", o: ["además", "antes", "después", "luego"], x: "«Además» suma información; antes, después y luego ordenan acciones en el tiempo." },
    { p: "¿Qué oración usa la 1ª persona para contar tu experiencia?", o: ["Leí esta novela", "Matilda leyó la novela", "Ellos leyeron la novela"], x: "La 1ª persona habla de uno mismo: yo leí. La 3ª habla de otros: ella leyó." },
    { p: "¿Qué oración tiene buena concordancia de género y número?", o: ["Las niñas son lectoras", "Las niñas es lector", "La niñas son lectoras", "Los niñas son lectora"], x: "Todas las palabras están en femenino y en plural." },
    { p: "¿Cómo se escriben los pasos de un instructivo?", o: ["En orden, con verbos como «busca» o «buscar»", "Sin ningún orden", "Como un poema con rimas", "Solo con dibujos y sin palabras"], x: "Los instructivos usan verbos que indican qué hacer, paso a paso." },
    { p: "Al conversar sobre libros en grupo, ¿qué debes hacer?", o: ["Escuchar sin interrumpir y luego preguntar", "Hablar todos al mismo tiempo", "Leer tus apuntes sin mirar a nadie", "Burlarte de los gustos de otros"], x: "Respetar los turnos permite que todos compartan sus ideas." }
  ],

  frases: [
    { f: "El personaje principal también se llama ___.", o: ["protagonista", "secundario", "autor"] },
    { f: "Ser tímido es una característica ___.", o: ["sicológica", "física", "numérica"] },
    { f: "Ser pequeño y de pelo negro son características ___.", o: ["físicas", "sicológicas", "secretas"] },
    { f: "La ___ informa con palabras, imágenes y gráficos.", o: ["infografía", "fábula", "adivinanza"] },
    { f: "Las expresiones en sentido ___ no significan lo que dicen sus palabras.", o: ["figurado", "exacto", "contrario"] },
    { f: "Primero leí el libro y ___ escribí mi opinión.", o: ["después", "además", "pero"] },
    { f: "Para buscar libros podemos ir a la ___.", o: ["biblioteca", "farmacia", "panadería"] },
    { f: "Un texto que explica paso a paso cómo hacer algo es un ___.", o: ["instructivo", "poema", "cuento"] },
    { f: "Mientras leo, puedo ___ las ideas importantes.", o: ["subrayar", "borrar", "arrugar"] },
    { f: "Una ___ es más larga que un cuento y tiene capítulos.", o: ["novela", "noticia", "receta"] }
  ]
});

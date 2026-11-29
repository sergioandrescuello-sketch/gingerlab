/* 3° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "3b-cn-u3",
  curso: "3b", asig: "cn", n: 3,
  titulo: "Las plantas",

  conceptos: [
    { t: "RAÍZ", d: "Parte bajo tierra que fija la planta y absorbe agua", e: "🫚" },
    { t: "TALLO", d: "Sostiene la planta y lleva el agua hasta las hojas", e: "🌱" },
    { t: "HOJA", d: "Parte verde que capta la luz para fabricar alimento", e: "🍃" },
    { t: "FLOR", d: "Parte de la planta relacionada con la reproducción", e: "🌸" },
    { t: "FRUTO", d: "Parte de la planta que protege las semillas", e: "🍎" },
    { t: "SEMILLA", d: "De ella puede nacer una planta nueva", e: "🌰" },
    { t: "OXÍGENO", d: "Gas que liberan las plantas y que respiramos", e: "🌬️" },
    { t: "CACTUS", d: "Planta del norte que guarda agua en su interior", e: "🌵" },
    { t: "TAMARUGO", d: "Árbol del desierto del norte con raíces muy largas", e: "🏜️" },
    { t: "BOLDO", d: "Árbol de la zona central con hojas para infusiones", e: "🍵" },
    { t: "PALMA", d: "La palma chilena crece en la zona central", e: "🌴" },
    { t: "ARAUCARIA", d: "Gran árbol del sur cuyas semillas son los piñones", e: "🌲" },
    { t: "ALERCE", d: "Árbol del sur que puede vivir miles de años", e: "🌳" },
    { t: "MANZANILLA", d: "Planta medicinal que calma el dolor de estómago", e: "🌼" },
    { t: "COMPOST", d: "Abono que se forma con restos orgánicos", e: "🪱" },
    { t: "ORGÁNICO", d: "Residuo que viene de seres vivos, como una cáscara", e: "🍌" },
    { t: "REDUCIR", d: "Consumir y botar menos cosas", e: "⬇️" },
    { t: "REUTILIZAR", d: "Volver a usar algo en lugar de botarlo", e: "🔁" },
    { t: "RECICLAR", d: "Transformar un material usado para hacer algo nuevo", e: "♻️" },
    { t: "HUERTO", d: "Lugar donde cultivamos verduras y hierbas", e: "🥕" }
  ],

  preguntas: [
    { p: "¿Cuáles son las tres partes principales de una planta?", o: ["Raíz, tallo y hojas", "Ojos, boca y patas", "Flor, piedra y agua", "Tronco, nube y tierra"], x: "Casi todas las plantas tienen raíz, tallo y hojas. Algunas también tienen flores, frutos y semillas." },
    { p: "¿Para qué sirven las raíces?", o: ["Para fijar la planta y absorber agua", "Para captar la luz", "Para dar flores", "Para respirar por la nariz"], x: "Las raíces están bajo tierra, sujetan la planta y toman agua del suelo." },
    { p: "¿Qué hace el tallo?", o: ["Sostiene la planta y transporta el agua", "Fabrica semillas", "Atrae a las abejas", "Guarda la tierra"], x: "Por el tallo suben el agua y los nutrientes a toda la planta." },
    { p: "¿Qué hacen las hojas?", o: ["Captan la luz y el aire para fabricar alimento", "Absorben agua del suelo", "Sujetan la planta a la tierra", "Nada, son de adorno"], x: "Con la luz del Sol, las hojas producen el alimento de la planta." },
    { p: "¿Qué necesita una planta para vivir?", o: ["Agua, luz y aire", "Solo oscuridad", "Dulces y bebidas", "Solo tierra seca"], x: "Sin luz, agua o aire, la planta se marchita." },
    { p: "Una planta estuvo veinte días en una pieza oscura, aunque la regaban. ¿Qué le pasó?", o: ["Se marchitó por falta de luz", "Creció más que nunca", "Dio muchas flores", "Nada, la luz no importa"], x: "Las plantas necesitan luz para fabricar su alimento." },
    { p: "¿Qué parte de la planta protege las semillas?", o: ["El fruto", "La raíz", "El tallo", "La hoja"], x: "Dentro de los frutos, como la manzana, están las semillas." },
    { p: "¿Qué gas importante nos dan las plantas?", o: ["Oxígeno", "Humo", "Gas de cocina", "Vapor de la tetera"], x: "Las plantas liberan oxígeno, que necesitamos para respirar." },
    { p: "¿Cómo logran vivir las plantas del desierto del norte?", o: ["Guardan agua o tienen raíces muy largas", "Viven bajo el agua", "Comen insectos todos los días", "No necesitan agua nunca"], x: "Plantas como el cactus o el tamarugo están adaptadas a la falta de agua." },
    { p: "¿En qué zona de Chile crecen la araucaria y el alerce?", o: ["En la zona sur", "En el desierto del norte", "En la playa de Arica", "En la Antártica"], x: "Son grandes árboles de los bosques húmedos del sur." },
    { p: "¿Qué palma crece solo en Chile, en la zona central?", o: ["La palma chilena", "La palma de coco", "El cactus candelabro", "El pino"], x: "La palma chilena es una planta nativa de la zona central." },
    { p: "¿Para qué usamos las plantas en la vida diaria?", o: ["Para comer, vestirnos, construir y curarnos", "Solo para mirarlas", "Para nada", "Solo para hacer fuego"], x: "Nos dan alimento, algodón para la ropa, madera y remedios." },
    { p: "¿Qué planta se usa en infusión para el dolor de estómago?", o: ["La manzanilla", "El cactus", "La araucaria", "El pasto"], x: "La infusión de manzanilla ayuda a calmar el estómago. ¡Siempre con ayuda de un adulto!" },
    { p: "¿Qué planta alivia las quemaduras de sol en la piel?", o: ["El aloe vera o sábila", "La lechuga", "El alerce", "El trigo"], x: "El gel de la sábila calma la piel quemada." },
    { p: "¿Qué es un residuo orgánico?", o: ["Un resto de un ser vivo, como una cáscara de fruta", "Una botella de vidrio", "Una bolsa plástica", "Una lata"], x: "Los residuos orgánicos vienen de plantas o animales." },
    { p: "¿Cuál de estos residuos es biodegradable?", o: ["La cáscara de plátano", "La bolsa plástica", "La botella de vidrio", "La tapa plástica"], x: "Los biodegradables se descomponen de forma natural en poco tiempo." },
    { p: "¿Por qué la bolsa plástica daña tanto el ambiente?", o: ["Porque tarda cientos de años en descomponerse", "Porque se descompone en un día", "Porque es de papel", "Porque la comen las plantas"], x: "El plástico puede quedarse en la naturaleza durante muchísimos años." },
    { p: "¿Qué se puede echar a la compostera?", o: ["Cáscaras de frutas y hojas secas", "Tapas plásticas", "Pilas", "Vidrios"], x: "Los restos orgánicos se transforman en abono para las plantas." },
    { p: "Usar una botella vacía como macetero es…", o: ["Reutilizar", "Reducir", "Botar", "Quemar"], x: "Reutilizar es darle otro uso a algo en vez de botarlo." },
    { p: "Llevar una bolsa de tela al supermercado para no usar bolsas plásticas es…", o: ["Reducir", "Reciclar", "Contaminar", "Desperdiciar"], x: "Reducir es usar menos cosas para generar menos basura." }
  ],

  frases: [
    { f: "La ___ absorbe el agua del suelo.", o: ["raíz", "flor", "hoja"] },
    { f: "Las hojas captan la ___ del Sol.", o: ["luz", "lluvia", "sombra"] },
    { f: "Dentro del fruto están las ___.", o: ["semillas", "raíces", "piedras"] },
    { f: "Las plantas liberan ___ que respiramos.", o: ["oxígeno", "humo", "polvo"] },
    { f: "El ___ guarda agua y vive en el desierto.", o: ["cactus", "alerce", "helecho"] },
    { f: "Los piñones son las semillas de la ___.", o: ["araucaria", "manzanilla", "lechuga"] },
    { f: "Con restos orgánicos podemos hacer ___.", o: ["compost", "plástico", "vidrio"] },
    { f: "Transformar papel usado en papel nuevo es ___.", o: ["reciclar", "reducir", "botar"] },
    { f: "El plástico es un residuo no ___.", o: ["biodegradable", "sólido", "duro"] },
    { f: "En el ___ cultivamos verduras.", o: ["huerto", "desierto", "basurero"] }
  ]
});

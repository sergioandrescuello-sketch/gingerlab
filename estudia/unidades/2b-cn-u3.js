/* 2° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "2b-cn-u3",
  curso: "2b", asig: "cn", n: 3,
  titulo: "El agua, fuente de vida",

  conceptos: [
    { t: "INCOLORA", d: "Sin color: el agua es transparente", e: "🫗" },
    { t: "INODORA", d: "Sin olor: el agua no huele a nada", e: "👃" },
    { t: "INSÍPIDA", d: "Sin sabor: el agua no sabe a nada", e: "👅" },
    { t: "FLUIR", d: "Escurrir y moverse, como el agua de un río", e: "🌊" },
    { t: "DISOLVER", d: "Separar algo en partes tan chicas que casi no se ven", e: "🥄" },
    { t: "POTABLE", d: "Agua limpia y sin gérmenes que podemos beber", e: "🚰" },
    { t: "HIELO", d: "Agua en estado sólido", e: "🧊" },
    { t: "VAPOR", d: "Agua en estado gaseoso que no se ve", e: "♨️" },
    { t: "LÍQUIDO", d: "Estado del agua que sale de la llave", e: "💧" },
    { t: "EVAPORAR", d: "Pasar de líquido a gas por el calor", e: "☀️" },
    { t: "CONGELAR", d: "Convertir el agua en hielo con mucho frío", e: "🥶" },
    { t: "DERRETIR", d: "Convertir el hielo en agua líquida con calor", e: "🫠" },
    { t: "NUBES", d: "Se forman con gotitas de agua en el cielo", e: "☁️" },
    { t: "LLUVIA", d: "Gotas de agua que caen de las nubes", e: "🌧️" },
    { t: "NIEVE", d: "Agua congelada que cae como copos blancos", e: "❄️" },
    { t: "GLACIAR", d: "Enorme masa de hielo que se derrite si sube la temperatura", e: "🏔️" },
    { t: "SEQUÍA", d: "Mucho tiempo sin lluvias", e: "🏜️" },
    { t: "RÍO", d: "Corriente de agua que llega a lagos y mares", e: "🏞️" },
    { t: "SAL", d: "Ingrediente de cocina que se disuelve en el agua", e: "🧂" }
  ],

  preguntas: [
    { p: "¿Qué forma tiene el agua?", o: ["La del recipiente que la contiene", "Siempre redonda", "Siempre cuadrada", "Forma de estrella"], x: "El agua no tiene forma propia: toma la forma del vaso, la botella o la taza." },
    { p: "¿Por qué el agua se escapa entre los dedos?", o: ["Porque el agua fluye", "Porque es sólida", "Porque tiene olor", "Porque es muy pesada"], x: "El agua escurre, como en los ríos y las cascadas." },
    { p: "Puedes ver lo que hay detrás de un vaso con agua. ¿Por qué?", o: ["Porque el agua es incolora", "Porque el agua es salada", "Porque el agua tiene olor", "Porque el agua es dulce"], x: "El agua es incolora, es decir, transparente." },
    { p: "¿Qué significa que el agua es inodora?", o: ["Que no tiene olor", "Que no tiene color", "Que no tiene sabor", "Que está caliente"], x: "Inodora quiere decir sin olor." },
    { p: "¿Qué significa que el agua es insípida?", o: ["Que no tiene sabor", "Que no tiene olor", "Que no tiene color", "Que está fría"], x: "Insípida quiere decir sin sabor." },
    { p: "¿Qué es el agua potable?", o: ["Agua limpia que podemos beber", "Agua del mar", "Agua con barro", "Agua con jabón"], x: "El agua potable está libre de contaminación y de gérmenes." },
    { p: "¿Qué ingrediente se disuelve en el agua?", o: ["El azúcar", "El aceite", "Las piedras", "La arena"], x: "El azúcar se separa en partes tan pequeñas que casi no se ven." },
    { p: "¿Cuál de estos NO se disuelve en el agua?", o: ["El aceite", "La sal", "El azúcar", "El jugo en polvo"], x: "El aceite queda flotando sobre el agua." },
    { p: "Si pones agua en el congelador, ¿qué pasa?", o: ["Se congela", "Se evapora", "Desaparece", "Se pone salada"], x: "Con mucho frío, el agua se transforma en hielo." },
    { p: "Si sacas un hielo del congelador, ¿qué pasa?", o: ["Se derrite", "Se congela más", "Se vuelve piedra", "Crece"], x: "Con el calor, el hielo vuelve a ser agua líquida." },
    { p: "¿Qué pasa con el agua cuando hierve en el hervidor?", o: ["Se evapora", "Se congela", "Se derrite", "Se vuelve hielo"], x: "Con mucho calor, el agua líquida pasa a vapor." },
    { p: "¿Cuáles son los tres estados del agua?", o: ["Sólido, líquido y gaseoso", "Dulce, salado y ácido", "Rojo, azul y verde", "Grande, mediano y chico"], x: "Hielo (sólido), agua (líquido) y vapor (gaseoso)." },
    { p: "¿Por qué se están derritiendo algunos glaciares?", o: ["Porque sube la temperatura del planeta", "Porque llueve mucho", "Porque hay mucha nieve", "Porque los pisan"], x: "El calentamiento global hace que el hielo se derrita." },
    { p: "¿Qué calienta el agua de ríos y mares para que se evapore?", o: ["El sol", "La luna", "Las estrellas", "El viento frío"], x: "El calor del sol transforma el agua en vapor." },
    { p: "¿Cómo se forman las nubes?", o: ["El vapor se enfría y forma gotitas", "Con humo de autos", "Con algodón", "Con arena del desierto"], x: "En el cielo, el vapor se enfría y se convierte en gotitas que forman las nubes." },
    { p: "¿Cómo cae el agua de las nubes?", o: ["Como lluvia, nieve o granizo", "Como arena", "Como hojas", "Como vapor caliente"], x: "Ese es un paso del ciclo del agua." },
    { p: "¿Cuántos vasos de agua es bueno tomar al día, como mínimo?", o: ["Seis", "Uno", "Ninguno", "Medio vaso"], x: "Se recomienda tomar al menos seis vasos de agua al día." },
    { p: "¿Quiénes necesitan agua para vivir?", o: ["Personas, animales y plantas", "Solo los peces", "Solo las plantas", "Nadie"], x: "Todos los seres vivos tienen agua en su cuerpo y la necesitan." },
    { p: "¿Cómo puedes cuidar el agua?", o: ["Cerrando la llave al lavarme los dientes", "Dejando la llave abierta", "Duchándome una hora", "Botando basura al río"], x: "También ayudan las duchas cortas y regar con agua de lluvia." },
    { p: "¿Qué es una sequía?", o: ["Mucho tiempo sin lluvia", "Mucha lluvia de golpe", "Un río muy grande", "Un tipo de nube"], x: "La sequía deja a los ríos con menos agua y afecta a plantas y animales." }
  ],

  frases: [
    { f: "El agua toma la forma del ___ que la contiene.", o: ["recipiente", "viento", "sol"] },
    { f: "El agua es incolora, es decir, no tiene ___.", o: ["color", "peso", "forma"] },
    { f: "El agua es inodora, es decir, no tiene ___.", o: ["olor", "color", "frío"] },
    { f: "El agua es insípida, es decir, no tiene ___.", o: ["sabor", "color", "forma"] },
    { f: "El azúcar se ___ en el agua.", o: ["disuelve", "congela", "evapora"] },
    { f: "El agua en estado sólido es el ___.", o: ["hielo", "vapor", "río"] },
    { f: "Con mucho calor, el agua se transforma en ___.", o: ["vapor", "hielo", "arena"] },
    { f: "Las nubes se forman con pequeñas ___ de agua.", o: ["gotas", "piedras", "hojas"] },
    { f: "El agua que bebemos se llama agua ___.", o: ["potable", "salada", "sucia"] },
    { f: "Para cuidar el agua, cierro la ___ mientras me lavo los dientes.", o: ["llave", "puerta", "ventana"] }
  ]
});

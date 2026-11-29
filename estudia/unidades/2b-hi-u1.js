/* 2° básico · Historia, Geografía y Ciencias Sociales · Unidad 1
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-hi-u1",
  curso: "2b", asig: "hi", n: 1,
  titulo: "Los paisajes chilenos",

  conceptos: [
    { t: "ESTE", d: "Punto cardinal por donde sale el Sol", e: "🌅" },
    { t: "OESTE", d: "Punto cardinal por donde se esconde el Sol", e: "🌇" },
    { t: "NORTE", d: "Punto cardinal contrario al sur", e: "⬆️" },
    { t: "SUR", d: "Punto cardinal contrario al norte", e: "⬇️" },
    { t: "MAPA", d: "Dibujo plano de la Tierra o de una parte de ella", e: "🗺️" },
    { t: "SIMBOLOGÍA", d: "Explica qué significa cada símbolo de un mapa", e: "🔣" },
    { t: "TRICONTINENTAL", d: "Que tiene territorio en tres continentes", e: "🌐" },
    { t: "FRONTERA", d: "Línea que separa el territorio de dos países", e: "🚧" },
    { t: "REGIÓN", d: "Cada parte en que se divide el territorio de Chile", e: "🧩" },
    { t: "CAPITAL", d: "Ciudad principal de un país o de una región", e: "🏛️" },
    { t: "VALLE", d: "Terreno plano entre cerros, muchas veces con un río", e: "🏞️" },
    { t: "FIORDO", d: "Entrada angosta del mar entre montañas", e: "🌊" },
    { t: "ARCHIPIÉLAGO", d: "Grupo de islas cercanas entre sí", e: "🏝️" },
    { t: "OCÉANO", d: "Enorme masa de agua salada", e: "🐋" },
    { t: "PAISAJE", d: "Lo que vemos al mirar un lugar", e: "🖼️" },
    { t: "ALTIPLANO", d: "Terreno plano en lo alto de la cordillera, en el norte", e: "🦙" },
    { t: "DESIERTO", d: "Lugar muy seco donde casi nunca llueve", e: "🏜️" },
    { t: "GLACIAR", d: "Gran masa de hielo que baja muy lento por la montaña", e: "🧊" },
    { t: "VOLCÁN", d: "Montaña que puede lanzar lava y cenizas", e: "🌋" },
    { t: "PATAGONIA", d: "Territorio del extremo sur, con montañas, hielo y viento", e: "🏔️" }
  ],

  preguntas: [
    { p: "¿Por dónde sale el Sol cada mañana?", o: ["Por el este", "Por el oeste", "Por el norte", "Por el sur"], x: "El Sol aparece por el este y se esconde por el oeste." },
    { p: "¿Por dónde se esconde el Sol en la tarde?", o: ["Por el oeste", "Por el este", "Por el sur", "Por el norte"], x: "El atardecer ocurre por el oeste." },
    { p: "Si tu brazo derecho apunta al este y el izquierdo al oeste, ¿qué tienes al frente?", o: ["El norte", "El sur", "El este"], x: "Así quedas mirando al norte, y el sur queda a tu espalda." },
    { p: "¿Qué dibujo de un mapa muestra los puntos cardinales?", o: ["La rosa de los vientos", "El título", "La simbología"], x: "La rosa de los vientos indica el norte, sur, este y oeste." },
    { p: "¿Por qué decimos que Chile es tricontinental?", o: ["Porque tiene territorio en tres continentes", "Porque limita con tres países", "Porque tiene tres capitales"], x: "Chile tiene territorio en América, en Oceanía y en la Antártica." },
    { p: "¿En qué parte de América está Chile?", o: ["América del Sur", "América del Norte", "América Central"], x: "El territorio americano de Chile está en América del Sur." },
    { p: "Rapa Nui (Isla de Pascua) está en el océano Pacífico. ¿En qué continente está?", o: ["Oceanía", "Europa", "África", "Asia"], x: "Rapa Nui es parte del territorio chileno en Oceanía." },
    { p: "¿Qué país está al norte de Chile?", o: ["Perú", "Argentina", "Uruguay", "Brasil"], x: "Perú limita con Chile por el norte." },
    { p: "¿Qué país está al este de Chile?", o: ["Argentina", "Perú", "Ecuador", "Colombia"], x: "Argentina está al otro lado de la cordillera, al este." },
    { p: "¿Con cuál de estos países NO limita Chile?", o: ["Brasil", "Perú", "Bolivia", "Argentina"], x: "Chile limita con Perú, Bolivia y Argentina." },
    { p: "¿En cuántas regiones se divide Chile?", o: ["16", "10", "12", "20"], x: "Chile tiene dieciséis regiones, cada una con su capital." },
    { p: "¿Cuál es la capital de Chile?", o: ["Santiago", "Valparaíso", "Concepción", "Temuco"], x: "Santiago es la capital del país." },
    { p: "¿Cuáles son las tres zonas geográficas de Chile?", o: ["Norte, Centro y Sur", "Este, Oeste y Centro", "Mar, Valle y Cordillera"], x: "Según sus paisajes, Chile se divide en Zona Norte, Centro y Sur." },
    { p: "¿En qué zona está el desierto más seco del mundo?", o: ["Zona Norte", "Zona Centro", "Zona Sur"], x: "El desierto de Atacama está en la Zona Norte." },
    { p: "¿Por qué en la Zona Norte hay poca vegetación?", o: ["Porque llueve muy poco", "Porque hay demasiados ríos", "Porque siempre está nevando"], x: "Sin lluvia, a las plantas les cuesta crecer." },
    { p: "¿En qué zona vive la mayor parte de la población de Chile?", o: ["Zona Centro", "Zona Norte", "Zona Sur"], x: "La mayoría de las personas vive en la Zona Centro, por ejemplo en Santiago." },
    { p: "¿Cómo son los veranos en la Zona Centro?", o: ["Calurosos y secos", "Muy lluviosos", "Con nieve todos los días"], x: "En la Zona Centro el verano es caluroso y seco, y el invierno es más frío y lluvioso." },
    { p: "¿Qué zona tiene muchas lluvias, lagos, ríos y volcanes?", o: ["Zona Sur", "Zona Norte", "Zona Centro"], x: "En la Zona Sur llueve mucho y por eso hay abundante vegetación." },
    { p: "¿En qué zona encontramos fiordos y glaciares?", o: ["Zona Sur", "Zona Norte", "Zona Centro"], x: "Hacia el extremo sur hay fiordos, glaciares y la Patagonia." },
    { p: "¿Cómo se llaman las grandes estatuas de piedra de Rapa Nui?", o: ["Moái", "Rukas", "Pukaras"], x: "Los moái son parte del paisaje de Rapa Nui." }
  ],

  frases: [
    { f: "El Sol sale por el ___.", o: ["este", "oeste", "sur"] },
    { f: "La rosa de los ___ muestra los puntos cardinales.", o: ["vientos", "mares", "mapas"] },
    { f: "Chile se divide en dieciséis ___.", o: ["regiones", "países", "continentes"] },
    { f: "La capital de Chile es ___.", o: ["Santiago", "Arica", "Talca"] },
    { f: "Un ___ es un grupo de islas cercanas.", o: ["archipiélago", "valle", "fiordo"] },
    { f: "En la Zona Norte casi nunca ___.", o: ["llueve", "amanece", "hace calor"] },
    { f: "El Altiplano está en lo alto de la cordillera de los ___.", o: ["Andes", "Lagos", "Glaciares"] },
    { f: "En los valles de la Zona Centro se cultivan ___.", o: ["frutas y verduras", "glaciares", "volcanes"] },
    { f: "En la Zona Sur hay mucha vegetación porque llueve ___.", o: ["mucho", "poco", "nunca"] },
    { f: "Un paisaje con muchos edificios es un paisaje ___.", o: ["urbano", "rural", "natural"] }
  ]
});

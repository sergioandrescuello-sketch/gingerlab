/* 7° básico · Historia, Geografía y Ciencias Sociales · Unidad 4
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "7b-hi-u4",
  curso: "7b", asig: "hi", n: 4,
  titulo: "Civilizaciones de América",

  conceptos: [
    { t: "MAYAS", d: "Civilización de ciudades-Estado en la península de Yucatán y Centroamérica", e: "🌴" },
    { t: "AZTECAS", d: "Pueblo que fundó Tenochtitlan y dominó el centro de México", e: "🦅" },
    { t: "INCAS", d: "Civilización andina que formó el Tahuantinsuyo", e: "☀️" },
    { t: "MESOAMÉRICA", d: "Región cultural de México y Centroamérica donde vivieron mayas y aztecas", e: "🌎" },
    { t: "TENOCHTITLAN", d: "Capital azteca construida sobre un islote del lago Texcoco", e: "🏝️" },
    { t: "CUSCO", d: "Capital del Imperio inca", e: "🏔️" },
    { t: "TAHUANTINSUYO", d: "Nombre del Imperio inca, dividido en cuatro regiones", e: "🗺️" },
    { t: "CHINAMPA", d: "Isla artificial de cultivo construida en los lagos", e: "🌿" },
    { t: "ANDENES", d: "Terrazas de cultivo construidas en las laderas de los cerros", e: "⛰️" },
    { t: "AYLLU", d: "Comunidad de familias, base de la sociedad andina", e: "👨‍👩‍👧‍👦" },
    { t: "MITA", d: "Trabajo obligatorio por turnos para el Estado inca", e: "⛏️" },
    { t: "MINCA", d: "Trabajo colectivo en beneficio de toda la comunidad", e: "🤲" },
    { t: "TLATOANI", d: "Gobernante supremo de los aztecas", e: "🪶" },
    { t: "POCHTECA", d: "Comerciante azteca que viajaba largas distancias", e: "🎒" },
    { t: "TRIBUTO", d: "Pago en productos o trabajo que los pueblos dominados entregaban al poder", e: "📦" },
    { t: "PATRIMONIO", d: "Legado cultural que se transmite de una generación a otra", e: "🏺" },
    { t: "MESTIZAJE", d: "Mezcla de pueblos y culturas distintas", e: "🤝" },
    { t: "IDENTIDAD", d: "Rasgos propios que distinguen a una persona o a un pueblo", e: "🪪" },
    { t: "AFRODESCENDIENTE", d: "Persona descendiente de africanos traídos a América como esclavos", e: "🥁" },
    { t: "QUÍNOA", d: "Grano andino cultivado desde tiempos antiguos", e: "🌾" }
  ],

  preguntas: [
    { p: "¿Cómo se organizaban políticamente los mayas?", o: ["En ciudades-Estado independientes", "En un solo imperio con una capital", "En feudos entregados por un rey"], x: "Cada ciudad maya tenía su propio gobernante; a veces se aliaban y otras se enfrentaban." },
    { p: "¿Cuál era la capital de los aztecas?", o: ["Tenochtitlan", "Cusco", "Constantinopla"], x: "Tenochtitlan estaba en el centro de México, donde hoy está Ciudad de México." },
    { p: "¿Sobre qué se construyó Tenochtitlan?", o: ["Sobre un islote del lago Texcoco", "En la cima de los Andes", "En medio de un desierto"], x: "La ciudad se unía a tierra firme por calzadas y recibía agua por acueductos." },
    { p: "¿Qué eran las chinampas?", o: ["Islas artificiales para cultivar en los lagos", "Templos con forma de pirámide", "Caminos de piedra"], x: "Con barro y plantas acuáticas se formaban parcelas muy fértiles sobre el agua." },
    { p: "¿Cómo cultivaban los incas en las laderas de los cerros?", o: ["Construyendo andenes o terrazas", "Usando chinampas", "Quemando todo el bosque"], x: "Los andenes son escalones que evitan que la tierra se deslice y retienen el agua." },
    { p: "¿Cuál era la capital del Imperio inca?", o: ["Cusco", "Tenochtitlan", "Chichén Itzá"], x: "Desde el Cusco se gobernaba todo el Tahuantinsuyo." },
    { p: "¿Quién gobernaba el Imperio inca con poder absoluto?", o: ["El Sapa Inca", "El tlatoani", "El cónsul"], x: "El Sapa Inca era venerado y se le consideraba descendiente del dios Sol." },
    { p: "¿Cuál es la diferencia entre la mita y la minca?", o: ["La mita era trabajo para el Estado y la minca para la comunidad", "Las dos eran juegos de pelota", "La mita era maya y la minca, griega"], x: "La mita se cumplía por turnos para el Estado; la minca era trabajo colectivo comunitario." },
    { p: "¿Qué era el ayllu?", o: ["Una comunidad de familias, base de la sociedad andina", "Un templo azteca", "Un barco de comercio"], x: "El ayllu compartía tierras y trabajo, y tenía un antepasado común." },
    { p: "¿Para qué fue fundamental la red de caminos incas?", o: ["Para administrar y comunicar todo el Imperio", "Solo para carreras de caballos", "Para separar a los pueblos"], x: "Los caminos unían el Cusco con las cuatro regiones y permitían mover tropas, mensajes y productos." },
    { p: "¿Quiénes eran los pochtecas?", o: ["Comerciantes aztecas que viajaban lejos", "Sacerdotes mayas", "Soldados incas"], x: "Los pochtecas llevaban plumas, joyas, textiles y pieles entre regiones lejanas." },
    { p: "¿Qué entregaban los pueblos dominados a los aztecas?", o: ["Tributos en productos o trabajo", "Nada, eran libres de toda obligación", "Solo monedas de oro"], x: "El tributo sostenía a Tenochtitlan y mostraba el dominio azteca." },
    { p: "¿Qué grano andino sigue siendo parte del legado de estos pueblos?", o: ["La quínoa", "El trigo", "El arroz"], x: "La quínoa, el maíz y la papa son alimentos americanos que seguimos consumiendo." },
    { p: "¿Cuál es un ejemplo de patrimonio inmaterial?", o: ["Una lengua indígena o una fiesta tradicional", "Las ruinas de Machu Picchu", "Una pirámide maya"], x: "El patrimonio inmaterial no se puede tocar: lenguas, técnicas, comidas, fiestas y oficios." },
    { p: "¿Cuál es un ejemplo de patrimonio material?", o: ["Machu Picchu", "La lengua quechua", "Una receta de cocina tradicional"], x: "El patrimonio material está formado por construcciones, objetos y obras concretas." },
    { p: "¿Qué proceso comenzó con la llegada de los conquistadores europeos en el siglo XV?", o: ["El mestizaje entre pueblos y culturas", "La revolución neolítica", "El feudalismo"], x: "De la mezcla de pueblos originarios, europeos y africanos nació la cultura latinoamericana." },
    { p: "¿En qué año la ley chilena reconoció al pueblo tribal afrodescendiente?", o: ["2019", "1810", "1492"], x: "La Ley 21.151 de 2019 reconoció su identidad, cultura e historia." },
    { p: "¿En qué ciudad nació la organización Oro Negro, que luchó por ese reconocimiento?", o: ["Arica", "Punta Arenas", "Valdivia"], x: "Oro Negro es una organización ariqueña; en Arica hay una importante comunidad afrodescendiente." },
    { p: "¿Qué actividad es una de las más representativas del legado de muchos pueblos originarios?", o: ["La textilería", "La fabricación de autos", "La minería de carbón"], x: "Tejer es una tradición que transmite técnicas, diseños y significados ancestrales." },
    { p: "¿Qué une a mayas y aztecas en una misma región cultural?", o: ["Ambos vivieron en Mesoamérica", "Ambos vivieron en los Andes", "Ambos vivieron en Europa"], x: "Mayas y aztecas son de Mesoamérica; los incas, de los Andes." }
  ],

  frases: [
    { f: "Los aztecas cultivaban en islas artificiales llamadas ___.", o: ["chinampas", "andenes", "feudos"] },
    { f: "La capital del Imperio inca era ___.", o: ["Cusco", "Tenochtitlan", "Roma"] },
    { f: "Los incas cultivaban las laderas con terrazas llamadas ___.", o: ["andenes", "chinampas", "burgos"] },
    { f: "El trabajo por turnos para el Estado inca se llamaba ___.", o: ["mita", "minca", "vasallaje"] },
    { f: "El gobernante supremo de los aztecas era el ___.", o: ["tlatoani", "Sapa Inca", "faraón"] },
    { f: "Los comerciantes aztecas se llamaban ___.", o: ["pochtecas", "patricios", "metecos"] },
    { f: "Una lengua o una fiesta tradicional son patrimonio ___.", o: ["inmaterial", "material", "natural"] },
    { f: "El pueblo afrodescendiente chileno fue reconocido por ley en el año ___.", o: ["2019", "1810", "1492"] },
    { f: "La mezcla de pueblos y culturas se llama ___.", o: ["mestizaje", "feudalismo", "trashumancia"] },
    { f: "La comunidad básica de la sociedad andina era el ___.", o: ["ayllu", "burgo", "gremio"] }
  ]
});

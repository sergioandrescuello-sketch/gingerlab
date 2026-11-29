/* 4° básico · Historia, Geografía y Ciencias Sociales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "4b-hi-u2",
  curso: "4b", asig: "hi", n: 2,
  titulo: "Las grandes civilizaciones americanas: mayas, aztecas e incas",

  conceptos: [
    { t: "CIVILIZACIÓN", d: "Sociedad con organización política, económica y cultural compleja", e: "🏛️" },
    { t: "MESOAMÉRICA", d: "Zona entre el sur de México y América Central, donde vivieron mayas y aztecas", e: "🗺️" },
    { t: "TIKAL", d: "Gran ciudad maya construida en medio de la selva", e: "🛕" },
    { t: "TENOCHTITLAN", d: "Capital azteca construida sobre un lago", e: "🏝️" },
    { t: "CUSCO", d: "Ciudad capital del Imperio inca", e: "🏔️" },
    { t: "IMPERIO", d: "Estado poderoso que domina a otros pueblos y sus territorios", e: "👑" },
    { t: "TLATOANI", d: "Gobernante azteca; su nombre significa «el que habla»", e: "🦅" },
    { t: "TRIBUTO", d: "Bienes que los pueblos conquistados debían pagar", e: "🎁" },
    { t: "CHINAMPAS", d: "Islas artificiales donde los aztecas cultivaban", e: "🌱" },
    { t: "ANDENES", d: "Terrazas de cultivo incas en las laderas de los cerros", e: "🪜" },
    { t: "MAÍZ", d: "Cultivo más importante de mayas y aztecas", e: "🌽" },
    { t: "CACAO", d: "Semillas que se usaban como moneda en Mesoamérica", e: "🫘" },
    { t: "GLIFOS", d: "Signos de la escritura de mayas y aztecas", e: "🔣" },
    { t: "CÓDICE", d: "Libro pintado a mano por los pueblos mesoamericanos", e: "📜" },
    { t: "QUIPU", d: "Cuerdas con nudos que los incas usaban para llevar cuentas", e: "🪢" },
    { t: "CHASQUI", d: "Mensajero inca que corría por los caminos llevando noticias", e: "🏃" },
    { t: "AYLLU", d: "Comunidad inca de familias con un antepasado común", e: "👨‍👩‍👧‍👦" },
    { t: "LLAMA", d: "Animal que los incas usaban para cargar productos y obtener lana", e: "🦙" },
    { t: "INTI", d: "Dios Sol de los incas", e: "☀️" },
    { t: "POLITEÍSMO", d: "Creencia en muchos dioses, como la de mayas, aztecas e incas", e: "✨" }
  ],

  preguntas: [
    { p: "¿Dónde se desarrollaron mayas y aztecas?", o: ["En Mesoamérica", "En los Andes Centrales", "En la Patagonia"], x: "Mesoamérica va desde el sur de México hasta América Central." },
    { p: "¿Dónde se desarrolló la civilización inca?", o: ["En los Andes Centrales", "En Mesoamérica", "En el Caribe"], x: "Su territorio abarcó Perú, Ecuador, Bolivia y partes de Colombia, Argentina y Chile." },
    { p: "¿Cuál de las tres civilizaciones tuvo la historia más larga?", o: ["La maya", "La azteca", "La inca"], x: "La historia maya abarca miles de años; aztecas e incas lograron mucho en pocos siglos." },
    { p: "¿Cómo se organizaban políticamente los mayas?", o: ["En ciudades-Estado independientes", "En un solo imperio", "En una república con elecciones"], x: "Cada ciudad tenía su propio gobernante, el Halach Uinic." },
    { p: "¿En qué año se fundó Tenochtitlan, según la línea de tiempo azteca?", o: ["1325", "1521", "1810"], x: "En 1521 la ciudad fue conquistada por los españoles." },
    { p: "¿Cómo obtenían los aztecas sus riquezas?", o: ["Cobrando tributos a los pueblos conquistados", "Vendiendo petróleo", "Con turismo"], x: "Joyas, algodón, plumas y otros bienes llegaban a Tenochtitlan." },
    { p: "¿Por qué los aztecas crearon chinampas?", o: ["Porque su ciudad estaba en un lago y faltaba tierra para cultivar", "Para jugar a la pelota", "Para guardar a sus dioses"], x: "Eran islas rectangulares rellenas con tierra y barro fértil del fondo del lago." },
    { p: "¿Qué técnica usaban los mayas para cultivar en la selva?", o: ["La tala y roza", "Los invernaderos", "El riego por goteo"], x: "Cortaban y quemaban la vegetación, y las cenizas servían de abono." },
    { p: "¿Qué número usaron los mayas antes que otros pueblos de la región?", o: ["El cero", "El mil", "El número pi"], x: "Gracias al cero pudieron hacer cálculos muy complejos." },
    { p: "En la numeración maya, ¿cuánto vale una raya?", o: ["5", "1", "20"], x: "El punto vale 1, la raya vale 5 y la caracola vale 0." },
    { p: "¿De cuánto en cuánto contaban mayas y aztecas?", o: ["De 20 en 20", "De 10 en 10", "De 2 en 2"], x: "Su sistema era vigesimal. Los incas, en cambio, contaban de 10 en 10." },
    { p: "¿Qué tenían en común las religiones maya, azteca e inca?", o: ["Creían en muchos dioses ligados a la naturaleza", "Creían en un solo dios", "No tenían ritos"], x: "Hacían ofrendas, bailes y ceremonias para pedir ayuda a sus dioses." },
    { p: "¿Quién era Tláloc para los aztecas?", o: ["El dios de la lluvia", "El dios de la guerra", "Un emperador inca"], x: "Huitzilopochtli era el dios de la guerra y del sol." },
    { p: "¿Cómo se llamaba el Imperio inca?", o: ["Tahuantinsuyo", "Tenochtitlan", "Mesoamérica"], x: "Significa «las cuatro regiones unidas»." },
    { p: "¿Qué era el Qhapaq Ñan?", o: ["La gran red de caminos incas", "Un templo maya", "Un dios azteca"], x: "Tenía puentes colgantes y tambos para descansar; por ahí corrían los chasquis." },
    { p: "¿Quién era el Sapa Inca?", o: ["El gobernante supremo, considerado hijo del Sol", "Un campesino", "Un comerciante azteca"], x: "Tenía poder absoluto y vivía en el Cusco." },
    { p: "¿Para qué servían los quipus?", o: ["Para registrar cantidades con nudos", "Para tocar música", "Para pescar"], x: "Los colores mostraban qué se contaba y los nudos, cuánto." },
    { p: "¿Qué hacían los incas en los andenes?", o: ["Cultivar en las laderas de los cerros", "Guardar armas", "Jugar a la pelota"], x: "Eran terrazas con muros de piedra y canales de riego." },
    { p: "¿Qué significa que los incas controlaran distintos pisos ecológicos?", o: ["Que cultivaban en costa, sierra, puna y selva para tener productos variados", "Que vivían en edificios altos", "Que solo cultivaban papas"], x: "Cada altura y clima daba productos distintos, como papa, maíz o algodón." },
    { p: "¿Qué fiesta inca celebraba al Sol en el Cusco?", o: ["El Inti Raymi", "El Día de los Muertos", "La Navidad"], x: "Marcaba el fin y el inicio del ciclo agrícola." }
  ],

  frases: [
    { f: "Los mayas construyeron grandes ciudades en medio de la ___.", o: ["selva", "nieve", "pampa"] },
    { f: "La capital azteca, Tenochtitlan, se construyó sobre un ___.", o: ["lago", "volcán", "desierto"] },
    { f: "El gobernante azteca se llamaba ___.", o: ["Tlatoani", "Sapa Inca", "Halach Uinic"] },
    { f: "Los mesoamericanos usaban semillas de ___ como moneda.", o: ["cacao", "trigo", "uva"] },
    { f: "Los mayas y aztecas escribían con signos llamados ___.", o: ["glifos", "quipus", "números"] },
    { f: "La capital del Imperio inca era ___.", o: ["Cusco", "Tikal", "Lima"] },
    { f: "Los ___ eran mensajeros incas que recorrían los caminos.", o: ["chasquis", "pochtecas", "yanaconas"] },
    { f: "Los incas usaban la ___ para cargar productos por los Andes.", o: ["llama", "vaca", "mula"] },
    { f: "El ___ era una comunidad inca de familias emparentadas.", o: ["ayllu", "tambo", "suyo"] },
    { f: "Los incas cultivaban en terrazas llamadas ___.", o: ["andenes", "chinampas", "milpas"] }
  ]
});

/* 2° básico · Historia, Geografía y Ciencias Sociales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "2b-hi-u2",
  curso: "2b", asig: "hi", n: 2,
  titulo: "Los pueblos originarios en Chile",

  conceptos: [
    { t: "ANCESTROS", d: "Antepasados que vivieron hace mucho tiempo", e: "👵" },
    { t: "NÓMADA", d: "Pueblo que se traslada de un lugar a otro buscando alimento", e: "🚶" },
    { t: "SEDENTARIO", d: "Pueblo que se queda a vivir en un mismo lugar", e: "🏠" },
    { t: "AYMARA", d: "Pueblo del altiplano que cultiva en terrazas", e: "🦙" },
    { t: "CHANGO", d: "Pueblo pescador de la costa norte, con balsas de cuero de lobo marino", e: "🦭" },
    { t: "LICKANANTAY", d: "Pueblo de Atacama que viajaba en caravanas de llamas", e: "🐪" },
    { t: "DIAGUITA", d: "Pueblo del norte famoso por sus vasijas pintadas", e: "🎨" },
    { t: "MAPUCHE", d: "Pueblo que habla mapuzugun", e: "🗣️" },
    { t: "RUKA", d: "Vivienda mapuche hecha de madera y plantas", e: "🛖" },
    { t: "PIÑÓN", d: "Fruto de la araucaria que recolectan los pewenche", e: "🌰" },
    { t: "CHONO", d: "Pueblo que navegaba por el archipiélago en canoas llamadas dalcas", e: "🛶" },
    { t: "KAWÉSQAR", d: "Pueblo navegante de los canales y fiordos del sur", e: "🚣" },
    { t: "YAGÁN", d: "Pueblo navegante del extremo sur, experto en cestería", e: "🧺" },
    { t: "SELK'NAM", d: "Pueblo de caminantes y cazadores del extremo sur", e: "🏹" },
    { t: "MOÁI", d: "Estatuas de piedra de Rapa Nui que recuerdan a los antepasados", e: "🗿" },
    { t: "AGRICULTURA", d: "Cultivar la tierra para obtener alimentos", e: "🌽" },
    { t: "GANADERÍA", d: "Criar animales como llamas, alpacas o cabras", e: "🐑" },
    { t: "ALFARERÍA", d: "Arte de hacer vasijas de greda o cerámica", e: "🏺" },
    { t: "RELATO", d: "Historia que se cuenta de generación en generación", e: "📜" },
    { t: "WIPHALA", d: "Bandera de cuadritos de colores de los pueblos andinos", e: "🏳️‍🌈" }
  ],

  preguntas: [
    { p: "¿Quiénes son los pueblos originarios?", o: ["Los primeros habitantes de un territorio", "Personas que llegaron hace poco", "Los españoles que llegaron en barco"], x: "Sus antepasados fueron los primeros en vivir en lo que hoy es Chile." },
    { p: "¿Cómo vivía un pueblo nómada?", o: ["Se trasladaba buscando alimento", "Vivía siempre en la misma casa", "Compraba comida en la feria"], x: "Los nómadas cazaban, pescaban y recolectaban, moviéndose de un lugar a otro." },
    { p: "¿Qué ayudó a algunos pueblos a quedarse en un solo lugar?", o: ["La agricultura y la ganadería", "La caza de lobos marinos", "Los viajes en canoa"], x: "Al cultivar y criar animales, podían tener alimento sin trasladarse." },
    { p: "¿Cómo eran las viviendas de los pueblos nómadas?", o: ["Livianas y fáciles de trasladar", "De piedra y muy pesadas", "Edificios de muchos pisos"], x: "Como se movían seguido, necesitaban casas fáciles de armar y llevar." },
    { p: "¿Qué construyó el pueblo Aymara para cultivar en los cerros?", o: ["Terrazas de cultivo", "Puentes colgantes", "Balsas de cuero"], x: "Las terrazas aprovechan el agua que baja de las cumbres, y aún se usan." },
    { p: "¿Con la lana de qué animales tejen los aymara?", o: ["Llamas y alpacas", "Lobos marinos", "Guanacos y pumas"], x: "Desde el pasado crían llamas y alpacas y tejen con su lana." },
    { p: "¿A qué se dedicaba el pueblo Chango?", o: ["A pescar y recolectar mariscos", "A cultivar papas en el altiplano", "A hacer moái"], x: "Los changos vivían en la costa y se alimentaban del mar." },
    { p: "¿Cómo transportaba sus productos el pueblo Lickanantay?", o: ["En caravanas de llamas", "En barcos de vela", "En trenes"], x: "Viajaban desde la cordillera hasta la costa para intercambiar productos." },
    { p: "¿Por qué es conocido el pueblo Diaguita?", o: ["Por su alfarería", "Por sus canoas de corteza", "Por sus estatuas de piedra"], x: "Las vasijas diaguitas de cerámica y greda son muy famosas." },
    { p: "¿Qué idioma habla el pueblo Mapuche?", o: ["Mapuzugun", "Aymara", "Rapa Nui"], x: "Todos los grupos mapuche comparten el mapuzugun." },
    { p: "¿Cómo se llama la vivienda tradicional mapuche?", o: ["Ruka", "Iglú", "Pukara"], x: "La ruka se construye con madera y materiales vegetales." },
    { p: "¿Qué fruto recolectan los pewenche desde hace mucho tiempo?", o: ["El piñón de la araucaria", "La quínoa", "El maíz"], x: "El piñón es el fruto del pewén, que también se llama araucaria." },
    { p: "¿Cómo se trasladaban los pueblos Chono, Kawésqar y Yagán?", o: ["Navegando en canoas", "En caravanas de llamas", "A caballo"], x: "Eran pueblos navegantes de los canales e islas del sur." },
    { p: "¿Para qué llevaban fuego en sus canoas los pueblos del sur?", o: ["Para abrigarse del frío", "Para derretir el mar", "Para hacer vasijas"], x: "En el sur hace mucho frío, y el fuego los mantenía calientes." },
    { p: "¿Con qué se vestían los pueblos del extremo sur para protegerse del frío?", o: ["Con pieles de animales", "Con ropa de algodón", "Con plumas de colores"], x: "Usaban pieles de lobo marino, nutria o guanaco." },
    { p: "¿Qué pueblo del extremo sur era de caminantes y hábiles cazadores?", o: ["Selk'nam", "Chango", "Diaguita"], x: "Los selk'nam recorrían a pie su territorio cazando." },
    { p: "¿Qué representan los moái de Rapa Nui?", o: ["El espíritu de los antepasados", "A los reyes de España", "A los peces del mar"], x: "El pueblo Rapa Nui construyó los moái para recordar a sus antepasados." },
    { p: "¿En qué mes celebran el Año Nuevo muchos pueblos originarios?", o: ["Junio", "Enero", "Septiembre", "Diciembre"], x: "Lo celebran en junio, cuando empieza el invierno." },
    { p: "¿Qué es la wiphala?", o: ["La bandera de los pueblos andinos", "Una canoa yagán", "Una comida mapuche"], x: "Tiene cuadritos de siete colores que representan a los pueblos andinos." },
    { p: "¿Qué significa la idea de «Madre Tierra»?", o: ["Que la naturaleza está viva y hay que cuidarla", "Que la tierra solo sirve para construir", "Que no hay que salir de casa"], x: "Los pueblos originarios nos enseñan a respetar la naturaleza." }
  ],

  frases: [
    { f: "Los pueblos ___ se trasladaban buscando alimento.", o: ["nómadas", "sedentarios", "españoles"] },
    { f: "Los pueblos ___ se quedaban a vivir en un mismo lugar.", o: ["sedentarios", "nómadas", "navegantes"] },
    { f: "El pueblo Aymara vive en el ___.", o: ["altiplano", "mar", "hielo"] },
    { f: "Los diaguitas hacían vasijas de ___.", o: ["greda", "hielo", "papel"] },
    { f: "El pueblo Mapuche habla ___.", o: ["mapuzugun", "inglés", "creole"] },
    { f: "Los lickanantay viajaban en caravanas de ___.", o: ["llamas", "perros", "camiones"] },
    { f: "Los yaganes hacían cestos para recolectar ___.", o: ["mariscos", "piñones", "maíz"] },
    { f: "Las grandes estatuas de Rapa Nui se llaman ___.", o: ["moái", "rukas", "terrazas"] },
    { f: "Los relatos se cuentan de generación en ___.", o: ["generación", "ciudad", "semana"] },
    { f: "Los pueblos originarios nos enseñan a ___ la naturaleza.", o: ["respetar", "ensuciar", "olvidar"] }
  ]
});

/* 5° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "5b-cn-u3",
  curso: "5b", asig: "cn", n: 3,
  titulo: "¿Cómo prevenir enfermedades?",

  conceptos: [
    { t: "TABACO", d: "Planta cuyas hojas secas van dentro del cigarrillo", e: "🍂" },
    { t: "NICOTINA", d: "Sustancia del tabaco que causa adicción", e: "⛓️" },
    { t: "ALQUITRÁN", d: "Sustancia oscura y pegajosa del humo que ensucia los pulmones", e: "⚫" },
    { t: "TABAQUISMO", d: "Adicción a los productos con tabaco", e: "🚭" },
    { t: "FUMADOR PASIVO", d: "Persona que respira el humo que otros fuman", e: "😷" },
    { t: "VAPEADOR", d: "Cigarrillo electrónico que también daña los pulmones", e: "💨" },
    { t: "COLILLA", d: "Resto del cigarrillo que contamina playas y calles", e: "🚬" },
    { t: "MICROBIO", d: "Ser vivo tan pequeño que solo se ve con microscopio", e: "🔬" },
    { t: "BACTERIA", d: "Microorganismo de una célula; algunas ayudan y otras enferman", e: "🦠" },
    { t: "HONGO", d: "Ser vivo como el moho o la levadura, que se reproduce por esporas", e: "🍄" },
    { t: "PROTOZOO", d: "Microorganismo de una célula que vive en ambientes con agua", e: "💧" },
    { t: "VIRUS", d: "Partícula que solo se multiplica dentro de una célula", e: "🧫" },
    { t: "LEVADURA", d: "Hongo unicelular que se usa para hacer pan", e: "🍞" },
    { t: "MICROBIOTA", d: "Microbios buenos que viven en tu intestino y tu piel", e: "🛡️" },
    { t: "ANTIBIÓTICO", d: "Medicamento que combate a las bacterias", e: "💊" },
    { t: "PATÓGENO", d: "Microbio o virus que causa una enfermedad", e: "👾" },
    { t: "CONTAGIO", d: "Paso de un microbio de una persona enferma a una sana", e: "🤧" },
    { t: "VINCHUCA", d: "Insecto que puede transmitir la enfermedad de Chagas", e: "🪲" },
    { t: "HIGIENE", d: "Hábitos de limpieza que protegen la salud", e: "🧼" }
  ],

  preguntas: [
    { p: "¿Qué sustancia del cigarrillo provoca la adicción?", o: ["La nicotina", "El agua", "El oxígeno", "La vitamina C"], x: "La nicotina es muy adictiva; por eso cuesta tanto dejar de fumar." },
    { p: "¿Qué es un fumador pasivo?", o: ["Alguien que respira el humo que fuman otras personas", "Alguien que fuma poco", "Alguien que ya dejó de fumar", "Alguien que vende cigarrillos"], x: "El humo del tabaco también enferma a quienes están cerca, como niños y niñas en casa." },
    { p: "¿Qué órganos daña especialmente el humo del cigarrillo?", o: ["Los pulmones y el corazón", "Las uñas", "El cabello", "Los dientes de leche solamente"], x: "Fumar aumenta el riesgo de enfermedades respiratorias, cardíacas y de cáncer." },
    { p: "Un experimento hace pasar humo de cigarrillo por un algodón blanco. ¿Qué se observa?", o: ["El algodón queda oscuro y manchado", "El algodón queda más blanco", "El algodón se moja con agua limpia", "No cambia nada"], x: "El humo deja alquitrán y otras sustancias, igual que en los pulmones." },
    { p: "¿Son inofensivos los vapeadores?", o: ["No, también dañan los pulmones", "Sí, son totalmente sanos", "Sí, porque solo es vapor de agua", "Sí, si los usa un deportista"], x: "Producen irritación, tos e inflamación, y pueden causar daños a largo plazo." },
    { p: "¿Cómo daña el tabaco al medioambiente?", o: ["Su cultivo tala árboles y gasta mucha agua, y las colillas contaminan", "Limpia el aire", "Ayuda a que crezcan los bosques", "No tiene efectos"], x: "Además, los filtros de las colillas son de un plástico que tarda años en degradarse." },
    { p: "¿Cuál de estos es un factor protector contra el consumo de tabaco?", o: ["Practicar deporte y conocer sus riesgos", "Tener amigos que fuman", "Ver publicidad de cigarrillos", "Probar por curiosidad"], x: "Los factores protectores disminuyen la probabilidad de empezar a fumar." },
    { p: "¿Qué prohíbe la Ley del Tabaco en Chile desde 2013?", o: ["Fumar en espacios cerrados de acceso público", "Respirar en la calle", "Vender frutas", "Hacer deporte"], x: "También prohíbe la publicidad del tabaco y exige advertencias en los envases." },
    { p: "¿Quién observó por primera vez microorganismos con lentes que él mismo fabricó?", o: ["Anton van Leeuwenhoek", "Isaac Newton", "Charles Darwin", "Thomas Edison"], x: "En el siglo XVII los llamó «animálculos» al verlos en gotas de agua." },
    { p: "¿Qué tienen de especial los virus?", o: ["Solo pueden multiplicarse dentro de una célula", "Son plantas pequeñas", "Se ven a simple vista", "Fabrican su propio alimento"], x: "No tienen estructura celular, por eso se describen como partículas y no como organismos." },
    { p: "¿Cuál de estos usos de microorganismos es beneficioso?", o: ["Hacer pan, yogur y queso", "Contagiar el resfrío", "Echar a perder la comida", "Causar la tiña"], x: "Las levaduras hacen crecer la masa del pan y ciertas bacterias transforman la leche en yogur." },
    { p: "¿Qué hacen las bacterias de la microbiota intestinal?", o: ["Ayudan a digerir y nos protegen de microbios dañinos", "Siempre nos enferman", "Nos quitan el hambre", "Producen electricidad"], x: "También fabrican vitamina K y ayudan a absorber minerales como el calcio y el hierro." },
    { p: "¿Qué descubrió Alexander Fleming en 1928?", o: ["La penicilina, el primer antibiótico", "La vacuna contra la gripe", "El microscopio", "La electricidad"], x: "Notó que un moho impedía crecer a las bacterias en sus placas de cultivo." },
    { p: "¿Para qué sirven los antibióticos?", o: ["Para combatir infecciones causadas por bacterias", "Para curar cualquier virus, como el resfrío", "Para quitar el sueño", "Para hacer crecer el pelo"], x: "No sirven contra los virus, y usarlos mal hace que las bacterias se vuelvan resistentes." },
    { p: "¿Qué enfermedad es causada por un virus?", o: ["La influenza", "La tuberculosis", "El pie de atleta", "La tiña"], x: "La tuberculosis la causa una bacteria; el pie de atleta y la tiña, hongos." },
    { p: "¿Cómo se transmite la enfermedad de Chagas?", o: ["Por la vinchuca, un insecto", "Por darse la mano", "Por comer verduras lavadas", "Por tomar sol"], x: "Los animales que transmiten patógenos se llaman vectores." },
    { p: "¿Cuál es la mejor forma de cubrirse al estornudar?", o: ["Con la parte interior del codo", "Con la mano abierta", "No hace falta cubrirse", "Mirando hacia otra persona"], x: "Así se frenan las gotitas que llevan microbios, sin ensuciar las manos." },
    { p: "¿Cuándo es muy importante lavarse las manos con agua y jabón?", o: ["Antes de comer y después de ir al baño", "Solo una vez a la semana", "Solo cuando se ven sucias", "Nunca, el agua basta"], x: "El jabón elimina gran parte de los microbios que causan infecciones." },
    { p: "¿Por qué conviene ventilar las salas y piezas?", o: ["El aire circula y disminuyen los microbios en el ambiente", "Para que haga más calor", "Para que entren más insectos", "No sirve para nada"], x: "Abrir ventanas y puertas ayuda a prevenir contagios respiratorios." }
  ],

  frases: [
    { f: "La ___ es la sustancia adictiva del tabaco.", o: ["nicotina", "vitamina", "saliva"] },
    { f: "Quien respira el humo de otros es un fumador ___.", o: ["pasivo", "activo", "feliz"] },
    { f: "Los microbios solo se ven con un ___.", o: ["microscopio", "telescopio", "periscopio"] },
    { f: "Para hacer pan se usa un hongo llamado ___.", o: ["levadura", "moho", "vinchuca"] },
    { f: "Los ___ solo se multiplican dentro de una célula.", o: ["virus", "hongos", "protozoos"] },
    { f: "Los antibióticos combaten a las ___.", o: ["bacterias", "vitaminas", "virus"] },
    { f: "Un microbio que causa enfermedades se llama ___.", o: ["patógeno", "nutriente", "tejido"] },
    { f: "Fleming descubrió la ___.", o: ["penicilina", "nicotina", "insulina"] },
    { f: "Lavarse las manos con ___ elimina microbios.", o: ["jabón", "tierra", "aceite"] },
    { f: "La enfermedad de Chagas la transmite la ___.", o: ["vinchuca", "abeja", "hormiga"] }
  ]
});

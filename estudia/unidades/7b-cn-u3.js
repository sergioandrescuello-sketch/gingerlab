/* 7° básico · Ciencias Naturales · Unidad 3
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   Formato:
   conceptos: { t: palabra, d: pista o definición, e: emoji }
   preguntas: { p: pregunta, o: [opciones; LA PRIMERA ES LA CORRECTA], x: explicación }
   frases:    { f: frase con ___ donde va la palabra, o: [opciones; LA PRIMERA ES LA CORRECTA] } */
EJ.unidad({
  id: "7b-cn-u3",
  curso: "7b", asig: "cn", n: 3,
  titulo: "¿Cómo se defiende nuestro cuerpo?",

  conceptos: [
    { t: "BACTERIA", d: "Microorganismo de una sola célula, sin núcleo definido", e: "🦠" },
    { t: "VIRUS", d: "Partícula sin células que solo se multiplica dentro de una célula", e: "🧬" },
    { t: "HONGO", d: "Ser vivo que puede ser unicelular, como la levadura, o pluricelular", e: "🍄" },
    { t: "LEVADURA", d: "Hongo de una célula que se usa para hacer pan", e: "🍞" },
    { t: "PROCARIONTE", d: "Célula sin núcleo, como la de las bacterias", e: "⚪" },
    { t: "EUCARIONTE", d: "Célula con núcleo, como la de los hongos y la nuestra", e: "🔵" },
    { t: "CÁPSIDE", d: "Cubierta de proteínas que protege el material genético de un virus", e: "🛡️" },
    { t: "PATÓGENO", d: "Microorganismo o virus que puede causar una enfermedad", e: "☣️" },
    { t: "MICROSCOPIO", d: "Instrumento que permitió ver por primera vez los microorganismos", e: "🔬" },
    { t: "MICROBIOTA", d: "Conjunto de microorganismos que viven en nuestro cuerpo y nos ayudan", e: "🫃" },
    { t: "YOGUR", d: "Alimento fermentado gracias a bacterias beneficiosas", e: "🥛" },
    { t: "PIEL", d: "Barrera primaria que cubre el cuerpo e impide la entrada de patógenos", e: "✋" },
    { t: "MUCOSA", d: "Capa húmeda que atrapa microbios en la nariz y la boca", e: "👃" },
    { t: "FAGOCITOSIS", d: "Proceso en que una célula defensiva rodea y destruye un patógeno", e: "😋" },
    { t: "LEUCOCITO", d: "Otro nombre para los glóbulos blancos, las células de defensa", e: "🩸" },
    { t: "LINFOCITO", d: "Glóbulo blanco de la respuesta específica", e: "🎯" },
    { t: "ANTICUERPO", d: "Proteína que reconoce y marca a un patógeno específico", e: "🔑" },
    { t: "ANTÍGENO", d: "Molécula de un patógeno que el sistema inmune reconoce", e: "🧷" },
    { t: "VACUNA", d: "Prepara al cuerpo para reconocer un patógeno sin enfermarse", e: "💉" },
    { t: "ANTIBIÓTICO", d: "Medicamento que combate bacterias, pero no virus", e: "💊" }
  ],

  preguntas: [
    { p: "¿Qué tienen en común bacterias, hongos y protozoos?", o: ["Son seres vivos formados por células", "Todos son virus", "Ninguno tiene material genético", "Todos son plantas"], x: "Son microorganismos con células; los virus, en cambio, no tienen células." },
    { p: "¿Qué tipo de célula tienen las bacterias?", o: ["Procarionte, sin núcleo definido", "Eucarionte, con núcleo", "No tienen células", "Células vegetales"], x: "Las bacterias son células procariontes; los hongos son eucariontes." },
    { p: "¿Por qué se dice que los virus no son células?", o: ["Porque no tienen estructura celular ni metabolismo propio", "Porque son muy grandes", "Porque tienen núcleo", "Porque hacen fotosíntesis"], x: "Los virus solo tienen material genético protegido por una cápside." },
    { p: "¿Qué necesita un virus para multiplicarse?", o: ["Entrar en una célula hospedera", "Luz del sol", "Agua salada", "Nada, se multiplica solo"], x: "El virus usa la maquinaria de la célula para fabricar copias de sí mismo." },
    { p: "¿Quién observó por primera vez microorganismos con un microscopio fabricado por él?", o: ["Anton van Leeuwenhoek", "Isaac Newton", "Alfred Wegener", "Robert Boyle"], x: "Leeuwenhoek era un comerciante de telas que fabricaba sus propias lentes." },
    { p: "¿Cuál es un uso beneficioso de los microorganismos?", o: ["Fabricar pan, queso y yogur", "Producir sismos", "Fabricar plástico del petróleo", "Derretir glaciares"], x: "Levaduras y bacterias fermentan alimentos." },
    { p: "¿Qué papel cumplen muchos hongos y bacterias en la naturaleza?", o: ["Descomponen la materia orgánica y enriquecen el suelo", "Producen la luz del sol", "Forman las rocas", "Mueven las placas"], x: "Son descomponedores y reciclan nutrientes." },
    { p: "¿Para qué sirven los antibióticos?", o: ["Para tratar infecciones causadas por bacterias", "Para curar resfríos causados por virus", "Para bajar de peso", "Para reemplazar vacunas"], x: "Los antibióticos no sirven contra los virus." },
    { p: "¿Qué puede pasar si se usan mal los antibióticos?", o: ["Las bacterias se vuelven resistentes", "Las bacterias se vuelven virus", "El cuerpo deja de tener células", "Nada"], x: "Por eso deben usarse solo con receta y completar el tratamiento." },
    { p: "¿Cuál es una barrera primaria de defensa?", o: ["La piel", "Los anticuerpos", "Los linfocitos B", "Las vacunas"], x: "La piel, las mucosas y algunas secreciones impiden que los patógenos entren." },
    { p: "¿Qué hacen las lágrimas y la saliva contra los microbios?", o: ["Tienen sustancias que ayudan a destruirlos", "Los alimentan", "Los hacen más fuertes", "No hacen nada"], x: "Son secreciones químicas de las barreras primarias." },
    { p: "Si un patógeno atraviesa la piel, ¿qué barrera actúa después?", o: ["La barrera secundaria, con glóbulos blancos", "Ninguna", "La barrera de los huesos", "La barrera terciaria primero"], x: "Glóbulos blancos como los macrófagos lo atacan de forma inespecífica." },
    { p: "¿Qué es la fagocitosis?", o: ["Cuando una célula de defensa engulle y destruye al patógeno", "Cuando un virus entra a una célula", "Cuando sube la temperatura", "Cuando se fabrica una vacuna"], x: "Macrófagos y neutrófilos rodean al microbio y lo digieren." },
    { p: "¿Qué caracteriza a la barrera terciaria o respuesta específica?", o: ["Reconoce a un patógeno en particular", "Actúa igual contra todo", "Es la piel", "Solo existe en las plantas"], x: "Los linfocitos reconocen antígenos específicos de cada patógeno." },
    { p: "¿Qué células producen los anticuerpos?", o: ["Los linfocitos B", "Los glóbulos rojos", "Las neuronas", "Las células de la piel"], x: "Los linfocitos B activados fabrican anticuerpos para un antígeno específico." },
    { p: "¿Qué es la memoria inmunológica?", o: ["La capacidad de reconocer rápido un patógeno que ya nos atacó", "Recordar las tablas", "Olvidar una enfermedad", "La memoria del cerebro"], x: "Gracias a ella, la segunda vez el cuerpo responde más rápido." },
    { p: "¿Cómo actúa una vacuna?", o: ["Enseña al sistema inmune a reconocer un patógeno sin enfermarnos", "Mata todas las bacterias del cuerpo", "Reemplaza a la piel", "Funciona como un antibiótico"], x: "La vacuna genera memoria inmunológica." },
    { p: "¿Quién desarrolló vacunas como la de la rabia y estudió los microbios?", o: ["Louis Pasteur", "Robert Hooke", "Jacques Charles", "Alfred Wegener"], x: "Pasteur demostró que muchos microbios causan enfermedades." },
    { p: "¿Qué medida simple ayuda a prevenir enfermedades infecciosas?", o: ["Lavarse bien las manos", "Compartir el vaso", "No ventilar la sala", "Tomar antibióticos sin receta"], x: "Lavarse las manos elimina muchos microbios antes de que entren al cuerpo." },
    { p: "¿Qué es una pandemia?", o: ["Una enfermedad que se propaga por muchos países a la vez", "Una enfermedad de las plantas", "Un tipo de vacuna", "Una barrera de defensa"], x: "El COVID-19 fue un ejemplo de pandemia." }
  ],

  frases: [
    { f: "Las bacterias tienen células sin ___.", o: ["núcleo", "agua", "forma"] },
    { f: "Los virus necesitan una ___ para multiplicarse.", o: ["célula", "piedra", "planta"] },
    { f: "La ___ se usa para fabricar pan.", o: ["levadura", "bacteria del cólera", "lava"] },
    { f: "Los antibióticos combaten ___, no virus.", o: ["bacterias", "vacunas", "anticuerpos"] },
    { f: "La ___ es la barrera que cubre todo el cuerpo.", o: ["piel", "sangre", "vacuna"] },
    { f: "Los macrófagos destruyen patógenos por ___.", o: ["fagocitosis", "destilación", "subducción"] },
    { f: "Los linfocitos B fabrican ___.", o: ["anticuerpos", "antibióticos", "virus"] },
    { f: "La ___ prepara al cuerpo sin que nos enfermemos.", o: ["vacuna", "fiebre", "bacteria"] },
    { f: "Gracias a la memoria ___, respondemos más rápido a un patógeno conocido.", o: ["inmunológica", "fotográfica", "digital"] },
    { f: "Usar mal los antibióticos produce bacterias ___.", o: ["resistentes", "amigas", "invisibles"] }
  ]
});

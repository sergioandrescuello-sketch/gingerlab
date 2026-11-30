/* 6° básico · Historia, Geografía y Ciencias Sociales · Unidad 2
   Actividades originales de Gin/Ger Lab basadas en los contenidos del currículum nacional.
   (Formato explicado en unidades/1b-cn-u1.js) */
EJ.unidad({
  id: "6b-hi-u2",
  curso: "6b", asig: "hi", n: 2,
  titulo: "Chile en el siglo XIX: Independencia, República y territorio",

  conceptos: [
    { t: "CRIOLLO", d: "Hijo de europeos nacido en América durante la Colonia", e: "🎩" },
    { t: "MESTIZO", d: "Persona de la Colonia con ascendencia europea e indígena", e: "🤝" },
    { t: "ILUSTRACIÓN", d: "Movimiento de ideas que defendía la razón, la libertad y la igualdad", e: "💡" },
    { t: "MONARQUÍA", d: "Forma de gobierno encabezada por un rey o una reina", e: "👑" },
    { t: "JUNTA", d: "Grupo que tomó el gobierno de un territorio en nombre del rey cautivo", e: "🪑" },
    { t: "CABILDO", d: "Institución de la ciudad donde se reunían los vecinos importantes", e: "🏛️" },
    { t: "INDEPENDENCIA", d: "Proceso por el cual un territorio deja de depender de otro país", e: "🗽" },
    { t: "RECONQUISTA", d: "Período de 1814 a 1817 en que los realistas volvieron a gobernar Chile", e: "⚔️" },
    { t: "PATRIA NUEVA", d: "Etapa de 1817 a 1823 que consolidó la independencia de Chile", e: "🇨🇱" },
    { t: "REALISTA", d: "Persona que apoyaba al rey de España durante la independencia", e: "🛡️" },
    { t: "PATRIOTA", d: "Persona que luchaba por la independencia de Chile", e: "🎖️" },
    { t: "CONSERVADOR", d: "Grupo político que defendía un gobierno fuerte y el poder de la Iglesia", e: "🏰" },
    { t: "LIBERAL", d: "Grupo político que buscaba más libertades y menos poder del Presidente", e: "🕊️" },
    { t: "LAICO", d: "Que no depende de ninguna religión", e: "⚪" },
    { t: "COLONOS", d: "Inmigrantes, muchos alemanes, que poblaron Valdivia y Llanquihue", e: "🧳" },
    { t: "ARAUCANÍA", d: "Territorio mapuche ocupado por el Estado chileno entre 1862 y 1883", e: "🌲" },
    { t: "MAGALLANES", d: "Zona austral donde se construyó el Fuerte Bulnes en 1843", e: "🧭" },
    { t: "SALITRE", d: "Mineral del norte muy valioso después de la Guerra del Pacífico", e: "⛏️" },
    { t: "RAPA NUI", d: "Isla de la Polinesia que se incorporó a Chile en 1888", e: "🗿" },
    { t: "TRATADO", d: "Acuerdo firmado entre dos o más países", e: "✍️" }
  ],

  preguntas: [
    { p: "¿Qué grupo social lideró los movimientos de independencia en Hispanoamérica?", o: ["Los criollos", "Los reyes españoles", "Los comerciantes ingleses"], x: "Los criollos querían participar en el gobierno de sus tierras." },
    { p: "¿Cuál de estos hechos externos influyó en la independencia de las colonias?", o: ["La independencia de Estados Unidos", "La invención del teléfono", "La Guerra del Pacífico"], x: "La Revolución Francesa y las ideas de la Ilustración también influyeron." },
    { p: "¿Qué ocurrió con el rey Fernando VII en 1808?", o: ["Fue capturado por Napoleón", "Se fue a vivir a Chile", "Ganó una guerra en América"], x: "Sin rey, en América se formaron juntas de gobierno." },
    { p: "¿Qué se formó en Chile el 18 de septiembre de 1810?", o: ["La Primera Junta Nacional de Gobierno", "La primera Constitución", "El Congreso Nacional actual"], x: "Gobernaría en nombre del rey mientras estuviera prisionero." },
    { p: "¿Cómo se llama la etapa entre 1810 y 1814?", o: ["Patria Vieja", "Patria Nueva", "Reconquista"], x: "Terminó con la derrota patriota en Rancagua." },
    { p: "¿Qué batalla de 1814 puso fin a la Patria Vieja?", o: ["Rancagua", "Maipú", "Chacabuco"], x: "Tras ella, los realistas recuperaron el control de Chile." },
    { p: "¿Qué ejército cruzó la cordillera para liberar Chile en 1817?", o: ["El Ejército de los Andes", "El Ejército del Pacífico", "La Armada española"], x: "Lo dirigieron José de San Martín y Bernardo O'Higgins." },
    { p: "¿Qué batalla de 1818 aseguró la independencia de Chile?", o: ["Maipú", "Rancagua", "Lircay"], x: "Ese mismo año se firmó el Acta de Independencia." },
    { p: "¿Quién gobernó Chile como Director Supremo entre 1817 y 1823?", o: ["Bernardo O'Higgins", "Diego Portales", "José Miguel Carrera"], x: "Dejó el cargo en 1823 por la presión de sus opositores." },
    { p: "¿Qué hubo en Chile entre 1823 y 1830?", o: ["Varios ensayos para organizar la República", "Una guerra con Perú", "El gobierno de un rey"], x: "Se probaron constituciones y hasta leyes federales." },
    { p: "¿Qué Constitución ordenó el período conservador?", o: ["La de 1833", "La de 1925", "La de 1980"], x: "Dio mucho poder al Presidente y rigió por casi cien años." },
    { p: "¿Qué ministro es clave para entender el orden conservador?", o: ["Diego Portales", "Arturo Prat", "Salvador Allende"], x: "Defendía un gobierno fuerte, centralizado y con autoridad." },
    { p: "¿Qué buscaban las reformas liberales?", o: ["Más libertades y menos poder del Ejecutivo", "Volver a tener rey", "Que la Iglesia hiciera las leyes"], x: "También ampliaron las libertades públicas y cambiaron las reglas electorales." },
    { p: "¿Qué estableció la ley de matrimonio civil de 1884?", o: ["Que el Estado registrara los matrimonios", "Que solo se casaran los nobles", "Que se prohibieran los matrimonios"], x: "Fue una de las leyes laicas que separaron funciones de la Iglesia y el Estado." },
    { p: "¿Qué institución se creó en 1842, con Andrés Bello como primer rector?", o: ["La Universidad de Chile", "El Congreso Nacional", "La Moneda"], x: "El siglo XIX trajo avances en educación, ciencia y cultura." },
    { p: "¿Dónde se instalaron colonos alemanes desde mediados del siglo XIX?", o: ["En Valdivia y Llanquihue", "En Arica y Tarapacá", "En Rapa Nui"], x: "El Estado promovió la colonización del sur." },
    { p: "¿Qué territorio ganó Chile tras la Guerra del Pacífico (1879-1884)?", o: ["Tarapacá y Antofagasta", "La Patagonia argentina", "Tierra del Fuego entera"], x: "Allí estaban las grandes riquezas del salitre." },
    { p: "¿Qué ocurrió con la Patagonia oriental en el Tratado de 1881?", o: ["Chile la reconoció como argentina", "Chile la compró", "Pasó a ser de Bolivia"], x: "El tratado fijó el límite con Argentina en la cordillera." },
    { p: "¿En qué año se incorporó Rapa Nui al territorio chileno?", o: ["1888", "1810", "1973"], x: "Fue fruto de un acuerdo con autoridades rapanui, gestionado por Policarpo Toro." },
    { p: "¿Qué consecuencia tuvo la ocupación de la Araucanía para el pueblo mapuche?", o: ["Perdió gran parte de sus tierras", "Ganó nuevos territorios", "No le afectó en nada"], x: "Hoy los pueblos originarios reclaman el reconocimiento de sus derechos." }
  ],

  frases: [
    { f: "Los ___ eran hijos de españoles nacidos en América.", o: ["criollos", "realistas", "colonos"] },
    { f: "La Primera Junta de Gobierno se formó en ___.", o: ["1810", "1818", "1833"] },
    { f: "Con la derrota de ___ terminó la Patria Vieja.", o: ["Rancagua", "Maipú", "Chacabuco"] },
    { f: "La batalla de ___ abrió el camino a la Patria Nueva.", o: ["Chacabuco", "Rancagua", "Lircay"] },
    { f: "Bernardo O'Higgins fue el primer Director ___.", o: ["Supremo", "General", "Regional"] },
    { f: "La Constitución de ___ dio un gran poder al Presidente.", o: ["1833", "1925", "1980"] },
    { f: "Las leyes ___ separaron funciones de la Iglesia y el Estado.", o: ["laicas", "federales", "coloniales"] },
    { f: "El Fuerte ___ se construyó en el estrecho de Magallanes.", o: ["Bulnes", "Lircay", "Toltén"] },
    { f: "Tras la Guerra del Pacífico, Chile obtuvo la riqueza del ___.", o: ["salitre", "petróleo", "oro"] },
    { f: "Rapa Nui pasó a formar parte de Chile en ___.", o: ["1888", "1818", "1881"] }
  ]
});

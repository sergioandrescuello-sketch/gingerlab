/* =========================================================
   QuimiMaster · los 118 elementos (sin DOM: sirve igual en la app y en las pruebas)

   Cada fila: [Z, símbolo, nombre, masa atómica, familia, estado, dato curioso]
   · masa: masa atómica estándar (IUPAC, redondeada). Si va entre corchetes es el
     número másico del isótopo más estable conocido (elementos sin isótopos estables).
   · familia: alc alcalino · alt alcalinotérreo · tra metal de transición · pos otro metal
     (postransición) · mtd metaloide · nme no metal · hal halógeno · gn gas noble ·
     lan lantánido · act actínido. Del 104 al 118 la familia es la que indica su posición:
     sus propiedades casi no se han podido medir.
   · estado a 25 °C: s sólido · l líquido · g gas · d desconocido (del 100 en adelante).
   · el dato curioso NO menciona el nombre del elemento (así sirve de pista sin delatarlo).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  const RAW = [
    [1, "H", "Hidrógeno", "1,008", "nme", "g", "Es el elemento más abundante del universo: forma la mayor parte de las estrellas."],
    [2, "He", "Helio", "4,003", "gn", "g", "Es más liviano que el aire: por eso los globos que lo llevan flotan."],
    [3, "Li", "Litio", "6,94", "alc", "s", "Está en las baterías de celulares y autos eléctricos. Chile tiene grandes reservas en el salar de Atacama."],
    [4, "Be", "Berilio", "9,012", "alt", "s", "Es un metal muy liviano y rígido: con él se hicieron los espejos del telescopio espacial James Webb."],
    [5, "B", "Boro", "10,81", "mtd", "s", "Forma parte de vidrios que resisten el calor, como los de muchos utensilios de laboratorio."],
    [6, "C", "Carbono", "12,011", "nme", "s", "Es la base de la vida. El diamante y el grafito de los lápices están hechos solo de él."],
    [7, "N", "Nitrógeno", "14,007", "nme", "g", "Forma cerca del 78 % del aire que respiras."],
    [8, "O", "Oxígeno", "15,999", "nme", "g", "Lo necesitas para respirar: es cerca del 21 % del aire."],
    [9, "F", "Flúor", "18,998", "hal", "g", "Se agrega a las pastas de dientes, como fluoruro, para proteger el esmalte."],
    [10, "Ne", "Neón", "20,180", "gn", "g", "Brilla de color rojo anaranjado en los letreros luminosos de tubo."],
    [11, "Na", "Sodio", "22,990", "alc", "s", "Junto al cloro forma la sal de mesa. Su símbolo viene del latín «natrium»."],
    [12, "Mg", "Magnesio", "24,305", "alt", "s", "Arde con una luz blanca muy brillante y forma parte de la clorofila de las plantas."],
    [13, "Al", "Aluminio", "26,982", "pos", "s", "Es el metal más abundante de la corteza terrestre: con él se hacen latas y papel de cocina."],
    [14, "Si", "Silicio", "28,085", "mtd", "s", "Es el corazón de los chips de los computadores y también está en la arena."],
    [15, "P", "Fósforo", "30,974", "nme", "s", "Está en tus huesos, en tu ADN y en la lija donde se encienden las cerillas."],
    [16, "S", "Azufre", "32,06", "nme", "s", "Es amarillo y abunda cerca de los volcanes. Algunos de sus compuestos huelen a huevo podrido."],
    [17, "Cl", "Cloro", "35,45", "hal", "g", "Se usa para desinfectar el agua de las piscinas y la que sale de la llave."],
    [18, "Ar", "Argón", "39,95", "gn", "g", "Es el gas noble más abundante del aire y se usa dentro de algunas ampolletas."],
    [19, "K", "Potasio", "39,098", "alc", "s", "Abunda en el plátano y es clave para tus músculos y nervios. Su símbolo viene del latín «kalium»."],
    [20, "Ca", "Calcio", "40,078", "alt", "s", "Forma tus huesos y dientes, y está en la leche, la tiza y las conchas de mar."],
    [21, "Sc", "Escandio", "44,956", "tra", "s", "Mezclado con aluminio, sirve para fabricar marcos de bicicleta livianos y resistentes."],
    [22, "Ti", "Titanio", "47,867", "tra", "s", "Es fuerte y liviano: se usa en aviones y en prótesis e implantes para el cuerpo."],
    [23, "V", "Vanadio", "50,942", "tra", "s", "Se mezcla con el acero para fabricar herramientas muy resistentes."],
    [24, "Cr", "Cromo", "51,996", "tra", "s", "Da el brillo plateado a las piezas «cromadas» y el color rojo al rubí."],
    [25, "Mn", "Manganeso", "54,938", "tra", "s", "Se agrega al acero y está en las pilas alcalinas."],
    [26, "Fe", "Hierro", "55,845", "tra", "s", "Es el metal más usado del mundo y está en tu sangre. Su símbolo viene del latín «ferrum»."],
    [27, "Co", "Cobalto", "58,933", "tra", "s", "Da un azul intenso a vidrios y cerámicas, y forma parte de la vitamina B12."],
    [28, "Ni", "Níquel", "58,693", "tra", "s", "Se usa en monedas y en el acero inoxidable."],
    [29, "Cu", "Cobre", "63,546", "tra", "s", "Conduce muy bien la electricidad y Chile es su mayor productor. Su símbolo viene del latín «cuprum»."],
    [30, "Zn", "Zinc", "65,38", "tra", "s", "Protege al acero de la oxidación (acero «galvanizado») y ayuda a tus defensas."],
    [31, "Ga", "Galio", "69,723", "pos", "s", "Es un metal que se derrite en la mano: se funde cerca de los 30 °C."],
    [32, "Ge", "Germanio", "72,630", "mtd", "s", "Fue uno de los primeros materiales con que se fabricaron transistores."],
    [33, "As", "Arsénico", "74,922", "mtd", "s", "Es muy venenoso y fue famoso en las novelas de misterio."],
    [34, "Se", "Selenio", "78,971", "nme", "s", "Tu cuerpo lo necesita en cantidades muy pequeñas; abunda en las nueces de Brasil."],
    [35, "Br", "Bromo", "79,904", "hal", "l", "Es uno de los dos únicos elementos líquidos a temperatura ambiente, y es de color rojo oscuro."],
    [36, "Kr", "Kriptón", "83,798", "gn", "g", "Es un gas noble que se usa en algunas ampolletas y láseres."],
    [37, "Rb", "Rubidio", "85,468", "alc", "s", "Reacciona con violencia con el agua y se usa en relojes atómicos muy precisos."],
    [38, "Sr", "Estroncio", "87,62", "alt", "s", "Da el color rojo a los fuegos artificiales."],
    [39, "Y", "Itrio", "88,906", "tra", "s", "Ayuda a producir la luz de los LED blancos y los colores de algunas pantallas."],
    [40, "Zr", "Circonio", "91,224", "tra", "s", "Con él se fabrican joyas de imitación (circonitas) y piezas de reactores nucleares."],
    [41, "Nb", "Niobio", "92,906", "tra", "s", "Está en los imanes superconductores de los equipos de resonancia magnética."],
    [42, "Mo", "Molibdeno", "95,95", "tra", "s", "Endurece el acero y las plantas lo necesitan. Chile lo extrae junto con el cobre."],
    [43, "Tc", "Tecnecio", "[98]", "tra", "s", "Fue el primer elemento fabricado artificialmente, en 1937. Se usa en exámenes médicos."],
    [44, "Ru", "Rutenio", "101,07", "tra", "s", "Se usa en los discos duros de los computadores y en contactos eléctricos."],
    [45, "Rh", "Rodio", "102,91", "tra", "s", "Es uno de los metales más caros y se usa en los catalizadores de los autos."],
    [46, "Pd", "Paladio", "106,42", "tra", "s", "Puede absorber cientos de veces su propio volumen de hidrógeno."],
    [47, "Ag", "Plata", "107,87", "tra", "s", "Es el mejor conductor eléctrico. Su símbolo viene del latín «argentum», que dio nombre a Argentina."],
    [48, "Cd", "Cadmio", "112,41", "tra", "s", "Se usó en pilas recargables, pero es tóxico, por eso hoy se evita."],
    [49, "In", "Indio", "114,82", "pos", "s", "Está en las pantallas táctiles, en una capa transparente que conduce la electricidad."],
    [50, "Sn", "Estaño", "118,71", "pos", "s", "Recubre las latas de conserva y, junto al cobre, forma el bronce. Su símbolo viene del latín «stannum»."],
    [51, "Sb", "Antimonio", "121,76", "mtd", "s", "En el antiguo Egipto se usaba para maquillar los ojos. Su símbolo viene del latín «stibium»."],
    [52, "Te", "Telurio", "127,60", "mtd", "s", "Se usa en algunos paneles solares y en discos regrabables."],
    [53, "I", "Yodo", "126,90", "hal", "s", "Se agrega a la sal de mesa para cuidar la tiroides, y una tintura suya desinfecta heridas."],
    [54, "Xe", "Xenón", "131,29", "gn", "g", "Da la luz blanca azulada de algunos focos de autos y de los flashes."],
    [55, "Cs", "Cesio", "132,91", "alc", "s", "Los relojes atómicos que definen el segundo funcionan con él."],
    [56, "Ba", "Bario", "137,33", "alt", "s", "Uno de sus compuestos se bebe para que el estómago se vea en las radiografías."],
    [57, "La", "Lantano", "138,91", "lan", "s", "Encabeza una serie de 15 elementos de la tabla y se usa en lentes de cámaras."],
    [58, "Ce", "Cerio", "140,12", "lan", "s", "Hace saltar las chispas de las piedras de los encendedores."],
    [59, "Pr", "Praseodimio", "140,91", "lan", "s", "Tiñe vidrios de verde amarillento y protege la vista de quienes soplan vidrio."],
    [60, "Nd", "Neodimio", "144,24", "lan", "s", "Forma los imanes permanentes más potentes, presentes en audífonos y motores."],
    [61, "Pm", "Prometio", "[145]", "lan", "s", "Es el único de su serie que no tiene ninguna forma estable: todos sus átomos son radiactivos."],
    [62, "Sm", "Samario", "150,36", "lan", "s", "Forma imanes que resisten muy bien el calor."],
    [63, "Eu", "Europio", "151,96", "lan", "s", "Hace brillar los billetes de euro cuando se iluminan con luz ultravioleta."],
    [64, "Gd", "Gadolinio", "157,25", "lan", "s", "Se inyecta como contraste para ver mejor los órganos en una resonancia magnética."],
    [65, "Tb", "Terbio", "158,93", "lan", "s", "Produce el color verde en algunas pantallas y tubos fluorescentes."],
    [66, "Dy", "Disprosio", "162,50", "lan", "s", "Se agrega a los imanes de los autos eléctricos para que resistan el calor."],
    [67, "Ho", "Holmio", "164,93", "lan", "s", "Es uno de los elementos más magnéticos que existen."],
    [68, "Er", "Erbio", "167,26", "lan", "s", "Amplifica las señales de luz en los cables de fibra óptica de internet."],
    [69, "Tm", "Tulio", "168,93", "lan", "s", "Es de los menos abundantes de su serie y se usa en equipos de rayos X portátiles."],
    [70, "Yb", "Iterbio", "173,05", "lan", "s", "Se usa en relojes atómicos experimentales de altísima precisión."],
    [71, "Lu", "Lutecio", "174,97", "lan", "s", "Es el último de su serie y uno de los más difíciles de separar de sus vecinos."],
    [72, "Hf", "Hafnio", "178,49", "tra", "s", "Atrapa neutrones, por eso está en las barras de control de los reactores nucleares."],
    [73, "Ta", "Tántalo", "180,95", "tra", "s", "Está dentro de los celulares, en pequeños condensadores."],
    [74, "W", "Wolframio", "183,84", "tra", "s", "Es el metal con el punto de fusión más alto: se usó en los filamentos de las ampolletas."],
    [75, "Re", "Renio", "186,21", "tra", "s", "Fue uno de los últimos elementos estables en descubrirse, en 1925."],
    [76, "Os", "Osmio", "190,23", "tra", "s", "Es el elemento más denso que existe."],
    [77, "Ir", "Iridio", "192,22", "tra", "s", "Casi no se corroe: con él y con platino se hizo el antiguo metro patrón."],
    [78, "Pt", "Platino", "195,08", "tra", "s", "Es un metal precioso que se usa en joyas y en los catalizadores de los autos."],
    [79, "Au", "Oro", "196,97", "tra", "s", "Es un metal precioso que no se oxida. Su símbolo viene del latín «aurum»."],
    [80, "Hg", "Mercurio", "200,59", "tra", "l", "Es el único metal líquido a temperatura ambiente. Su símbolo viene de «hydrargyrum», plata líquida."],
    [81, "Tl", "Talio", "204,38", "pos", "s", "Es muy tóxico: antiguamente se usó como veneno para ratas."],
    [82, "Pb", "Plomo", "207,2", "pos", "s", "Es pesado y blando, y protege de los rayos X en los hospitales. Su símbolo viene del latín «plumbum»."],
    [83, "Bi", "Bismuto", "208,98", "pos", "s", "Forma cristales con colores de arcoíris y está en algunos remedios para el estómago."],
    [84, "Po", "Polonio", "[209]", "pos", "s", "Lo descubrió Marie Curie y lo bautizó en honor a su país natal."],
    [85, "At", "Astato", "[210]", "hal", "s", "Es de los elementos naturales más escasos: en toda la corteza terrestre hay menos de un gramo."],
    [86, "Rn", "Radón", "[222]", "gn", "g", "Es un gas radiactivo que puede acumularse en sótanos poco ventilados."],
    [87, "Fr", "Francio", "[223]", "alc", "s", "Es escasísimo y radiactivo: fue el último elemento descubierto en la naturaleza, en 1939."],
    [88, "Ra", "Radio", "[226]", "alt", "s", "Brilla en la oscuridad: se usó en relojes hasta que se supo lo peligroso que era."],
    [89, "Ac", "Actinio", "[227]", "act", "s", "Encabeza la última serie de 15 elementos y brilla con un tono azul en la oscuridad."],
    [90, "Th", "Torio", "232,04", "act", "s", "Se estudia como combustible para las centrales nucleares del futuro."],
    [91, "Pa", "Protactinio", "231,04", "act", "s", "Es uno de los elementos naturales más raros y caros."],
    [92, "U", "Uranio", "238,03", "act", "s", "Es el combustible de las centrales nucleares."],
    [93, "Np", "Neptunio", "[237]", "act", "s", "Fue el primer elemento más pesado que el uranio que se logró fabricar, en 1940."],
    [94, "Pu", "Plutonio", "[244]", "act", "s", "Da energía a sondas espaciales lejanas, como las Voyager."],
    [95, "Am", "Americio", "[243]", "act", "s", "Una pizca de él está dentro de muchos detectores de humo."],
    [96, "Cm", "Curio", "[247]", "act", "s", "Lleva el nombre de Marie y Pierre Curie."],
    [97, "Bk", "Berkelio", "[247]", "act", "s", "Lleva el nombre de la ciudad de Berkeley, en Estados Unidos, donde se creó."],
    [98, "Cf", "Californio", "[251]", "act", "s", "Lleva el nombre de un estado de Estados Unidos y ayuda a poner en marcha algunos reactores."],
    [99, "Es", "Einstenio", "[252]", "act", "s", "Se halló en los restos de la primera bomba de hidrógeno y homenajea a Albert Einstein."],
    [100, "Fm", "Fermio", "[257]", "act", "d", "Homenajea a Enrico Fermi, que construyó el primer reactor nuclear."],
    [101, "Md", "Mendelevio", "[258]", "act", "d", "Homenajea a Dmitri Mendeléyev, el científico que ordenó la tabla periódica."],
    [102, "No", "Nobelio", "[259]", "act", "d", "Homenajea a Alfred Nobel, el creador de los Premios Nobel."],
    [103, "Lr", "Lawrencio", "[262]", "act", "d", "Homenajea a Ernest Lawrence, el inventor del ciclotrón."],
    [104, "Rf", "Rutherfordio", "[267]", "tra", "d", "Homenajea a Ernest Rutherford, que descubrió el núcleo del átomo."],
    [105, "Db", "Dubnio", "[268]", "tra", "d", "Lleva el nombre de Dubná, una ciudad rusa con un famoso laboratorio nuclear."],
    [106, "Sg", "Seaborgio", "[269]", "tra", "d", "Homenajea a Glenn Seaborg, que aún vivía cuando se le dio su nombre."],
    [107, "Bh", "Bohrio", "[270]", "tra", "d", "Homenajea a Niels Bohr, que imaginó el átomo con electrones en órbitas."],
    [108, "Hs", "Hassio", "[269]", "tra", "d", "Lleva el nombre en latín de Hesse, la región de Alemania donde se creó."],
    [109, "Mt", "Meitnerio", "[278]", "tra", "d", "Homenajea a Lise Meitner, la física que ayudó a explicar la fisión nuclear."],
    [110, "Ds", "Darmstatio", "[281]", "tra", "d", "Lleva el nombre de Darmstadt, la ciudad alemana donde se creó."],
    [111, "Rg", "Roentgenio", "[282]", "tra", "d", "Homenajea a Wilhelm Röntgen, el descubridor de los rayos X."],
    [112, "Cn", "Copernicio", "[285]", "tra", "d", "Homenajea a Nicolás Copérnico, que propuso que la Tierra gira alrededor del Sol."],
    [113, "Nh", "Nihonio", "[286]", "pos", "d", "Fue el primer elemento descubierto en Asia: su nombre viene de «Nihon», Japón."],
    [114, "Fl", "Flerovio", "[289]", "pos", "d", "Lleva el nombre del laboratorio Flerov, en Rusia."],
    [115, "Mc", "Moscovio", "[290]", "pos", "d", "Lleva el nombre de Moscú y de su región."],
    [116, "Lv", "Livermorio", "[293]", "pos", "d", "Lleva el nombre del laboratorio Lawrence Livermore, en Estados Unidos."],
    [117, "Ts", "Teneso", "[294]", "hal", "d", "Lleva el nombre de Tennessee, un estado de Estados Unidos."],
    [118, "Og", "Oganesón", "[294]", "gn", "d", "Es el último elemento de la tabla y homenajea a Yuri Oganesián, que ayudó a crearlo."],
  ];

  // otros nombres aceptados en español (se muestran como «también»)
  const ALT = { 30: "Cinc", 36: "Criptón", 40: "Zirconio", 52: "Teluro", 74: "Tungsteno" };

  /* ---------- Familias ---------- */
  GX.FAMILIES = {
    alc: { label: "Metal alcalino", name: "Metales alcalinos", one: "metal alcalino", c: "#ff6b6b", d: "#c43c45", ink: "#3d0a0f" },
    alt: { label: "Metal alcalinotérreo", name: "Metales alcalinotérreos", one: "metal alcalinotérreo", c: "#ffa94d", d: "#c86f1a", ink: "#3d2000" },
    tra: { label: "Metal de transición", name: "Metales de transición", one: "metal de transición", c: "#ffd43b", d: "#c49a00", ink: "#3d3000" },
    pos: { label: "Otro metal (postransición)", name: "Otros metales", one: "otro metal (postransición)", c: "#a9e34b", d: "#6f9f1c", ink: "#1f3300" },
    mtd: { label: "Metaloide", name: "Metaloides", one: "metaloide", c: "#38d9a9", d: "#0f9f76", ink: "#00302a" },
    nme: { label: "No metal", name: "No metales", one: "no metal", c: "#4dabf7", d: "#1c74c0", ink: "#002240" },
    hal: { label: "Halógeno", name: "Halógenos", one: "halógeno", c: "#9775fa", d: "#6741d9", ink: "#1d0b4a" },
    gn: { label: "Gas noble", name: "Gases nobles", one: "gas noble", c: "#f783ac", d: "#c2446f", ink: "#40061c" },
    lan: { label: "Lantánido", name: "Lantánidos", one: "lantánido", c: "#66d9e8", d: "#1898ab", ink: "#002f36" },
    act: { label: "Actínido", name: "Actínidos", one: "actínido", c: "#e599f7", d: "#ae3ec9", ink: "#36003f" },
  };
  GX.FAMILY_ORDER = ["alc", "alt", "tra", "pos", "mtd", "nme", "hal", "gn", "lan", "act"];
  GX.STATES = { s: "Sólido", l: "Líquido", g: "Gas", d: "Desconocido" };
  GX.STATE_EMOJI = { s: "🧱", l: "💧", g: "💨", d: "❓" };

  /* ---------- Posición en la tabla ---------- */
  const PSTART = [0, 1, 3, 11, 19, 37, 55, 87];
  const periodOf = (z) => (z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7);
  function place(z) {
    const p = periodOf(z);
    const o = z - PSTART[p] + 1;
    if (p === 1) return { p, g: z === 1 ? 1 : 18, f: null };
    if (p <= 3) return { p, g: o <= 2 ? o : o + 10, f: null };
    if (p <= 5) return { p, g: o, f: null };
    if (o <= 2) return { p, g: o, f: null };
    if (o <= 17) return { p, g: null, f: o - 3 }; // serie f: La/Ac en la posición 0
    return { p, g: o - 14, f: null };
  }

  /* ---------- Electrones por capa (modelo de Bohr) · solo se usa hasta Z = 20 ---------- */
  GX.shells = (e) => {
    const out = [];
    const caps = [2, 8, 8, 2];
    let left = e;
    for (const c of caps) { if (left <= 0) break; const n = Math.min(c, left); out.push(n); left -= n; }
    return out;
  };

  GX.ELEMENTS = RAW.map(([z, sym, name, mass, fam, state, fact]) => {
    const { p, g, f } = place(z);
    const el = { z, sym, name, mass, fam, state, fact, p, g, f, alt: ALT[z] || null };
    el.synthetic = z === 43 || z === 61 || z > 94; // casi todo lo que se conoce de ellos viene del laboratorio
    el.metal = ["alc", "alt", "tra", "pos", "lan", "act"].includes(fam) ? "metal" : fam === "mtd" ? "metaloide" : "no metal";
    // electrones de valencia (solo grupos principales)
    el.valence = g === null ? null : g <= 2 ? g : g >= 13 ? (z === 2 ? 2 : g - 10) : null;
    // número másico del isótopo más común (para armar átomos; solo hasta Z = 20)
    el.A = z <= 20 ? Math.round(parseFloat(mass.replace(",", "."))) : null;
    return el;
  });
  GX.EL = {};
  GX.ELEMENTS.forEach((e) => (GX.EL[e.z] = e));
  GX.bySym = {};
  GX.ELEMENTS.forEach((e) => (GX.bySym[e.sym.toLowerCase()] = e));

  /* ---------- Periodos ---------- */
  GX.PERIODS = [1, 2, 3, 4, 5, 6, 7].map((p) => ({ p, from: PSTART[p], to: p === 7 ? 118 : PSTART[p + 1] - 1 }));
  GX.periodOf = periodOf;
  // posición en la cuadrícula de 18 columnas (la serie f va abajo, con una fila de aire)
  GX.gridPos = (e) => (e.f !== null ? { r: e.p === 6 ? 9 : 10, c: 3 + e.f } : { r: e.p, c: e.g });

  // símbolos que no se parecen a su nombre en español: el gran desafío de la memoria
  GX.TRICKY = [11, 16, 19, 26, 29, 47, 50, 51, 53, 79, 80, 82];

  // grupos con nombre (para pistas)
  GX.GROUP_NAMES = { 1: "grupo 1", 2: "grupo 2", 13: "grupo del boro", 14: "grupo del carbono", 15: "grupo del nitrógeno", 16: "grupo del oxígeno (anfígenos)", 17: "halógenos", 18: "gases nobles" };

  /* ---------- Niveles ---------- */
  // Aprendiz: los 20 primeros · Explorador: hasta el 56 + elementos famosos · Maestro: los 118
  const FAMOUS = [74, 78, 79, 80, 82, 86, 88, 92, 94];
  GX.LEVELS = {
    1: { id: 1, name: "Aprendiz", emoji: "🧪", sub: "Los 20 primeros elementos", c: "#38d9a9", d: "#0f9f76", free: true },
    2: { id: 2, name: "Explorador", emoji: "🔭", sub: "Hasta el 56 y los más famosos", c: "#4dabf7", d: "#1c74c0", free: false },
    3: { id: 3, name: "Maestro", emoji: "🧠", sub: "Los 118 elementos", c: "#b197fc", d: "#7048e8", free: false },
  };
  GX.pool = (level) => {
    if (level === 1) return GX.ELEMENTS.filter((e) => e.z <= 20);
    if (level === 2) return GX.ELEMENTS.filter((e) => e.z <= 56 || FAMOUS.includes(e.z));
    return GX.ELEMENTS.slice();
  };

  // número con coma decimal (estilo Chile)
  GX.fmt = (n, d = 0) => n.toFixed(d).replace(".", ",");
  GX.fmtTime = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  GX.massText = (e) => (e.mass.startsWith("[") ? `${e.mass.slice(1, -1)} (isótopo más estable)` : `${e.mass} u`);
})();

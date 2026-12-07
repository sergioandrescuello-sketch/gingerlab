/* =========================================================
   BioMaster · datos base: niveles, mundos, objetivos de aprendizaje (OA), fichas y retos
   Sin DOM: se usa igual en el navegador y en las pruebas (Node).
   Los textos de los retos son propios. Cada reto cita el OA oficial del Mineduc en que se apoya
   (Bases Curriculares vigentes; Programas de Estudio en curriculumnacional.cl).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  /* ---------- Niveles = tramos de cursos ---------- */
  GX.LEVELS = {
    1: { id: 1, name: "Exploradores", courses: "1° y 2° básico", short: "1°–2°", emoji: "🌱", sub: "Sentidos, huesos y hábitos", bg: "#dff7e8", color: "#22a559" },
    2: { id: 2, name: "Investigadores", courses: "3° y 4° básico", short: "3°–4°", emoji: "🔍", sub: "Alimentos, huesos y nervios", bg: "#dcefff", color: "#2a8ee0" },
    3: { id: 3, name: "Científicos", courses: "5° y 6° básico", short: "5°–6°", emoji: "🔬", sub: "Digestión, circulación y microbios", bg: "#efe2ff", color: "#8a4fe0" },
    4: { id: 4, name: "Expertos", courses: "7° y 8° básico", short: "7°–8°", emoji: "🎓", sub: "Defensas, células y salud", bg: "#ffe9d6", color: "#e0662a" },
  };
  GX.LEVEL_ORDER = [1, 2, 3, 4];
  GX.courseLevel = (c) => (c <= 2 ? 1 : c <= 4 ? 2 : c <= 6 ? 3 : 4);
  GX.courseName = (c) => `${c}° básico`;

  /* ---------- Mundos ---------- */
  GX.WORLDS = [
    { id: 1, key: "sentidos", name: "Sentidos y cerebro", emoji: "🧠", c1: "#ff9ecb", c2: "#e0529b", cd: "#a3306f", free: true, levels: [1, 2], desc: "Los cinco sentidos, el cerebro, la médula y los nervios." },
    { id: 2, key: "huesos", name: "Huesos y músculos", emoji: "🦴", c1: "#ffd36b", c2: "#f0a21c", cd: "#a96d08", free: true, levels: [1, 2], desc: "El esqueleto, los músculos, los tendones y las articulaciones." },
    { id: 3, key: "digerir", name: "Comer y digerir", emoji: "🍎", c1: "#8be07a", c2: "#3fb44a", cd: "#247f30", free: false, freeLv: [3], levels: [1, 2, 3, 4], desc: "Alimentos, higiene, digestión y nutrientes." },
    { id: 4, key: "respirar", name: "Respirar, circular y eliminar", emoji: "❤️", c1: "#ff8a8a", c2: "#e5434f", cd: "#a52632", free: false, levels: [1, 3, 4], desc: "Corazón, pulmones, sangre y riñones." },
    { id: 5, key: "vida", name: "Vida saludable", emoji: "🏃", c1: "#6fd6ff", c2: "#2a9be0", cd: "#1b6aa8", free: false, levels: [1, 2, 3, 4], desc: "Hábitos, descanso, ejercicio y cuidado frente al tabaco, el alcohol y las drogas." },
    { id: 6, key: "defensas", name: "Defensas y microbios", emoji: "🛡️", c1: "#b79bff", c2: "#7a52e0", cd: "#4d30a8", free: false, freeLv: [4], levels: [3, 4], desc: "Bacterias, virus, hongos, barreras defensivas y vacunas." },
    { id: 8, key: "celula", name: "De la célula al cuerpo", emoji: "🔬", c1: "#5eead4", c2: "#14a89a", cd: "#0b756b", free: false, levels: [3, 4], desc: "Células, tejidos, órganos y sistemas." },
  ];
  GX.worldById = Object.fromEntries(GX.WORLDS.map((w) => [w.id, w]));
  // Qué es gratis (v1.2): «free» = gratis en todos los cursos · «freeLv» = gratis solo en esos niveles.
  // Así cada curso de 1° a 8° tiene mundos gratis de su nivel: 1°–4° Sentidos y Huesos;
  // 5°–6° además Comer y digerir; 7°–8° además Defensas y microbios.
  GX.freeAt = (w, lv) => { const W = GX.worldById[w]; return !!W && (!!W.free || (W.freeLv || []).includes(lv)); };
  GX.hasLevel = (w, lv) => GX.worldById[w].levels.includes(lv);
  // el nivel más cercano disponible en un mundo (si no hay el del jugador: el más cercano hacia abajo, luego hacia arriba)
  GX.nearLevel = (w, lv) => {
    const L = GX.worldById[w].levels;
    if (L.includes(lv)) return lv;
    const lower = L.filter((x) => x < lv);
    return lower.length ? Math.max(...lower) : Math.min(...L);
  };

  /* ---------- Objetivos de aprendizaje (OA) verificados en los Programas de Estudio ---------- */
  // clave "curso-número": 5-2 = 5° básico, OA 2
  const oa = (g, n, t) => { GX.OA[`${g}-${n}`] = { g, n, t }; };
  GX.OA = {};
  oa(1, 6, "Los sentidos: dónde están, qué hacen y cómo cuidarlos");
  oa(1, 7, "Hábitos de vida saludable: ejercicio, aseo y alimentación");
  oa(2, 7, "Ubicación y función de corazón, pulmones, estómago, esqueleto y músculos");
  oa(2, 8, "La actividad física y el desarrollo de los músculos");
  oa(3, 6, "Clasificar los alimentos y proponer hábitos alimenticios saludables");
  oa(3, 7, "Higiene en la manipulación de alimentos");
  oa(4, 5, "El sistema esquelético y sus funciones");
  oa(4, 6, "El movimiento: músculos, huesos, tendones y articulaciones");
  oa(4, 7, "El sistema nervioso y sus funciones");
  oa(4, 8, "Efectos del consumo excesivo de alcohol");
  oa(5, 1, "Células, tejidos, órganos y sistemas");
  oa(5, 2, "El sistema digestivo");
  oa(5, 3, "La respiración");
  oa(5, 4, "El sistema circulatorio");
  oa(5, 5, "El consumo diario de alimentos");
  oa(5, 6, "Efectos nocivos del cigarrillo");
  oa(5, 7, "Microorganismos beneficiosos y dañinos");
  oa(6, 4, "El sistema reproductor humano");
  oa(6, 5, "Los cambios de la pubertad");
  oa(6, 6, "Actividad física e higiene corporal en la pubertad");
  oa(6, 7, "Efectos nocivos de las drogas");
  oa(7, 1, "Sexualidad: aspectos biológicos, afectivos y sociales");
  oa(7, 2, "La formación de un nuevo individuo");
  oa(7, 3, "Infecciones de transmisión sexual (ITS)");
  oa(7, 4, "Barreras defensivas y sistema inmune");
  oa(7, 5, "Virus, bacterias y hongos");
  oa(8, 1, "Los modelos de la célula");
  oa(8, 2, "Las partes de la célula y su función");
  oa(8, 3, "Intercambio de partículas: difusión y ósmosis");
  oa(8, 5, "La interacción de los sistemas del cuerpo humano");
  oa(8, 6, "Los nutrientes");
  oa(8, 7, "Factores de un cuerpo saludable");
  GX.oaName = (c) => { const o = GX.OA[c]; return o ? `${o.g}° básico · OA ${o.n}` : c; };
  GX.oaTitle = (c) => (GX.OA[c] ? GX.OA[c].t : "");

  /* ---------- Fichas (las tarjetas del cuaderno) ---------- */
  // { id, w, lv (o lvs), name, art, pl?, emoji? | sc:[escena,parte], fn (para + infinitivo), who?, more, tip, oa, conf?: [ids que no deben mezclarse] }
  GX.FICHAS = {};
  GX.defFichas = (w, lv, oaCode, list) => {
    for (const f of list) {
      const rec = Object.assign({ w, lv, lvs: [lv], oa: oaCode, art: "el" }, f);
      if (f.lvs) rec.lvs = f.lvs;
      rec.lname = f.lname || (f.name.charAt(0).toLowerCase() + f.name.slice(1));
      if (GX.FICHAS[rec.id]) throw new Error("ficha repetida: " + rec.id);
      GX.FICHAS[rec.id] = rec;
    }
  };
  GX.fichaWith = (f) => `${f.art} ${f.lname}`;
  // Frase corta de la ficha. Normal: «Sirve para …». Fichas de riesgo (alcohol, tabaco, drogas): la frase tal cual, ya conjugada.
  const up = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // pred: la frase `fn` ya es una oración conjugada («daña…», «es…»); risk: además es un tema de prevención.
  // grp: grupo de distractores (las fichas pred/risk solo se mezclan con otras del mismo grupo); vars: lista de variantes permitidas.
  GX.isPred = (f) => !!(f.risk || f.pred);
  GX.grpOf = (f) => f.grp || (f.risk ? "risk" : f.pred ? "pred" : "");
  GX.fichaLine = (f) => (GX.isPred(f) ? `${up(f.fn)}.` : `${f.pl ? "Sirven" : "Sirve"} para ${f.fn}.`);
  GX.fichaReview = (f) => (GX.isPred(f) ? `${up(GX.fichaWith(f))}: ${f.fn}.` : `${up(GX.fichaWith(f))} ${f.pl ? "sirven" : "sirve"} para ${f.fn}.`);
  GX.fichasOf = (w, lv) => Object.values(GX.FICHAS).filter((f) => f.w === w && f.lvs.includes(lv));

  /* ---------- Retos escritos a mano ---------- */
  GX.ITEMS = [];
  const serial = {};
  // base: { w, lv, oa } · list: arreglo de retos (ver constructores abajo)
  GX.addItems = (base, list) => {
    for (const it of list) {
      const key = `${base.w}.${base.lv}`;
      serial[key] = (serial[key] || 0) + 1;
      GX.ITEMS.push(Object.assign({ w: base.w, lv: base.lv, oa: base.oa, id: `${base.w}.${base.lv}.${serial[key]}`, fi: [] }, it));
    }
  };
  // constructores cortos: o = { oa, fi, h (pista), em (emoji grande), d (dificultad 1-3) }
  GX.I = {
    mc: (q, a, x, e, o = {}) => Object.assign({ k: "mc", q, a, x, e }, o),
    tf: (q, a, e, o = {}) => Object.assign({ k: "tf", q, a, e }, o),
    order: (q, steps, e, o = {}) => Object.assign({ k: "order", q, steps, e }, o),
    sort: (q, bins, items, e, o = {}) => Object.assign({ k: "sort", q, bins, items, e }, o),
    match: (q, pairs, e, o = {}) => Object.assign({ k: "match", q, pairs, e }, o),
    tap: (sc, t, q, e, o = {}) => Object.assign({ k: "tap", sc, t, q, e }, o),
  };
})();

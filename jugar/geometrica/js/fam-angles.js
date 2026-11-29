/* =========================================================
   GeoMétrica · Mundo 1 · Ángulos
   Cada familia dibuja la figura con los números reales (a escala) y calcula la respuesta.
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { G, Scene, THEME: T } = GX;
  const D = GX.F.deg;

  // ayudas de dibujo comunes a todas las familias
  const H = (GX.H = {
    arcK: (S, v, a, b, value, o = {}) => S.arc(v, a, b, Object.assign({ label: value + "°", value }, o)),
    arcX: (S, v, a, b, value, o = {}) => S.arc(v, a, b, Object.assign({ label: "x", solved: value + "°", kind: "unknown", value }, o)),
    // triángulo con base AB horizontal (A a la izquierda) y ángulos a (en A) y b (en B)
    tri: (S, a, b, len = 8, names = ["A", "B", "C"]) => {
      const A = [0, 0], B = [len, 0], C = G.triFromAngles(A, B, a, b);
      S.p(names[0], A).p(names[1], B).p(names[2], C);
      return { A, B, C };
    },
  });

  /* 1 · Ángulos sobre una recta (suman 180°) */
  GX.defFamily({
    id: "ang_supp", world: 1, theorem: "supp", levels: [1, 2, 3], diff: 1,
    gen(r, lv) {
      const a = GX.pickAngle(r, lv, 20, 160, [90]);
      const x = 180 - a;
      const S = new Scene();
      S.p("O", [0, 0]).p("L", [-1.35, 0]).p("R", [1.35, 0]).p("A", G.polar([0, 0], a, 1.2));
      S.seg("L", "R", { color: T.ink, width: 3.2 });
      S.seg("O", "A", { color: T.shape, width: 3.4 });
      H.arcK(S, "O", "R", "A", a);
      H.arcX(S, "O", "A", "L", x);
      S.dot("O");
      GX.randOrient(S, r, { jitter: 12 });
      return {
        scene: S, prompt: "Los ángulos sobre una recta suman 180°. ¿Cuánto mide x?", answer: x, fmt: D, step: 5,
        extras: [a, 90 - a, 360 - a, x + 10, x - 10], key: a,
        steps: ["Una recta forma un ángulo llano: 180°.", `x + ${a}° = 180°`, `x = 180° − ${a}° = ${x}°`],
        hint: "Un ángulo llano (una recta) mide 180°.",
      };
    },
  });

  /* 2 · Esquina recta (suman 90°) */
  GX.defFamily({
    id: "ang_comp", world: 1, theorem: "comp", levels: [1, 2, 3], diff: 1,
    gen(r, lv) {
      const a = GX.pickAngle(r, lv, 10, 80, [45]);
      const x = 90 - a;
      const S = new Scene();
      S.p("O", [0, 0]).p("R", [1.4, 0]).p("U", [0, 1.4]).p("A", G.polar([0, 0], a, 1.3));
      S.seg("O", "R", { color: T.ink, width: 3.2 });
      S.seg("O", "U", { color: T.ink, width: 3.2 });
      S.seg("O", "A", { color: T.shape, width: 3.4 });
      S.right("O", "R", "U", { size: 9 });
      H.arcK(S, "O", "R", "A", a);
      H.arcX(S, "O", "A", "U", x);
      S.dot("O");
      GX.randOrient(S, r, { jitter: 10 });
      return {
        scene: S, prompt: "Las dos rectas forman una esquina de 90°. ¿Cuánto mide x?", answer: x, fmt: D, step: 5,
        extras: [a, 180 - a, 90 - a + 10, 90 - a - 10, 360 - a], key: a,
        steps: ["Una esquina recta mide 90°.", `x + ${a}° = 90°`, `x = 90° − ${a}° = ${x}°`],
        hint: "Un ángulo recto (una esquina) mide 90°.",
      };
    },
  });

  /* 3 · Vuelta completa alrededor de un punto (360°) */
  GX.defFamily({
    id: "ang_full", world: 1, theorem: "full", levels: [1, 2, 3], diff: 2,
    gen(r, lv) {
      const g1 = GX.pickAngle(r, lv, 60, 170), g2 = GX.pickAngle(r, lv, 60, 170);
      const x = 360 - g1 - g2;
      if (x < 40 || x > 170) GX.invalid();
      const S = new Scene();
      const O = [0, 0], t0 = 0;
      S.p("O", O).p("P0", G.polar(O, t0, 1.3)).p("P1", G.polar(O, t0 + g1, 1.3)).p("P2", G.polar(O, t0 + g1 + g2, 1.3));
      S.seg("O", "P0", { color: T.shape, width: 3.2 });
      S.seg("O", "P1", { color: T.shape, width: 3.2 });
      S.seg("O", "P2", { color: T.shape, width: 3.2 });
      H.arcK(S, "O", "P0", "P1", g1);
      H.arcK(S, "O", "P1", "P2", g2);
      H.arcX(S, "O", "P2", "P0", x);
      S.dot("O");
      GX.randOrient(S, r, { jitter: 30 });
      return {
        scene: S, prompt: "Alrededor de un punto hay 360°. ¿Cuánto mide x?", answer: x, fmt: D, step: 10,
        extras: [Math.abs(180 - g1 - g2), 360 - g1, 360 - g2, g1 + g2], key: g1 + "," + g2,
        steps: ["Una vuelta completa mide 360°.", `${g1}° + ${g2}° + x = 360°`, `x = 360° − ${g1 + g2}° = ${x}°`],
        hint: "Una vuelta completa alrededor de un punto mide 360°.",
      };
    },
  });

  /* 4 · Dos rectas que se cruzan (opuestos por el vértice) */
  GX.defFamily({
    id: "ang_vert", world: 1, theorem: "vert", levels: [1, 2, 3], diff: 1,
    gen(r, lv) {
      const a = GX.pickAngle(r, lv, 30, 150, [90]);
      const opposite = lv === 1 ? r.chance(0.8) : r.chance(0.5);
      const x = opposite ? a : 180 - a;
      const O = [0, 0], t = 0;
      const S = new Scene();
      S.p("O", O).p("P0", G.polar(O, t, 1.35)).p("P1", G.polar(O, t + a, 1.35)).p("P2", G.polar(O, t + 180, 1.35)).p("P3", G.polar(O, t + a + 180, 1.35));
      S.seg("P0", "P2", { color: T.shape, width: 3.4 });
      S.seg("P1", "P3", { color: T.shape2, width: 3.4 });
      H.arcK(S, "O", "P0", "P1", a);
      if (opposite) H.arcX(S, "O", "P2", "P3", x); else H.arcX(S, "O", "P1", "P2", x);
      S.dot("O");
      GX.randOrient(S, r, { jitter: 25 });
      return {
        scene: S, prompt: "Dos rectas se cruzan. ¿Cuánto mide x?", answer: x, fmt: D, step: 5, theorem: opposite ? "vert" : "supp",
        extras: opposite ? [180 - a, 90 - a, 360 - 2 * a] : [a, 90 - a, 360 - a], key: a + (opposite ? "o" : "a"),
        steps: opposite
          ? ["Los ángulos opuestos por el vértice son iguales.", `x está frente al ángulo de ${a}°`, `x = ${a}°`]
          : ["Dos ángulos vecinos sobre una recta suman 180°.", `x + ${a}° = 180°`, `x = 180° − ${a}° = ${x}°`],
        hint: opposite ? "Los ángulos opuestos por el vértice son iguales." : "Los ángulos vecinos sobre una recta suman 180°.",
      };
    },
  });

  /* 5 · ¿Qué tipo de ángulo es? (mirar y clasificar) */
  GX.defFamily({
    id: "ang_classify", world: 1, theorem: "classify", levels: [1], diff: 1, weight: 1.2,
    gen(r) {
      const type = r.pick(["Agudo", "Agudo", "Recto", "Obtuso", "Obtuso", "Llano"]);
      const a = type === "Agudo" ? r.step(20, 70, 5) : type === "Recto" ? 90 : type === "Obtuso" ? r.step(110, 165, 5) : 180;
      const S = new Scene();
      const O = [0, 0];
      S.p("O", O).p("R", [1.4, 0]);
      if (type === "Llano") {
        S.p("L", [-1.4, 0]).p("U", [0, 1]);
        S.seg("L", "R", { color: T.ink, width: 3.4 });
        S.arc("O", "R", "L", { label: "?", solved: type, kind: "unknown", via: "U", r: 30 });
      } else {
        S.p("A", G.polar(O, a, 1.4));
        S.seg("O", "R", { color: T.ink, width: 3.4 });
        S.seg("O", "A", { color: T.shape, width: 3.4 });
        if (type === "Recto") S.right("O", "R", "A", { size: 11 });
        S.arc("O", "R", "A", { label: "?", solved: type, kind: "unknown" });
      }
      S.dot("O");
      GX.randOrient(S, r, { jitter: 20 });
      const labels = ["Agudo", "Recto", "Obtuso", "Llano"];
      const why = { Agudo: "Mide menos de 90°.", Recto: "Mide exactamente 90°: es una esquina.", Obtuso: "Mide más de 90° y menos de 180°.", Llano: "Mide 180°: es una línea recta." };
      return {
        scene: S, prompt: "¿Qué tipo de ángulo es?", kind: "choice", answer: type, options: GX.makeChoices(r, type, labels, { shuffle: false }),
        key: type + a, steps: [why[type], "Agudo < 90° · Recto = 90° · Obtuso > 90° · Llano = 180°"],
        hint: "Compara con una esquina: menos que una esquina es agudo; más, obtuso.",
      };
    },
  });

  /* 6 · Bisectriz: divide un ángulo en dos partes iguales */
  GX.defFamily({
    id: "ang_bisect", world: 1, theorem: "bisect", levels: [1, 2, 3], diff: 2,
    gen(r, lv) {
      const h = lv === 1 ? r.step(15, 75, 5) : lv === 2 ? r.int(15, 78) : r.int(15, 85);
      const T2 = 2 * h;
      const findTotal = r.chance(0.5);
      const O = [0, 0];
      const S = new Scene();
      S.p("O", O).p("A", G.polar(O, 0, 1.5)).p("B", G.polar(O, T2, 1.5)).p("C", G.polar(O, h, 1.65));
      S.seg("O", "A", { color: T.ink, width: 3.2 });
      S.seg("O", "B", { color: T.ink, width: 3.2 });
      S.seg("O", "C", { color: T.aux, width: 3, dash: [9, 6] });
      S.dot("O");
      let ans;
      if (findTotal) {
        H.arcK(S, "O", "A", "C", h, { r: 34 });
        H.arcX(S, "O", "A", "B", T2, { r: 64 });
        ans = T2;
      } else {
        H.arcK(S, "O", "A", "B", T2, { r: 64 });
        H.arcX(S, "O", "A", "C", h, { r: 34 });
        S.arc("O", "C", "B", { label: "x", solved: h + "°", kind: "unknown", value: h, r: 34 });
        ans = h;
      }
      GX.randOrient(S, r, { jitter: 25 });
      return {
        scene: S, prompt: findTotal ? "La línea verde es la bisectriz (parte el ángulo en dos iguales). ¿Cuánto mide x?" : "La línea verde es la bisectriz (parte el ángulo en dos iguales). ¿Cuánto mide cada x?",
        answer: ans, fmt: D, step: 5,
        extras: findTotal ? [h, 180 - T2, h + 10, T2 + 10] : [T2, 2 * T2, T2 - 10, h + 5, h - 5], key: h + (findTotal ? "t" : "h"),
        steps: findTotal
          ? ["La bisectriz parte el ángulo en dos partes iguales.", `Total = 2 × ${h}°`, `x = ${T2}°`]
          : ["La bisectriz parte el ángulo en dos partes iguales.", `Cada parte = ${T2}° ÷ 2`, `x = ${h}°`],
        hint: findTotal ? "Dos mitades iguales forman el ángulo completo: se duplica." : "Dos partes iguales: se divide entre 2.",
      };
    },
  });

  /* ---------- Rectas paralelas cortadas por una transversal ---------- */
  // devuelve la escena y un ayudante para obtener los 8 ángulos
  function parScene(r, phi) {
    const S = new Scene();
    const u = [Math.cos(phi * G.R), Math.sin(phi * G.R)];
    const yP = 0.62, yQ = -0.62;
    const P = [0, yP];
    const tq = (yQ - yP) / u[1];
    const Q = [u[0] * tq, yQ];
    S.p("P", P).p("Q", Q);
    S.p("L1a", [P[0] - 1.8, yP]).p("L1b", [P[0] + 1.8, yP]).p("L2a", [Q[0] - 1.8, yQ]).p("L2b", [Q[0] + 1.8, yQ]);
    S.p("T1", G.add(P, G.mul(u, 0.95))).p("T2", G.sub(Q, G.mul(u, 0.95)));
    // puntos sobre las semirrectas (E, N-transversal, W, S-transversal) en cada cruce
    for (const [nm, c] of [["P", P], ["Q", Q]]) {
      S.p(nm + "E", G.add(c, [1.0, 0])).p(nm + "W", G.add(c, [-1.0, 0])).p(nm + "U", G.add(c, G.mul(u, 1.0))).p(nm + "D", G.sub(c, G.mul(u, 1.0)));
    }
    S.seg("L1a", "L1b", { color: T.ink, width: 3.2 });
    S.seg("L2a", "L2b", { color: T.ink, width: 3.2 });
    S.seg("T2", "T1", { color: T.shape, width: 3.4 });
    S.para("L1a", "L1b", 1, { at: 0.12 });
    S.para("L2a", "L2b", 1, { at: 0.12 });
    S.label("L1b", "L₁", { kind: "plain", dir: [1, 0], gap: 6 });
    S.label("L2b", "L₂", { kind: "plain", dir: [1, 0], gap: 6 });
    S.dot("P"); S.dot("Q");
    // cuadrante → [rayo1, rayo2, medida]
    const meas = { NE: phi, NW: 180 - phi, SW: phi, SE: 180 - phi };
    const rays = { NE: ["E", "U"], NW: ["U", "W"], SW: ["W", "D"], SE: ["D", "E"] };
    const at = (who, quad) => ({ v: who, a: who + rays[quad][0], b: who + rays[quad][1], m: meas[quad] });
    return { S, at, meas };
  }
  const parPrompt = "Las rectas L₁ y L₂ son paralelas. ¿Cuánto mide x?";
  const parFin = (r, S) => GX.randOrient(S, r, { rots: [0, 0, 90, 180, 270], jitter: 0 });

  // dibuja el ángulo conocido en (who,quad) y el incógnito en (who2,quad2)
  function parBuild(r, phi, k, u) {
    const { S, at } = parScene(r, phi);
    const K = at(k[0], k[1]), U = at(u[0], u[1]);
    H.arcK(S, K.v, K.a, K.b, K.m, { r: 24 });
    H.arcX(S, U.v, U.a, U.b, U.m, { r: 24 });
    return { S, K, U };
  }
  const phiPick = (r, lv) => { for (let i = 0; i < 50; i++) { const v = lv >= 3 && r.chance(0.6) ? r.int(40, 140) : r.step(40, 140, 5); if (Math.abs(v - 90) >= 12) return v; } return 60; };

  /* 7 · Correspondientes */
  GX.defFamily({
    id: "par_corr", world: 1, theorem: "corr", levels: [2, 3], diff: 2,
    gen(r, lv) {
      const phi = phiPick(r, lv);
      const quad = r.pick(["NE", "NW", "SW", "SE"]);
      const [ka, ua] = r.chance(0.5) ? ["P", "Q"] : ["Q", "P"];
      const { S, K } = parBuild(r, phi, [ka, quad], [ua, quad]);
      parFin(r, S);
      const a = K.m;
      return {
        scene: S, prompt: parPrompt, answer: a, fmt: D, step: 5, extras: [180 - a, 90 - a < 1 ? 180 - a + 10 : 90 - a, a + 10, a - 10], key: phi + quad + ka,
        steps: ["Con rectas paralelas, los ángulos correspondientes son iguales.", "Están en la misma posición en cada cruce.", `x = ${a}°`],
        hint: "Ángulos correspondientes: misma posición en cada cruce. Son iguales.",
      };
    },
  });

  /* 8 · Alternos internos */
  GX.defFamily({
    id: "par_alt", world: 1, theorem: "alt", levels: [2, 3], diff: 2,
    gen(r, lv) {
      const phi = phiPick(r, lv);
      const pair = r.pick([["SE", "NW"], ["SW", "NE"]]);
      const swap = r.chance(0.5);
      const kk = swap ? ["Q", pair[1]] : ["P", pair[0]], uu = swap ? ["P", pair[0]] : ["Q", pair[1]];
      const { S, K } = parBuild(r, phi, kk, uu);
      parFin(r, S);
      const a = K.m;
      return {
        scene: S, prompt: parPrompt, answer: a, fmt: D, step: 5, extras: [180 - a, a + 10, a - 10, 90 - a < 1 ? a + 20 : 90 - a], key: phi + pair.join("") + (swap ? "s" : ""),
        steps: ["Entre las paralelas y en lados opuestos de la transversal, los ángulos alternos internos son iguales.", `x = ${a}°`],
        hint: "Alternos internos: entre las paralelas, en lados opuestos. Son iguales (forma de Z).",
      };
    },
  });

  /* 9 · Conjugados internos (suman 180°) */
  GX.defFamily({
    id: "par_cons", world: 1, theorem: "cons", levels: [2, 3], diff: 2,
    gen(r, lv) {
      const phi = phiPick(r, lv);
      const pair = r.pick([["SE", "NE"], ["SW", "NW"]]);
      const swap = r.chance(0.5);
      const kk = swap ? ["Q", pair[1]] : ["P", pair[0]], uu = swap ? ["P", pair[0]] : ["Q", pair[1]];
      const { S, K, U } = parBuild(r, phi, kk, uu);
      parFin(r, S);
      const a = K.m, x = U.m;
      return {
        scene: S, prompt: parPrompt, answer: x, fmt: D, step: 5, extras: [a, 90 - a < 1 ? x + 10 : 90 - a, x + 10, x - 10], key: phi + pair.join("") + (swap ? "s" : ""),
        steps: ["Entre las paralelas y del mismo lado de la transversal, los ángulos suman 180°.", `x + ${a}° = 180°`, `x = 180° − ${a}° = ${x}°`],
        hint: "Del mismo lado, entre las paralelas: suman 180° (forma de U).",
      };
    },
  });

  /* 10 · Mezcla: cualquiera de los 8 ángulos */
  GX.defFamily({
    id: "par_mix", world: 1, theorem: "par_gen", levels: [3], diff: 3, weight: 1.3,
    gen(r, lv) {
      const phi = phiPick(r, lv);
      const quads = ["NE", "NW", "SW", "SE"];
      const ka = r.pick(["P", "Q"]), ua = ka === "P" ? "Q" : "P";
      const kq = r.pick(quads), uq = r.pick(quads);
      const { S, K, U } = parBuild(r, phi, [ka, kq], [ua, uq]);
      parFin(r, S);
      const a = K.m, x = U.m;
      const same = a === x;
      return {
        scene: S, prompt: parPrompt, answer: x, fmt: D, step: 5, extras: [180 - x, a + 10, x + 10, x - 10, 90 - a < 1 ? x + 20 : 90 - a], key: phi + kq + uq + ka,
        steps: same ? ["Con paralelas cortadas por una transversal hay solo dos medidas.", `Este ángulo es igual al de ${a}°.`, `x = ${x}°`]
          : ["Con paralelas cortadas por una transversal hay solo dos medidas que suman 180°.", `Este ángulo es el suplemento de ${a}°.`, `x = 180° − ${a}° = ${x}°`],
        hint: "Solo hay dos medidas: o son iguales, o suman 180°. Mira si es agudo u obtuso.",
      };
    },
  });

  /* 11 · Ángulo quebrado entre paralelas (trazo: la paralela que pasa por el vértice P) */
  GX.defFamily({
    id: "par_zig", world: 1, theorem: "zig", levels: [2, 3], diff: 3, weight: 1.5,
    gen(r, lv) {
      const st = lv === 2 ? 5 : 1;
      const a = r.step(25, 80, st), b = r.step(25, 80, st);
      const total = a + b;
      if (total < 60 || total > 150) GX.invalid();
      const findSum = lv === 2 ? r.chance(0.7) : r.chance(0.4);
      const which = r.pick(["a", "b"]);
      const Hh = 3, py = r.float(-0.9, 0.9);
      const P = [0, py], A = [(Hh - py) / Math.tan(a * G.R), Hh], B = [(Hh + py) / Math.tan(b * G.R), -Hh];
      const far = Math.max(A[0], B[0]) + 1.8;
      const S = new Scene();
      S.p("P", P).p("A", A).p("B", B).p("AL", [A[0] - 1.5, Hh]).p("BL", [B[0] - 1.5, -Hh]);
      S.p("L1a", [-1.8, Hh]).p("L1b", [far, Hh]).p("L2a", [-1.8, -Hh]).p("L2b", [far, -Hh]).p("Pl", [-1.8, py]).p("Pr", [far, py]);
      S.seg("L1a", "L1b", { color: T.ink, width: 3.2 });
      S.seg("L2a", "L2b", { color: T.ink, width: 3.2 });
      S.para("L1a", "L1b", 1, { at: 0.1 });
      S.para("L2a", "L2b", 1, { at: 0.1 });
      S.label("L1b", "L₁", { kind: "plain", dir: [1, 0], gap: 6 });
      S.label("L2b", "L₂", { kind: "plain", dir: [1, 0], gap: 6 });
      S.seg("P", "A", { color: T.shape, width: 3.4 });
      S.seg("P", "B", { color: T.shape, width: 3.4 });
      S.dot("A", { name: "A" }); S.dot("B", { name: "B" }); S.dot("P", { name: "P", node: true });
      const unk = findSum ? "x" : which;
      (unk === "a" ? H.arcX : H.arcK)(S, "A", "AL", "P", a, { r: 24, marks: 1 });
      (unk === "b" ? H.arcX : H.arcK)(S, "B", "BL", "P", b, { r: 24, marks: 2 });
      (findSum ? H.arcX : H.arcK)(S, "P", "A", "B", total, { r: 34 });
      // trazo: la paralela por P (las rayitas dicen qué ángulos son iguales)
      S.seg("Pl", "Pr", { show: "aux", needs: "par", color: T.aux, width: 3, dash: [8, 5] });
      S.para("Pl", "Pr", 1, { show: "aux", needs: "par", color: T.aux, at: 0.1 });
      S.arc("P", "Pr", "A", { show: "aux", needs: "par", kind: "aux", value: a, r: 18, marks: 1 });
      S.arc("P", "Pr", "B", { show: "aux", needs: "par", kind: "aux", value: b, r: 18, marks: 2 });
      GX.randOrient(S, r, { rots: [0, 0, 90, 180, 270], jitter: 0 });
      const aux = { id: "par", kind: "dir", from: "P", rel: "parallel", ref: ["L1a", "L1b"], mode: "line", text: "Traza por P una paralela a L₁ y L₂" };
      const ans = findSum ? total : which === "a" ? a : b;
      const other = which === "a" ? b : a;
      const truth = () => findSum ? G.angleAt(S.pts.P, S.pts.A, S.pts.B) : which === "a" ? G.angleAt(S.pts.A, S.pts.AL, S.pts.P) : G.angleAt(S.pts.B, S.pts.BL, S.pts.P);
      return {
        scene: S, prompt: findSum ? "Las rectas L₁ y L₂ son paralelas. ¿Cuánto mide el ángulo x en P?" : "Las rectas L₁ y L₂ son paralelas. ¿Cuánto mide x?",
        answer: ans, fmt: D, step: 5,
        extras: findSum ? [Math.abs(a - b) || a + 10, 180 - total, a, b, total + 10] : [total, total + other, 180 - ans, ans + 10, ans - 10, Math.abs(total - 2 * other)],
        key: a + "," + b + (findSum ? "s" : which), truth,
        steps: findSum
          ? ["Traza por P una paralela a L₁ y L₂.", `Los ángulos alternos internos son iguales: arriba ${a}° y abajo ${b}°.`, `x = ${a}° + ${b}° = ${total}°`]
          : ["Traza por P una paralela a L₁ y L₂.", `El ángulo en P se parte en dos: ${other}° (alterno interno) y el otro, igual al que buscas.`, `${total}° = ${other}° + x`, `x = ${total}° − ${other}° = ${ans}°`],
        hint: "Una paralela por P copia los ángulos de abajo y de arriba (alternos internos): el ángulo en P es la suma.",
        aux, min: 5,
      };
    },
  });

  /* 12 · Reloj: ángulo entre las agujas */
  GX.defFamily({
    id: "ang_clock", world: 1, theorem: "clock", levels: [1, 2, 3], diff: 2, weight: 1.1,
    gen(r, lv) {
      let h, m;
      if (lv === 1) { h = r.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]); m = 0; }
      else if (lv === 2) { h = r.int(1, 12); m = r.pick([0, 30, 30]); if (m === 0 && (h === 12 || h === 6)) h = 3; }
      else { h = r.int(1, 12); m = r.pick([10, 20, 40, 50, 0, 30]); }
      const hourDeg = 90 - (30 * (h % 12) + 0.5 * m), minDeg = 90 - 6 * m;
      let d = Math.abs(((30 * (h % 12) + 0.5 * m) - 6 * m) % 360);
      d = Math.min(d, 360 - d);
      if (d < 15 || d > 175 || !Number.isInteger(d)) GX.invalid();
      const S = new Scene(), O = [0, 0];
      S.p("O", O);
      S.circle("O", 1, { fill: "rgba(255,255,255,0.07)", stroke: "rgba(230,238,255,0.8)", width: 3 });
      for (let i = 0; i < 12; i++) {
        const a = 90 - 30 * i, big = i % 3 === 0;
        S.seg(G.polar(O, a, big ? 0.84 : 0.9), G.polar(O, a, 0.97), { color: "rgba(230,238,255,0.85)", width: big ? 3 : 1.8 });
      }
      [[12, 90], [3, 0], [6, -90], [9, 180]].forEach(([t, a]) => S.label(G.polar(O, a, 0.68), String(t), { kind: "plain", fixed: true }));
      S.p("H", G.polar(O, hourDeg, 0.5)).p("M", G.polar(O, minDeg, 0.8));
      S.seg("O", "H", { color: T.shape4, width: 6 });
      S.seg("O", "M", { color: T.shape, width: 4 });
      S.arc("O", "H", "M", { label: "x", solved: d + "°", kind: "unknown", value: d, r: 26 });
      S.dot("O", { r: 5 });
      const time = h + ":" + String(m).padStart(2, "0");
      const hr = 30 * (h % 12) + 0.5 * m, mn = 6 * m;
      return {
        scene: S, prompt: `Son las ${time}. ¿Qué ángulo forman las agujas? (el menor)`, answer: d, fmt: D, step: 5,
        extras: [360 - d, 30 * (h % 12), Math.abs(30 * (h % 12) - 180), d + 15, d - 15], key: time,
        steps: m === 0
          ? [`Cada hora el reloj avanza 30° (360° ÷ 12).`, `Entre las 12 y las ${h}: ${h} × 30° = ${30 * h}°`, `El menor ángulo es x = ${d}°`]
          : [`La aguja de los minutos está en ${mn}° y la de las horas en ${hr}°.`, `Diferencia: ${Math.abs(hr - mn)}°`, `El menor ángulo es x = ${d}°`],
        hint: "Cada hora son 30° (una vuelta de 360° dividida en 12).",
      };
    },
  });
})();

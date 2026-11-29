/* =========================================================
   GeoMétrica · Mundo 2 · Triángulos
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { G, Scene, THEME: T } = GX;
  const D = GX.F.deg, H = GX.H, nm = GX.num;

  // ---------- ayudas ----------
  const polyTri = (S, names = ["A", "B", "C"], o = {}) => S.poly(names, Object.assign({ fill: T.shapeFill, stroke: T.shape, width: 3.4 }, o));
  const sideK = (S, a, b, v, o = {}) => S.sidelabel(a, b, nm(v) + " cm", Object.assign({ value: v }, o));
  const sideX = (S, a, b, v, o = {}) => S.sidelabel(a, b, "x", Object.assign({ kind: "unknown", solved: nm(v) + " cm", value: v }, o));
  // triángulo con lados BC=a, CA=b, AB=c  (A y B en el eje, C arriba)
  const triSides = (S, a, b, c, names = ["A", "B", "C"]) => {
    const A = [0, 0], B = [c, 0];
    const cx = (b * b + c * c - a * a) / (2 * c), cy = Math.sqrt(Math.max(0, b * b - cx * cx));
    const C = [cx, cy];
    S.p(names[0], A).p(names[1], B).p(names[2], C);
    return { A, B, C };
  };
  const validTri = (a, b, c) => a + b > c && a + c > b && b + c > a;
  const expr = (m, k) => (m === 1 ? "x" : m + "x") + (k > 0 ? " + " + k + "°" : k < 0 ? " − " + -k + "°" : "");

  // triángulo isósceles con vértice C arriba (CA = CB), ángulo del vértice p
  function isoScene(S, p, L = 6) {
    const C = [0, 0], A = G.polar(C, -90 - p / 2, L), B = G.polar(C, -90 + p / 2, L);
    S.p("A", A).p("B", B).p("C", C);
    polyTri(S);
    S.tick("C", "A", 1); S.tick("C", "B", 1);
    return { A, B, C };
  }

  /* 1 · Suma de los ángulos de un triángulo */
  GX.defFamily({
    id: "tri_sum", world: 2, theorem: "tri_sum", levels: [1, 2, 3], diff: 1, weight: 1.4,
    gen(r, lv) {
      const lo = lv === 1 ? 30 : 25;
      const a = GX.pickAngle(r, lv, lo, 110), b = GX.pickAngle(r, lv, lo, 110), c = 180 - a - b;
      if (c < lo || c > 120) GX.invalid();
      const S = new Scene();
      H.tri(S, a, b, 8);
      polyTri(S);
      const vals = { A: a, B: b, C: c }, nb = { A: ["B", "C"], B: ["C", "A"], C: ["A", "B"] };
      const unk = r.pick(["A", "B", "C"]);
      for (const v of ["A", "B", "C"]) (v === unk ? H.arcX : H.arcK)(S, v, nb[v][0], nb[v][1], vals[v]);
      GX.randOrient(S, r, { jitter: 25 });
      const o = ["A", "B", "C"].filter((v) => v !== unk).map((v) => vals[v]);
      const x = vals[unk];
      return {
        scene: S, prompt: "Los tres ángulos de un triángulo suman 180°. ¿Cuánto mide x?", answer: x, fmt: D, step: 5,
        extras: [180 - o[0], 180 - o[1], o[0] + o[1], 360 - o[0] - o[1], 90 - o[0] > 0 ? 90 - o[0] : x + 10], key: [a, b, c].join("-") + "x" + x,
        steps: ["Los tres ángulos de un triángulo suman 180°.", `${o[0]}° + ${o[1]}° + x = 180°`, `x = 180° − ${o[0] + o[1]}° = ${x}°`],
        hint: "Un triángulo siempre suma 180° entre sus tres ángulos.",
      };
    },
  });

  /* 2 · Ángulos con letras: x, 2x, 3x + 10° … */
  GX.defFamily({
    id: "tri_alg", world: 2, theorem: "tri_alg", levels: [3], diff: 3, weight: 1.1,
    gen(r) {
      const x = r.int(15, 55);
      const m2 = r.pick([1, 2, 2, 3]), m3 = r.pick([1, 2, 3, 4]);
      const k2 = r.pick([0, 10, 20, -10, -20]);
      const k3 = 180 - x * (1 + m2 + m3) - k2;
      const a2 = m2 * x + k2, a3 = m3 * x + k3;
      if (Math.abs(k3) > 50 || a2 < 20 || a3 < 20 || a2 > 125 || a3 > 125 || (m2 === 1 && k2 === 0) || (m3 === 1 && k3 === 0)) GX.invalid();
      if (Math.abs(a2 - x) < 8 || Math.abs(a3 - x) < 8 || Math.abs(a2 - a3) < 8) GX.invalid();
      const S = new Scene();
      H.tri(S, x, a2, 8);
      polyTri(S);
      H.arcX(S, "A", "B", "C", x);
      H.arcK(S, "B", "C", "A", a2, { label: expr(m2, k2) });
      H.arcK(S, "C", "A", "B", a3, { label: expr(m3, k3) });
      GX.randOrient(S, r, { jitter: 25 });
      const kk = k2 + k3, mm = 1 + m2 + m3;
      return {
        scene: S, prompt: "Los ángulos de un triángulo suman 180°. ¿Cuánto vale x?", answer: x, fmt: D, step: 5,
        extras: [Math.round(180 / mm), a2, a3, x + 10, x - 10], key: [m2, k2, m3, k3].join(",") + "x" + x,
        steps: ["Los tres ángulos suman 180°.", `x + (${expr(m2, k2)}) + (${expr(m3, k3)}) = 180°`, `${mm}x ${kk < 0 ? "−" : "+"} ${Math.abs(kk)}° = 180°  →  ${mm}x = ${180 - kk}°`, `x = ${x}°`],
        hint: "Suma las tres expresiones, igualas a 180° y despejas x.",
      };
    },
  });

  /* 3 · Isósceles: dos lados iguales ⇒ dos ángulos iguales  (con trazo opcional: la altura) */
  GX.defFamily({
    id: "tri_iso", world: 2, theorem: "iso", levels: [1, 2, 3], diff: 2, weight: 1.5,
    gen(r, lv) {
      const variant = r.weighted([["base", 1.2], ["apex", 1], ["other", lv === 1 ? 0.8 : 0.15]]);
      let p, q;
      if (variant === "base") { p = lv === 1 ? r.step(20, 140, 20) : lv === 2 ? r.step(20, 140, 10) : r.int(10, 70) * 2; q = (180 - p) / 2; }
      else { q = lv === 1 ? r.step(20, 80, 10) : lv === 2 ? r.step(20, 80, 5) : r.int(20, 80); p = 180 - 2 * q; }
      if (p === 60 || p === 90 && variant !== "base") GX.invalid();
      const S = new Scene();
      const { A, B, C } = isoScene(S, p);
      const rA = p >= 100 ? 20 : 28;
      let ans, steps, hint, extras, prompt;
      prompt = "El triángulo tiene dos lados iguales (las marcas lo indican). ¿Cuánto mide x?";
      if (variant === "base") {
        H.arcK(S, "C", "A", "B", p, { r: rA });
        H.arcX(S, "A", "B", "C", q);
        ans = q; extras = [p, 180 - p, 90 - p > 0 ? 90 - p : q + 10, q + 10, q - 10];
        steps = ["Dos lados iguales ⇒ los ángulos de la base son iguales.", `Los tres ángulos suman 180°: 2 · x + ${p}° = 180°`, `x = (180° − ${p}°) ÷ 2 = ${q}°`];
        hint = "Los dos ángulos de la base son iguales. Entre los tres suman 180°.";
      } else if (variant === "apex") {
        H.arcK(S, "A", "B", "C", q);
        H.arcX(S, "C", "A", "B", p, { r: rA });
        ans = p; extras = [q, 180 - q, 90 - q, 2 * q, p + 10, p - 10];
        steps = ["Dos lados iguales ⇒ los ángulos de la base son iguales.", `Los dos de la base miden ${q}° + ${q}° = ${2 * q}°`, `x = 180° − ${2 * q}° = ${p}°`];
        hint = "Los dos ángulos de la base son iguales. Entre los tres suman 180°.";
      } else {
        H.arcK(S, "A", "B", "C", q);
        H.arcX(S, "B", "C", "A", q);
        ans = q; extras = [180 - q, 90 - q, p, 2 * q, q + 10];
        steps = ["Dos lados iguales ⇒ los ángulos de la base son iguales.", `x = ${q}°`];
        hint = "En un triángulo isósceles, los ángulos de la base son iguales.";
      }
      let aux = null;
      if (lv >= 2 && variant !== "other") {
        const M = G.mid(A, B);
        S.p("M", M);
        S.dot("C", { node: true, name: "C" });
        S.seg("C", "M", { show: "aux", needs: "alt", color: T.aux, width: 3, dash: [8, 5] });
        S.right("M", "B", "C", { show: "aux", needs: "alt", color: T.aux, size: 9 });
        S.arc("C", "A", "M", { show: "aux", needs: "alt", kind: "aux", label: variant === "base" ? nm(p / 2) + "°" : "½x", value: p / 2, r: rA + 12 });
        S.arc("C", "M", "B", { show: "aux", needs: "alt", kind: "aux", label: variant === "base" ? nm(p / 2) + "°" : "½x", value: p / 2, r: rA + 12 });
        if (lv === 2) { S.dot("M", { node: true, name: "M" }); aux = { id: "alt", kind: "link", a: "C", b: "M", text: "Une C con el punto medio M de la base" }; }
        else aux = { id: "alt", kind: "dir", from: "C", rel: "perp", ref: ["A", "B"], mode: "line", text: "Traza la altura desde C (perpendicular a la base)" };
      }
      GX.randOrient(S, r, { jitter: 25 });
      return { scene: S, prompt, answer: ans, fmt: D, step: 5, extras, key: variant + p + q, steps, hint, aux };
    },
  });

  /* 4 · Equilátero (y combinaciones con cuadrado) */
  GX.defFamily({
    id: "tri_equi", world: 2, theorem: "equi", levels: [1, 2, 3], diff: 2, weight: 1,
    gen(r, lv) {
      const opts = lv === 1 ? ["plain", "line"] : lv === 2 ? ["line", "sq30"] : ["sq30", "sq75", "sq150"];
      const v = r.pick(opts);
      const S = new Scene();
      let ans, extras, steps, hint, prompt, key = v;
      if (v === "plain" || v === "line") {
        const s = 6, A = [0, 0], B = [s, 0], C = [s / 2, (s * Math.sqrt(3)) / 2];
        S.p("A", A).p("B", B).p("C", C);
        polyTri(S);
        S.tick("A", "B", 1); S.tick("B", "C", 1); S.tick("C", "A", 1);
        if (v === "plain") {
          H.arcX(S, "A", "B", "C", 60);
          ans = 60; extras = [30, 90, 120, 45];
          prompt = "El triángulo es equilátero (los tres lados iguales). ¿Cuánto mide x?";
          steps = ["Equilátero: tres lados iguales ⇒ tres ángulos iguales.", "180° ÷ 3 = 60°", "x = 60°"];
          hint = "Tres ángulos iguales que suman 180°.";
        } else {
          S.p("L", [-2.2, 0]).p("R", [s + 2.2, 0]);
          S.seg("L", "R", { color: T.ink, width: 3.2 });
          H.arcX(S, "B", "R", "C", 120);
          ans = 120; extras = [60, 30, 90, 240];
          prompt = "El triángulo es equilátero y se apoya sobre una recta. ¿Cuánto mide x?";
          steps = ["Equilátero: cada ángulo interior mide 60°.", "Sobre una recta: x + 60° = 180°", "x = 180° − 60° = 120°"];
          hint = "Cada ángulo de un equilátero mide 60°. Sobre una recta suman 180°.";
        }
      } else {
        const s = 6, hgt = (s * Math.sqrt(3)) / 2;
        S.p("A", [0, 0]).p("B", [s, 0]).p("C", [s, s]).p("D", [0, s]).p("E", [s / 2, hgt]);
        S.poly(["A", "B", "C", "D"], { fill: "rgba(183,148,255,0.12)", stroke: T.shape2, width: 3.2 });
        S.seg("A", "E", { color: T.shape, width: 3.2 }); S.seg("B", "E", { color: T.shape, width: 3.2 });
        S.tick("A", "B", 1); S.tick("B", "E", 1); S.tick("A", "E", 1);
        S.right("C", "D", "B", { size: 11 });
        S.dot("A", { name: "A" }); S.dot("B", { name: "B" }); S.dot("C", { name: "C" }); S.dot("D", { name: "D" }); S.dot("E", { name: "E" });
        prompt = "ABCD es un cuadrado y ABE es un triángulo equilátero.";
        if (v === "sq30") {
          S.seg("D", "A", { color: T.shape2, width: 3.2 });
          H.arcX(S, "A", "E", "D", 30);
          ans = 30; extras = [60, 45, 15, 90, 120];
          prompt += " ¿Cuánto mide x?";
          steps = ["En A hay un ángulo recto: 90°.", "El triángulo equilátero ocupa 60° de esa esquina.", "x = 90° − 60° = 30°"];
          hint = "El ángulo recto del cuadrado se reparte: una parte es la del equilátero (60°).";
        } else {
          S.seg("E", "D", { color: T.shape4, width: 3.2 });
          if (v === "sq75") {
            H.arcX(S, "E", "A", "D", 75);
            ans = 75; extras = [30, 60, 45, 150, 80];
            prompt += " ¿Cuánto mide x?";
            steps = ["El ángulo DAE mide 90° − 60° = 30°.", "AD = AE (lados del cuadrado y del equilátero): el triángulo ADE es isósceles.", "x = (180° − 30°) ÷ 2 = 75°"];
            hint = "Mira el triángulo ADE: AD y AE son iguales. Primero halla el ángulo en A.";
          } else {
            S.seg("E", "C", { color: T.shape4, width: 3.2 });
            H.arcX(S, "E", "D", "C", 150, { r: 14 }); S.meta.pad = [40, 34];
            ans = 150; extras = [60, 75, 120, 30, 135];
            prompt += " ¿Cuánto mide x?";
            steps = ["El ángulo AEB mide 60° (equilátero).", "ADE y BCE son isósceles: ∠AED = ∠BEC = 75°.", "Una vuelta son 360°: x = 360° − 60° − 75° − 75° = 150°"];
            hint = "Alrededor de E suman 360°. Los triángulos ADE y BCE son isósceles.";
          }
        }
      }
      GX.randOrient(S, r, { jitter: 20 });
      return { scene: S, prompt, answer: ans, fmt: D, step: 5, extras, key, steps, hint };
    },
  });

  /* 5 · Triángulo rectángulo */
  GX.defFamily({
    id: "tri_right", world: 2, theorem: "tri_right", levels: [1, 2, 3], diff: 1, weight: 1.2,
    gen(r, lv) {
      const alt = lv === 3 && r.chance(0.55);
      const S = new Scene();
      if (!alt) {
        const a = GX.pickAngle(r, lv, 20, 70, [45]);
        const b = 90 - a;
        H.tri(S, a, b, 8);
        polyTri(S);
        S.right("C", "A", "B", { size: 11 });
        const swap = r.chance(0.5);
        if (swap) { H.arcK(S, "B", "C", "A", b); H.arcX(S, "A", "B", "C", a); } else { H.arcK(S, "A", "B", "C", a); H.arcX(S, "B", "C", "A", b); }
        GX.randOrient(S, r, { jitter: 25 });
        const k = swap ? b : a, x = swap ? a : b;
        return {
          scene: S, prompt: "Es un triángulo rectángulo (tiene un ángulo de 90°). ¿Cuánto mide x?", answer: x, fmt: D, step: 5,
          extras: [k, 180 - k, 90 + k, 180 - 90 - k + 10, x + 10], key: "r" + k + (swap ? "s" : ""),
          steps: ["Los ángulos de un triángulo suman 180°.", "El recto ya ocupa 90°: los otros dos suman 90°.", `x = 90° − ${k}° = ${x}°`],
          hint: "En un triángulo rectángulo, los dos ángulos agudos suman 90°.",
        };
      }
      // altura sobre la hipotenusa: x = el ángulo opuesto
      const b = GX.pickAngle(r, 3, 25, 65, [45]), a = 90 - b;
      const { A, B, C } = H.tri(S, a, b, 9, ["A", "B", "C"]);
      S.p("Hh", [C[0], 0]);
      polyTri(S);
      S.seg("C", "Hh", { color: T.shape4, width: 3.2 });
      S.right("C", "A", "B", { size: 10 }); S.right("Hh", "A", "C", { size: 9 });
      S.dot("C", { name: "C" }); S.dot("A", { name: "A" }); S.dot("B", { name: "B" }); S.dot("Hh", { name: "H" });
      H.arcK(S, "B", "C", "A", b);
      H.arcX(S, "C", "A", "Hh", b, { r: 24 });
      GX.randOrient(S, r, { jitter: 25 });
      return {
        scene: S, prompt: "ABC es rectángulo en C y CH es la altura (perpendicular a AB). ¿Cuánto mide x?", answer: b, fmt: D, step: 5,
        extras: [a, 90 - b + 10, 180 - b, 90 + b, b + 10], key: "alt" + b,
        steps: [`En el triángulo ABC: el ángulo en A mide 90° − ${b}° = ${a}°.`, `En el triángulo ACH (recto en H): x = 90° − ${a}°`, `x = ${b}°`],
        hint: "Primero halla el ángulo en A (triángulo grande); luego usa el triángulo pequeño ACH.",
      };
    },
  });

  /* 6 · Ángulo exterior  (con trazo opcional: una paralela por B) */
  GX.defFamily({
    id: "tri_ext", world: 2, theorem: "tri_ext", levels: [2, 3], diff: 2, weight: 1.4,
    gen(r, lv) {
      const a = GX.pickAngle(r, lv, 30, 85), c = GX.pickAngle(r, lv, 30, 85), b = 180 - a - c;
      if (b < 30 || b > 120) GX.invalid();
      const ext = a + c;
      const findExt = lv === 2 ? r.chance(0.7) : r.chance(0.45);
      const S = new Scene();
      const len = 8;
      const { A, B, C } = H.tri(S, a, b, len);
      S.p("E", [len + 3.2, 0]);
      polyTri(S);
      S.seg("B", "E", { color: T.ink, width: 3.2 });
      H.arcK(S, "A", "B", "C", a);
      if (findExt) { H.arcK(S, "C", "A", "B", c); H.arcX(S, "B", "E", "C", ext, { r: 30 }); }
      else { H.arcX(S, "C", "A", "B", c); H.arcK(S, "B", "E", "C", ext, { r: 30 }); }
      // trazo: paralela a AC por B
      const dir = G.norm(G.sub(C, A));
      S.p("F", G.add(B, G.mul(dir, 4.2)));
      S.dot("A", { name: "A" }); S.dot("C", { name: "C" }); S.dot("B", { node: true, name: "B" });
      S.seg("B", "F", { show: "aux", needs: "par", color: T.aux, width: 3, dash: [8, 5] });
      S.para("A", "C", 1, { show: "aux", needs: "par", color: T.aux });
      S.para("B", "F", 1, { show: "aux", needs: "par", color: T.aux, at: 0.55 });
      S.arc("B", "E", "F", { show: "aux", needs: "par", kind: "aux", label: a + "°", value: a, r: 20 });
      S.arc("B", "F", "C", { show: "aux", needs: "par", kind: "aux", label: findExt ? c + "°" : "x", value: c, r: 20 });
      GX.randOrient(S, r, { jitter: 25 });
      const aux = { id: "par", kind: "dir", from: "B", rel: "parallel", ref: ["A", "C"], mode: "line", text: "Traza por B una paralela a AC" };
      return {
        scene: S, prompt: findExt ? "Se prolongó el lado AB. ¿Cuánto mide el ángulo exterior x?" : "Se prolongó el lado AB. ¿Cuánto mide x?",
        answer: findExt ? ext : c, fmt: D, step: 5,
        extras: findExt ? [180 - ext, a, c, 180 - a, ext + 10] : [ext + a, 180 - ext, a, ext, c + 10], key: a + "," + c + (findExt ? "e" : "i"),
        steps: findExt
          ? ["El ángulo exterior es igual a la suma de los dos interiores que no lo tocan.", `x = ${a}° + ${c}° = ${ext}°`]
          : ["El ángulo exterior es igual a la suma de los dos interiores que no lo tocan.", `${ext}° = ${a}° + x`, `x = ${ext}° − ${a}° = ${c}°`],
        hint: "Un ángulo exterior vale lo mismo que la suma de los dos ángulos interiores que no lo tocan.",
        aux,
      };
    },
  });

  /* 7 · Clasificar triángulos (por lados en nivel 1, por ángulos en nivel 2) */
  GX.defFamily({
    id: "tri_classify", world: 2, theorem: "tri_classify", levels: [1, 2], diff: 1, weight: 1.1,
    gen(r, lv) {
      const S = new Scene();
      if (lv === 1) {
        const type = r.pick(["Equilátero", "Isósceles", "Isósceles", "Escaleno", "Escaleno"]);
        let a, b, c;
        if (type === "Equilátero") { a = b = c = r.int(4, 9); }
        else if (type === "Isósceles") { a = b = r.int(5, 10); c = r.int(3, 9); if (c === a) GX.invalid(); }
        else { a = r.int(4, 9); b = r.int(5, 10); c = r.int(6, 11); if (a === b || b === c || a === c) GX.invalid(); }
        if (!validTri(a, b, c)) GX.invalid();
        // se muestran los tres lados en cm; el nombre sale de comparar
        triSides(S, a, b, c);
        polyTri(S);
        sideK(S, "B", "C", a); sideK(S, "C", "A", b); sideK(S, "A", "B", c);
        GX.randOrient(S, r, { jitter: 25 });
        const why = { Equilátero: "Los tres lados son iguales.", Isósceles: "Tiene dos lados iguales (y uno distinto).", Escaleno: "Los tres lados son distintos." };
        return {
          scene: S, prompt: "Según la longitud de sus lados, ¿cómo es este triángulo?", kind: "choice", answer: type,
          options: GX.makeChoices(r, type, ["Equilátero", "Isósceles", "Escaleno"], { shuffle: false }),
          key: type + [a, b, c].sort().join("-"), steps: [why[type], "Equilátero: 3 iguales · Isósceles: 2 iguales · Escaleno: ninguno"],
          hint: "Compara los números: ¿cuántos lados son iguales?",
        };
      }
      const type = r.pick(["Acutángulo", "Rectángulo", "Obtusángulo", "Acutángulo", "Obtusángulo"]);
      let a, b, c;
      if (type === "Rectángulo") { a = r.step(25, 65, 5); b = 90 - a; c = 90; }
      else if (type === "Acutángulo") { a = r.step(45, 80, 5); b = r.step(45, 80, 5); c = 180 - a - b; if (c < 40 || c >= 90) GX.invalid(); }
      else { c = r.step(100, 140, 5); a = r.step(20, 180 - c - 20, 5); b = 180 - c - a; if (b < 15) GX.invalid(); }
      H.tri(S, a, b, 8);
      polyTri(S);
      H.arcK(S, "A", "B", "C", a, { r: 20 }); H.arcK(S, "B", "C", "A", b, { r: 20 }); H.arcK(S, "C", "A", "B", c, { r: 20 });
      if (type === "Rectángulo") S.right("C", "A", "B", { size: 10 });
      GX.randOrient(S, r, { jitter: 25 });
      const why = { Acutángulo: "Los tres ángulos miden menos de 90°.", Rectángulo: "Tiene un ángulo de 90°.", Obtusángulo: "Tiene un ángulo de más de 90°." };
      return {
        scene: S, prompt: "Según sus ángulos, ¿cómo es este triángulo?", kind: "choice", answer: type,
        options: GX.makeChoices(r, type, ["Acutángulo", "Rectángulo", "Obtusángulo"], { shuffle: false }),
        key: type + [a, b, c].sort().join("-"), steps: [why[type], "Acutángulo: todos agudos · Rectángulo: uno de 90° · Obtusángulo: uno mayor que 90°"],
        hint: "Mira el ángulo más grande: ¿es menor, igual o mayor que 90°?",
      };
    },
  });

  /* 8 · Perímetro de un triángulo */
  GX.defFamily({
    id: "tri_perim", world: 2, theorem: "tri_perim", levels: [1, 2, 3], diff: 1, weight: 1,
    gen(r, lv) {
      const S = new Scene();
      const mode = lv === 1 ? r.pick(["sum", "sum", "equi"]) : lv === 2 ? r.pick(["sum", "iso", "isoP"]) : r.pick(["iso", "isoP", "isoP", "equiP"]);
      let a, b, c, ans, prompt, steps, extras, key, hint;
      if (mode === "sum") {
        a = r.int(3, lv === 1 ? 8 : 14); b = r.int(3, lv === 1 ? 8 : 14); c = r.int(3, lv === 1 ? 8 : 14);
        if (!validTri(a, b, c)) GX.invalid();
        triSides(S, a, b, c); polyTri(S);
        sideK(S, "B", "C", a); sideK(S, "C", "A", b); sideK(S, "A", "B", c);
        ans = a + b + c; prompt = "¿Cuál es el perímetro del triángulo? (la suma de sus lados)";
        extras = [a + b, b + c, a + c, ans + 2, ans - 2, 2 * (a + b)]; key = [a, b, c].sort().join("-");
        steps = ["El perímetro es la suma de todos los lados.", `${a} + ${b} + ${c} = ${ans}`]; hint = "Perímetro = suma de los tres lados.";
      } else if (mode === "equi") {
        a = r.int(3, 9); triSides(S, a, a, a); polyTri(S); S.tick("A", "B", 1); S.tick("B", "C", 1); S.tick("C", "A", 1);
        sideK(S, "A", "B", a);
        ans = 3 * a; prompt = "El triángulo es equilátero. ¿Cuál es su perímetro?";
        extras = [a, 2 * a, a * a, ans + 3]; key = "e" + a;
        steps = ["Equilátero: tres lados iguales.", `3 × ${a} = ${ans}`]; hint = "Los tres lados miden lo mismo: multiplica por 3.";
      } else if (mode === "iso") {
        a = r.int(5, lv === 2 ? 11 : 16); c = r.int(3, 2 * a - 1); if (c === a) GX.invalid();
        triSides(S, a, a, c); polyTri(S); S.tick("B", "C", 1); S.tick("C", "A", 1);
        sideK(S, "B", "C", a); sideK(S, "A", "B", c);
        ans = 2 * a + c; prompt = "El triángulo es isósceles (dos lados iguales). ¿Cuál es su perímetro?";
        extras = [a + c, 2 * a, a + 2 * c, ans + 2, ans - a]; key = "i" + a + "," + c;
        steps = ["Los dos lados iguales miden lo mismo.", `${a} + ${a} + ${c} = ${ans}`]; hint = "Hay dos lados iguales: suma los dos y la base.";
      } else if (mode === "isoP") {
        a = r.int(5, 14); c = r.int(3, 2 * a - 1); if (c === a) GX.invalid();
        triSides(S, a, a, c); polyTri(S); S.tick("B", "C", 1); S.tick("C", "A", 1);
        sideK(S, "B", "C", a); sideX(S, "A", "B", c);
        ans = c; prompt = "Es isósceles y su perímetro mide " + nm(2 * a + c) + " cm. ¿Cuánto mide la base x?";
        extras = [a, 2 * a + c - a, 2 * a, c + 2, c - 2]; key = "ip" + a + "," + c;
        steps = ["Perímetro = suma de los lados.", `${a} + ${a} + x = ${2 * a + c}`, `x = ${2 * a + c} − ${2 * a} = ${c}`]; hint = "Resta del perímetro los dos lados iguales.";
      } else {
        a = r.int(4, 16);
        triSides(S, a, a, a); polyTri(S); S.tick("A", "B", 1); S.tick("B", "C", 1); S.tick("C", "A", 1);
        sideX(S, "A", "B", a);
        ans = a; prompt = "El triángulo es equilátero y su perímetro mide " + nm(3 * a) + " cm. ¿Cuánto mide cada lado?";
        extras = [3 * a - 6, 3 * a, a + 2, a - 2]; key = "ep" + a;
        steps = ["Los tres lados son iguales.", `${3 * a} ÷ 3 = ${a}`]; hint = "Reparte el perímetro entre los tres lados iguales.";
      }
      GX.randOrient(S, r, { jitter: 25 });
      return { scene: S, prompt, answer: ans, fmt: GX.F.cm, step: lv === 1 ? 1 : 2, extras, key, steps, hint, min: 1 };
    },
  });

  /* 9 · Desigualdad triangular */
  GX.defFamily({
    id: "tri_ineq", world: 2, theorem: "ineq", levels: [2, 3], diff: 2, weight: 1,
    gen(r, lv) {
      const S = new Scene();
      if (lv === 2) {
        const yes = r.chance(0.5);
        let a = r.int(3, 9), b = r.int(3, 9), c;
        if (yes) { c = r.int(Math.abs(a - b) + 1, a + b - 1); } else { c = a + b + r.int(0, 4); if (r.chance(0.5)) c = a + b; }
        const lens = r.shuffle([a, b, c]);
        const cols = [T.shape, T.shape4, T.shape2];
        const gap = 0.24 * Math.max(...lens) + 0.6;
        lens.forEach((L, i) => {
          S.p("p" + i, [0, -i * gap]).p("q" + i, [L, -i * gap]);
          S.seg("p" + i, "q" + i, { color: cols[i], width: 6 });
          S.dot("p" + i, { r: 3.5 }); S.dot("q" + i, { r: 3.5 });
          sideK(S, "p" + i, "q" + i, L, { away: "p" + (i === 2 ? 1 : i + 1) });
        });
        const ans = yes ? "Sí" : "No";
        const [s1, s2, s3] = [a, b, c].sort((u, v) => u - v);
        return {
          scene: S, prompt: "¿Se puede armar un triángulo con estas tres varillas?", kind: "choice", answer: ans,
          options: GX.makeChoices(r, ans, ["Sí", "No"], { shuffle: false }), key: [a, b, c].sort().join("-"),
          steps: ["Para cerrar el triángulo, las dos varillas más cortas deben sumar MÁS que la más larga.", `${s1} + ${s2} = ${s1 + s2}  y la más larga mide ${s3}`, yes ? `${s1 + s2} > ${s3}: sí se puede.` : `${s1 + s2} no es mayor que ${s3}: no alcanza.`],
          hint: "Suma las dos varillas más cortas: ¿pasan a la más larga?",
        };
      }
      // nivel 3: ¿entre qué valores está el tercer lado?
      const a = r.int(4, 12), b = r.int(2, 11); if (a === b) GX.invalid();
      const lo = Math.abs(a - b), hi = a + b;
      const t = r.int(lo + 1, hi - 1);
      triSides(S, t, b, a); polyTri(S);
      S.sidelabel("A", "B", nm(a) + " cm", { value: a });
      S.sidelabel("C", "A", nm(b) + " cm", { value: b });
      S.sidelabel("B", "C", "x", { kind: "unknown", solved: "entre " + lo + " y " + hi });
      GX.randOrient(S, r, { jitter: 25 });
      const ans = `entre ${lo} y ${hi} cm`;
      const wrong = [`entre ${a} y ${b} cm`, `entre 0 y ${hi} cm`, `entre ${lo} y ${hi + a} cm`, `entre ${lo + 1} y ${hi - 1} cm`, `entre ${hi} y ${a * b} cm`, `entre ${Math.max(1, lo - 1)} y ${hi + 1} cm`].filter((w) => w !== ans);
      const set = [...new Set(wrong)].slice(0, 3);
      return {
        scene: S, prompt: "Dos lados de un triángulo miden " + a + " cm y " + b + " cm. ¿Entre qué valores puede medir el tercer lado x?", kind: "choice", answer: ans,
        options: GX.makeChoices(r, ans, [ans, ...set]), key: a + "," + b,
        steps: ["El tercer lado debe ser menor que la suma de los otros dos…", `x < ${a} + ${b} = ${hi}`, `…y mayor que su diferencia: x > ${Math.max(a, b)} − ${Math.min(a, b)} = ${lo}`],
        hint: "Menor que la suma de los otros dos y mayor que su diferencia.",
      };
    },
  });

  /* 10 · Base media: une los puntos medios de dos lados */
  GX.defFamily({
    id: "tri_mid", world: 2, theorem: "mid", levels: [2, 3], diff: 3, weight: 1.1,
    gen(r, lv) {
      const bc = r.int(3, 11) * 2;
      const wantBase = r.chance(0.5);
      const S = new Scene();
      const a = GX.pickAngle(r, 2, 45, 80), b = GX.pickAngle(r, 2, 45, 80);
      const bw = bc;
      const { A, B, C } = H.tri(S, b, a, bw, ["B", "C", "A"]); // base BC horizontal, vértice A arriba
      const D_ = G.mid(S.pts.B, S.pts.A), E_ = G.mid(S.pts.C, S.pts.A);
      S.p("D", D_).p("E", E_);
      polyTri(S, ["A", "B", "C"]);
      S.seg("D", "E", { color: T.shape4, width: 3.4 });
      S.tick("B", "D", 1); S.tick("D", "A", 1); S.tick("C", "E", 2); S.tick("E", "A", 2);
      S.dot("A", { name: "A" }); S.dot("B", { name: "B" }); S.dot("C", { name: "C" }); S.dot("D", { name: "D" }); S.dot("E", { name: "E" });
      let ans, prompt, steps;
      if (wantBase) { sideK(S, "B", "C", bc); sideX(S, "D", "E", bc / 2); ans = bc / 2; prompt = "D y E son los puntos medios de AB y AC (lo indican las marcas). Si BC mide " + bc + " cm, ¿cuánto mide DE?"; steps = ["El segmento que une los puntos medios mide la mitad del tercer lado.", `DE = ${bc} ÷ 2 = ${bc / 2} cm`]; }
      else { sideK(S, "D", "E", bc / 2); sideX(S, "B", "C", bc); ans = bc; prompt = "D y E son los puntos medios de AB y AC (lo indican las marcas). Si DE mide " + bc / 2 + " cm, ¿cuánto mide BC?"; steps = ["DE mide la mitad de BC, así que BC mide el doble.", `BC = 2 × ${bc / 2} = ${bc} cm`]; }
      GX.randOrient(S, r, { jitter: 20 });
      return {
        scene: S, prompt, answer: ans, fmt: GX.F.cm, step: 2, extras: wantBase ? [bc, bc / 4, bc / 2 + 2, bc * 2] : [bc / 2, bc * 2, bc + 2, bc - 2], key: (wantBase ? "b" : "d") + bc,
        steps, hint: "El segmento entre los puntos medios es paralelo al otro lado y mide la mitad.",
      };
    },
  });

  /* 11 · Teorema de Tales: una paralela a la base */
  GX.defFamily({
    id: "tri_thales", world: 2, theorem: "thales", levels: [3], diff: 3, weight: 1.2,
    gen(r) {
      const gcd = (x, y) => (y ? gcd(y, x % y) : x);
      const p0 = r.int(1, 4), q0 = r.int(2, 5);
      if (p0 === q0 || gcd(p0, q0) > 1) GX.invalid();
      const [k1, k2] = r.pick([[2, 3], [3, 2], [1, 2], [2, 1]]);
      const ad = p0 * k1, db = q0 * k1, ae = p0 * k2, ec = q0 * k2, ab = ad + db, ac = ae + ec, m = ad, n = db, u = k2;
      const S = new Scene();
      const ang = r.int(48, 72);
      const A = [0, 0], B = G.polar(A, -90 - ang / 2 + 2, ab), C = G.polar(A, -90 + ang / 2 + 2, ac);
      S.p("A", A).p("B", B).p("C", C);
      const Dp = G.lerp(A, B, ad / ab), Ep = G.lerp(A, C, ae / ac);
      S.p("D", Dp).p("E", Ep);
      polyTri(S);
      S.seg("D", "E", { color: T.shape4, width: 3.4 });
      S.para("D", "E", 1); S.para("B", "C", 1, { at: 0.35 });
      S.dot("A", { name: "A" }); S.dot("B", { name: "B" }); S.dot("C", { name: "C" }); S.dot("D", { name: "D" }); S.dot("E", { name: "E" });
      const ask = r.pick(["EC", "DB", "AE", "AD"]);
      const lab = { AD: ad, DB: db, AE: ae, EC: ec };
      const segs = { AD: ["A", "D"], DB: ["D", "B"], AE: ["A", "E"], EC: ["E", "C"] };
      for (const k of Object.keys(lab)) { const [p, q] = segs[k]; if (k === ask) sideX(S, p, q, lab[k]); else sideK(S, p, q, lab[k]); }
      GX.randOrient(S, r, { jitter: 20 });
      const rel = { EC: [`${ad}/${db} = ${ae}/x`, `x = ${db} × ${ae} ÷ ${ad}`], DB: [`${ad}/x = ${ae}/${ec}`, `x = ${ad} × ${ec} ÷ ${ae}`], AE: [`${ad}/${db} = x/${ec}`, `x = ${ad} × ${ec} ÷ ${db}`], AD: [`x/${db} = ${ae}/${ec}`, `x = ${db} × ${ae} ÷ ${ec}`] }[ask];
      const ans = lab[ask];
      return {
        scene: S, prompt: "DE es paralela a BC. ¿Cuánto mide el segmento marcado x?", answer: ans, fmt: GX.F.cm, step: 1,
        extras: [ad + db, ae + ec, ans + 2, ans - 2, ae - ad + db, ab, ec - db],
        key: ask + m + "," + n + "," + u,
        steps: ["Una paralela a la base corta los lados en partes proporcionales.", rel[0], rel[1] + ` = ${ans}`],
        hint: "Las partes de los dos lados son proporcionales: arriba/abajo es igual en ambos lados.",
      };
    },
  });
})();

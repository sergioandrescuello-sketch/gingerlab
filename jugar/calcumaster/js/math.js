/* =========================================================
   CalcuMaster · generador de operaciones (sin DOM: sirve en la app y en las pruebas)

   Cada pregunta: { expr, answer, steps: ["8 − 5 = 3", …], opts: [4 números], idx }
   · expr se muestra tal cual (×, ÷, −).
   · opts trae la respuesta y «trampas» creíbles (por ejemplo, el resultado de
     calcular todo de izquierda a derecha, sin respetar el orden de las operaciones).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  const SYM = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  const PREC = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const N = (v) => ({ v });
  const O = (op, l, r, paren = false) => ({ op, l, r, paren });
  const P = (node) => Object.assign({}, node, { paren: true });
  const calc = (op, a, b) => (op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : a / b);
  GX.SYM = SYM;
  GX.fmtN = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));

  /* ---------- Árbol de la operación ---------- */
  const show = (n) => {
    if (n.v !== undefined) return GX.fmtN(n.v);
    const s = `${show(n.l)} ${SYM[n.op]} ${show(n.r)}`;
    return n.paren ? `(${s})` : s;
  };
  // resuelve respetando el orden y anota cada paso
  function solve(n, steps) {
    if (n.v !== undefined) return n.v;
    const a = solve(n.l, steps), b = solve(n.r, steps);
    const c = calc(n.op, a, b);
    steps.push(`${GX.fmtN(a)} ${SYM[n.op]} ${GX.fmtN(b)} = ${GX.fmtN(c)}`);
    return c;
  }
  // lista plana de fichas (números, operaciones y grupos entre paréntesis)
  function tokens(n, keepParen) {
    if (n.v !== undefined) return [n.v];
    const t = [...tokens(n.l, keepParen), n.op, ...tokens(n.r, keepParen)];
    return keepParen && n.paren ? [t] : t;
  }
  // error típico: calcular de izquierda a derecha, sin prioridad
  function leftToRight(t) {
    const val = (x) => (Array.isArray(x) ? leftToRight(x) : x);
    let acc = val(t[0]);
    for (let i = 1; i < t.length; i += 2) acc = calc(t[i], acc, val(t[i + 1]));
    return acc;
  }
  // error típico: olvidar los paréntesis y respetar solo la prioridad
  function noParen(t) {
    const vals = [t[0]], ops = [];
    for (let i = 1; i < t.length; i += 2) {
      const op = t[i], x = t[i + 1];
      if (PREC[op] === 2) vals.push(calc(op, vals.pop(), x));
      else { ops.push(op); vals.push(x); }
    }
    let acc = vals[0];
    ops.forEach((op, i) => (acc = calc(op, acc, vals[i + 1])));
    return acc;
  }

  /* ---------- Opciones ---------- */
  GX.makeOptions = (answer, traps, rng) => {
    const set = new Set([answer]);
    const ok = (x) => Number.isInteger(x) && x !== answer && !set.has(x) && (answer < 0 || x >= 0);
    rng.shuffle(traps).forEach((x) => { if (set.size < 3 && ok(x)) set.add(x); });
    const near = [1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 4, -4, 20, -20, 6, -6, 9, -9, 11, -11];
    // también dígitos invertidos (54 ↔ 45), un error muy común
    const rev = Math.abs(answer) >= 10 ? Number(String(Math.abs(answer)).split("").reverse().join("")) * Math.sign(answer) : null;
    if (rev !== null && ok(rev) && rng.chance(0.5)) set.add(rev);
    for (const d of rng.shuffle(near)) { if (set.size >= 4) break; if (ok(answer + d)) set.add(answer + d); }
    let k = 7;
    while (set.size < 4) { if (ok(answer + k)) set.add(answer + k); k++; }
    const opts = rng.shuffle([...set]);
    return { opts, idx: opts.indexOf(answer) };
  };
  const pack = (expr, answer, steps, traps, rng) => Object.assign({ expr, answer, steps }, GX.makeOptions(answer, traps, rng));

  function fromTree(t, rng) {
    const steps = [];
    const answer = solve(t, steps);
    const traps = [leftToRight(tokens(t, true)), leftToRight(tokens(t, false)), noParen(tokens(t, false))];
    return pack(show(t), answer, steps, traps, rng);
  }

  /* ---------- Reto del 1 %: orden de las operaciones ---------- */
  // d = dificultad 0..4 (sube durante la partida)
  GX.qOrder = (rng, d = 0) => {
    const s = [9, 12, 15, 20, 25][d], m = [6, 9, 9, 12, 12][d];
    const I = (a, b) => rng.int(a, b);
    const T = [
      () => O("+", N(I(2, s)), O("*", N(I(2, m)), N(I(2, m)))),                                   // a + b × c
      () => O("-", O("*", N(I(3, m + 3)), N(I(2, m))), O("*", N(I(2, m)), N(I(2, 6)))),           // a × b − c × d
      () => { const b = I(1, 9); return O("*", P(O("-", N(b + I(1, 6)), N(b))), P(O("+", N(I(1, 9)), N(I(1, 9))))); }, // (a − b) × (c + d)
      () => O("+", O("-", N(I(20, 40 + s)), O("*", N(I(2, 6)), N(I(2, 6)))), N(I(2, s))),          // a − b × c + d
      () => { const c = I(2, m), q = I(2, m); return O("+", N(I(2, s)), O("/", N(c * q), N(c))); }, // a + b ÷ c
      () => O("-", O("*", N(I(2, 9)), P(O("+", N(I(2, 9)), N(I(2, 9))))), N(I(1, s))),            // a × (b + c) − d
      () => { const b = I(2, 6), q = I(2, 8); return O("*", O("/", N(b * q), N(b)), N(I(2, 6))); }, // a ÷ b × c
      () => { const c = I(1, 5); return O("-", N(I(30, 60 + s)), O("*", P(O("-", N(c + I(1, 5)), N(c))), N(I(2, 9)))); }, // a − (b − c) × d
      () => { const c = I(2, 6), q = I(2, 9); return O("+", O("/", P(O("+", N(c * q - 3), N(3))), N(c)), O("*", N(I(2, 9)), N(I(2, 9)))); }, // (a + b) ÷ c + d × e
      () => O("+", O("*", N(I(2, 9)), N(I(2, 9))), O("*", N(I(2, 9)), N(I(2, 9)))),               // a × b + c × d
    ];
    const pool = d <= 1 ? T.slice(0, 6) : T;
    for (let t = 0; t < 30; t++) {
      const q = fromTree(rng.pick(pool)(), rng);
      if (Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 999) return q;
    }
    return fromTree(T[0](), rng);
  };

  /* ---------- Cálculo rápido (Contrarreloj y Duelo) ---------- */
  GX.qQuick = (rng, d = 0) => {
    const I = (a, b) => rng.int(a, b);
    const R = [[9, 9, 12], [30, 12, 20], [99, 12, 50], [200, 15, 99], [500, 19, 150]][Math.min(d, 4)];
    const op = rng.weighted([["+", 3], ["-", 3], ["*", 3], ["/", 2]]);
    let t;
    if (op === "+") t = O("+", N(I(2, R[0])), N(I(2, R[0])));
    else if (op === "-") { const a = I(5, R[0] + 9), b = I(1, a - 1); t = O("-", N(a), N(b)); }
    else if (op === "*") t = O("*", N(I(2, R[1])), N(I(2, 9 + d)));
    else { const b = I(2, 9 + d), q = I(2, R[1]); t = O("/", N(b * q), N(b)); }
    // en niveles altos, a veces tres números
    if (d >= 3 && rng.chance(0.35)) t = O(rng.pick(["+", "-"]), t, N(I(2, 30)));
    const q = fromTree(t, rng);
    return q.answer >= 0 ? q : GX.qQuick(rng, d);
  };

  /* ---------- Completa el número ---------- */
  GX.qMissing = (rng, d = 0) => {
    const I = (a, b) => rng.int(a, b);
    const R = [[9, 20], [12, 50], [15, 99], [19, 200], [25, 500]][Math.min(d, 4)];
    const kind = rng.pick(["*", "*", "/", "+", "-"]);
    const H = "□";
    let expr, answer, steps, traps;
    if (kind === "*") {
      const a = I(3, R[0]), b = I(3, 9 + d), c = a * b;
      const left = rng.chance(0.5);
      expr = left ? `${H} × ${b} = ${c}` : `${a} × ${H} = ${c}`;
      answer = left ? a : b;
      steps = [`${c} ÷ ${left ? b : a} = ${answer}`];
      traps = [c - (left ? b : a), c + (left ? b : a), answer + 1, answer - 1];
    } else if (kind === "/") {
      const b = I(2, 9 + d), q = I(2, R[0]), a = b * q;
      const first = rng.chance(0.5);
      expr = first ? `${H} ÷ ${b} = ${q}` : `${a} ÷ ${H} = ${q}`;
      answer = first ? a : b;
      steps = [first ? `${q} × ${b} = ${a}` : `${a} ÷ ${q} = ${b}`];
      traps = first ? [q + b, a + b, a - b] : [a - q, q + 1, b * 2];
    } else if (kind === "+") {
      const a = I(5, R[1]), b = I(5, R[1]), c = a + b;
      expr = `${a} + ${H} = ${c}`;
      answer = b;
      steps = [`${c} − ${a} = ${b}`];
      traps = [c + a, b + 10, b - 10];
    } else {
      const a = I(20, R[1] + 20), b = I(3, a - 1), c = a - b;
      expr = `${a} − ${H} = ${c}`;
      answer = b;
      steps = [`${a} − ${c} = ${b}`];
      traps = [a + c, b + 10, b - 10];
    }
    return pack(expr, answer, steps, traps, rng);
  };

  /* ---------- Tablas difíciles (del 6 al 19) ---------- */
  GX.qTable = (rng, d = 0) => {
    const hi = [9, 12, 15, 19, 19][Math.min(d, 4)];
    const pick = (top) => { let x; do x = rng.int(6, top); while (x === 10); return x; }; // el 10 es demasiado fácil
    let a = pick(hi), b = pick(d >= 3 ? 19 : 9);
    if (rng.chance(0.5)) [a, b] = [b, a];
    const c = a * b;
    // truco para tablas de dos cifras: 13 × 7 = 10 × 7 + 3 × 7
    const big = Math.max(a, b), small = Math.min(a, b);
    const steps = big >= 11
      ? [`${big} × ${small} = 10 × ${small} + ${big - 10} × ${small}`, `${10 * small} + ${(big - 10) * small} = ${c}`]
      : [`${a} × ${b} = ${c}`];
    return pack(`${a} × ${b}`, c, steps, [c + a, c - b, c + b, (a + 1) * b, a * (b - 1)], rng);
  };

  /* ---------- La Escalera ---------- */
  // ronda r (1, 2, 3…): r + 1 números. Rangos: rondas 1–5 del 1 al 5, 6–10 del 5 al 10, 11–15 del 10 al 15…
  GX.ladderRange = (r) => { const t = Math.floor((r - 1) / 5); return [t === 0 ? 1 : 5 * t, 5 * t + 5]; };
  GX.ladderRound = (rng, r) => {
    const n = r + 1;
    const [lo, hi] = GX.ladderRange(r);
    const nums = [rng.int(lo, hi)];
    let total = nums[0], minus = 0;
    for (let i = 1; i < n; i++) {
      let v = rng.int(lo, hi);
      const last = i === n - 1;
      // resta: al azar, y al menos una por ronda (si se puede sin bajar de cero)
      let neg = rng.chance(0.45) || (last && minus === 0 && n >= 3);
      if (neg && total - v < 0) {
        if (total >= lo) v = rng.int(lo, Math.min(hi, total));
        else neg = false;
      }
      if (neg) { total -= v; minus++; nums.push(-v); } else { total += v; nums.push(v); }
    }
    return { r, n, nums, total, points: 10 * n };
  };
  GX.ladderSteps = (nums) => nums.map((v, i) => (i === 0 ? String(v) : `${v < 0 ? "−" : "+"} ${Math.abs(v)}`)).join(" ");
})();

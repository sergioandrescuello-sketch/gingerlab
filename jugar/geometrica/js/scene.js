/* =========================================================
   GeoMétrica · escenas: figuras a escala, acomodo de textos y dibujo en canvas
   · Scene guarda puntos y elementos en coordenadas "reales" (1 unidad = 1 cm, 1 m, …).
   · layout() calcula todo en píxeles (sin DOM): se usa en el juego y en las pruebas.
   · draw() solo pinta lo que layout() calculó.
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});
  const G = GX.G;

  /* ---------- Colores ---------- */
  GX.THEME = {
    ink: "#e6eeff", muted: "#9db0ea",
    shape: "#5ee0ff", shapeFill: "rgba(94,224,255,0.15)",
    shape2: "#b794ff", shape2Fill: "rgba(183,148,255,0.18)",
    shape3: "#ff9ec1", shape3Fill: "rgba(255,158,193,0.16)",
    shape4: "#ffb44d", shape4Fill: "rgba(255,180,77,0.16)",
    known: "#8fd0ff", unknown: "#ffc93c", aux: "#52e08e", bad: "#ff6b81",
    chip: "rgba(9,14,58,0.92)",
  };

  /* ---------- Medida de texto (estimada: igual en el navegador y en Node) ---------- */
  const CW = { " ": 0.3, "°": 0.46, ".": 0.3, ",": 0.3, "=": 0.64, "+": 0.64, "−": 0.64, "-": 0.46, "×": 0.64, "·": 0.3, "√": 0.66, "²": 0.46, "π": 0.64, "₁": 0.52, "₂": 0.52, "(": 0.38, ")": 0.38, "/": 0.42, "?": 0.58, "i": 0.3, "l": 0.3, "j": 0.32, "t": 0.44, "f": 0.44, "r": 0.44, "m": 0.9, "w": 0.84, "'": 0.28, "′": 0.3, "÷": 0.64, "≈": 0.64, ":": 0.3, "%": 0.9 };
  GX.textW = (s, size) => {
    let w = 0;
    for (const ch of String(s)) w += CW[ch] !== undefined ? CW[ch] : ch >= "0" && ch <= "9" ? 0.6 : /[A-ZÁÉÍÓÚÑ]/.test(ch) ? 0.7 : 0.6;
    return w * size;
  };

  /* ---------- Escena ---------- */
  class Scene {
    constructor() { this.pts = {}; this.items = []; this._n = 0; this._anon = 0; this.meta = {}; }
    p(name, xy) { this.pts[name] = [xy[0], xy[1]]; return this; }
    ref(r) {
      if (typeof r === "string") { if (!this.pts[r]) throw new Error("punto desconocido: " + r); return r; }
      const n = "_" + this._anon++; this.pts[n] = [r[0], r[1]]; return n;
    }
    add(it) { it.id = it.id || "i" + this._n++; it.show = it.show || "base"; this.items.push(it); return it; }
    poly(names, o = {}) { return this.add(Object.assign({ t: "poly", pts: names.map((n) => this.ref(n)) }, o)); }
    seg(a, b, o = {}) { return this.add(Object.assign({ t: "seg", a: this.ref(a), b: this.ref(b) }, o)); }
    line(a, b, o = {}) { return this.add(Object.assign({ t: "line", a: this.ref(a), b: this.ref(b) }, o)); }
    ray(a, b, o = {}) { return this.add(Object.assign({ t: "ray", a: this.ref(a), b: this.ref(b) }, o)); }
    circle(c, r, o = {}) { return this.add(Object.assign({ t: "circle", c: this.ref(c), r }, o)); }
    // ángulo en el vértice v entre las semirrectas v→a y v→b. o: { label, solved, kind, value, reflex, fill, r, via }
    arc(v, a, b, o = {}) { return this.add(Object.assign({ t: "arc", v: this.ref(v), a: this.ref(a), b: this.ref(b), kind: "known" }, o)); }
    right(v, a, b, o = {}) { return this.add(Object.assign({ t: "right", v: this.ref(v), a: this.ref(a), b: this.ref(b) }, o)); }
    tick(a, b, n = 1, o = {}) { return this.add(Object.assign({ t: "tick", a: this.ref(a), b: this.ref(b), n }, o)); }
    para(a, b, n = 1, o = {}) { return this.add(Object.assign({ t: "para", a: this.ref(a), b: this.ref(b), n }, o)); }
    dot(p, o = {}) { return this.add(Object.assign({ t: "dot", p: this.ref(p) }, o)); }
    // texto suelto junto a un punto. o: { kind, dir:[dx,dy], away:punto, solved, color, fixed, gap }
    label(at, text, o = {}) { return this.add(Object.assign({ t: "label", at: this.ref(at), text, kind: "side" }, o)); }
    // texto junto a un segmento. o: { away:punto, value, solved, kind }
    sidelabel(a, b, text, o = {}) { return this.add(Object.assign({ t: "sidelabel", a: this.ref(a), b: this.ref(b), text, kind: "side" }, o)); }
    grid(x0, y0, x1, y1, o = {}) { return this.add(Object.assign({ t: "grid", x0, y0, x1, y1, z: 0 }, o)); }
    cell(x, y, o = {}) { return this.add(Object.assign({ t: "cell", x, y, z: 0 }, o)); }
  }
  GX.Scene = Scene;

  // Gira y/o refleja toda la figura (los textos siempre quedan derechos)
  GX.orient = (S, { rot = 0, flip = false } = {}) => {
    const f = flip ? -1 : 1;
    for (const k of Object.keys(S.pts)) { let p = [S.pts[k][0] * f, S.pts[k][1]]; if (rot) p = G.rot(p, rot); S.pts[k] = p; }
    for (const it of S.items) if (it.dir) { let d = [it.dir[0] * f, it.dir[1]]; if (rot) d = G.rot(d, rot); it.dir = d; }
    return S;
  };
  GX.randOrient = (S, r, { rots = [0, 90, 180, 270], flip = true, jitter = 0 } = {}) =>
    GX.orient(S, { rot: r.pick(rots) + (jitter ? r.float(-jitter, jitter) : 0), flip: flip && r.chance(0.5) });

  /* ---------- Acomodo (todo en píxeles) ---------- */
  const SZ = {
    known: { fs: 14.5, px: 6, py: 4 },
    side: { fs: 14.5, px: 6, py: 4 },
    aux: { fs: 14, px: 6, py: 4 },
    unknown: { fs: 18, px: 9, py: 5 },
    name: { fs: 15, px: 1, py: 0 },
    plain: { fs: 14, px: 1, py: 0 },
  };
  // «texto grande» de los ajustes: GX.textScale = 1.2
  GX.textScale = 1;
  const szOf = (kind) => {
    const b = SZ[kind] || SZ.side, k = GX.textScale || 1;
    return k === 1 ? b : { fs: b.fs * k, px: b.px * k, py: b.py * k };
  };
  const PRIO = { unknown: 0, known: 1, aux: 1, side: 2, name: 3, plain: 3 };
  const ANGLES = [0, 24, -24, 48, -48, 76, -76, 110, -110, 145, -145, 180];

  function rectOverlap(a, b, m) {
    const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) + m;
    const h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) + m;
    return w > 0 && h > 0 ? w * h : 0;
  }
  // ¿el segmento corta el rectángulo? (Liang–Barsky)
  function segHitsRect(s, r) {
    let t0 = 0, t1 = 1;
    const dx = s[2] - s[0], dy = s[3] - s[1];
    const P = [-dx, dx, -dy, dy], Q = [s[0] - r.x0, r.x1 - s[0], s[1] - r.y0, r.y1 - s[1]];
    for (let i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return false; }
      else { const t = Q[i] / P[i]; if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } }
    }
    return true;
  }
  // recorta la recta que pasa por p con dirección d al rectángulo [0,W]x[0,H] (con margen); ray: solo hacia +d
  function clipLine(p, d, W, H, ray) {
    const m = 4;
    let t0 = ray ? 0 : -1e6, t1 = 1e6;
    const lim = [[-d[0], p[0] - -m], [d[0], W + m - p[0]], [-d[1], p[1] - -m], [d[1], H + m - p[1]]];
    for (const [pp, qq] of lim) {
      if (Math.abs(pp) < 1e-12) { if (qq < 0) return null; }
      else { const t = qq / pp; if (pp < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
    }
    if (t0 > t1) return null;
    return [p[0] + d[0] * t0, p[1] + d[1] * t0, p[0] + d[0] * t1, p[1] + d[1] * t1];
  }

  GX.layout = function (S, W, H) {
    const hasSide = S.items.some((i) => i.t === "sidelabel");
    const pad = S.meta.pad || (hasSide ? [48, 36] : [32, 28]);
    // 1) puntos usados y recuadro
    const used = new Set();
    const ext = [];
    for (const it of S.items) {
      for (const k of ["a", "b", "v", "p", "at", "c", "via", "away"]) if (typeof it[k] === "string") used.add(it[k]);
      if (it.pts) it.pts.forEach((n) => used.add(n));
      if (it.t === "circle") { const c = S.pts[it.c]; ext.push([c[0] - it.r, c[1] - it.r], [c[0] + it.r, c[1] + it.r]); }
      if (it.t === "grid") ext.push([it.x0, it.y0], [it.x1, it.y1]);
      if (it.t === "cell") ext.push([it.x, it.y], [it.x + 1, it.y + 1]);
    }
    const all = [...used].filter((n) => S.pts[n]).map((n) => S.pts[n]).concat(ext);
    let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    for (const p of all) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }
    if (!all.length) { minx = miny = 0; maxx = maxy = 1; }
    const bw = Math.max(maxx - minx, 1e-6), bh = Math.max(maxy - miny, 1e-6);
    const aw = Math.max(40, W - 2 * pad[0]), ah = Math.max(40, H - 2 * pad[1]);
    const s = Math.min(aw / bw, ah / bh);
    const ox = (W - bw * s) / 2 - minx * s, oy = (H + bh * s) / 2 + miny * s;
    const P = (n) => { const p = typeof n === "string" ? S.pts[n] : n; return [ox + p[0] * s, oy - p[1] * s]; };
    const px = {};
    for (const n of used) if (S.pts[n]) px[n] = P(n);

    // centro de la figura (para decidir "hacia afuera")
    const polyItem = S.items.find((i) => i.t === "poly");
    const center = polyItem ? G.centroid(polyItem.pts.map((n) => px[n])) : G.centroid(Object.values(px));
    const dotsPx = [];

    const prims = [], labels = [], segs = [];
    const add = (o) => { prims.push(o); return o; };

    for (const it of S.items) {
      const base = { show: it.show, needs: it.needs, z: it.z, id: it.id };
      switch (it.t) {
        case "grid": { const bl = P([it.x0, it.y0]), tr = P([it.x1, it.y1]); add({ ...base, k: "grid", x0: bl[0], y0: tr[1], x1: tr[0], y1: bl[1], nx: it.x1 - it.x0, ny: it.y1 - it.y0, color: it.color, z: 0 }); break; }
        case "cell": { const a = P([it.x, it.y + 1]), b = P([it.x + 1, it.y]); add({ ...base, k: "cell", x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1], color: it.color, z: 0.5 }); break; }
        case "poly": {
          const pts = it.pts.map((n) => px[n]);
          add({ ...base, k: "poly", pts, fill: it.fill, stroke: it.stroke, width: it.width, dash: it.dash, z: it.z !== undefined ? it.z : 1 });
          for (let i = 0; i < pts.length; i++) { const q = pts[(i + 1) % pts.length]; segs.push([pts[i][0], pts[i][1], q[0], q[1], 1]); }
          break;
        }
        case "seg": {
          const a = px[it.a], b = px[it.b];
          add({ ...base, k: "seg", a, b, color: it.color, width: it.width, dash: it.dash, z: it.z !== undefined ? it.z : 2, cap: it.cap });
          segs.push([a[0], a[1], b[0], b[1], it.show === "base" ? 1 : 0.5]);
          break;
        }
        case "line": case "ray": {
          const a = px[it.a], b = px[it.b];
          const d = G.norm([b[0] - a[0], b[1] - a[1]]);
          const c = clipLine(a, d, W, H, it.t === "ray");
          if (c) { add({ ...base, k: "seg", a: [c[0], c[1]], b: [c[2], c[3]], color: it.color, width: it.width, dash: it.dash, z: it.z !== undefined ? it.z : 2 }); segs.push([c[0], c[1], c[2], c[3], it.show === "base" ? 1 : 0.5]); }
          break;
        }
        case "circle": {
          const c = px[it.c];
          add({ ...base, k: "circle", c, r: it.r * s, fill: it.fill, stroke: it.stroke, width: it.width, dash: it.dash, z: it.z !== undefined ? it.z : 1 });
          const n = 28; // el círculo cuenta como obstáculo para los textos
          for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2; segs.push([c[0] + Math.cos(a0) * it.r * s, c[1] + Math.sin(a0) * it.r * s, c[0] + Math.cos(a1) * it.r * s, c[1] + Math.sin(a1) * it.r * s, 0.4]); }
          break;
        }
        case "arc": {
          const v = px[it.v], a = px[it.a], b = px[it.b];
          const la = Math.hypot(a[0] - v[0], a[1] - v[1]), lb = Math.hypot(b[0] - v[0], b[1] - v[1]);
          const r = it.r ? it.r : Math.max(15, Math.min(36, 0.34 * Math.min(la, lb)));
          const a0 = Math.atan2(a[1] - v[1], a[0] - v[0]);
          const a1 = Math.atan2(b[1] - v[1], b[0] - v[0]);
          let diff = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)); // (-π, π]
          if (Math.abs(Math.abs(diff) - Math.PI) < 1e-3 && it.via) {
            const w = px[it.via]; const aw = Math.atan2(w[1] - v[1], w[0] - v[0]);
            const dv = Math.atan2(Math.sin(aw - a0), Math.cos(aw - a0));
            diff = dv >= 0 ? Math.PI : -Math.PI;
          }
          let sweep = diff;
          if (it.reflex) sweep = diff > 0 ? diff - Math.PI * 2 : diff + Math.PI * 2;
          const mid = a0 + sweep / 2;
          add({ ...base, k: "arc", c: v, r, a0, sweep, kind: it.kind, fill: it.fill, marks: it.marks || 0, z: 3 });
          if (it.label !== undefined) {
            const sz = szOf(it.kind === "unknown" ? "unknown" : it.kind === "aux" ? "aux" : "known");
            const AL = mkLabel(it, it.label, it.solved, it.kind === "unknown" ? "unknown" : it.kind === "aux" ? "aux" : "known", v, [Math.cos(mid), Math.sin(mid)], r, sz, base);
            AL.arc = { vx: v[0], vy: v[1], mid, half: Math.abs(sweep) / 2 };
            labels.push(AL);
          }
          break;
        }
        case "right": {
          const v = px[it.v], a = px[it.a], b = px[it.b];
          const u = G.norm([a[0] - v[0], a[1] - v[1]]), w = G.norm([b[0] - v[0], b[1] - v[1]]);
          const sz = it.size || Math.max(9, Math.min(14, 0.22 * Math.min(Math.hypot(a[0] - v[0], a[1] - v[1]), Math.hypot(b[0] - v[0], b[1] - v[1]))));
          add({ ...base, k: "right", v, u, w, size: sz, z: 4, color: it.color });
          break;
        }
        case "tick": {
          const a = px[it.a], b = px[it.b];
          add({ ...base, k: "tick", a, b, n: it.n, color: it.color, z: 4 });
          break;
        }
        case "para": {
          const a = px[it.a], b = px[it.b];
          add({ ...base, k: "para", a, b, n: it.n, at: it.at === undefined ? 0.5 : it.at, color: it.color, z: 4 });
          break;
        }
        case "dot": {
          const p = px[it.p];
          add({ ...base, k: "dot", p, r: it.r || 4.5, color: it.color, node: !!it.node, name: it.name, z: 6 });
          dotsPx.push({ x0: p[0] - 8, y0: p[1] - 8, x1: p[0] + 8, y1: p[1] + 8 });
          if (it.name) {
            const dirv = it.dir ? [it.dir[0], -it.dir[1]] : G.norm([p[0] - center[0], p[1] - center[1]]);
            const L = mkLabel(it, it.name, undefined, "name", p, dirv, 11, SZ.name, base);
            L.nameDot = true;
            labels.push(L);
          }
          break;
        }
        case "label": {
          const p = px[it.at];
          let dirv;
          if (it.dir) dirv = [it.dir[0], -it.dir[1]];
          else if (it.away && px[it.away]) dirv = G.norm([p[0] - px[it.away][0], p[1] - px[it.away][1]]);
          else dirv = G.norm([p[0] - center[0], p[1] - center[1]]);
          if (!isFinite(dirv[0]) || (dirv[0] === 0 && dirv[1] === 0)) dirv = [0, -1];
          const sz = szOf(it.kind);
          const L = mkLabel(it, it.text, it.solved, it.kind, p, dirv, it.gap !== undefined ? it.gap : 4, sz, base);
          if (it.fixed) L.fixed = true;
          labels.push(L);
          break;
        }
        case "sidelabel": {
          const a = px[it.a], b = px[it.b];
          const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const d = G.norm([b[0] - a[0], b[1] - a[1]]);
          let n = [-d[1], d[0]];
          const ref = it.away && px[it.away] ? px[it.away] : center;
          if ((m[0] - ref[0]) * n[0] + (m[1] - ref[1]) * n[1] < 0) n = [-n[0], -n[1]];
          const sz = szOf(it.kind);
          labels.push(mkLabel(it, it.text, it.solved, it.kind, m, n, 3, sz, base));
          break;
        }
        default: break;
      }
    }

    function mkLabel(it, text, solved, kind, anchor, dirv, gap, sz, base) {
      const t2 = solved !== undefined ? (String(solved).length > String(text).length ? solved : text) : text;
      const w = GX.textW(t2, sz.fs) + sz.px * 2, h = sz.fs + sz.py * 2 + 1;
      // distancia desde el ancla hasta el centro: la mitad del texto en esa dirección + el hueco
      const e = Math.abs(dirv[0]) * w / 2 + Math.abs(dirv[1]) * h / 2;
      return { id: it.id, kind, text, solved, show: base.show, needs: base.needs, ax: anchor[0], ay: anchor[1], pref: G.norm(dirv), dist: gap + e + (kind === "name" ? 0 : 0), w, h, fs: sz.fs, prio: PRIO[kind] === undefined ? 2 : PRIO[kind], x: anchor[0], y: anchor[1], value: it.value, color: it.color };
    }

    // arcos: las etiquetas de ángulo parten por fuera del arco
    for (const L of labels) if (L.kind === "unknown" || L.kind === "known" || L.kind === "aux") {
      const it = S.items.find((x) => x.id === L.id);
      if (it && it.t === "arc") {
        const pr = prims.find((p) => p.id === it.id && p.k === "arc");
        if (pr) { const e = Math.abs(L.pref[0]) * L.w / 2 + Math.abs(L.pref[1]) * L.h / 2; L.dist = pr.r + e + 4; }
      }
    }

    // 2) colocar textos sin que se pisen
    const rects = dotsPx.slice();
    const warns = [];
    labels.sort((a, b) => a.prio - b.prio);
    // los textos fijos (números del reloj…) se reservan primero
    for (const L of labels) if (L.fixed) { L.rect = { x0: L.x - L.w / 2, y0: L.y - L.h / 2, x1: L.x + L.w / 2, y1: L.y + L.h / 2 }; rects.push(L.rect); }
    const costOf = (L, rect, extra) => {
      let cost = extra;
      const out = Math.max(0, 3 - rect.x0, 3 - rect.y0, rect.x1 - (W - 3), rect.y1 - (H - 3));
      if (out > 0) cost += 1000 + out * 8;
      for (const r of rects) { const ov = rectOverlap(rect, r, 2); if (ov > 0) cost += 600 + ov; }
      for (const sg of segs) if (segHitsRect(sg, rect)) cost += 16 * sg[4];
      return cost;
    };
    const search = (L, angles, maxRing, ringStep, devCost) => {
      let best = null;
      // los ángulos pueden acercarse un poco al arco (medio paso) antes de alejarse o girar
      const rings = L.arc ? [0, -0.5] : [0];
      for (let k = 1; k <= maxRing; k++) rings.push(k);
      for (const ring of rings) {
        for (const da of angles) {
          const d = G.rot(L.pref, da);
          const dist = L.dist + ring * ringStep;
          const cx = L.ax + d[0] * dist, cy = L.ay + d[1] * dist;
          const rect = { x0: cx - L.w / 2, y0: cy - L.h / 2, x1: cx + L.w / 2, y1: cy + L.h / 2 };
          const cost = costOf(L, rect, Math.abs(ring) * ringStep + Math.abs(da) * devCost);
          if (!best || cost < best.cost) best = { cost, cx, cy, rect };
        }
        if (best && best.cost < 40) break;
      }
      return best;
    };
    for (const L of labels) {
      if (L.fixed) continue;
      let best;
      if (L.arc) {
        // un ángulo se rotula siguiendo su bisectriz: solo se aleja; si no hay lugar, recién ahí se permite girar
        best = search(L, [0, 10, -10], 14, 6, 0.3);
        if (best.cost >= 600) { const b2 = search(L, ANGLES, 8, 7, 0.1); if (b2.cost < best.cost) best = b2; }
      } else best = search(L, ANGLES, 8, 7, 0.1);
      L.x = best.cx; L.y = best.cy; L.rect = best.rect; L.bad = best.cost >= 600;
      if (L.arc) {
        const dir = Math.atan2(L.y - L.arc.vy, L.x - L.arc.vx);
        const dd = Math.abs(Math.atan2(Math.sin(dir - L.arc.mid), Math.cos(dir - L.arc.mid))) * 180 / Math.PI;
        L.off = Math.max(0, dd - L.arc.half * 180 / Math.PI);
      }
      if (L.bad) warns.push({ id: L.id, text: L.text, why: best.cost >= 1000 ? "fuera" : "encima" });
      else if (L.off > 22) warns.push({ id: L.id, text: L.text, why: "lejos de su ángulo" });
      rects.push(L.rect);
    }
    // letras de vértices que no ayudan: se descartan si molestan (no son datos)
    return { W, H, s, ox, oy, px, P, prims, labels, warns, center, scene: S };
  };

  /* ---------- Dibujo ---------- */
  // state: { accepted:Set, prog:{id:0..1}, solved:bool, nodeHint:... }
  const T = GX.THEME;
  function chipPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  // needs: un trazo ("d2") o varios separados por coma ("d2,d3"): se muestra cuando todos están hechos
  GX.isVisible = (o, st) => {
    if (o.show === "base") return true;
    if (o.show === "solved") return !!st.solved;
    if (o.show === "aux") { if (st.solved) return true; return !o.needs || o.needs.split(",").every((id) => st.accepted.has(id)); }
    return true;
  };
  const progOf = (o, st) => {
    if (o.show === "base") return 1;
    const sp = st.solvedProg !== undefined ? st.solvedProg : 1;
    if (o.needs) {
      const ids = o.needs.split(",");
      if (ids.every((id) => st.accepted.has(id))) return Math.min(...ids.map((id) => (st.prog && st.prog[id] !== undefined ? st.prog[id] : 1)));
      return st.solved ? sp : 0;
    }
    return st.solved ? sp : 1;
  };
  GX.draw = function (ctx, lay, st) {
    const { W, H } = lay;
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const order = lay.prims.filter((p) => GX.isVisible(p, st)).sort((a, b) => (a.z || 0) - (b.z || 0));
    for (const p of order) {
      const k = progOf(p, st);
      ctx.save();
      ctx.globalAlpha = Math.min(1, k * 1.4);
      switch (p.k) {
        case "grid": {
          ctx.strokeStyle = p.color || "rgba(160,185,255,0.28)"; ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i <= p.nx; i++) { const x = p.x0 + ((p.x1 - p.x0) * i) / p.nx; ctx.moveTo(x, p.y0); ctx.lineTo(x, p.y1); }
          for (let j = 0; j <= p.ny; j++) { const y = p.y0 + ((p.y1 - p.y0) * j) / p.ny; ctx.moveTo(p.x0, y); ctx.lineTo(p.x1, y); }
          ctx.stroke();
          break;
        }
        case "cell": ctx.fillStyle = p.color || "rgba(94,224,255,0.55)"; ctx.fillRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1); break;
        case "poly": {
          ctx.beginPath(); p.pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
          if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(); }
          if (p.stroke !== null) { ctx.strokeStyle = p.stroke || T.shape; ctx.lineWidth = p.width || 3.2; if (p.dash) ctx.setLineDash(p.dash); ctx.stroke(); }
          break;
        }
        case "circle": {
          ctx.beginPath(); ctx.arc(p.c[0], p.c[1], p.r, 0, Math.PI * 2);
          if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(); }
          if (p.stroke !== null) { ctx.strokeStyle = p.stroke || T.shape; ctx.lineWidth = p.width || 3; if (p.dash) ctx.setLineDash(p.dash); ctx.stroke(); }
          break;
        }
        case "seg": {
          let b = p.b;
          if (p.show !== "base" && k < 1) b = [p.a[0] + (p.b[0] - p.a[0]) * k, p.a[1] + (p.b[1] - p.a[1]) * k];
          ctx.strokeStyle = p.color || T.ink; ctx.lineWidth = p.width || 3;
          if (p.dash) ctx.setLineDash(p.dash);
          ctx.beginPath(); ctx.moveTo(p.a[0], p.a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          break;
        }
        case "arc": {
          const col = p.kind === "unknown" ? T.unknown : p.kind === "aux" ? T.aux : T.known;
          const ccw = p.sweep < 0;
          ctx.beginPath();
          if (p.fill !== false) {
            ctx.moveTo(p.c[0], p.c[1]); ctx.arc(p.c[0], p.c[1], p.r, p.a0, p.a0 + p.sweep * Math.min(1, k), ccw); ctx.closePath();
            const rgb = p.kind === "unknown" ? "255,196,40" : p.kind === "aux" ? "60,220,140" : "90,170,255";
            const hi = p.kind === "unknown" ? 0.62 : 0.5;
            const gr = ctx.createRadialGradient(p.c[0], p.c[1], 0, p.c[0], p.c[1], p.r); // más luz hacia el arco, limpio junto al vértice
            gr.addColorStop(0, `rgba(${rgb},0.10)`); gr.addColorStop(1, `rgba(${rgb},${hi})`);
            ctx.fillStyle = gr; ctx.fill();
          }
          ctx.beginPath(); ctx.arc(p.c[0], p.c[1], p.r, p.a0, p.a0 + p.sweep * Math.min(1, k), ccw);
          ctx.strokeStyle = col; ctx.lineWidth = p.kind === "unknown" ? 3.4 : 2.6; ctx.stroke();
          if (p.marks && k >= 1) { // rayitas sobre el arco: «estos ángulos son iguales»
            const am = p.a0 + p.sweep / 2, step = 5.5 / p.r;
            ctx.lineWidth = 2.2;
            for (let i = 0; i < p.marks; i++) {
              const t = am + (i - (p.marks - 1) / 2) * step;
              ctx.beginPath();
              ctx.moveTo(p.c[0] + Math.cos(t) * (p.r - 5), p.c[1] + Math.sin(t) * (p.r - 5));
              ctx.lineTo(p.c[0] + Math.cos(t) * (p.r + 5), p.c[1] + Math.sin(t) * (p.r + 5));
              ctx.stroke();
            }
          }
          break;
        }
        case "right": {
          const a = [p.v[0] + p.u[0] * p.size, p.v[1] + p.u[1] * p.size], b = [p.v[0] + p.w[0] * p.size, p.v[1] + p.w[1] * p.size];
          const c = [a[0] + p.w[0] * p.size, a[1] + p.w[1] * p.size];
          ctx.strokeStyle = p.color || T.ink; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          break;
        }
        case "tick": {
          const m = [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2];
          const d = G.norm([p.b[0] - p.a[0], p.b[1] - p.a[1]]), n = [-d[1], d[0]];
          ctx.strokeStyle = p.color || T.unknown; ctx.lineWidth = 2.6;
          for (let i = 0; i < p.n; i++) {
            const off = (i - (p.n - 1) / 2) * 6;
            const q = [m[0] + d[0] * off, m[1] + d[1] * off];
            ctx.beginPath(); ctx.moveTo(q[0] - n[0] * 6, q[1] - n[1] * 6); ctx.lineTo(q[0] + n[0] * 6, q[1] + n[1] * 6); ctx.stroke();
          }
          break;
        }
        case "para": {
          const q0 = [p.a[0] + (p.b[0] - p.a[0]) * p.at, p.a[1] + (p.b[1] - p.a[1]) * p.at];
          const d = G.norm([p.b[0] - p.a[0], p.b[1] - p.a[1]]), n = [-d[1], d[0]];
          ctx.strokeStyle = p.color || T.ink; ctx.lineWidth = 2.4;
          for (let i = 0; i < p.n; i++) {
            const q = [q0[0] + d[0] * i * 7, q0[1] + d[1] * i * 7];
            ctx.beginPath(); ctx.moveTo(q[0] - d[0] * 5 + n[0] * 5, q[1] - d[1] * 5 + n[1] * 5); ctx.lineTo(q[0] + d[0] * 3, q[1] + d[1] * 3); ctx.lineTo(q[0] - d[0] * 5 - n[0] * 5, q[1] - d[1] * 5 - n[1] * 5); ctx.stroke();
          }
          break;
        }
        case "dot": {
          ctx.beginPath(); ctx.arc(p.p[0], p.p[1], p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color || "#ffffff"; ctx.fill();
          ctx.strokeStyle = "rgba(10,20,80,0.9)"; ctx.lineWidth = 1.5; ctx.stroke();
          break;
        }
        default: break;
      }
      ctx.restore();
    }
    // textos encima de todo
    for (const L of lay.labels) {
      if (!GX.isVisible(L, st)) continue;
      const k = progOf(L, st);
      const useSolved = st.solved && L.solved !== undefined;
      const txt = useSolved ? L.solved : L.text;
      ctx.save();
      ctx.globalAlpha = Math.min(1, k * 1.4);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const w = GX.textW(txt, L.fs) + (L.kind === "unknown" ? 18 : L.kind === "name" || L.kind === "plain" ? 2 : 12);
      const h = L.h, x = L.x - w / 2, y = L.y - h / 2;
      if (L.kind === "name" || L.kind === "plain") {
        ctx.font = `800 ${L.fs}px Nunito, system-ui, sans-serif`;
        ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(8,12,50,0.85)"; ctx.strokeText(txt, L.x, L.y + 0.5);
        ctx.fillStyle = L.color || (L.kind === "name" ? "#ffe9a0" : T.muted); ctx.fillText(txt, L.x, L.y + 0.5);
      } else {
        chipPath(ctx, x, y, w, h, Math.min(11, h / 2));
        const solvedStyle = useSolved && L.kind === "unknown";
        ctx.fillStyle = L.kind === "unknown" ? (solvedStyle ? "#37d27a" : T.unknown) : L.kind === "aux" ? "rgba(8,60,40,0.94)" : T.chip;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = L.kind === "unknown" ? (solvedStyle ? "#b9ffd6" : "#fff2bd") : L.kind === "aux" ? T.aux : L.kind === "known" ? "rgba(143,208,255,0.75)" : "rgba(160,185,255,0.45)";
        ctx.stroke();
        ctx.font = L.kind === "unknown" ? `600 ${L.fs}px Fredoka, Nunito, system-ui, sans-serif` : `800 ${L.fs}px Nunito, system-ui, sans-serif`;
        ctx.fillStyle = L.kind === "unknown" ? (solvedStyle ? "#06361c" : "#4a3200") : L.kind === "aux" ? "#c9ffe0" : L.kind === "known" ? "#d7ecff" : "#f4f7ff";
        ctx.fillText(txt, L.x, L.y + 0.5);
      }
      ctx.restore();
    }
  };

  /* ---------- Verificación (pruebas): lo dibujado coincide con lo escrito ---------- */
  GX.verifyScene = (S) => {
    const errs = [];
    for (const it of S.items) {
      if (it.t === "arc" && it.value !== undefined) {
        let m = G.angleAt(S.pts[it.v], S.pts[it.a], S.pts[it.b]);
        if (it.reflex) m = 360 - m;
        if (Math.abs(m - it.value) > 0.6) errs.push(`arco ${it.id} (${it.label}): mide ${m.toFixed(2)}° y dice ${it.value}°`);
      }
      if (it.t === "sidelabel" && it.value !== undefined) {
        const d = G.dist(S.pts[it.a], S.pts[it.b]);
        if (Math.abs(d - it.value) > 0.02 * Math.max(1, it.value)) errs.push(`lado ${it.id} (${it.text}): mide ${d.toFixed(3)} y dice ${it.value}`);
      }
    }
    return errs;
  };
})();

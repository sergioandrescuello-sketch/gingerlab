/* =========================================================
   GeoMétrica · tablero (canvas) y trazos auxiliares
   · El tablero dibuja la figura (GX.layout + GX.draw) y recibe los dedos.
   · Trazos que se pueden hacer arrastrando (p.aux):
       { id, kind:"link", a, b }                      → unir dos puntos (en cualquier sentido)
       { id, kind:"dir", from, rel:"parallel"|"perp", ref:[p,q] } → trazar por `from` una paralela/perpendicular a p–q
   · El juego nunca muestra la respuesta: solo la relación (la línea auxiliar y los ángulos iguales).
   · Todo se valida en píxeles (lo que ve la persona), con tolerancia según el nivel.
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  const TOL = { 1: { link: 42, deg: 16, grab: 34 }, 2: { link: 36, deg: 12, grab: 30 }, 3: { link: 30, deg: 9, grab: 28 } };
  const GREEN = "82,224,142";
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const angDiff180 = (a, b) => { let d = Math.abs(a - b) % Math.PI; if (d > Math.PI / 2) d = Math.PI - d; return d; };

  // recorta una recta (punto p, dirección unitaria v) al rectángulo del tablero
  function lineBox(p, v, W, H) {
    let t0 = -1e9, t1 = 1e9;
    for (const [pp, qq] of [[-v[0], p[0] + 2], [v[0], W - 2 - p[0]], [-v[1], p[1] + 2], [v[1], H - 2 - p[1]]]) {
      if (Math.abs(pp) < 1e-12) { if (qq < 0) return null; } else { const t = qq / pp; if (pp < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
    }
    return t0 > t1 ? null : [p[0] + v[0] * t0, p[1] + v[1] * t0, p[0] + v[0] * t1, p[1] + v[1] * t1];
  }

  class Board {
    // cv: <canvas>. opts: { onAux(aux, {ok, fail}), onNodeTap(aux) }
    constructor(cv, opts = {}) {
      this.cv = cv; this.ctx = cv.getContext("2d");
      this.onAux = opts.onAux || (() => {}); this.onNodeTap = opts.onNodeTap || (() => {});
      this.p = null; this.lay = null; this.W = 0; this.H = 0; this.dpr = 1;
      this.st = { accepted: new Set(), prog: {}, solved: false, solvedProg: 1 };
      this.anim = { prog: {}, solved: null };
      this.showNodes = true; this.drag = null; this.flash = null; this.burst = null;
      this.raf = 0; this.active = false; this.t = performance.now();
      this.loop = this.loop.bind(this);
      cv.style.touchAction = "none";
      cv.addEventListener("pointerdown", (e) => this.down(e));
      cv.addEventListener("pointermove", (e) => this.move(e));
      cv.addEventListener("pointerup", (e) => this.up(e));
      cv.addEventListener("pointercancel", (e) => this.cancel(e));
      if (typeof ResizeObserver !== "undefined") {
        let rt = 0;
        this.ro = new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => this.relayout()); });
        this.ro.observe(cv.parentElement || cv);
      }
    }

    /* ----- carga y tamaño ----- */
    load(problem, { nodes = true } = {}) {
      this.p = problem;
      this.st = { accepted: new Set(), prog: {}, solved: false, solvedProg: 1 };
      this.anim = { prog: {}, solved: null };
      this.showNodes = nodes; this.drag = null; this.flash = null; this.burst = null;
      this.active = true;
      this.relayout();
    }
    size() {
      const r = this.cv.getBoundingClientRect();
      const W = Math.max(120, Math.round(r.width)), H = Math.max(120, Math.round(r.height));
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      if (this.cv.width !== Math.round(W * dpr) || this.cv.height !== Math.round(H * dpr)) {
        this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr);
      }
      this.W = W; this.H = H; this.dpr = dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    relayout() {
      if (!this.p) return;
      this.size();
      this.lay = GX.layout(this.p.scene, this.W, this.H);
      this.kick();
    }
    destroy() { this.active = false; cancelAnimationFrame(this.raf); this.raf = 0; if (this.ro) this.ro.disconnect(); this.p = null; this.lay = null; }
    stop() { this.active = false; cancelAnimationFrame(this.raf); this.raf = 0; }

    /* ----- estado ----- */
    pending() { return ((this.p && this.p.aux) || []).filter((a) => !this.st.accepted.has(a.id)); }
    auxDrawn() { return this.st.accepted.size; }
    revealNodes() { this.showNodes = true; this.kick(); }
    setSolved(on, { animate = true } = {}) {
      this.st.solved = !!on;
      this.drag = null;
      if (on && animate) { this.st.solvedProg = 0; this.anim.solved = { t0: performance.now(), dur: 650 }; } else { this.st.solvedProg = 1; this.anim.solved = null; }
      this.kick();
    }
    // nodos (puntos desde donde se puede empezar a trazar) de los trazos pendientes
    nodes() {
      const out = [], seen = new Set();
      for (const a of this.pending()) {
        const names = a.kind === "link" ? [a.a, a.b] : [a.from];
        for (const n of names) if (n && this.lay.px[n] && !seen.has(n)) { seen.add(n); out.push({ name: n, pos: this.lay.px[n], aux: a }); }
      }
      return out;
    }
    auxAt(name) { return this.pending().filter((a) => (a.kind === "link" ? a.a === name || a.b === name : a.from === name)); }

    /* ----- dedos ----- */
    pos(e) { const r = this.cv.getBoundingClientRect(); return [((e.clientX - r.left) * this.W) / (r.width || 1), ((e.clientY - r.top) * this.H) / (r.height || 1)]; }
    tol() { return TOL[(this.p && this.p.lv) || 2] || TOL[2]; }
    down(e) {
      if (!this.lay || this.st.solved || !this.pending().length) return;
      const [x, y] = this.pos(e);
      let best = null;
      for (const n of this.nodes()) { const d = Math.hypot(n.pos[0] - x, n.pos[1] - y); if (d <= this.tol().grab && (!best || d < best.d)) best = { n, d }; }
      if (!best) return;
      this.drag = { id: e.pointerId, from: best.n.name, sx: best.n.pos[0], sy: best.n.pos[1], x, y, moved: false, match: null };
      try { this.cv.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
      e.preventDefault();
      this.kick();
    }
    move(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      const [x, y] = this.pos(e);
      d.x = x; d.y = y;
      d.moved = d.moved || Math.hypot(x - d.sx, y - d.sy) > 12;
      const was = d.match && d.match.aux.id;
      d.match = d.moved ? this.match(d) : null;
      if ((d.match && d.match.aux.id) !== was && d.match) GX.buzz && GX.buzz(8);
      e.preventDefault();
      this.kick();
    }
    up(e) {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      const [x, y] = this.pos(e);
      d.x = x; d.y = y;
      const m = d.moved ? this.match(d) : null;
      try { this.cv.releasePointerCapture(e.pointerId); } catch (err) { /* nada */ }
      if (m) this.accept(m, d);
      else if (Math.hypot(x - d.sx, y - d.sy) > 26) {
        const cand = this.auxAt(d.from)[0];
        this.flash = { t0: performance.now(), sx: d.sx, sy: d.sy, x, y, kind: cand ? cand.kind : "link", W: this.W, H: this.H };
        this.onAux(cand || null, { fail: true, from: d.from });
      } else {
        const list = this.auxAt(d.from);
        if (list.length) this.onNodeTap(list[0]);
      }
      this.kick();
    }
    cancel(e) { if (this.drag && e.pointerId === this.drag.id) { this.drag = null; this.kick(); } }

    // ¿el arrastre actual coincide con algún trazo pendiente?
    match(d) {
      const px = this.lay.px, tol = this.tol();
      let best = null;
      for (const a of this.pending()) {
        if (a.kind === "link") {
          const other = a.a === d.from ? a.b : a.b === d.from ? a.a : null;
          if (!other || !px[other]) continue;
          const t = px[other], dist = Math.hypot(d.x - t[0], d.y - t[1]);
          if (dist <= tol.link && (!best || dist < best.score)) best = { aux: a, score: dist, to: t, from: [d.sx, d.sy] };
        } else if (a.kind === "dir" && a.from === d.from) {
          const o = px[a.from], vx = d.x - o[0], vy = d.y - o[1];
          if (Math.hypot(vx, vy) < 38) continue;
          const r0 = px[a.ref[0]], r1 = px[a.ref[1]];
          let wx = r1[0] - r0[0], wy = r1[1] - r0[1];
          if (a.rel === "perp") [wx, wy] = [-wy, wx];
          const L = Math.hypot(wx, wy) || 1;
          const dev = (angDiff180(Math.atan2(vy, vx), Math.atan2(wy, wx)) * 180) / Math.PI;
          if (dev <= tol.deg && (!best || dev < best.score)) best = { aux: a, score: dev, dir: [wx / L, wy / L], from: o };
        }
      }
      return best;
    }
    accept(m, d) {
      const id = m.aux.id, now = performance.now();
      this.st.accepted.add(id);
      this.st.prog[id] = 0;
      this.anim.prog[id] = { t0: now, dur: 560 };
      const at = m.to || m.from;
      this.burst = { t0: now, x: at[0], y: at[1] };
      this.onAux(m.aux, { ok: true });
    }

    /* ----- animación y dibujo ----- */
    kick() { if (this.active && !this.raf) this.raf = requestAnimationFrame(this.loop); }
    busy(now) {
      if (this.drag || this.flash || this.burst) return true;
      if (this.anim.solved) return true;
      for (const k in this.anim.prog) if (this.anim.prog[k]) return true;
      return !!(this.showNodes && !this.st.solved && this.p && this.pending().length);
    }
    loop(now) {
      this.raf = 0;
      if (!this.active || !this.lay) return;
      this.t = now;
      for (const id of Object.keys(this.anim.prog)) {
        const a = this.anim.prog[id];
        if (!a) continue;
        const k = Math.min(1, (now - a.t0) / a.dur);
        this.st.prog[id] = ease(k);
        if (k >= 1) this.anim.prog[id] = null;
      }
      if (this.anim.solved) {
        const k = Math.min(1, (now - this.anim.solved.t0) / this.anim.solved.dur);
        this.st.solvedProg = ease(k);
        if (k >= 1) this.anim.solved = null;
      }
      if (this.flash && now - this.flash.t0 > 520) this.flash = null;
      if (this.burst && now - this.burst.t0 > 520) this.burst = null;
      this.render(now);
      if (this.busy(now)) this.raf = requestAnimationFrame(this.loop);
    }
    render(now = performance.now()) {
      if (!this.lay) return;
      const ctx = this.ctx;
      GX.draw(ctx, this.lay, this.st);
      this.overlay(ctx, now);
    }
    overlay(ctx, now) {
      const W = this.W, H = this.H;
      ctx.save();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      // anillos en los puntos desde donde se puede trazar
      if (this.showNodes && !this.st.solved && this.pending().length) {
        const pulse = 0.5 + 0.5 * Math.sin(now / 330);
        for (const n of this.nodes()) {
          ctx.lineWidth = 2.6; ctx.strokeStyle = `rgba(${GREEN},${0.55 + 0.4 * pulse})`; ctx.fillStyle = `rgba(${GREEN},0.16)`;
          ctx.beginPath(); ctx.arc(n.pos[0], n.pos[1], 12 + 2.5 * pulse, 0, 6.2832); ctx.fill(); ctx.stroke();
          ctx.lineWidth = 1.6; ctx.strokeStyle = `rgba(${GREEN},${0.28 * (1 - pulse)})`;
          ctx.beginPath(); ctx.arc(n.pos[0], n.pos[1], 19 + 7 * pulse, 0, 6.2832); ctx.stroke();
        }
      }
      // línea fantasma mientras se arrastra
      const d = this.drag;
      if (d && d.moved) {
        const m = d.match, a = m ? m.aux : this.auxAt(d.from)[0];
        ctx.lineWidth = 4.2;
        ctx.strokeStyle = m ? `rgba(${GREEN},1)` : "rgba(255,255,255,0.8)";
        ctx.setLineDash(m ? [] : [9, 7]);
        if (!a || a.kind === "link") {
          const tx = m ? m.to[0] : d.x, ty = m ? m.to[1] : d.y;
          ctx.beginPath(); ctx.moveTo(d.sx, d.sy); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.setLineDash([]); ctx.fillStyle = m ? `rgba(${GREEN},1)` : "rgba(255,255,255,0.9)";
          ctx.beginPath(); ctx.arc(tx, ty, m ? 8 : 6, 0, 6.2832); ctx.fill();
        } else {
          let v = m ? m.dir : [d.x - d.sx, d.y - d.sy];
          const L = Math.hypot(v[0], v[1]) || 1; v = [v[0] / L, v[1] / L];
          const seg = lineBox([d.sx, d.sy], v, W, H);
          if (seg) { ctx.beginPath(); ctx.moveTo(seg[0], seg[1]); ctx.lineTo(seg[2], seg[3]); ctx.stroke(); }
          ctx.setLineDash([]); ctx.fillStyle = m ? `rgba(${GREEN},1)` : "rgba(255,255,255,0.9)";
          ctx.beginPath(); ctx.arc(d.sx, d.sy, m ? 8 : 6, 0, 6.2832); ctx.fill();
        }
        ctx.setLineDash([]);
      }
      // trazo fallido: destello rojo suave
      if (this.flash) {
        const f = this.flash, k = Math.min(1, (now - f.t0) / 520);
        ctx.globalAlpha = 1 - k; ctx.strokeStyle = "rgba(255,107,129,1)"; ctx.lineWidth = 4; ctx.setLineDash([9, 7]);
        ctx.beginPath(); ctx.moveTo(f.sx, f.sy); ctx.lineTo(f.x, f.y); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      }
      // trazo logrado: onda verde
      if (this.burst) {
        const b = this.burst, k = ease(Math.min(1, (now - b.t0) / 520));
        ctx.strokeStyle = `rgba(${GREEN},${1 - k})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(b.x, b.y, 10 + 34 * k, 0, 6.2832); ctx.stroke();
      }
      ctx.restore();
    }
  }
  GX.Board = Board;
})();

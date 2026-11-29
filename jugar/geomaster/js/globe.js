/* =========================================================
   GeoMaster · globo 3D en canvas y siluetas
   ========================================================= */
(function () {
  "use strict";
  const GM = window.GM;
  const DEG = 180 / Math.PI;

  const COLORS = {
    oceanIn: "#4a96ff", oceanOut: "#1438a8",
    land: "#3fcf8e", border: "rgba(10, 46, 60, 0.5)", coast: "rgba(255, 255, 255, 0.38)",
    graticule: "rgba(255, 255, 255, 0.1)", target: "#ffc93c", learned: "#ffd76a",
    ok: "#22c55e", bad: "#ff5d73",
  };
  GM.GLOBE_COLORS = COLORS;

  class Globe {
    constructor(canvas, opts = {}) {
      this.cv = canvas;
      this.ctx = canvas.getContext("2d");
      this.o = Object.assign({ borders: true, interactive: true, autoRotate: 0, glow: true, pad: 8, zoomMax: 9, onTap: null, onDrag: null }, opts);
      this.rot = (opts.rotate || [0, -10, 0]).slice();
      this.zoom = opts.zoom || 1;
      this.fills = new Map();   // feature -> color
      this.pulse = null;        // feature con contorno animado
      this.markers = [];        // {lon, lat, color, kind}
      this.anim = null;
      this.vel = null;
      this.lastUser = 0;
      this.proj = d3.geoOrthographic().clipAngle(90).precision(0.7);
      this.path = d3.geoPath(this.proj, this.ctx);
      this.resize();
      if (this.o.interactive) this.bind();
    }

    resize() {
      const r = this.cv.getBoundingClientRect();
      const s = Math.max(100, Math.round(Math.min(r.width || 260, r.height || r.width || 260)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      this.size = s;
      this.cv.width = Math.round(s * dpr);
      this.cv.height = Math.round(s * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.R = s / 2 - this.o.pad;
      this.dirty = true;
    }

    center() { return [-this.rot[0], -this.rot[1]]; }

    rotateTo(lonlat, zoom = this.zoom, ms = 900) {
      this.vel = null;
      this.anim = { from: this.center(), fromZoom: this.zoom, to: lonlat, toZoom: zoom, t0: performance.now(), ms };
    }

    setZoom(z, ms = 260) { this.rotateTo(this.center(), GM.clamp(z, 1, this.o.zoomMax), ms); }

    zoomFor(c, max = 6) { return GM.clamp(0.12 / Math.max(c.rad || 0.05, 0.004), 1.05, max); }

    project(lonlat) {
      this.proj.translate([this.size / 2, this.size / 2]).scale(this.R * this.zoom).rotate(this.rot);
      const visible = d3.geoDistance(lonlat, this.center()) < Math.PI / 2 - 0.02;
      const p = this.proj(lonlat);
      return visible && p ? p : null;
    }

    invert(x, y) {
      const dx = x - this.size / 2, dy = y - this.size / 2;
      if (Math.hypot(dx, dy) > this.R) return null;
      this.proj.translate([this.size / 2, this.size / 2]).scale(this.R * this.zoom).rotate(this.rot);
      const ll = this.proj.invert([x, y]);
      return ll && isFinite(ll[0]) ? ll : null;
    }

    featureAt(lonlat) {
      for (const f of GM.geo.features) if (d3.geoContains(f, lonlat)) return f;
      return null;
    }

    step(now) {
      if (this.anim) {
        const a = this.anim;
        const t = Math.min(1, (now - a.t0) / a.ms);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const c = d3.geoInterpolate(a.from, a.to)(e);
        this.rot = [-c[0], -c[1], 0];
        this.zoom = a.fromZoom + (a.toZoom - a.fromZoom) * e;
        if (t >= 1) this.anim = null;
        this.dirty = true;
      } else if (this.vel && !this.dragging) {
        this.rot[0] += this.vel[0];
        this.rot[1] = GM.clamp(this.rot[1] + this.vel[1], -85, 85);
        this.vel[0] *= 0.93; this.vel[1] *= 0.93;
        if (Math.abs(this.vel[0]) + Math.abs(this.vel[1]) < 0.02) this.vel = null;
        this.dirty = true;
      } else if (this.o.autoRotate && !this.dragging && now - this.lastUser > 2500) {
        const dt = this.lastT ? Math.min(50, now - this.lastT) : 16;
        this.rot[0] += (this.o.autoRotate * dt) / 1000;
        this.rot[1] += (-14 - this.rot[1]) * 0.01;
        this.dirty = true;
      }
      this.lastT = now;
      if (this.pulse || this.markers.some((m) => m.kind === "ring")) this.dirty = true;
      if (this.dirty) { this.draw(now); this.dirty = false; }
    }

    draw(now = performance.now()) {
      const { ctx, size, R } = this;
      const cx = size / 2, cy = size / 2;
      const proj = this.proj.translate([cx, cy]).scale(R * this.zoom).rotate(this.rot);
      const path = this.path;
      ctx.clearRect(0, 0, size, size);

      if (this.o.glow) {
        const g = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R + this.o.pad);
        g.addColorStop(0, "rgba(110, 170, 255, 0.55)");
        g.addColorStop(1, "rgba(110, 170, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, R + this.o.pad, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

      const og = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R * 1.05);
      og.addColorStop(0, COLORS.oceanIn);
      og.addColorStop(1, COLORS.oceanOut);
      ctx.fillStyle = og;
      ctx.fillRect(0, 0, size, size);

      ctx.beginPath(); path(GM.geo.graticule);
      ctx.strokeStyle = COLORS.graticule; ctx.lineWidth = 0.6; ctx.stroke();

      ctx.beginPath(); path(GM.geo.land);
      ctx.fillStyle = COLORS.land; ctx.fill();

      for (const [f, color] of this.fills) {
        ctx.beginPath(); path(f);
        ctx.fillStyle = color; ctx.fill();
      }

      if (this.o.borders) {
        ctx.beginPath(); path(GM.geo.borders);
        ctx.strokeStyle = COLORS.border; ctx.lineWidth = 0.7; ctx.stroke();
      }
      ctx.beginPath(); path(GM.geo.land);
      ctx.strokeStyle = COLORS.coast; ctx.lineWidth = 0.8; ctx.stroke();

      if (this.pulse) {
        const p = (Math.sin(now / 230) + 1) / 2;
        ctx.beginPath(); path(this.pulse);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.55 + 0.45 * p})`;
        ctx.lineWidth = 1.6 + 2.2 * p; ctx.lineJoin = "round"; ctx.stroke();
      }

      for (const m of this.markers) {
        const pt = d3.geoDistance([m.lon, m.lat], this.center()) < Math.PI / 2 - 0.01 ? proj([m.lon, m.lat]) : null;
        if (!pt) continue;
        const [x, y] = pt;
        if (m.kind === "ring") {
          const p = (now % 1400) / 1400;
          ctx.beginPath(); ctx.arc(x, y, 8 + p * 22, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 201, 60, ${1 - p})`; ctx.lineWidth = 3; ctx.stroke();
          ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fillStyle = COLORS.target; ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
        } else {
          // alfiler
          ctx.save();
          ctx.translate(x, y);
          ctx.fillStyle = "rgba(0,0,0,.25)";
          ctx.beginPath(); ctx.ellipse(0, 0, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = m.color || COLORS.bad;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-3, -8, -10, -13, -10, -21);
          ctx.arc(0, -21, 10, Math.PI, 0); ctx.bezierCurveTo(10, -13, 3, -8, 0, 0); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, -21, 3.6, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      const sg = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.38, R * 0.05, cx, cy, R);
      sg.addColorStop(0, "rgba(255, 255, 255, 0.24)");
      sg.addColorStop(0.45, "rgba(255, 255, 255, 0)");
      sg.addColorStop(1, "rgba(0, 12, 50, 0.38)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();

      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(170, 210, 255, 0.65)"; ctx.lineWidth = 1.5; ctx.stroke();
    }

    start() {
      if (this.running) return;
      this.running = true;
      const loop = (t) => {
        if (!this.running) return;
        this.step(t);
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }
    stop() { this.running = false; cancelAnimationFrame(this.raf); }
    destroy() { this.stop(); if (this.unbind) this.unbind(); }

    bind() {
      const cv = this.cv;
      const pts = new Map();
      let start = null, pinch = null, moved = 0;
      const local = (e) => {
        const r = cv.getBoundingClientRect();
        return [((e.clientX - r.left) / r.width) * this.size, ((e.clientY - r.top) / r.height) * this.size];
      };
      const down = (e) => {
        try { cv.setPointerCapture(e.pointerId); } catch (err) { /* nada */ }
        pts.set(e.pointerId, local(e));
        this.lastUser = performance.now();
        this.anim = null; this.vel = null;
        if (pts.size === 1) {
          const p = pts.get(e.pointerId);
          start = { x: p[0], y: p[1], t: performance.now(), rot: this.rot.slice() };
          moved = 0; this.dragging = true; this.lastMove = { x: p[0], y: p[1], t: performance.now() };
        } else if (pts.size === 2) {
          const [a, b] = [...pts.values()];
          pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: this.zoom };
          moved = 99;
        }
      };
      const move = (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, local(e));
        this.lastUser = performance.now();
        if (pinch && pts.size >= 2) {
          const [a, b] = [...pts.values()];
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
          this.zoom = GM.clamp(pinch.z * (d / pinch.d), 1, this.o.zoomMax);
          this.dirty = true;
          return;
        }
        if (!start) return;
        const p = pts.get(e.pointerId);
        const dx = p[0] - start.x, dy = p[1] - start.y;
        moved = Math.max(moved, Math.hypot(dx, dy));
        const k = DEG / (this.R * this.zoom);
        this.rot = [start.rot[0] + dx * k, GM.clamp(start.rot[1] - dy * k, -85, 85), 0];
        const now = performance.now();
        const dt = Math.max(1, now - this.lastMove.t);
        this.velRaw = [((p[0] - this.lastMove.x) * k * 16) / dt, (-(p[1] - this.lastMove.y) * k * 16) / dt];
        this.lastMove = { x: p[0], y: p[1], t: now };
        this.dirty = true;
        if (this.o.onDrag && moved > 8) this.o.onDrag();
      };
      const up = (e) => {
        if (!pts.has(e.pointerId)) return;
        const p = pts.get(e.pointerId);
        pts.delete(e.pointerId);
        if (pts.size === 1) { // de pellizco a arrastre
          const q = [...pts.values()][0];
          start = { x: q[0], y: q[1], t: performance.now(), rot: this.rot.slice() };
          pinch = null; return;
        }
        if (pts.size > 0) return;
        this.dragging = false;
        const quick = start && performance.now() - start.t < 450;
        if (moved < 9 && quick && !pinch && this.o.onTap) {
          const ll = this.invert(p[0], p[1]);
          this.o.onTap(ll, p);
        } else if (this.velRaw && performance.now() - (this.lastMove ? this.lastMove.t : 0) < 80) {
          this.vel = this.velRaw;
        }
        this.velRaw = null; start = null; pinch = null;
      };
      const wheel = (e) => {
        e.preventDefault();
        this.zoom = GM.clamp(this.zoom * (e.deltaY < 0 ? 1.12 : 0.89), 1, this.o.zoomMax);
        this.lastUser = performance.now(); this.dirty = true;
      };
      cv.addEventListener("pointerdown", down);
      cv.addEventListener("pointermove", move);
      cv.addEventListener("pointerup", up);
      cv.addEventListener("pointercancel", up);
      cv.addEventListener("wheel", wheel, { passive: false });
      this.unbind = () => {
        cv.removeEventListener("pointerdown", down);
        cv.removeEventListener("pointermove", move);
        cv.removeEventListener("pointerup", up);
        cv.removeEventListener("pointercancel", up);
        cv.removeEventListener("wheel", wheel);
      };
    }
  }
  GM.Globe = Globe;

  /* ---------- Globo pequeño estático ---------- */
  GM.miniGlobe = (canvas, c, opts = {}) => {
    if (!c || !c.f) return null;
    const g = new Globe(canvas, { interactive: false, glow: false, pad: 2, borders: true });
    g.rot = [-c.lon, -GM.clamp(c.lat, -60, 60), 0];
    g.zoom = opts.zoom || GM.clamp(g.zoomFor(c) * 0.55, 1, 4);
    g.fills.set(c.f, COLORS.target);
    if (c.rad < 0.03) g.markers.push({ lon: c.lon, lat: c.lat, kind: "ring" });
    g.draw();
    return g;
  };

  /* ---------- Siluetas ---------- */
  function setupCanvas(canvas) {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(80, Math.round(r.width)), h = Math.max(60, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }
  function shapeProj(feature) {
    const [lon, lat] = d3.geoCentroid(feature);
    return d3.geoAzimuthalEqualArea().rotate([-lon, -lat]).precision(0.3);
  }
  function paintShape(ctx, path, feature, colors, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 20, 0.45)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
    ctx.beginPath(); path(feature); ctx.fillStyle = g; ctx.fill();
    ctx.restore();
    ctx.beginPath(); path(feature);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
  }
  GM.drawShape = (canvas, feature, opts = {}) => {
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = opts.pad ?? 18;
    const proj = shapeProj(feature).fitExtent([[pad, pad], [w - pad, h - pad]], feature);
    paintShape(ctx, d3.geoPath(proj, ctx), feature, opts.colors || ["#ff8cc6", "#9b6bff"], w, h);
  };

  // Dos siluetas a la misma escala
  GM.drawShapesToScale = (canvas, items) => {
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = 14, labelH = 24;
    const boxW = (w - pad * 3) / 2, boxH = h - pad * 2 - labelH;
    const m = items.map((it) => {
      const p = shapeProj(it.f).scale(1).translate([0, 0]);
      const b = d3.geoPath(p).bounds(it.f);
      return { it, p, b, bw: b[1][0] - b[0][0], bh: b[1][1] - b[0][1] };
    });
    const s = Math.min(...m.map((x) => Math.min(boxW / x.bw, boxH / x.bh)));
    m.forEach((x, i) => {
      const cx = pad + boxW / 2 + i * (boxW + pad);
      const cy = pad + boxH / 2;
      x.p.scale(s).translate([cx - ((x.b[0][0] + x.b[1][0]) / 2) * s, cy - ((x.b[0][1] + x.b[1][1]) / 2) * s]);
      const path = d3.geoPath(x.p, ctx);
      const tiny = x.bw * s < 6 && x.bh * s < 6;
      if (tiny) {
        ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fillStyle = x.it.colors[1]; ctx.fill();
      } else paintShape(ctx, path, x.it.f, x.it.colors, w, h);
      ctx.fillStyle = "#3b2a8a"; ctx.font = "800 14px Nunito, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(x.it.label, cx, h - 8);
    });
  };
})();

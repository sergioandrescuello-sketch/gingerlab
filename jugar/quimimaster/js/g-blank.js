/* =========================================================
   QuimiMaster · Tabla en blanco: arrastrar cada elemento a su casilla
   (también se puede tocar una ficha y luego la casilla)
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, esc } = GX;

  const MAIN = [1, 2, 13, 14, 15, 16, 17, 18];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  GX.BLANK_ZONES = [
    { id: "a", lv: 1, name: "Los 20 primeros", sub: "Periodos 1 a 3, más el potasio y el calcio", cols: MAIN, rows: [1, 2, 3, 4], has: (e) => e.z <= 20 },
    { id: "b", lv: 2, name: "Grupos principales", sub: "Periodos 4 y 5", cols: MAIN, rows: [4, 5], has: (e) => (e.p === 4 || e.p === 5) && MAIN.includes(e.g) },
    { id: "c", lv: 2, name: "Metales de transición", sub: "Periodos 4 y 5", cols: range(3, 12), rows: [4, 5], has: (e) => (e.p === 4 || e.p === 5) && e.g >= 3 && e.g <= 12 },
    { id: "d", lv: 3, name: "Grupos principales", sub: "Periodos 6 y 7", cols: MAIN, rows: [6, 7], has: (e) => (e.p === 6 || e.p === 7) && MAIN.includes(e.g) },
    { id: "e", lv: 3, name: "Metales de transición", sub: "Periodos 6 y 7", cols: range(4, 12), rows: [6, 7], has: (e) => (e.p === 6 || e.p === 7) && e.g >= 4 && e.g <= 12 },
    { id: "f", lv: 3, name: "Lantánidos", sub: "Del 57 al 71, en orden", seq: range(57, 71) },
    { id: "g", lv: 3, name: "Actínidos", sub: "Del 89 al 103, en orden", seq: range(89, 103) },
  ];

  GX.openBlankMenu = () => {
    const lv = GX.level();
    const el = GX.sheet.open(`
      <div class="shop-head"><div class="shop-ico">🧩</div><div class="shop-title">Tabla en blanco</div>
      <div class="shop-sub">Elige qué parte de la tabla quieres armar</div></div>
      <div class="zones">${GX.BLANK_ZONES.map((Z) => {
        const ok = Z.lv <= lv;
        const best = GX.state.best[`blank-${Z.id}:${lv}`];
        return `<button class="zone ${ok ? "" : "off"}" data-z="${Z.id}"><span class="zn">${esc(Z.name)}<small>${esc(Z.sub)}</small></span>
          ${ok ? `<span class="zs">${[0, 1, 2].map((i) => `<i class="${best && i < best.stars ? "on" : ""}">★</i>`).join("")}</span>` : `<span class="zl">${GX.LEVELS[Z.lv].emoji} ${esc(GX.LEVELS[Z.lv].name)}</span>`}</button>`;
      }).join("")}</div>
      <p class="sheet-note">Tu nivel decide qué partes puedes armar y cuánta ayuda recibes.</p>
      <div class="sheet-actions"><button class="btn ghost block" data-close>Cerrar</button></div>`);
    $("[data-close]", el).onclick = () => { GX.sfx("tap"); GX.sheet.close(); };
    $$("[data-z]", el).forEach((b) => (b.onclick = () => {
      GX.sfx("tap");
      const Z = GX.BLANK_ZONES.find((x) => x.id === b.dataset.z);
      if (Z.lv > lv) {
        if (!GX.levelOpen(Z.lv)) GX.openPaywall({ from: "level" });
        else GX.toast({ icon: GX.LEVELS[Z.lv].emoji, title: `Es del nivel ${GX.LEVELS[Z.lv].name}`, sub: "Cámbialo arriba, en el botón de nivel", ms: 2200 });
        return;
      }
      GX.sheet.close();
      GX.play("blank", { zone: Z.id });
    }));
  };

  GX.MOD.blank = {
    start(ctx) {
      const lv = ctx.level;
      const rng = ctx.rng;
      const Z = GX.BLANK_ZONES.find((x) => x.id === ctx.opts.zone) || GX.BLANK_ZONES[0];
      const els = Z.seq ? Z.seq.map((z) => GX.EL[z]) : GX.ELEMENTS.filter(Z.has);
      // casillas que ya vienen puestas (para orientarse)
      let anchors;
      if (Z.seq) anchors = [els[0].z];
      else if (lv === 1) anchors = rng.sample(els, 8).map((e) => e.z);
      else if (lv === 2) anchors = rng.sample(els, Math.max(2, Math.round(els.length * 0.25))).map((e) => e.z);
      else anchors = rng.sample(els, 2).map((e) => e.z);
      const showNum = lv === 1;
      const todo = rng.shuffle(els.filter((e) => !anchors.includes(e.z)));
      const done = new Set();
      const g = { placed: 0, errors: 0, wrongBy: {}, sel: null, t0: 0, elapsed: 0, paused: true, tick: 0, missed: new Set() };

      const ncols = Z.seq ? 5 : Z.cols.length;
      const cellPos = (e, i) => (Z.seq ? { r: Math.floor(i / 5) + 2, c: (i % 5) + 2 } : { r: Z.rows.indexOf(e.p) + 2, c: Z.cols.indexOf(e.g) + 2 });
      const head = Z.seq ? "" : Z.cols.map((c, i) => `<span class="bh" style="grid-row:1;grid-column:${i + 2}">${c}</span>`).join("") + Z.rows.map((r, i) => `<span class="bh side" style="grid-row:${i + 2};grid-column:1">${r}</span>`).join("");
      const cells = els.map((e, i) => {
        const { r, c } = cellPos(e, i);
        const a = anchors.includes(e.z);
        return `<div class="bcell ${a ? "fixed" : "empty"}" data-z="${e.z}" style="grid-row:${r};grid-column:${c};${GX.famStyle(e)}">${a ? `<span class="bz">${e.z}</span><b>${esc(e.sym)}</b>` : showNum ? `<span class="bz">${e.z}</span>` : ""}</div>`;
      }).join("");
      ctx.body.innerHTML = `
        <div class="b-title">${esc(Z.name)} <small>${esc(Z.sub)}</small></div>
        <div class="b-board"><div class="bgrid ${Z.seq ? "seq" : ""}" style="--n:${ncols}">${head}${cells}</div></div>
        <div class="b-msg" aria-live="polite">${Z.seq ? "Van en orden: de izquierda a derecha y de arriba hacia abajo." : showNum ? "Cada casilla vacía muestra su número atómico." : "Las columnas son los grupos y las filas, los periodos."}</div>
        <div class="tray" aria-label="Fichas por ubicar"></div>`;
      const tray = $(".tray", ctx.body);
      const msg = $(".b-msg", ctx.body);
      const total = todo.length;

      const hud = () => ctx.hud(`<span class="hclock">⏱ ${GX.fmtTime(g.elapsed + (g.paused ? 0 : Date.now() - g.t0))}</span><span class="hcount">${g.placed}/${total}</span>${g.errors ? `<span class="herr">✗ ${g.errors}</span>` : ""}`);
      const resume = () => { if (!g.paused || !ctx.alive()) return; g.paused = false; g.t0 = Date.now(); };
      const pause = () => { if (g.paused) return; g.elapsed += Date.now() - g.t0; g.paused = true; };
      ctx.run.resume = resume;
      ctx.onHide(pause);
      const iv = setInterval(() => { if (ctx.alive()) hud(); }, 500);
      const onVis = () => { if (!document.hidden && ctx.alive() && !GX.modalOpen()) resume(); };
      document.addEventListener("visibilitychange", onVis);
      ctx.onEnd(() => { clearInterval(iv); document.removeEventListener("visibilitychange", onVis); });

      const SHOW = 4;
      const fillTray = () => {
        const shown = $$(".chip-el", tray).map((c) => +c.dataset.z);
        const next = todo.filter((e) => !shown.includes(e.z) && !done.has(e.z)).slice(0, SHOW - shown.length);
        next.forEach((e) => {
          const c = GX.h(`<button class="chip-el" data-z="${e.z}" style="${GX.famStyle(e)}"><b>${esc(e.sym)}</b>${lv === 1 ? `<small>${esc(e.name)}</small>` : ""}</button>`);
          tray.appendChild(c);
          bindChip(c);
        });
      };

      const select = (chip) => {
        $$(".chip-el", tray).forEach((c) => c.classList.toggle("sel", c === chip));
        g.sel = chip ? +chip.dataset.z : null;
      };

      const tryPlace = (z, cell, chip) => {
        const target = +cell.dataset.z;
        if (!cell.classList.contains("empty")) return false;
        const e = GX.EL[z];
        if (target === z) {
          cell.classList.remove("empty", "hintme");
          cell.classList.add("done");
          cell.innerHTML = `<span class="bz">${e.z}</span><b>${esc(e.sym)}</b>`;
          done.add(z);
          chip.remove();
          g.placed++;
          g.sel = null;
          ctx.collect(z);
          GX.sfx("snap");
          GX.buzz(12);
          msg.textContent = `✔ ${e.name}: grupo ${e.g ?? "—"}, periodo ${e.p}`;
          if (g.placed >= total) { finish(); return true; }
          fillTray();
          hud();
          return true;
        }
        g.errors++;
        g.wrongBy[z] = (g.wrongBy[z] || 0) + 1;
        g.missed.add(z);
        cell.classList.add("nope");
        setTimeout(() => cell.classList.remove("nope"), 450);
        GX.sfx("miss");
        GX.buzz(30);
        msg.textContent = showNum || Z.seq ? `✗ Ahí va otro elemento. ${e.sym} es el número ${e.z}.` : `✗ Ahí no. Busca el ${e.g ? `grupo ${e.g}` : "lugar"} del periodo ${e.p}.`;
        if (g.wrongBy[z] >= 2) {
          const right = $(`.bcell[data-z="${z}"]`, ctx.body);
          if (right) right.classList.add("hintme");
        }
        hud();
        return false;
      };

      // arrastrar con el dedo o el mouse; un toque sin mover selecciona la ficha
      function bindChip(chip) {
        chip.addEventListener("pointerdown", (ev) => {
          if (ev.button !== undefined && ev.button > 0) return;
          ev.preventDefault();
          resume();
          const z = +chip.dataset.z;
          const r = chip.getBoundingClientRect();
          const sx = ev.clientX, sy = ev.clientY;
          let ghost = null, moved = false;
          const move = (e2) => {
            const dx = e2.clientX - sx, dy = e2.clientY - sy;
            if (!moved && Math.hypot(dx, dy) > 8) {
              moved = true;
              ghost = chip.cloneNode(true);
              ghost.classList.add("ghost");
              ghost.style.width = r.width + "px";
              ghost.style.height = r.height + "px";
              $("#app").appendChild(ghost);
              chip.classList.add("lifting");
            }
            if (ghost) ghost.style.transform = `translate(${e2.clientX - r.width / 2}px, ${e2.clientY - r.height * 0.9}px) scale(1.08)`;
          };
          const up = (e2) => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
            window.removeEventListener("pointercancel", up);
            if (!moved) { GX.sfx("tap"); select(g.sel === z ? null : chip); return; }
            if (ghost) ghost.remove();
            chip.classList.remove("lifting");
            const under = document.elementFromPoint(e2.clientX, e2.clientY - r.height * 0.4) || document.elementFromPoint(e2.clientX, e2.clientY);
            const cell = under && under.closest && under.closest(".bcell");
            if (cell && cell.classList.contains("empty") && ctx.alive()) tryPlace(z, cell, chip);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
          window.addEventListener("pointercancel", up);
        });
      }
      $$(".bcell", ctx.body).forEach((cell) => cell.addEventListener("click", () => {
        if (!cell.classList.contains("empty")) return;
        if (g.sel === null) { msg.textContent = "Primero toca o arrastra una ficha de abajo."; return; }
        const chip = $(`.chip-el[data-z="${g.sel}"]`, tray);
        if (chip) tryPlace(g.sel, cell, chip);
      }));

      const finish = () => {
        pause();
        const secs = Math.round(g.elapsed / 1000);
        const stars = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
        if (g.errors === 0) GX.state.stats.blankClean++;
        const key = `blank-${Z.id}:${lv}`;
        const prev = GX.state.best[key] || { score: 0, stars: 0 };
        const score = Math.max(0, total * 10 - g.errors * 4 + Math.max(0, 150 - secs));
        GX.state.best[key] = { score: Math.max(prev.score, score), stars: Math.max(prev.stars, stars) };
        ctx.later(() => ctx.finish({
          score, stars, noBest: true,
          title: g.errors === 0 ? "¡Tabla perfecta!" : "¡Tabla armada!",
          sub: `${Z.name} · ${Z.sub}`,
          stats: [{ v: String(total), l: "ubicados" }, { v: String(g.errors), l: g.errors === 1 ? "error" : "errores" }, { v: GX.fmtTime(g.elapsed), l: "tiempo" }],
          review: [...g.missed],
        }), 500);
      };

      fillTray();
      hud();
      GX.explainOnce("blank", { emoji: "🧩", title: "Tabla en blanco", text: "Arrastra cada ficha de abajo hasta su casilla. También puedes tocar una ficha y después la casilla." }).then(() => { if (ctx.alive()) resume(); });
    },
  };
})();

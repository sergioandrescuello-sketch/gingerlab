/* =========================================================
   BioMaster · actividades: cómo se juega cada tipo de reto
   Cada actividad recibe { p, stage, optsEl, api, lv } y devuelve { hint() }.
   api: done({ ok, errors, tries, at }) · note(html, tipo, ms) · hints() · tip(clave, html)
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { $, $$, h, esc } = GX;

  GX.acts = {};
  const BAD = ["¡Casi!", "¡Uy, no era!", "¡Sigue intentando!", "¡Ups!"];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const allowed = (n) => Math.max(1, Math.floor(n / 4));

  // imagen de apoyo cuando el reto no trae figura (v1.2): emoji grande → la lámina del tema → el dibujo del mundo.
  // En «¿para qué sirve…?» la parte de la que se habla brilla; si la pregunta pide el nombre, no se marca nada (no se regala la respuesta).
  const WORLD_SCENE = { 1: "sentidos", 2: "esqueleto", 3: "digestivo", 4: "circulatorio", 6: "microbios", 8: "celula-animal" };
  function hero(p) {
    if (p.em) return `<div class="hero-em">${p.em}</div>`;
    const f = (p.fi || []).map((id) => GX.FICHAS[id]).find((x) => x && x.sc && GX.SCENES[x.sc[0]]);
    if (f) return `<div class="scene-card hero-scene">${GX.sceneSVG(f.sc[0], p.v === "fn" ? { mark: f.sc[1] } : {})}</div>`;
    if (p.w && WORLD_SCENE[p.w] && GX.SCENES[WORLD_SCENE[p.w]] && (p.key || "").length % 2) return `<div class="scene-card hero-scene">${GX.sceneSVG(WORLD_SCENE[p.w])}</div>`;
    const W = GX.worldById[p.w];
    if (W && GX.WORLD_ART && GX.WORLD_ART[W.id]) return `<div class="hero-world" style="--c1:${W.c1};--c2:${W.c2}">${GX.WORLD_ART[W.id]}</div>`;
    const ex = ["happy", "wow", "wave"][(p.key || "").length % 3];
    return `<div class="hero-globi">${GX.mascot(ex)}</div>`;
  }
  const sceneCard = (p, o = {}) => `<div class="scene-card">${GX.sceneSVG(p.sc, o)}</div>`;

  /* ---------- Elección (mc, verdadero/falso y «¿cómo se llama?») ---------- */
  function choice(ctx) {
    const { p, stage, optsEl, api, lv } = ctx;
    const withScene = p.k === "name";
    stage.innerHTML = withScene ? sceneCard(p, { mark: p.mark }) : hero(p);
    stage.classList.toggle("is-hero", !withScene);
    const n = p.options.length;
    optsEl.hidden = false;
    optsEl.className = "options choice" + (p.tf ? " tf" : n === 3 ? " three" : "") + (p.options.some((o) => String(o.label).length > 26) ? " long" : "");
    optsEl.innerHTML = "";
    let tries = 0, locked = false;
    p.options.forEach((o, i) => {
      const b = h(`<button class="opt" data-i="${i}"><span class="olabel">${esc(o.label)}</span></button>`);
      b.addEventListener("click", () => {
        if (locked) return;
        const ok = o.value === p.answer;
        tries++;
        if (!ok && lv === 1 && tries < 2 && n > 2 && !p.tf) {
          b.classList.add("wrong"); b.disabled = true;
          setTimeout(() => b.classList.add("dim"), 450);
          GX.sfx("bad"); GX.buzz([25, 40, 25]);
          api.note(`${pick(BAD)} Prueba otra vez 💪${p.hint ? `<br>💡 ${esc(p.hint)}` : ""}`, "warn", 5200);
          return;
        }
        locked = true;
        const btns = $$(".opt", optsEl);
        btns.forEach((x) => (x.disabled = true));
        b.classList.add(ok ? "correct" : "wrong");
        b.appendChild(h(`<span class="tick">${ok ? "✓" : "✗"}</span>`));
        if (!ok) { const right = btns.find((x) => p.options[+x.dataset.i].value === p.answer); setTimeout(() => right && right.classList.add("correct"), 280); }
        btns.forEach((x) => { if (x !== b && p.options[+x.dataset.i].value !== p.answer) x.classList.add("dim"); });
        const r = b.getBoundingClientRect();
        api.done({ ok, errors: ok ? tries - 1 : tries, tries, at: { x: r.left + r.width / 2, y: r.top + r.height / 2 } });
      });
      optsEl.appendChild(b);
    });
    return {
      hint() {
        const wrong = $$(".opt", optsEl).filter((x) => p.options[+x.dataset.i].value !== p.answer && !x.classList.contains("gone") && !x.disabled);
        if (api.hints() === 1 && p.hint) api.note(`💡 ${esc(p.hint)}`, "hint", 6000);
        if (wrong.length > 1) { wrong[Math.floor(Math.random() * wrong.length)].classList.add("gone"); if (!(api.hints() === 1 && p.hint)) api.note("💡 Quité una opción que no era.", "hint", 2400); }
      },
    };
  }
  GX.acts.mc = choice;
  GX.acts.name = choice;

  /* ---------- Tocar la parte en la figura ---------- */
  function findPart(svg, x, y) {
    const offs = [[0, 0]];
    for (const r of [10, 20, 30]) for (let a = 0; a < 8; a++) offs.push([Math.cos((a * Math.PI) / 4) * r, Math.sin((a * Math.PI) / 4) * r]);
    for (const [dx, dy] of offs) {
      for (const el of document.elementsFromPoint(x + dx, y + dy)) {
        const g = el.closest && el.closest(".part");
        if (g && svg.contains(g)) return g.dataset.p;
      }
    }
    return null;
  }
  GX.findPart = findPart;
  function tap(ctx) {
    const { p, stage, optsEl, api, lv } = ctx;
    stage.classList.remove("is-hero");
    stage.innerHTML = sceneCard(p);
    optsEl.hidden = true; optsEl.innerHTML = "";
    const svg = $("svg", stage);
    let tries = 0, locked = false;
    const partEl = (id) => $(`.part[data-p="${id}"]`, svg);
    svg.addEventListener("click", (ev) => {
      if (locked) return;
      const id = findPart(svg, ev.clientX, ev.clientY);
      if (!id) { api.note("👆 Toca sobre la figura", "hint", 1800); return; }
      const ok = id === p.t;
      tries++;
      if (!ok && lv === 1 && tries < 2) {
        const g = partEl(id); g.classList.add("bad"); setTimeout(() => g.classList.remove("bad"), 700);
        GX.sfx("bad"); GX.buzz([25, 40, 25]);
        const f0 = p.fi && GX.FICHAS[p.fi[0]];
        api.note(`${pick(BAD)} Prueba otra vez 💪<br>💡 ${esc(f0 && !GX.isPred(f0) ? GX.fichaLine(f0) : "Mira bien la figura.")}`, "warn", 5200);
        return;
      }
      locked = true;
      const g = partEl(id);
      if (ok) g.classList.add("ok");
      else { g.classList.add("bad"); setTimeout(() => partEl(p.t).classList.add("ok"), 320); }
      svg.insertAdjacentHTML("beforeend", GX.sceneLabels(p.sc, ok ? [p.t] : [p.t, id]));
      api.done({ ok, errors: ok ? tries - 1 : tries, tries, at: { x: ev.clientX, y: ev.clientY } });
    });
    api.tip("tap", "👆 <b>Toca</b> la parte del cuerpo que piden, directamente en la figura.");
    return {
      hint() {
        const f = p.fi && GX.FICHAS[p.fi[0]];
        if (api.hints() === 1) api.note(`💡 ${esc(f && !GX.isPred(f) ? GX.fichaLine(f) : "Mira bien la figura.")}`, "hint", 6500);
        else { const g = partEl(p.t); if (g) g.classList.add("mark"); api.note("💡 Mira cómo brilla.", "hint", 2600); }
      },
    };
  }
  GX.acts.tap = tap;

  /* ---------- Ordenar pasos ---------- */
  function order(ctx) {
    const { p, stage, optsEl, api } = ctx;
    optsEl.hidden = true; optsEl.innerHTML = "";
    stage.classList.remove("is-hero");
    const n = p.chips.length;
    stage.innerHTML = `<div class="chiplist" id="chiplist">${p.chips.map((c) => `<button class="chip-step" data-i="${c.i}"><span class="cs-n"></span><span class="cs-t">${esc(c.label)}</span></button>`).join("")}</div>`;
    const list = $("#chiplist", stage);
    let next = 0, errors = 0, locked = false;
    $$(".chip-step", list).forEach((b) => b.addEventListener("click", () => {
      if (locked || b.classList.contains("done")) return;
      $$(".chip-step.pulse", list).forEach((x) => x.classList.remove("pulse"));
      if (+b.dataset.i === next) {
        b.classList.add("done"); $(".cs-n", b).textContent = next + 1;
        GX.sfx("snap"); GX.buzz(10);
        next++;
        if (next === n) {
          locked = true;
          setTimeout(() => {
            $$(".chip-step", list).forEach((x) => (x.style.order = x.dataset.i));
            const r = list.getBoundingClientRect();
            api.done({ ok: errors <= allowed(n), errors, tries: errors + 1, at: { x: r.left + r.width / 2, y: r.top + 30 } });
          }, 450);
        }
      } else {
        errors++;
        b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 450);
        GX.sfx("bad"); GX.buzz([25, 40, 25]);
        api.note(`${pick(BAD)} Ese paso va más adelante.`, "warn", 2600);
      }
    }));
    api.tip("order", "👆 Toca los pasos <b>en orden</b>: primero el que va 1.º, luego el 2.º…");
    return {
      hint() {
        const b = $(`.chip-step[data-i="${next}"]`, list);
        if (b) b.classList.add("pulse");
        api.note("💡 Mira el paso que brilla: es el que sigue.", "hint", 3000);
      },
    };
  }
  GX.acts.order = order;

  /* ---------- Clasificar: una tarjeta por vez ---------- */
  function sort(ctx) {
    const { p, stage, optsEl, api } = ctx;
    const n = p.cards.length;
    stage.classList.remove("is-hero");
    stage.innerHTML = `<div class="sortbox"><div class="sort-count" id="sortcount"></div><div class="bigcard" id="bigcard"></div><div class="sort-dots" id="sortdots"></div></div>`;
    optsEl.hidden = false; optsEl.innerHTML = "";
    optsEl.className = "options bins" + (p.bins.length === 3 ? " three" : "");
    let i = 0, errors = 0, locked = false;
    const card = $("#bigcard", stage);
    const dots = $("#sortdots", stage);
    dots.innerHTML = p.cards.map(() => `<i></i>`).join("");
    p.bins.forEach((label, bi) => {
      const b = h(`<button class="opt bin" data-b="${bi}"><span class="olabel">${esc(label)}</span></button>`);
      b.addEventListener("click", () => {
        if (locked) return;
        const c = p.cards[i];
        if (bi === c.bin) {
          GX.sfx("snap"); GX.buzz(10);
          b.classList.add("correct"); setTimeout(() => b.classList.remove("correct"), 380);
          card.classList.add("fly" + bi, p.bins.length === 3 ? "b3" : "b2");
          $$("#sortdots i", stage)[i].className = "ok";
          locked = true;
          setTimeout(() => {
            i++;
            if (i >= n) {
              const r = optsEl.getBoundingClientRect();
              api.done({ ok: errors <= allowed(n), errors, tries: errors + 1, at: { x: r.left + r.width / 2, y: r.top } });
            } else { locked = false; show(); }
          }, 420);
        } else {
          errors++;
          GX.sfx("bad"); GX.buzz([25, 40, 25]);
          b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500);
          card.classList.add("shake"); setTimeout(() => card.classList.remove("shake"), 450);
          api.note(`${pick(BAD)} Prueba con otro grupo.`, "warn", 2400);
        }
      });
      optsEl.appendChild(b);
    });
    function show() {
      const c = p.cards[i];
      card.className = "bigcard";
      void card.offsetWidth;
      card.className = "bigcard in";
      card.innerHTML = `${c.em ? `<span class="bc-em">${c.em}</span>` : ""}<span class="bc-t">${esc(c.label)}</span>`;
      $("#sortcount", stage).textContent = `Tarjeta ${i + 1} de ${n}`;
      $$(".opt.bin", optsEl).forEach((x) => x.classList.remove("pulse"));
    }
    show();
    api.tip("sort", "👆 Mira la tarjeta y <b>toca el grupo</b> al que pertenece.");
    return {
      hint() {
        const c = p.cards[i];
        const b = $(`.opt.bin[data-b="${c.bin}"]`, optsEl);
        if (b) b.classList.add("pulse");
        api.note("💡 Mira el grupo que brilla.", "hint", 2800);
      },
    };
  }
  GX.acts.sort = sort;

  /* ---------- Relacionar columnas ---------- */
  function match(ctx) {
    const { p, stage, optsEl, api } = ctx;
    const n = p.left.length;
    optsEl.hidden = true; optsEl.innerHTML = "";
    stage.classList.remove("is-hero");
    stage.innerHTML = `<div class="matchbox"><div class="mcol" id="mleft">${p.left.map((c) => `<button class="mitem" data-side="l" data-i="${c.i}">${esc(c.label)}</button>`).join("")}</div><div class="mcol" id="mright">${p.right.map((c) => `<button class="mitem" data-side="r" data-i="${c.i}">${esc(c.label)}</button>`).join("")}</div></div>`;
    let sel = null, errors = 0, matched = 0, locked = false;
    const left = (i) => $(`.mitem[data-side="l"][data-i="${i}"]`, stage);
    const right = (i) => $(`.mitem[data-side="r"][data-i="${i}"]`, stage);
    $$(".mitem", stage).forEach((b) => b.addEventListener("click", () => {
      if (locked || b.classList.contains("done")) return;
      $$(".mitem.pulse", stage).forEach((x) => x.classList.remove("pulse"));
      const side = b.dataset.side, i = +b.dataset.i;
      if (!sel || sel.side === side) {
        $$(`.mitem.sel[data-side="${side}"]`, stage).forEach((x) => x.classList.remove("sel"));
        b.classList.add("sel"); sel = { side, i }; GX.sfx("tap"); return;
      }
      const li = side === "l" ? i : sel.i, ri = side === "r" ? i : sel.i;
      const A = left(li), B = right(ri);
      if (li === ri) {
        A.classList.remove("sel"); A.classList.add("done", "c" + (li % 5)); B.classList.add("done", "c" + (li % 5));
        sel = null; matched++; GX.sfx("snap"); GX.buzz(10);
        if (matched === n) {
          locked = true;
          setTimeout(() => { const r = stage.getBoundingClientRect(); api.done({ ok: errors <= allowed(n), errors, tries: errors + 1, at: { x: r.left + r.width / 2, y: r.top + 40 } }); }, 450);
        }
      } else {
        errors++;
        A.classList.add("wrong"); B.classList.add("wrong");
        setTimeout(() => { A.classList.remove("wrong", "sel"); B.classList.remove("wrong", "sel"); }, 450);
        sel = null; GX.sfx("bad"); GX.buzz([25, 40, 25]);
        api.note(`${pick(BAD)} Esas dos no van juntas.`, "warn", 2400);
      }
    }));
    api.tip("match", "👆 Toca un elemento de la <b>izquierda</b> y luego su pareja de la <b>derecha</b>.");
    return {
      hint() {
        const i = p.left.map((c) => c.i).find((k) => !left(k).classList.contains("done"));
        if (i === undefined) return;
        left(i).classList.add("pulse"); right(i).classList.add("pulse");
        api.note("💡 Estas dos son pareja.", "hint", 2800);
      },
    };
  }
  GX.acts.match = match;
  GX.acts.tf = choice;
})();

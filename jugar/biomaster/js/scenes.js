/* =========================================================
   BioMaster · escenas (ilustraciones SVG propias) y utilidades para dibujarlas
   Cada escena define partes tocables (<g class="part" data-p="id">) con su nombre y su caja [x,y,w,h].
   GX.sceneSVG(id, { mark, only, labels }) → texto SVG.   Sin DOM: se usa también en las pruebas (Node).
   ========================================================= */
(function () {
  "use strict";
  const GX = (globalThis.GX = globalThis.GX || {});

  GX.SCENES = {};
  GX.defScene = (id, def) => { GX.SCENES[id] = Object.assign({ id }, def); };

  /* ---------- Siluetas del cuerpo (espacio común 300×440; el niño de frente) ---------- */
  const OUT = "#7fb3c2", FIL = "#d9eff5";
  const sh = {
    limb: (x1, y1, x2, y2, w, m) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${m ? OUT : FIL}" stroke-width="${m ? w + 8 : w}" stroke-linecap="round"/>`,
    blob: (d, m) => `<path d="${d}" fill="${m ? OUT : FIL}"${m ? ` stroke="${OUT}" stroke-width="8" stroke-linejoin="round"` : ""}/>`,
    circ: (cx, cy, r, m) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${m ? OUT : FIL}"${m ? ` stroke="${OUT}" stroke-width="8"` : ""}/>`,
    ell: (cx, cy, rx, ry, m) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${m ? OUT : FIL}"${m ? ` stroke="${OUT}" stroke-width="8"` : ""}/>`,
  };
  const TORSO = "M108 114 Q150 100 192 114 Q202 118 202 130 L200 236 Q200 262 194 292 L106 292 Q100 262 100 236 L98 130 Q98 118 108 114 Z";
  // opts.legs: incluir piernas · opts.head: cabeza (true por defecto) · opts.faint: silueta tenue
  function silhouette(o, opt = {}) {
    if (o.only) return "";
    const { legs = false, head = true, faint = false } = opt;
    const all = (m) => [
      head ? sh.circ(150, 54, 36, m) : "", sh.blob("M138 86 h24 v30 h-24 z", m),
      sh.blob(TORSO, m),
      sh.limb(106, 130, 80, 268, 24, m), sh.limb(194, 130, 220, 268, 24, m), sh.circ(78, 277, 12, m), sh.circ(222, 277, 12, m),
      legs ? sh.limb(130, 290, 124, 420, 38, m) + sh.limb(170, 290, 176, 420, 38, m) + sh.ell(116, 430, 26, 9, m) + sh.ell(184, 430, 26, 9, m) : "",
    ].join("");
    return `<g class="sil"${faint ? ` opacity=".6"` : ""}>${all(true)}${all(false)}</g>`;
  }
  GX.silhouette = silhouette;

  /* ---------- Partes ---------- */
  // Devuelve una función P(id, visible, hit?) que arma el grupo tocable de una parte (o nada si se pide solo otra)
  const partFn = (o) => (id, inner, hit = "") => {
    if (o.only && o.only !== id) return "";
    return `<g class="part" data-p="${id}">${inner}${hit ? `<g class="hit">${hit}</g>` : ""}</g>`;
  };
  // trazo con contorno: dibuja primero el borde y encima el relleno (tubos, huesos, nervios)
  GX.tube = (d, w, fill, edge, extra = "") => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round" ${extra}/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  // zonas de toque ampliadas para partes delgadas: una por cada trazado
  GX.hitPaths = (...ds) => ds.map((d) => `<path d="${d}" fill="none" stroke="transparent" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" pointer-events="stroke"/>`).join("");
  // hueso largo: caña con dos protuberancias en cada extremo
  GX.bone = (x1, y1, x2, y2, w, fill = "#fff4d6", edge = "#b79a62") => {
    const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a), k = w * 0.62, o = w * 0.42;
    const knobs = [[x1, y1], [x2, y2]].flatMap(([x, y]) => [[x + nx * o, y + ny * o], [x - nx * o, y - ny * o]]);
    const layer = (col, ex) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w + ex}" stroke-linecap="butt"/>` + knobs.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k + ex / 2}" fill="${col}"/>`).join("");
    return layer(edge, 4) + layer(fill, 0);
  };
  GX.partFn = partFn;
  GX.sil = silhouette;

  /* ---------- Rótulos ---------- */
  // lab: [x, y] = centro del rótulo; una línea punteada lo une con el centro de la caja de la parte
  function labelSVG(sc, id) {
    const p = sc.parts[id];
    if (!p || !p.lab) return "";
    const [lx, ly] = p.lab;
    const f = sc.lf || 11, w = Math.round(p.name.length * f * 0.56 + 14), hh = Math.round(f * 1.55);
    const [bx, by, bw, bh] = p.box;
    const [cx, cy] = p.pt || [bx + bw / 2, by + bh / 2];
    return `<g class="lab" data-lab="${id}"><line x1="${lx}" y1="${ly}" x2="${cx}" y2="${cy}" stroke="#355c6b" stroke-width="1.4" stroke-dasharray="3 2"/><circle cx="${cx}" cy="${cy}" r="2.4" fill="#355c6b"/>
      <rect x="${lx - w / 2}" y="${ly - hh / 2}" width="${w}" height="${hh}" rx="8" fill="#fff" stroke="#355c6b" stroke-width="1.4"/>
      <text x="${lx}" y="${ly + Math.round(f * 0.36)}" text-anchor="middle" font-size="${f}" font-weight="800" fill="#16384a" font-family="Nunito,system-ui,sans-serif">${p.name.replace(/&/g, "&amp;")}</text></g>`;
  }

  GX.sceneLabels = (id, ids) => `<g class="labs">${ids.map((k) => labelSVG(GX.SCENES[id], k)).join("")}</g>`;

  /* ---------- Dibujo de una escena ---------- */
  // o: { mark: id de la parte que parpadea · only: dibujar solo esa parte · labels: true | [ids] }
  GX.sceneSVG = (id, o = {}) => {
    const sc = GX.SCENES[id];
    if (!sc) throw new Error("escena desconocida: " + id);
    const inner = sc.draw(o, partFn(o));
    let out = inner;
    if (o.mark) out = out.replace(`class="part" data-p="${o.mark}"`, `class="part mark" data-p="${o.mark}"`);
    let labs = "";
    if (o.labels) {
      const ids = o.labels === true ? Object.keys(sc.parts) : o.labels;
      labs = `<g class="labs">${ids.map((k) => labelSVG(sc, k)).join("")}</g>`;
    }
    const vb = o.only ? cropBox(sc.parts[o.only].box, o.pad === undefined ? 6 : o.pad) : sc.vb;
    return `<svg viewBox="${vb.join(" ")}" xmlns="http://www.w3.org/2000/svg" class="scene sc-${id}" role="img" aria-label="${sc.title}">${out}${labs}</svg>`;
  };
  function cropBox(b, pad) {
    const s = Math.max(b[2], b[3]) + pad * 2;
    return [Math.round(b[0] + b[2] / 2 - s / 2), Math.round(b[1] + b[3] / 2 - s / 2), Math.round(s), Math.round(s)];
  }
  // ícono de una parte (para las fichas): la parte sola, recortada
  GX.partIcon = (scene, part) => GX.sceneSVG(scene, { only: part, pad: 5 });
  GX.partName = (scene, part) => (GX.SCENES[scene] && GX.SCENES[scene].parts[part] || {}).name || part;
})();

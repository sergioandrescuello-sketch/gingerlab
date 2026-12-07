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

  /* ---------- Silueta del cuerpo (espacio común 300×440; el niño de frente) ----------
     Versión 1.2: brazos que se afinan hacia la muñeca, manos con pulgar, hombros redondos,
     orejas, cintura y piernas con rodilla. Contorno + relleno + sombra lateral + brillo. */
  const OUT = "#6fa6b8", FIL = "#dcf1f7", SHD = "#c3e3ee", HIL = "#f4fbfd";
  // trazos con extremos redondos; en el contorno (m) se engrosan para formar el borde
  const seg = (pts, w, col, extra = 0) => `<path d="M${pts.map((p) => p.join(" ")).join(" L")}" fill="none" stroke="${col}" stroke-width="${w + extra}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const TORSO = "M104 132 Q100 114 124 110 Q150 104 176 110 Q200 114 196 132 L198 232 Q200 262 194 292 L106 292 Q100 262 102 232 Z";
  const ARM = [[[110, 126], [95, 198]], [[95, 198], [83, 258]]];
  const LEG = [[[130, 286], [127, 356]], [[127, 356], [123, 418]]];
  const mx = (pts) => pts.map(([x, y]) => [300 - x, y]);
  function silhouette(o, opt = {}) {
    if (o.only) return "";
    const { legs = false, head = true, faint = false } = opt;
    // m = 1: capa de contorno · m = 0: relleno
    const layer = (m) => {
      const col = m ? OUT : FIL, ex = m ? 7 : 0;
      const sh = (d) => `<path d="${d}" fill="${col}"${m ? ` stroke="${OUT}" stroke-width="7" stroke-linejoin="round"` : ""}/>`;
      const el = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""} fill="${col}"${m ? ` stroke="${OUT}" stroke-width="7"` : ""}/>`;
      const arm = (a, s) => seg(a[0], 27, col, ex) + seg(a[1], 21, col, ex) + el(s * 82 + (s < 0 ? 300 : 0), 272, 12, 15, s * 8) + el(s * 92 + (s < 0 ? 300 : 0), 262, 5, 9, s * -28);
      const leg = (l) => seg(l[0], 40, col, ex) + seg(l[1], 31, col, ex);
      return [
        head ? el(113, 58, 7, 10) + el(187, 58, 7, 10) + `<circle cx="150" cy="54" r="36" fill="${col}"${m ? ` stroke="${OUT}" stroke-width="7"` : ""}/>` : "",
        sh("M139 84 h22 v32 h-22 z"),
        legs ? leg(LEG) + leg(LEG.map(mx)) + el(116, 428, 25, 10) + el(184, 428, 25, 10) : "",
        arm(ARM, 1) + arm(ARM.map(mx), -1),
        sh(TORSO),
      ].join("");
    };
    // sombra en el lado derecho y brillo en el izquierdo (sin degradados: funciona igual en todas las escenas)
    const shade = `<g fill="none" stroke-linecap="round">
      <path d="M186 116 Q194 120 193 136 L195 232 Q196 260 191 288" stroke="${SHD}" stroke-width="10"/>
      <path d="M197 132 L207 196 L215 254" stroke="${SHD}" stroke-width="7"/>
      ${head ? `<path d="M176 34 Q186 50 180 74" stroke="${SHD}" stroke-width="8"/><path d="M128 36 Q122 44 121 54" stroke="${HIL}" stroke-width="5"/>` : ""}
      <path d="M110 130 L108 230" stroke="${HIL}" stroke-width="5" opacity=".9"/>
      ${legs ? `<path d="M161 300 L162 352 M168 366 L170 410" stroke="${SHD}" stroke-width="8"/>` : ""}
    </g>`;
    return `<g class="sil"${faint ? ` opacity=".62"` : ""}>${layer(1)}${layer(0)}${shade}</g>`;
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
    let [lx, ly] = p.lab;
    const f = sc.lf || 11, w = Math.round(p.name.length * f * 0.56 + 14), hh = Math.round(f * 1.55);
    // el rótulo siempre cabe entero dentro del dibujo (antes algunos se cortaban en el borde)
    const [vx, vy, vw, vh] = sc.vb;
    lx = Math.min(Math.max(lx, vx + w / 2 + 2), vx + vw - w / 2 - 2);
    ly = Math.min(Math.max(ly, vy + hh / 2 + 2), vy + vh - hh / 2 - 2);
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

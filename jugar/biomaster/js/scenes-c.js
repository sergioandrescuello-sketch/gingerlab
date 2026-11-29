/* =========================================================
   BioMaster · escenas C: microorganismos, barreras defensivas, sistema reproductor (femenino y masculino, en esquema) y células
   ========================================================= */
(function () {
  "use strict";
  const GX = globalThis.GX;
  const { tube } = GX;
  const hit = (w, ...ds) => ds.map((d) => `<path d="${d}" fill="none" stroke="transparent" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pointer-events="stroke"/>`).join("");
  const mirror = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${(300 - parseFloat(x)).toFixed(1).replace(/\.0$/, "")} ${y}`);

  /* ---------- Microorganismos ---------- */
  GX.defScene("microbios", {
    title: "Microorganismos vistos al microscopio",
    vb: [0, 0, 300, 300], lf: 12,
    decoys: ["Protozoo", "Alga microscópica"], // nombres falsos extra para el reto «¿cómo se llama?» (la lámina solo tiene 3 partes)
    parts: {
      bacteria: { name: "Bacteria", box: [34, 70, 100, 50], pt: [78, 96], lab: [56, 24] },
      virus: { name: "Virus", box: [190, 80, 48, 48], lab: [250, 24] },
      hongo: { name: "Hongo (levadura)", box: [132, 184, 100, 58], pt: [170, 212], lab: [220, 280] },
    },
    draw(o, P) {
      const field = o.only ? "" : `<circle cx="150" cy="150" r="142" fill="#eaf6ef" stroke="#7fb3c2" stroke-width="6"/><circle cx="150" cy="150" r="130" fill="none" stroke="#d3ebdd" stroke-width="3"/>`;
      const rod = `<g transform="rotate(-12 78 96)"><path d="M120 96 q9 -9 18 0 t18 0 t14 0" fill="none" stroke="#3f8a3f" stroke-width="3" stroke-linecap="round"/>
        <rect x="36" y="80" width="84" height="32" rx="16" fill="#8fd18f" stroke="#3f8a3f" stroke-width="3"/>
        <path d="M52 96 q7 -11 14 0 t14 0 t14 0 t12 0" fill="none" stroke="#55a455" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="48" cy="104" r="1.8" fill="#55a455"/><circle cx="100" cy="88" r="1.8" fill="#55a455"/><circle cx="108" cy="104" r="1.8" fill="#55a455"/></g>`;
      const coco = `<circle cx="64" cy="204" r="17" fill="#8fd18f" stroke="#3f8a3f" stroke-width="3"/><circle cx="96" cy="216" r="17" fill="#8fd18f" stroke="#3f8a3f" stroke-width="3"/><circle cx="60" cy="200" r="2" fill="#55a455"/><circle cx="92" cy="213" r="2" fill="#55a455"/>`;
      const virus = (x, y, r) => {
        let sp = "";
        for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, x1 = x + Math.cos(a) * r, y1 = y + Math.sin(a) * r, x2 = x + Math.cos(a) * (r + 9), y2 = y + Math.sin(a) * (r + 9); sp += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#b9506a" stroke-width="3"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.2" fill="#e0687c" stroke="#b9506a" stroke-width="1.4"/>`; }
        return `${sp}<circle cx="${x}" cy="${y}" r="${r}" fill="#f4a0b4" stroke="#b9506a" stroke-width="3"/><path d="M${x - r * 0.5} ${y} q${r * 0.18} ${-r * 0.4} ${r * 0.36} 0 t${r * 0.36} 0" fill="none" stroke="#b9506a" stroke-width="2.4" stroke-linecap="round"/>`;
      };
      const yeast = `<ellipse cx="170" cy="214" rx="34" ry="26" fill="#ecd08a" stroke="#a8852f" stroke-width="3"/><ellipse cx="210" cy="190" rx="16" ry="13" fill="#ecd08a" stroke="#a8852f" stroke-width="3"/>
        <circle cx="166" cy="214" r="9" fill="#c9a24a" stroke="#a8852f" stroke-width="2"/><ellipse cx="186" cy="224" rx="7" ry="5" fill="#f7e7b4"/><circle cx="208" cy="190" r="4" fill="#c9a24a"/>`;
      return field + P("bacteria", rod + coco) + P("virus", virus(214, 104, 22) + virus(196, 160, 13)) + P("hongo", yeast);
    },
  });

  /* ---------- Barreras defensivas (cuatro cuadros) ---------- */
  GX.defScene("defensas", {
    title: "Barreras defensivas del cuerpo",
    vb: [0, 0, 300, 300], lf: 12,
    parts: {
      piel: { name: "Piel", box: [8, 8, 136, 136], lab: [76, 130] },
      mucosas: { name: "Mucosas", box: [156, 8, 136, 136], lab: [224, 130] },
      lagrimas: { name: "Lágrimas", box: [8, 156, 136, 136], lab: [76, 278] },
      acido: { name: "Ácido del estómago", box: [156, 156, 136, 136], lab: [224, 278] },
    },
    draw(o, P) {
      const tile = (x, y, fill) => `<rect x="${x}" y="${y}" width="136" height="136" rx="24" fill="${fill}" stroke="#ffffff" stroke-width="3"/>`;
      const germ = (x, y) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#6cbf6c" stroke="#3f8a3f" stroke-width="1.4"/>`;
      // 1. piel: capas
      const skin = tile(8, 8, "#fff1e4") +
        `<rect x="22" y="56" width="108" height="14" rx="3" fill="#e9a97c" stroke="#c0794a" stroke-width="1.6"/><rect x="22" y="70" width="108" height="36" fill="#f7cda9" stroke="#c0794a" stroke-width="1.6"/><rect x="22" y="106" width="108" height="14" rx="3" fill="#f6e3a1" stroke="#c0a24a" stroke-width="1.6"/>
        <path d="M56 70 L52 30" stroke="#5a3a2a" stroke-width="3" stroke-linecap="round"/><ellipse cx="56" cy="76" rx="5" ry="7" fill="#d9966a"/>
        <path d="M104 62 Q110 74 102 82 Q94 90 102 98" fill="none" stroke="#9f5a3a" stroke-width="2.6" stroke-linecap="round"/><circle cx="102" cy="100" r="5" fill="#d9966a" stroke="#9f5a3a" stroke-width="1.6"/>
        ${germ(34, 48)}${germ(76, 46)}${germ(116, 50)}${germ(96, 44)}`;
      // 2. mucosas: pasaje nasal con mocos que atrapan polvo y microbios
      const muc = tile(156, 8, "#e9f3ff") +
        `<rect x="166" y="48" width="116" height="62" rx="14" fill="#fbd3df" stroke="#b9506a" stroke-width="2.4"/>
        <path d="M172 98 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0 t10 0 L276 104 L172 104Z" fill="#d6e86e" stroke="#9fb02c" stroke-width="2"/>
        <path d="M172 58 q10 10 20 0 t20 0 t20 0 t20 0 t20 0 t10 0 L276 52 L172 52Z" fill="#d6e86e" stroke="#9fb02c" stroke-width="2"/>
        <circle cx="198" cy="94" r="3" fill="#6b7b86"/><circle cx="236" cy="92" r="3" fill="#6b7b86"/><circle cx="262" cy="95" r="3" fill="#6b7b86"/>${germ(214, 92)}${germ(250, 66)}${germ(190, 66)}
        <path d="M170 80 L188 80" stroke="#9f5a3a" stroke-width="3.4" stroke-linecap="round"/><path d="M182 76 L190 80 L182 84" fill="none" stroke="#9f5a3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      // 3. lágrimas: ojo con gotas
      const tears = tile(8, 156, "#e6f4ff") +
        `<path d="M24 208 Q76 160 128 208 Q76 254 24 208Z" fill="#fff" stroke="#8a6a52" stroke-width="3" stroke-linejoin="round"/><circle cx="76" cy="208" r="20" fill="#4a7fb0"/><circle cx="76" cy="208" r="9" fill="#1b2a3a"/><circle cx="83" cy="201" r="4" fill="#fff"/>
        <path d="M36 196 Q76 168 116 196" fill="none" stroke="#5a3a2a" stroke-width="4" stroke-linecap="round"/>
        <path d="M100 234 q-8 12 0 17 q8 -5 0 -17Z" fill="#7ec8f4" stroke="#3f87b0" stroke-width="1.6"/><path d="M118 226 q-6 9 0 13 q6 -4 0 -13Z" fill="#7ec8f4" stroke="#3f87b0" stroke-width="1.6"/><path d="M84 244 q-5 8 0 12 q5 -4 0 -12Z" fill="#7ec8f4" stroke="#3f87b0" stroke-width="1.6"/>
        ${germ(124, 250)}${germ(50, 240)}`;
      // 4. ácido del estómago
      const acid = tile(156, 156, "#fff0dc") +
        `<path d="M196 178 C180 196 184 232 210 250 C236 268 268 250 264 220 C262 200 244 192 228 198 C218 202 214 194 214 178Z" fill="#f4a06b" stroke="#c0643a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M206 214 Q226 232 252 214" fill="none" stroke="#fbc9a3" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M222 208 q-6 10 0 14 q6 -4 0 -14Z" fill="#c9e04a" stroke="#8aa01a" stroke-width="1.6"/><path d="M240 224 q-6 10 0 14 q6 -4 0 -14Z" fill="#c9e04a" stroke="#8aa01a" stroke-width="1.6"/><path d="M212 232 q-5 8 0 12 q5 -4 0 -12Z" fill="#c9e04a" stroke="#8aa01a" stroke-width="1.6"/>
        ${germ(250, 238)}${germ(236, 214)}${germ(218, 250)}
        <path d="M168 172 L186 172" stroke="#c0643a" stroke-width="0" />`;
      return P("piel", skin) + P("mucosas", muc) + P("lagrimas", tears) + P("acido", acid);
    },
  });

  /* ---------- Sistema reproductor femenino (esquema) ---------- */
  const pelvis = (o) => (o.only ? "" : `<path d="M58 66 Q150 26 242 66 Q266 88 252 150 Q238 214 198 252 L150 284 L102 252 Q62 214 48 150 Q34 88 58 66Z" fill="#eef7f9" stroke="#cfe3e7" stroke-width="5" stroke-linejoin="round"/>`);
  GX.defScene("reproductor-f", {
    title: "Sistema reproductor femenino (esquema)",
    vb: [0, 0, 300, 300], lf: 12,
    parts: {
      ovarios: { name: "Ovarios", box: [231, 112, 38, 32], pt: [248, 128], lab: [250, 84] },
      trompas: { name: "Trompas de Falopio", box: [58, 94, 74, 28], pt: [94, 104], lab: [98, 44] },
      utero: { name: "Útero", box: [110, 96, 80, 76], lab: [250, 196] },
      vagina: { name: "Vagina", box: [140, 170, 20, 68], lab: [244, 258] },
    },
    draw(o, P) {
      const ovary = (cx) => `<ellipse cx="${cx}" cy="128" rx="17" ry="13" fill="#f7c46a" stroke="#c08a1e" stroke-width="3"/><circle cx="${cx - 5}" cy="124" r="3.6" fill="#fff2c8" stroke="#c08a1e" stroke-width="1.2"/><circle cx="${cx + 6}" cy="132" r="3" fill="#fff2c8" stroke="#c08a1e" stroke-width="1.2"/>`;
      const tL = "M124 112 C100 98 82 96 66 112";
      const fimL = "M66 112 l-8 -8 M66 112 l-10 0 M66 112 l-8 8";
      const fimR = "M234 112 l8 -8 M234 112 l10 0 M234 112 l8 8";
      const tubes = tube(tL, 6, "#f4a7bd", "#b9506a") + tube(mirror(tL), 6, "#f4a7bd", "#b9506a") +
        `<path d="${fimL} ${fimR}" fill="none" stroke="#b9506a" stroke-width="2.6" stroke-linecap="round"/>`;
      const uterus = `<path d="M122 108 Q150 94 178 108 Q190 134 168 168 L132 168 Q110 134 122 108Z" fill="#f2a2b8" stroke="#b9506a" stroke-width="3" stroke-linejoin="round"/><path d="M138 120 Q150 114 162 120 L153 152 Q150 156 147 152Z" fill="#fbd3df"/>`;
      const vag = tube("M150 168 L150 238", 18, "#e98aa5", "#b9506a") + `<path d="M142 188 h16 M142 204 h16 M142 220 h16" stroke="#c46483" stroke-width="2" stroke-linecap="round"/>`;
      return pelvis(o) + P("vagina", vag) + P("trompas", tubes, hit(18, tL, mirror(tL))) + P("utero", uterus) + P("ovarios", ovary(52) + ovary(248));
    },
  });

  /* ---------- Sistema reproductor masculino (esquema) ---------- */
  GX.defScene("reproductor-m", {
    title: "Sistema reproductor masculino (esquema)",
    vb: [0, 0, 300, 300], lf: 12,
    parts: {
      testiculos: { name: "Testículos", box: [96, 214, 108, 68], pt: [124, 252], lab: [52, 282] },
      deferente: { name: "Conducto deferente", box: [92, 104, 40, 134], pt: [97, 168], lab: [92, 42] },
      prostata: { name: "Próstata", box: [128, 112, 44, 30], lab: [250, 118] },
      pene: { name: "Pene", box: [138, 140, 24, 78], lab: [252, 190] },
    },
    draw(o, P) {
      const dL = "M118 240 C90 218 90 150 114 116 C126 100 142 108 144 124";
      const duct = tube(dL, 5, "#f2c36b", "#9a6b2a") + tube(mirror(dL), 5, "#f2c36b", "#9a6b2a");
      const bladder = o.only ? "" : `<ellipse cx="150" cy="86" rx="26" ry="19" fill="#fdf0c2" stroke="#d9c27a" stroke-width="3"/>`;
      const prost = `<ellipse cx="150" cy="128" rx="21" ry="14" fill="#d9a35b" stroke="#9a6b2a" stroke-width="3"/><path d="M138 126 Q150 120 162 126" fill="none" stroke="#f0cf9a" stroke-width="2.4" stroke-linecap="round"/>`;
      const testes = `<ellipse cx="150" cy="252" rx="54" ry="32" fill="#f3d3bf" stroke="#c48b66" stroke-width="3"/><ellipse cx="124" cy="254" rx="16" ry="21" fill="#e6a98a" stroke="#b07a58" stroke-width="3"/><ellipse cx="176" cy="254" rx="16" ry="21" fill="#e6a98a" stroke="#b07a58" stroke-width="3"/>
        <path d="M118 246 Q124 240 130 246 M170 246 Q176 240 182 246" fill="none" stroke="#f7cdb4" stroke-width="2.2" stroke-linecap="round"/>`;
      const pen = `<rect x="139" y="140" width="22" height="70" rx="10" fill="#f0c3a0" stroke="#c48b66" stroke-width="3"/><ellipse cx="150" cy="212" rx="13" ry="9" fill="#e9a98a" stroke="#c48b66" stroke-width="3"/><path d="M150 144 L150 206" stroke="#c48b66" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 5"/>`;
      return pelvis(o) + bladder + P("deferente", duct, hit(14, dL, mirror(dL))) + P("prostata", prost) + P("testiculos", testes) + P("pene", pen);
    },
  });

  /* ---------- Células ---------- */
  const mito = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="#f7b27a" stroke="#c0643a" stroke-width="3"/><path d="M${x - 14} ${y} q4 -8 8 0 t8 0 t8 0 t6 0" fill="none" stroke="#c0643a" stroke-width="2" stroke-linecap="round"/></g>`;
  const ribos = (pts, col) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${col}"/>`).join("");

  GX.defScene("celula-animal", {
    title: "Célula animal",
    vb: [0, 0, 300, 260], lf: 12,
    parts: {
      membrana: { name: "Membrana celular", box: [20, 30, 262, 206], pt: [244, 208], lab: [226, 250] },
      citoplasma: { name: "Citoplasma", box: [30, 120, 60, 60], pt: [62, 150], lab: [70, 250] },
      nucleo: { name: "Núcleo", box: [110, 84, 80, 80], lab: [246, 20] },
      mitocondria: { name: "Mitocondria", box: [46, 84, 48, 28], pt: [70, 96], lab: [60, 20] },
    },
    draw(o, P) {
      const d = "M150 28 C226 26 284 64 282 128 C280 194 222 238 150 236 C78 234 18 196 20 126 C22 62 76 30 150 28Z";
      const cyto = `<path d="${d}" fill="#fde4ec"/>` + ribos([[60, 140], [74, 164], [48, 176], [116, 200], [200, 200], [236, 120], [214, 70], [118, 56], [180, 52], [254, 160], [150, 214], [86, 130]], "#e08aa5");
      const nuc = `<circle cx="150" cy="124" r="40" fill="#c9b3f5" stroke="#7a52e0" stroke-width="4"/><circle cx="158" cy="116" r="13" fill="#8e6fd1"/><g fill="#8e6fd1" opacity=".75"><circle cx="130" cy="114" r="2.6"/><circle cx="141" cy="138" r="2.6"/><circle cx="171" cy="141" r="2.6"/><circle cx="125" cy="128" r="2.2"/><circle cx="178" cy="126" r="2.2"/><circle cx="146" cy="98" r="2.2"/><circle cx="160" cy="147" r="2"/></g>`;
      const mem = `<path d="${d}" fill="none" stroke="#c04a73" stroke-width="6" stroke-linejoin="round"/>`;
      return P("citoplasma", cyto) + P("nucleo", nuc) + P("mitocondria", mito(70, 96, -25) + mito(228, 160, 20) + mito(96, 196, 8), hit(12, "M52 106 L88 88", "M210 168 L246 152", "M78 198 L114 194")) + P("membrana", mem, hit(20, d));
    },
  });

  GX.defScene("celula-vegetal", {
    title: "Célula vegetal",
    vb: [0, 0, 300, 270], lf: 12,
    parts: {
      pared: { name: "Pared celular", box: [24, 30, 252, 210], pt: [92, 34], lab: [64, 14] },
      citoplasma: { name: "Citoplasma", box: [232, 94, 36, 30], pt: [258, 220], lab: [244, 258] },
      nucleo: { name: "Núcleo", box: [36, 166, 48, 48], lab: [52, 258] },
      cloroplasto: { name: "Cloroplasto", box: [233, 60, 34, 20], pt: [250, 70], lab: [240, 14] },
      vacuola: { name: "Vacuola", box: [74, 56, 154, 150], lab: [150, 14] },
      mitocondria: { name: "Mitocondria", box: [98, 204, 44, 24], pt: [120, 216], lab: [150, 258] },
    },
    draw(o, P) {
      const wallR = `<rect x="24" y="30" width="252" height="210" rx="28"`;
      const cyto = `${wallR} fill="#e9f5dc"/>` + ribos([[250, 108], [262, 120], [240, 124], [100, 140], [60, 120], [200, 214], [176, 226], [258, 220], [250, 230], [262, 208]], "#8cc47a");
      const vac = `<path d="M96 60 C150 44 214 58 228 110 C240 160 200 204 140 206 C86 208 70 150 74 108 C76 84 84 66 96 60Z" fill="#cfeaf7" stroke="#6fb0d4" stroke-width="3" stroke-linejoin="round"/><path d="M110 86 Q150 72 196 90" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
      const nuc = `<circle cx="60" cy="190" r="24" fill="#c9b3f5" stroke="#7a52e0" stroke-width="3.5"/><circle cx="66" cy="184" r="8" fill="#8e6fd1"/>`;
      const chl = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="17" ry="10" fill="#4fb04a" stroke="#2f7a2c" stroke-width="2.6"/><path d="M${x - 8} ${y - 4} v8 M${x - 2} ${y - 5} v10 M${x + 4} ${y - 5} v10 M${x + 10} ${y - 4} v8" stroke="#8fdc78" stroke-width="2.2" stroke-linecap="round"/></g>`;
      const chls = chl(60, 70, -20) + chl(250, 70, 25) + chl(252, 168, -15) + chl(128, 50, 0) + chl(196, 226, 10);
      const wall = `${wallR} fill="none" stroke="#5aa84a" stroke-width="11"/><rect x="29" y="35" width="242" height="200" rx="24" fill="none" stroke="#3a7a30" stroke-width="2"/>`;
      return P("citoplasma", cyto) + P("vacuola", vac) + P("nucleo", nuc) + P("mitocondria", mito(120, 216, 0) + mito(228, 200, -20)) + P("cloroplasto", chls) + P("pared", wall, `<g class="hit"><rect x="24" y="30" width="252" height="210" rx="28" fill="none" stroke="transparent" stroke-width="20" pointer-events="stroke"/></g>`.replace(/^<g class="hit">|<\/g>$/g, ""));
    },
  });
})();

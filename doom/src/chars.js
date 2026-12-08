// Personagens 2D desenhados em canvas (estilo cartoon de olhos grandes), usados como "recortes" no cenário 3D.
// Canvas 512×1024; pés em y=1000; altura de adulto ≈ 1000 px.
export const CW = 512, CH = 1024;

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
};

// ---------- elenco ----------
export const CAST = {
  doom:     { skin: '#9aa3ab', metal: true, hood: '#2f6b3a', cape: '#2a5e33', outfit: 'armor', tunic: '#3a7a45', arm: '#8d969e', pants: '#7d868e', shoes: '#5f666d', belt: '#c9a646', head: 1.0 },
  werner:   { skin: '#f0c7a0', hair: 'grey', hairC: '#b9b4ad', mustache: '#9d978f', hat: null, outfit: 'coat', coat: '#6b4b34', shirt: '#d8cdb8', pants: '#4a3b30', shoes: '#2e231c', head: 1.0, brows: '#8f887f' },
  victorKid:{ skin: '#f0c7a0', hair: 'short', hairC: '#2b211c', outfit: 'coat', coat: '#5b6b4a', shirt: '#cdbf9f', pants: '#45392f', shoes: '#2b221b', head: 1.18, kid: true },
  victor:   { skin: '#f0c7a0', hair: 'swept', hairC: '#231a16', outfit: 'suit', coat: '#3c4a5a', shirt: '#d9d4c8', tie: '#7a2a2a', pants: '#2f3a46', shoes: '#1e1915', head: 1.0 },
  victorLab:{ skin: '#f0c7a0', hair: 'swept', hairC: '#231a16', outfit: 'labcoat', coat: '#eef0ef', shirt: '#3c4a5a', tie: '#2f6b3a', pants: '#2f3a46', shoes: '#1e1915', head: 1.0 },
  victorScar:{ skin: '#f0c7a0', hair: 'swept', hairC: '#231a16', outfit: 'labcoat', coat: '#d9d6cf', shirt: '#3c4a5a', tie: '#2f6b3a', pants: '#2f3a46', shoes: '#1e1915', head: 1.0, bandage: true, soot: true },
  victorRag:{ skin: '#f0c7a0', hair: 'messy', hairC: '#231a16', outfit: 'coat', coat: '#6e6455', shirt: '#9a8f7c', pants: '#4c4438', shoes: '#2b221b', head: 1.0, bandage: true, cloak: '#7d6a55' },
  reed:     { skin: '#f3cba6', hair: 'side', hairC: '#6b4a2e', temples: false, outfit: 'sweater', coat: '#3f6fa8', shirt: '#e8e4da', pants: '#4f5560', shoes: '#2a2320', head: 1.0 },
  baron:    { skin: '#efc49c', hair: 'slick', hairC: '#1c1714', mustache: '#1c1714', outfit: 'military', coat: '#8a2630', trim: '#e0b84a', shirt: '#f0e8d8', pants: '#1f2228', shoes: '#141414', head: 1.0, brows: '#1c1714' },
  soldier:  { skin: '#efc49c', hat: 'helmet', hatC: '#5d6450', outfit: 'military', coat: '#596048', trim: '#3a3d33', shirt: '#596048', pants: '#3b3f33', shoes: '#1d1d1a', head: 1.0 },
  cynthia:  { skin: '#f1c9a4', hair: 'long', hairC: '#1f1714', outfit: 'dress', coat: '#5a3a7a', shirt: '#c9a646', pants: '#5a3a7a', shoes: '#2a1f2a', head: 1.0, female: true, shawl: '#8a3a4a' },
  dean:     { skin: '#f0c7a0', hair: 'bald', hairC: '#9a8f86', glasses: true, outfit: 'suit', coat: '#57534d', shirt: '#f1efe8', tie: '#2a4f7a', pants: '#4a4640', shoes: '#1d1a17', head: 1.0 },
  monk:     { skin: '#e8b98d', hair: 'bald', hairC: '#3a2a20', outfit: 'robe', coat: '#c8642a', shirt: '#e5a532', pants: '#c8642a', shoes: '#6a4a2e', head: 1.0 },
  monk2:    { skin: '#d9a77a', hair: 'bald', hairC: '#3a2a20', outfit: 'robe', coat: '#a8452a', shirt: '#e5a532', pants: '#a8452a', shoes: '#6a4a2e', head: 1.0, beardWhite: true },
  baroness: { skin: '#f4d2b4', hair: 'long', hairC: '#d8b060', outfit: 'dress', coat: '#f2eee6', shirt: '#d8c8a8', pants: '#f2eee6', shoes: '#c8b8a8', head: 1.0, female: true },
  victorTeen:{ skin: '#f0c7a0', hair: 'swept', hairC: '#231a16', outfit: 'coat', coat: '#4a5a3a', shirt: '#cdbf9f', pants: '#3a3228', shoes: '#2b221b', head: 1.0 },
  elder:    { skin: '#e8bc94', hair: 'grey', hairC: '#d8d4cc', mustache: '#d8d4cc', outfit: 'coat', coat: '#7a5a8a', shirt: '#d8c8a0', pants: '#4a3b30', shoes: '#2e231c', head: 1.0 },
  villager: { skin: '#e8bc94', hair: 'long', hairC: '#3a2418', outfit: 'dress', coat: '#a8463a', shirt: '#e8c060', pants: '#a8463a', shoes: '#3a2418', head: 1.0, female: true, shawl: '#2a6a7a' },
  villKid:  { skin: '#f0c7a0', hair: 'short', hairC: '#5a3a22', outfit: 'coat', coat: '#8a5a3a', shirt: '#e0d0b0', pants: '#45392f', shoes: '#2b221b', head: 1.18, kid: true },
  stan:     { skin: '#f0c7a0', hair: 'grey', hairC: '#7d746a', mustache: '#6d655c', glasses: true, outfit: 'suit', coat: '#4b5f7a', shirt: '#f1efe8', tie: '#a83a2a', pants: '#3a4252', shoes: '#1d1a17', head: 1.0 },
  jack:     { skin: '#efc49c', hair: 'slick', hairC: '#2a2420', outfit: 'shirt', coat: '#e9e4d6', shirt: '#e9e4d6', tie: '#3a3a3a', pants: '#5a5246', shoes: '#1d1a17', head: 1.0, rolled: true },
};

// ---------- utilidades de desenho ----------
function P(ctx, fill, stroke, lw = 5) { if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); }
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }
function limb(ctx, x0, y0, x1, y1, w0, w1, fill, stroke) {
  const w = (w0 + w1);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w + 9; ctx.stroke(); }
  ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke();
}
// segmento duplo (ex.: braço) sem costura entre as partes
function chain(ctx, pts, w, fill, stroke) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = stroke; ctx.lineWidth = w + 9; ctx.stroke();
  ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke();
}

// ---------- estado padrão ----------
export function defaultState() {
  return { mouth: 0, blink: 0, armL: 0.12, armR: 0.12, elbL: 0.15, elbR: 0.15, expr: 'neutral', look: 0, lookY: 0, walk: 0, walking: false, sit: false, eyesClosed: false, shiver: 0, prop: null, propR: null, glowEyes: 0, lids: 0.32, flip: false, bodyTurn: 0 };
}

// ---------- desenho ----------
export function drawChar(ctx, c, st) {
  ctx.clearRect(0, 0, CW, CH);
  ctx.save();
  const cx = 256;
  const kid = !!c.kid;
  const shv = st.shiver ? Math.sin(performance.now() * 0) : 0; // tremor aplicado fora (posição)
  // proporções
  const footY = 1000;
  const sitDrop = st.sit ? 150 : 0;
  const hipY = (kid ? 690 : 640) + sitDrop;
  const shY = (kid ? 470 : 385) + sitDrop;
  const headR = 112 * (c.head || 1);
  const headY = shY - headR * 0.92 - (kid ? 6 : 14);
  const shW = kid ? 82 : 98, waistW = kid ? 74 : 86;
  const outline = '#2a2320';
  const skinO = shade(c.skin, -0.35);

  // ---- capa (atrás) ----
  if (c.cape) {
    ctx.beginPath();
    ctx.moveTo(cx - shW - 4, shY + 4);
    ctx.quadraticCurveTo(cx - shW - 70, 700 + sitDrop * .3, cx - shW - 60, footY - 6);
    ctx.lineTo(cx + shW + 60, footY - 6);
    ctx.quadraticCurveTo(cx + shW + 70, 700 + sitDrop * .3, cx + shW + 4, shY + 4);
    ctx.closePath(); P(ctx, c.cape, shade(c.cape, -.45), 5);
    // dobras
    ctx.strokeStyle = shade(c.cape, -.3); ctx.lineWidth = 4;
    for (const dx of [-110, -60, 60, 110]) { ctx.beginPath(); ctx.moveTo(cx + dx * .7, shY + 120); ctx.quadraticCurveTo(cx + dx * 1.05, 800, cx + dx * 1.1, footY - 10); ctx.stroke(); }
  }
  if (c.cloak) {
    ctx.beginPath(); ctx.moveTo(cx - shW - 2, shY); ctx.lineTo(cx - shW - 40, hipY + 120); ctx.lineTo(cx + shW + 40, hipY + 120); ctx.lineTo(cx + shW + 2, shY); ctx.closePath(); P(ctx, c.cloak, shade(c.cloak, -.45));
  }
  if (c.female && c.hair === 'long') { // cabelo longo atrás
    ell(ctx, cx, headY + 40, headR * 1.08, headR * 1.45); P(ctx, c.hairC, shade(c.hairC, -.5));
  }

  // ---- pernas ----
  const legW = kid ? 24 : 27;
  const lp = st.walking ? Math.sin(st.walk) : 0;
  if (c.outfit === 'robe' || c.outfit === 'dress') {
    // barra da veste com pés aparecendo
    for (const s of [-1, 1]) { const sx = cx + s * 34 + (s * lp * 14); ell(ctx, sx + s * 6, footY - 10 - Math.max(0, s * lp) * 10, 34, 15); P(ctx, c.shoes, outline); }
  } else if (st.sit) {
    for (const s of [-1, 1]) {
      const kx = cx + s * 58, ky = hipY + 40;
      limb(ctx, cx + s * 40, hipY - 10, kx, ky, legW + 4, legW + 2, c.pants, outline);
      limb(ctx, kx, ky, kx + s * 6, footY - 26, legW, legW - 2, c.pants, outline);
      ell(ctx, kx + s * 12, footY - 16, 38, 17); P(ctx, c.shoes, outline);
    }
  } else {
    for (const s of [-1, 1]) {
      const sw = s * lp; const hx = cx + s * 38, fx = cx + s * 44 + sw * 26, fy = footY - 22 - Math.max(0, sw) * 16;
      limb(ctx, hx, hipY - 14, fx, fy, legW + 3, legW, c.pants, outline);
      if (c.outfit === 'armor') { rrect(ctx, fx - 30, fy - 120, 60, 70, 16); P(ctx, shade(c.pants, .12), outline, 4); }
      ell(ctx, fx + s * 12, fy + 8, 40, 18); P(ctx, c.shoes, outline);
    }
  }

  // ---- tronco ----
  const torsoTop = shY, torsoBot = hipY + (c.outfit === 'coat' || c.outfit === 'labcoat' ? 70 : 12);
  const coatC = c.coat || c.tunic;
  if (c.outfit === 'robe' || c.outfit === 'dress') {
    poly(ctx, [[cx - shW, torsoTop + 10], [cx - shW - 40, footY - 20], [cx + shW + 40, footY - 20], [cx + shW, torsoTop + 10]]);
    P(ctx, coatC, shade(coatC, -.45));
    if (c.outfit === 'robe') { // faixa diagonal
      poly(ctx, [[cx - shW + 10, torsoTop + 10], [cx - shW + 60, torsoTop + 10], [cx + shW + 10, hipY + 40], [cx + shW - 30, hipY + 70]]); P(ctx, c.shirt, shade(c.shirt, -.4), 4);
    } else {
      rrect(ctx, cx - waistW, hipY - 20, waistW * 2, 22, 8); P(ctx, c.shirt, shade(c.shirt, -.4), 4);
    }
  } else {
    poly(ctx, [[cx - shW, torsoTop + 6], [cx - waistW - (c.outfit === 'coat' ? 14 : 0), torsoBot], [cx + waistW + (c.outfit === 'coat' ? 14 : 0), torsoBot], [cx + shW, torsoTop + 6]]);
    ctx.save(); P(ctx, c.outfit === 'armor' ? c.tunic : coatC, shade(c.outfit === 'armor' ? c.tunic : coatC, -.45)); ctx.restore();
    // ombros arredondados
    for (const s of [-1, 1]) { ell(ctx, cx + s * (shW - 16), torsoTop + 22, 34, 26); P(ctx, c.outfit === 'armor' ? c.arm : coatC, null); }
    if (c.outfit === 'suit' || c.outfit === 'coat' || c.outfit === 'labcoat' || c.outfit === 'military') {
      // camisa em V + lapelas
      poly(ctx, [[cx - 34, torsoTop + 4], [cx, torsoTop + 120], [cx + 34, torsoTop + 4]]); P(ctx, c.shirt, shade(c.shirt, -.35), 4);
      if (c.tie) { poly(ctx, [[cx - 10, torsoTop + 14], [cx + 10, torsoTop + 14], [cx + 14, torsoTop + 96], [cx, torsoTop + 112], [cx - 14, torsoTop + 96]]); P(ctx, c.tie, shade(c.tie, -.4), 3); }
      if (c.outfit !== 'military') {
        for (const s of [-1, 1]) { poly(ctx, [[cx + s * 36, torsoTop + 2], [cx + s * 4, torsoTop + 128], [cx + s * 30, torsoTop + 96], [cx + s * 60, torsoTop + 40]]); P(ctx, shade(coatC, -.12), shade(coatC, -.5), 4); }
        if (c.outfit !== 'labcoat') for (const y of [torsoTop + 160, torsoTop + 205]) { ell(ctx, cx + 12, y, 6, 6); P(ctx, shade(coatC, -.5)); }
        else { ctx.beginPath(); ctx.moveTo(cx, torsoTop + 128); ctx.lineTo(cx, torsoBot); ctx.strokeStyle = shade(coatC, -.35); ctx.lineWidth = 4; ctx.stroke(); }
      } else {
        // farda: botões dourados e dragonas
        for (let i = 0; i < 4; i++) { ell(ctx, cx, torsoTop + 140 + i * 36, 7, 7); P(ctx, c.trim, shade(c.trim, -.5), 2); }
        for (const s of [-1, 1]) { rrect(ctx, cx + s * (shW - 16) - 30, torsoTop - 2, 60, 18, 8); P(ctx, c.trim, shade(c.trim, -.5), 3); }
        rrect(ctx, cx - waistW, hipY - 30, waistW * 2, 20, 6); P(ctx, '#2a2420', null);
        if (c.trim !== '#3a3d33') { ctx.beginPath(); ctx.moveTo(cx - shW + 20, torsoTop + 30); ctx.lineTo(cx + waistW - 10, hipY - 30); ctx.lineWidth = 12; ctx.strokeStyle = '#e8d9b0'; ctx.stroke(); }
      }
    }
    if (c.outfit === 'sweater') {
      poly(ctx, [[cx - 30, torsoTop + 4], [cx, torsoTop + 56], [cx + 30, torsoTop + 4]]); P(ctx, c.shirt, shade(c.shirt, -.35), 4);
      rrect(ctx, cx - waistW, torsoBot - 26, waistW * 2, 26, 8); P(ctx, shade(coatC, -.15), shade(coatC, -.45), 4);
    }
    if (c.outfit === 'shirt') {
      ctx.beginPath(); ctx.moveTo(cx, torsoTop + 10); ctx.lineTo(cx, torsoBot); ctx.strokeStyle = shade(coatC, -.25); ctx.lineWidth = 3; ctx.stroke();
      if (c.tie) { poly(ctx, [[cx - 10, torsoTop + 10], [cx + 10, torsoTop + 10], [cx + 14, torsoTop + 96], [cx, torsoTop + 112], [cx - 14, torsoTop + 96]]); P(ctx, c.tie, shade(c.tie, -.4), 3); }
    }
    if (c.outfit === 'armor') {
      // peitoral de metal sob a túnica + cinto
      poly(ctx, [[cx - 44, torsoTop + 4], [cx, torsoTop + 70], [cx + 44, torsoTop + 4]]); P(ctx, c.arm, shade(c.arm, -.45), 4);
      rrect(ctx, cx - waistW - 2, hipY - 40, waistW * 2 + 4, 26, 8); P(ctx, c.belt, shade(c.belt, -.5), 4);
      for (const dx of [-60, -20, 20, 60]) { ell(ctx, cx + dx, hipY - 27, 9, 9); P(ctx, shade(c.belt, .35), shade(c.belt, -.5), 2); }
      // saia da túnica
      poly(ctx, [[cx - waistW - 2, hipY - 16], [cx - waistW - 18, hipY + 120], [cx + waistW + 18, hipY + 120], [cx + waistW + 2, hipY - 16]]); P(ctx, c.tunic, shade(c.tunic, -.45));
    }
  }
  if (c.shawl) { poly(ctx, [[cx - shW - 6, torsoTop + 2], [cx, torsoTop + 150], [cx + shW + 6, torsoTop + 2], [cx + shW - 10, torsoTop + 50], [cx, torsoTop + 110], [cx - shW + 10, torsoTop + 50]]); P(ctx, c.shawl, shade(c.shawl, -.45), 4); }

  // ---- cabeça ----
  const hx = cx + (st.headX || 0), hy = headY + (st.headY || 0);
  drawHead(ctx, c, st, hx, hy, headR, outline, skinO);

  // ---- braços (na frente) ----
  const sleeve = c.outfit === 'armor' ? c.arm : (c.outfit === 'robe' || c.outfit === 'dress') ? coatC : (c.outfit === 'shirt' ? c.coat : coatC);
  const upL = (kid ? 118 : 138), loL = (kid ? 104 : 124), aw = kid ? 22 : 25;
  for (const s of [-1, 1]) {
    const ang = s < 0 ? st.armL : st.armR, elb = s < 0 ? st.elbL : st.elbR;
    const sx = cx + s * (shW - 18), sy = shY + 26;
    // ângulo 0 = braço caído; positivo = abre para fora/levanta
    const a1 = ang, a2 = ang + elb;
    const ex = sx + s * Math.sin(a1) * upL, ey = sy + Math.cos(a1) * upL;
    const wx = ex + s * Math.sin(a2) * loL, wy = ey + Math.cos(a2) * loL;
    const rolled = c.rolled;
    if (rolled) { chain(ctx, [[sx, sy], [ex, ey], [wx, wy]], aw * 1.7, c.skin, skinO); limb(ctx, sx, sy, ex + (wx - ex) * .15, ey + (wy - ey) * .15, aw + 3, aw + 3, sleeve, shade(sleeve, -.5)); }
    else chain(ctx, [[sx, sy], [ex, ey], [wx, wy]], aw * 2, sleeve, shade(sleeve, -.5));
    if (c.outfit === 'armor') { limb(ctx, ex + (wx - ex) * .45, ey + (wy - ey) * .45, wx, wy, aw + 4, aw + 2, shade(c.arm, .1), shade(c.arm, -.5)); }
    // mão
    const handC = c.outfit === 'armor' ? shade(c.arm, -.05) : c.skin, handO = c.outfit === 'armor' ? shade(c.arm, -.5) : skinO;
    const fist = s < 0 ? st.fistL : st.fistR;
    const hr = kid ? 24 : 28;
    if (fist) { ell(ctx, wx, wy + 6, hr, hr * .95); P(ctx, handC, handO, 4); }
    else {
      const da = Math.atan2(wy - ey, wx - ex);
      ctx.save(); ctx.translate(wx, wy); ctx.rotate(da - Math.PI / 2);
      ell(ctx, 0, hr * .55, hr * .85, hr); P(ctx, handC, handO, 4);
      // dedos
      for (let i = -1.5; i <= 1.5; i++) { rrect(ctx, i * hr * .38 - 6, hr * .9, 12, hr * .85, 6); P(ctx, handC, handO, 3); }
      ell(ctx, -s * hr * .8, hr * .35, hr * .28, hr * .5, s * .5); P(ctx, handC, handO, 3);
      ctx.restore();
    }
    // objetos na mão direita
    if (s > 0 && st.prop) drawProp(ctx, st.prop, wx, wy + 10, st);
    if (s < 0 && st.propL) drawProp(ctx, st.propL, wx, wy + 10, st);
  }
  ctx.restore();
}

function drawHead(ctx, c, st, hx, hy, R, outline, skinO) {
  const W = R * 1.0, H = R * 1.12;
  // capuz (atrás)
  if (c.hood) { ell(ctx, hx, hy + 8, W * 1.22, H * 1.2); P(ctx, c.hood, shade(c.hood, -.5)); }
  // orelhas
  if (!c.hood && c.hat !== 'helmet') for (const s of [-1, 1]) { ell(ctx, hx + s * W * .98, hy + 14, R * .17, R * .24); P(ctx, c.skin, skinO, 4); }
  // rosto
  const face = c.metal ? c.skin : c.skin;
  ell(ctx, hx, hy, W, H); P(ctx, face, c.metal ? '#4a4f55' : skinO, 5);
  if (c.metal) {
    // máscara de metal: brilho, sobrancelha, rebites
    const g = ctx.createLinearGradient(hx - W, hy - H, hx + W, hy + H); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.25)');
    ell(ctx, hx, hy, W - 3, H - 3); ctx.fillStyle = g; ctx.fill();
    rrect(ctx, hx - W * .85, hy - H * .32, W * 1.7, R * .16, 8); P(ctx, shade(c.skin, -.15), '#4a4f55', 4);
    for (const s of [-1, 1]) for (const yy of [-.1, .25, .55]) { ell(ctx, hx + s * W * .82, hy + H * yy, 5, 5); P(ctx, '#6a7178'); }
    // nariz
    poly(ctx, [[hx, hy - H * .12], [hx - 12, hy + H * .3], [hx + 12, hy + H * .3]]); P(ctx, shade(c.skin, .12), '#4a4f55', 3);
    // grade da boca
    rrect(ctx, hx - W * .42, hy + H * .45, W * .84, R * .2, 6); P(ctx, '#2c3036', '#4a4f55', 3);
    ctx.strokeStyle = shade(c.skin, -.1); ctx.lineWidth = 4;
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(hx + i * W * .11, hy + H * .45); ctx.lineTo(hx + i * W * .11, hy + H * .45 + R * .2); ctx.stroke(); }
  }
  if (c.soot) { for (const [dx, dy, r] of [[-.5, .3, .22], [.45, -.2, .18], [.1, .55, .15]]) { ell(ctx, hx + dx * W, hy + dy * H, r * W, r * W * .7); ctx.fillStyle = 'rgba(40,35,30,.28)'; ctx.fill(); } }

  // cabelo
  if (!c.hood) drawHair(ctx, c, hx, hy, W, H, R);

  // olhos
  const ey = hy - H * 0.04 + (c.metal ? 2 : 0), ex = W * 0.37, erx = W * 0.36, ery = H * 0.33;
  const lookX = st.look * erx * 0.35 * (st.flip ? -1 : 1), lookY = st.lookY * ery * .3;
  if (c.metal) { for (const s of [-1, 1]) { rrect(ctx, hx + s * ex - erx * .95, ey - ery * .62, erx * 1.9, ery * 1.25, 18); P(ctx, '#15171a', '#3a3f45', 4); } }
  const closed = st.eyesClosed || st.blink > .9;
  for (const s of [-1, 1]) {
    const x = hx + s * ex;
    const rx = c.metal ? erx * .72 : erx, ry = c.metal ? ery * .7 : ery;
    if (closed) { ctx.beginPath(); ctx.moveTo(x - rx * .8, ey + 4); ctx.quadraticCurveTo(x, ey + ry * .45, x + rx * .8, ey + 4); ctx.lineWidth = 5; ctx.strokeStyle = c.metal ? '#cfd8e0' : '#3a2a22'; ctx.stroke(); continue; }
    ell(ctx, x, ey, rx, ry); P(ctx, st.glowEyes > 0 ? `rgba(255,255,240,1)` : '#ffffff', c.metal ? null : '#3a2a22', 4);
    let pr = rx * (st.expr === 'surprised' || st.expr === 'scared' ? .2 : .26);
    ell(ctx, x + lookX + s * -rx * .06, ey + lookY + ry * .12, pr, pr * 1.15); P(ctx, '#1a1412');
    ell(ctx, x + lookX - pr * .35, ey + lookY + ry * .02, pr * .32, pr * .32); P(ctx, '#ffffff');
    // pálpebra superior (dá o olhar "cansado" típico do estilo)
    let lid = Math.max(st.lids, st.blink);
    if (st.expr === 'angry') lid = Math.max(lid, .42);
    if (st.expr === 'surprised' || st.expr === 'scared') lid = Math.min(lid, .08);
    if (st.expr === 'sad') lid = Math.max(lid, .4);
    if (lid > .01) {
      ctx.save(); ell(ctx, x, ey, rx, ry); ctx.clip();
      const ly = ey - ry + lid * ry * 2;
      ctx.beginPath();
      if (st.expr === 'angry') { ctx.moveTo(x - rx - 2, ey - ry - 2); ctx.lineTo(x + rx + 2, ey - ry - 2); ctx.lineTo(x + rx + 2, ly - s * ry * .35); ctx.lineTo(x - rx - 2, ly + s * ry * .35); }
      else if (st.expr === 'sad') { ctx.moveTo(x - rx - 2, ey - ry - 2); ctx.lineTo(x + rx + 2, ey - ry - 2); ctx.lineTo(x + rx + 2, ly + s * ry * .3); ctx.lineTo(x - rx - 2, ly - s * ry * .3); }
      else { ctx.rect(x - rx - 2, ey - ry - 2, rx * 2 + 4, ly - (ey - ry) + 2); }
      ctx.closePath(); ctx.fillStyle = c.metal ? '#15171a' : c.skin; ctx.fill();
      ctx.restore();
      if (!c.metal) { ell(ctx, x, ey, rx, ry); P(ctx, null, '#3a2a22', 4); }
    }
    if (st.glowEyes > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(x, ey, 2, x, ey, rx * 1.6); gg.addColorStop(0, `rgba(140,255,170,${.7 * st.glowEyes})`); gg.addColorStop(1, 'rgba(0,255,90,0)'); ctx.fillStyle = gg; ctx.fillRect(x - rx * 2, ey - rx * 2, rx * 4, rx * 4); ctx.restore(); }
  }
  // óculos
  if (c.glasses) { for (const s of [-1, 1]) { ell(ctx, hx + s * ex, ey, erx * 1.08, ery * 1.02); P(ctx, null, '#2a2a2a', 5); } ctx.beginPath(); ctx.moveTo(hx - ex + erx, ey); ctx.lineTo(hx + ex - erx, ey); ctx.stroke(); }
  // sobrancelhas
  if (!c.metal) {
    const bc = c.brows || c.hairC || '#3a2a22';
    for (const s of [-1, 1]) {
      const x = hx + s * ex, y = ey - ery - 14;
      let inner = 0, outer = 0;
      if (st.expr === 'angry') { inner = 16; outer = -8; }
      if (st.expr === 'sad' || st.expr === 'scared') { inner = -14; outer = 6; }
      if (st.expr === 'surprised') { inner = -14; outer = -14; }
      if (st.expr === 'smug') { inner = s > 0 ? -10 : 6; outer = s > 0 ? -12 : 0; }
      ctx.beginPath(); ctx.moveTo(x - s * erx * .9, y + outer); ctx.quadraticCurveTo(x, y - 8 + (inner + outer) / 2, x + s * erx * .1 - s * 4, y + inner);
      ctx.lineWidth = 9; ctx.strokeStyle = bc; ctx.lineCap = 'round'; ctx.stroke();
    }
  } else {
    // "cenho" da máscara conforme a expressão
    if (st.expr === 'angry') for (const s of [-1, 1]) { poly(ctx, [[hx + s * 6, ey - ery * .55], [hx + s * W * .8, ey - ery * .9], [hx + s * W * .8, ey - ery * .55]]); P(ctx, shade(c.skin, -.1), '#4a4f55', 3); }
  }
  if (c.bandage) {
    ctx.save(); ctx.translate(hx - W * .1, hy - H * .62); ctx.rotate(-.18); rrect(ctx, -W * .62, -R * .1, W * 1.24, R * .22, 8); P(ctx, '#f3efe6', '#a49d90', 4);
    ctx.strokeStyle = '#d8d0c0'; ctx.lineWidth = 3; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * W * .22, -R * .1); ctx.lineTo(i * W * .22 + 8, R * .12); ctx.stroke(); } ctx.restore();
    ctx.save(); ctx.translate(hx + W * .55, hy + H * .38); ctx.rotate(.5); rrect(ctx, -W * .2, -R * .1, W * .4, R * .2, 5); P(ctx, '#f3efe6', '#a49d90', 4); ctx.restore();
    ctx.beginPath(); ctx.moveTo(hx - W * .7, hy + H * .2); ctx.lineTo(hx - W * .45, hy + H * .5); ctx.strokeStyle = '#c0605a'; ctx.lineWidth = 4; ctx.stroke();
  }
  if (c.metal) return;
  // nariz
  ctx.beginPath(); ctx.moveTo(hx - 4, ey + ery * .7); ctx.quadraticCurveTo(hx + 16, ey + ery * 1.05, hx - 2, ey + ery * 1.25); ctx.lineWidth = 4; ctx.strokeStyle = skinO; ctx.stroke();
  // bigode
  const my = hy + H * .5;
  if (c.mustache) { ctx.beginPath(); ctx.moveTo(hx - W * .42, my + 6); ctx.quadraticCurveTo(hx - W * .2, my - 22, hx, my - 8); ctx.quadraticCurveTo(hx + W * .2, my - 22, hx + W * .42, my + 6); ctx.quadraticCurveTo(hx, my - 2, hx - W * .42, my + 6); P(ctx, c.mustache, shade(c.mustache, -.4), 3); }
  if (c.beardWhite) { ctx.beginPath(); ctx.moveTo(hx - W * .5, my - 4); ctx.quadraticCurveTo(hx, my + H * .75, hx + W * .5, my - 4); ctx.quadraticCurveTo(hx, my + 20, hx - W * .5, my - 4); P(ctx, '#efece6', '#b8b2a8', 3); }
  // boca
  const mo = Math.max(0, Math.min(1, st.mouth));
  const mw = W * .3;
  const mY = my + (c.mustache ? 14 : 4);
  if (mo > .06) {
    ctx.beginPath(); ctx.ellipse(hx, mY + mo * 6, mw * (.75 + mo * .25), 6 + mo * 26, 0, 0, Math.PI * 2); P(ctx, '#5a1e1e', '#3a1414', 4);
    ctx.save(); ctx.clip(); ell(ctx, hx, mY + mo * 6 + 6 + mo * 20, mw * .6, 12 + mo * 6); P(ctx, '#d96a6a'); rrect(ctx, hx - mw * .6, mY + mo * 6 - 8 - mo * 26, mw * 1.2, 12, 4); P(ctx, '#ffffff'); ctx.restore();
  } else {
    ctx.beginPath();
    if (st.expr === 'happy' || st.expr === 'smug') { ctx.moveTo(hx - mw, mY - 4); ctx.quadraticCurveTo(hx, mY + 18, hx + mw, mY - 6); }
    else if (st.expr === 'sad' || st.expr === 'angry' || st.expr === 'scared') { ctx.moveTo(hx - mw * .8, mY + 8); ctx.quadraticCurveTo(hx, mY - 8, hx + mw * .8, mY + 8); }
    else if (st.expr === 'surprised') { ell(ctx, hx, mY + 4, 10, 13); P(ctx, '#5a1e1e', '#3a1414', 3); }
    else { ctx.moveTo(hx - mw * .7, mY); ctx.quadraticCurveTo(hx, mY + 7, hx + mw * .7, mY); }
    ctx.lineWidth = 5; ctx.strokeStyle = '#3a1a16'; ctx.lineCap = 'round'; ctx.stroke();
  }
  // capacete
  if (c.hat === 'helmet') { ctx.beginPath(); ctx.ellipse(hx, hy - H * .25, W * 1.12, H * .78, 0, Math.PI, 0); ctx.closePath(); P(ctx, c.hatC, shade(c.hatC, -.5)); rrect(ctx, hx - W * 1.2, hy - H * .3, W * 2.4, 20, 10); P(ctx, shade(c.hatC, -.15), shade(c.hatC, -.5), 4); }
}

function drawHair(ctx, c, hx, hy, W, H, R) {
  if (!c.hair) return;
  const hc = c.hairC, ho = shade(hc, -.45);
  if (c.hair === 'bald') { if (c.hair === 'bald' && c.outfit !== 'robe') { for (const s of [-1, 1]) { ell(ctx, hx + s * W * .9, hy - H * .05, W * .16, H * .32); P(ctx, hc, ho, 3); } } return; }
  ctx.beginPath();
  if (c.hair === 'short' || c.hair === 'messy') {
    ctx.moveTo(hx - W * 1.02, hy - H * .05);
    ctx.bezierCurveTo(hx - W * 1.1, hy - H * 1.25, hx + W * 1.1, hy - H * 1.25, hx + W * 1.02, hy - H * .05);
    for (let i = 6; i >= 0; i--) { const t = i / 6; ctx.lineTo(hx - W + t * 2 * W, hy - H * (.42 + (i % 2) * .12)); }
    ctx.closePath(); P(ctx, hc, ho);
    if (c.hair === 'messy') for (const dx of [-.45, .1, .55]) { ell(ctx, hx + dx * W, hy - H * .9, W * .26, H * .16, dx * .6); P(ctx, hc, null); }
  } else if (c.hair === 'swept' || c.hair === 'side' || c.hair === 'slick') {
    ctx.moveTo(hx - W * 1.03, hy + H * .05);
    ctx.bezierCurveTo(hx - W * 1.15, hy - H * 1.3, hx + W * 1.15, hy - H * 1.3, hx + W * 1.03, hy + H * .05);
    ctx.quadraticCurveTo(hx + W * .9, hy - H * .45, hx + W * .2, hy - H * .62);
    ctx.quadraticCurveTo(hx - W * .5, hy - H * .5, hx - W * .9, hy - H * .25);
    ctx.closePath(); P(ctx, hc, ho);
    ctx.beginPath(); ctx.moveTo(hx - W * .6, hy - H * .8); ctx.quadraticCurveTo(hx + W * .1, hy - H * 1.05, hx + W * .7, hy - H * .75); ctx.lineWidth = 4; ctx.strokeStyle = shade(hc, .25); ctx.stroke();
  } else if (c.hair === 'grey') {
    ctx.moveTo(hx - W * 1.04, hy + H * .1); ctx.bezierCurveTo(hx - W * 1.12, hy - H * .7, hx - W * .5, hy - H * .95, hx - W * .25, hy - H * .62);
    ctx.quadraticCurveTo(hx - W * .7, hy - H * .45, hx - W * .82, hy + H * .1); ctx.closePath(); P(ctx, hc, ho);
    ctx.beginPath(); ctx.moveTo(hx + W * 1.04, hy + H * .1); ctx.bezierCurveTo(hx + W * 1.12, hy - H * .7, hx + W * .5, hy - H * .95, hx + W * .25, hy - H * .62);
    ctx.quadraticCurveTo(hx + W * .7, hy - H * .45, hx + W * .82, hy + H * .1); ctx.closePath(); P(ctx, hc, ho);
  } else if (c.hair === 'long') {
    ctx.moveTo(hx - W * 1.05, hy + H * .5);
    ctx.bezierCurveTo(hx - W * 1.2, hy - H * 1.3, hx + W * 1.2, hy - H * 1.3, hx + W * 1.05, hy + H * .5);
    ctx.quadraticCurveTo(hx + W * .8, hy - H * .25, hx + W * .1, hy - H * .45); ctx.quadraticCurveTo(hx - W * .75, hy - H * .3, hx - W * 1.05, hy + H * .5);
    ctx.closePath(); P(ctx, hc, ho);
  }
}

function drawProp(ctx, p, x, y, st) {
  if (p === 'book') { ctx.save(); ctx.translate(x, y); ctx.rotate(-.2); rrect(ctx, -46, -30, 92, 66, 6); P(ctx, '#5a2e6a', '#2a1430'); ctx.fillStyle = '#e8c860'; ctx.font = 'bold 30px serif'; ctx.fillText('✶', -12, 14); ctx.restore(); }
  else if (p === 'letter') { ctx.save(); ctx.translate(x, y); ctx.rotate(.15); rrect(ctx, -44, -28, 88, 56, 4); P(ctx, '#f4efe2', '#9a9080', 4); poly(ctx, [[-44, -28], [0, 6], [44, -28]]); P(ctx, null, '#9a9080', 3); ell(ctx, 0, 4, 10, 10); P(ctx, '#a82a2a'); ctx.restore(); }
  else if (p === 'gadget') { ctx.save(); ctx.translate(x, y - 20); rrect(ctx, -38, -30, 76, 56, 10); P(ctx, '#8a8f96', '#3a3f45'); ell(ctx, 0, -2, 16, 16); P(ctx, `rgba(120,255,200,${.6 + .4 * Math.sin((st.t || 0) * 8)})`, '#2a5a4a', 3); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 22, -30); ctx.lineTo(s * 30, -62); ctx.lineWidth = 5; ctx.strokeStyle = '#3a3f45'; ctx.stroke(); ell(ctx, s * 30, -64, 7, 7); P(ctx, '#e05a3a'); } ctx.restore(); }
  else if (p === 'pencil') { ctx.save(); ctx.translate(x, y); ctx.rotate(-.7); rrect(ctx, -8, -60, 16, 80, 3); P(ctx, '#e8b830', '#6a5010', 3); poly(ctx, [[-8, 20], [8, 20], [0, 40]]); P(ctx, '#f0d8a8', '#6a5010', 3); ctx.restore(); }
  else if (p === 'comic') { ctx.save(); ctx.translate(x, y - 30); ctx.rotate(-.1); rrect(ctx, -50, -70, 100, 140, 4); P(ctx, '#f2e6c8', '#3a2a22'); rrect(ctx, -44, -64, 88, 30, 2); P(ctx, '#c8302a'); ctx.fillStyle = '#fff'; ctx.font = 'bold 22px Bangers, sans-serif'; ctx.fillText('FF', -12, -40); ell(ctx, 0, 14, 26, 32); P(ctx, '#3a7a45', '#1a3a20', 3); ell(ctx, 0, 0, 13, 15); P(ctx, '#9aa3ab', '#3a3f45', 3); ctx.restore(); }
  else if (p === 'mask') { ctx.save(); ctx.translate(x, y - 10); ell(ctx, 0, 0, 44, 54); P(ctx, st.maskHot ? '#ff8a3a' : '#9aa3ab', st.maskHot ? '#a83a10' : '#3a3f45'); for (const s of [-1, 1]) { rrect(ctx, s * 18 - 13, -16, 26, 18, 6); P(ctx, '#1a1412'); } rrect(ctx, -18, 24, 36, 10, 3); P(ctx, '#1a1412'); ctx.restore(); }
  else if (p === 'lever') { }
}

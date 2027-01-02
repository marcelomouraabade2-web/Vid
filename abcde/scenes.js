// ══════════ linha do tempo ══════════
const TH = S('h1'), TH2 = S('h2'), TA = S('a'), TB = S('b'), TC = S('c'), TD = S('d'), TE = S('e'), TR = S('r'), TF = S('f');
const LET = [['A', 'a', 'VIAS AÉREAS', '+ coluna cervical no trauma', C.cy], ['B', 'b', 'RESPIRAÇÃO', 'ventilação e oxigenação', C.holo], ['C', 'c', 'CIRCULAÇÃO', 'perfusão e sangramentos', C.rd], ['D', 'd', 'NEUROLÓGICO', 'disfunção neurológica', C.pu], ['E', 'e', 'EXPOSIÇÃO', 'e controle do ambiente', C.or]];
const SLAM = LET.map(L => S(L[1]));
const K = { tube: ws('a', 'garanta'), collar: ws('a', 'cervical'), o2: ws('b', 'oxigenio'), ptx: ws('b', 'pneumotorax'), bleed: ws('c', 'sangramentos'), press: ws('c', 'comprima'), iv: ws('c', 'acessos'),
  pup: ws('d', 'pupilas'), glic: ws('d', 'glicemia'), strip: ws('e', 'roupa'), scan: ws('e', 'corpo'), blanket: ws('e', 'hipotermia'), worse: ws('r', 'piorou'), back: ws('r', 'volte'), reav: ws('r', 'reavalie'),
  rule: ws('h2', 'regra'), minute: ws('h1', 'minuto'), where: ws('h1', 'por'), handle: ws('f', 'segue'), save: ws('f', 'salve') };
const H2L = ['A', 'B', 'C', 'D', 'E'].map((l, i) => ws('h2', l, l === 'E' ? 1 : 1));
// sinais vitais (paciente fictício) — melhoram com as condutas
const VK = { fc: [[0, 134], [K.iv + .6, 134], [K.iv + 4, 108], [K.worse, 106], [K.worse + 1, 128], [K.reav + .6, 128], [K.reav + 3, 104]],
  sat: [[0, 84], [K.o2 + .3, 84], [K.o2 + 3.5, 95], [K.worse, 96], [K.worse + 1, 86], [K.reav + .6, 86], [K.reav + 3, 96]],
  pas: [[0, 78], [K.iv + .6, 78], [K.iv + 5, 104], [K.worse, 104], [K.worse + 1, 86], [K.reav + .6, 86], [K.reav + 3, 106]],
  pad: [[0, 46], [K.iv + .6, 46], [K.iv + 5, 66], [K.worse, 66], [K.worse + 1, 52], [K.reav + .6, 52], [K.reav + 3, 68]],
  fr: [[0, 32], [K.o2 + .3, 32], [K.o2 + 4, 22], [K.worse, 22], [K.worse + 1, 30], [K.reav + .6, 30], [K.reav + 3, 20]] };
const V = t => ({ fc: kf(t, VK.fc), sat: kf(t, VK.sat), pas: kf(t, VK.pas), pad: kf(t, VK.pad), fr: kf(t, VK.fr) });
const alarmLv = t => { const v = V(t); return cl(Math.max((92 - v.sat) / 6, (92 - v.pas) / 10)); };
// fase do ECG pré-calculada (100 Hz)
const PH = [0], PR = [0]; for (let i = 1; i <= Math.ceil(TOTAL * 100) + 400; i++) { const tt = i / 100 - 3; PH.push(PH[i - 1] + V(Math.max(0, tt)).fc / 60 / 100); PR.push(PR[i - 1] + V(Math.max(0, tt)).fr / 60 / 100); }
const phase = tt => { const i = cl(Math.floor((tt + 3) * 100), 0, PH.length - 2); return PH[i]; };
const rphase = tt => { const i = cl(Math.floor((tt + 3) * 100), 0, PR.length - 2); return PR[i]; };
function ecgY(p) { p = p - Math.floor(p); if (p < .08) return -Math.sin(p / .08 * Math.PI) * .12; if (p > .16 && p < .19) return .12; if (p >= .19 && p < .23) return -1; if (p >= .23 && p < .27) return .35; if (p > .45 && p < .62) return -Math.sin((p - .45) / .17 * Math.PI) * .22; return 0; }
function plethY(p) { p = p - Math.floor(p); return -(Math.exp(-Math.pow((p - .22) / .09, 2)) + .35 * Math.exp(-Math.pow((p - .48) / .07, 2))); }
const beats = []; { let last = 0; for (let i = 0; i < PH.length; i++) { if (Math.floor(PH[i] + .8) > last) { last = Math.floor(PH[i] + .8); const tt = i / 100 - 3; if (tt > .2 && tt < TOTAL) beats.push(+tt.toFixed(3)); } } }
const CHIP_T = [];

// ══════════ fundo, moldura, HUD ══════════
function bg(ctx, t) { ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(540, 760, 50, 540, 900, 1200); g.addColorStop(0, '#15202a'); g.addColorStop(1, '#070a0d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(63,208,255,.045)'; ctx.lineWidth = 1; ctx.beginPath(); for (let x = 0; x <= W; x += 40) { ctx.moveTo(x, 0); ctx.lineTo(x, H); } for (let y = (t * 12) % 40; y <= H; y += 40) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke();
  const al = alarmLv(t), pu = .5 + .5 * Math.sin(t * Math.PI * 2 * 1.1); if (al > 0) { const v = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(255,20,40,0)'); v.addColorStop(1, `rgba(255,20,40,${.33 * al * pu})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); } }
function frame(ctx, t) { const al = alarmLv(t), pu = .5 + .5 * Math.sin(t * Math.PI * 2 * 1.1); const col = al > .05 ? C.rd : mix(0, 1, 1) && C.rd; ctx.save();
  ctx.shadowColor = C.rd; ctx.shadowBlur = 20 + 30 * al * pu; ctx.strokeStyle = col; ctx.globalAlpha = .65 + .35 * Math.max(al * pu, .3); ctx.lineWidth = 4; rr(ctx, 24, 24, W - 48, H - 48, 26); ctx.stroke(); ctx.restore();
  ctx.save(); for (const [x, y] of [[W - 250, 18], [90, H - 30]]) { ctx.save(); rr(ctx, x, y, 160, 14, 3); ctx.clip(); for (let i = -2; i < 14; i++) { ctx.fillStyle = C.rd; ctx.beginPath(); ctx.moveTo(x + i * 24, y + 14); ctx.lineTo(x + i * 24 + 12, y + 14); ctx.lineTo(x + i * 24 + 26, y); ctx.lineTo(x + i * 24 + 14, y); ctx.fill(); } ctx.restore(); } ctx.restore(); }
function hud(ctx, t) { const bl = (Math.sin(t * Math.PI * 2 * 1.1) > 0) || alarmLv(t) < .05;
  ctx.save(); ctx.fillStyle = C.rd; ctx.shadowColor = C.rd; ctx.shadowBlur = 16; ctx.globalAlpha = bl ? 1 : .35; ctx.beginPath(); ctx.arc(86, 82, 11, 0, 7); ctx.fill(); ctx.restore();
  text(ctx, 'SALA VERMELHA · LEITO 1', 110, 83, { s: 25, w: 800, a: 'left', c: C.rd, ls: 4, mono: true, shadow: false });
  const el = cl((t - TA) / (SE('e') - TA)) * 60; const mm = Math.floor(el / 60), ss = Math.floor(el % 60);
  text(ctx, `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, W - 76, 84, { s: 40, w: 800, a: 'right', c: t > TA && t < SE('e') + .5 ? '#fff' : C.mu, mono: true, shadow: false });
  text(ctx, '1º MINUTO', W - 76, 118, { s: 17, w: 700, a: 'right', c: C.mu, mono: true, ls: 3, shadow: false }); }

// ══════════ monitor (sinais vitais + ECG) ══════════
function monitor(ctx, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const v = V(t), y0 = 1410;
  rr(ctx, 60, y0, W - 120, 330, 22); ctx.fillStyle = 'rgba(3,6,9,.92)'; ctx.fill(); ctx.strokeStyle = C.ln; ctx.lineWidth = 2; ctx.stroke();
  // ECG
  ctx.save(); rr(ctx, 80, y0 + 18, W - 160, 96, 10); ctx.clip(); ctx.strokeStyle = C.gr; ctx.lineWidth = 3.5; ctx.shadowColor = C.gr; ctx.shadowBlur = 10; ctx.beginPath(); const w = W - 160;
  for (let x = 0; x <= w; x += 3) { const tt = t - (1 - x / w) * 3.2; const y = y0 + 74 + ecgY(phase(tt)) * 44; x ? ctx.lineTo(80 + x, y) : ctx.moveTo(80 + x, y); } ctx.stroke();
  ctx.fillStyle = 'rgba(3,6,9,1)'; ctx.shadowBlur = 0; const g = ctx.createLinearGradient(W - 110, 0, W - 80, 0); g.addColorStop(0, 'rgba(3,6,9,0)'); g.addColorStop(1, 'rgba(3,6,9,1)'); ctx.fillStyle = g; ctx.fillRect(W - 110, y0, 40, 120); ctx.restore();
  text(ctx, 'II', 92, y0 + 36, { s: 18, w: 700, a: 'left', c: C.gr, mono: true, shadow: false });
  const cells = [['FC', Math.round(v.fc), 'bpm', C.gr, v.fc > 120], ['SpO₂', Math.round(v.sat), '%', C.cy, v.sat < 90], ['PA', `${Math.round(v.pas)}/${Math.round(v.pad)}`, 'mmHg', C.ye, v.pas < 90], ['FR', Math.round(v.fr), 'irpm', '#fff', v.fr > 28]];
  const cw = (W - 160 - 3 * 14) / 4; const bl = Math.sin(t * Math.PI * 2 * 1.6) > 0;
  cells.forEach(([l, val, u, col, bad], i) => { const x = 80 + i * (cw + 14), y = y0 + 130; rr(ctx, x, y, cw, 180, 14); ctx.fillStyle = bad && bl ? 'rgba(255,45,61,.22)' : 'rgba(255,255,255,.03)'; ctx.fill(); ctx.strokeStyle = bad ? C.rd : C.ln; ctx.lineWidth = bad ? 3 : 2; ctx.stroke();
    text(ctx, l, x + 18, y + 30, { s: 22, w: 800, a: 'left', c: bad ? C.rd : C.mu, mono: true, shadow: false }); if (bad) text(ctx, '▲', x + cw - 18, y + 30, { s: 20, w: 800, a: 'right', c: C.rd, shadow: false });
    text(ctx, String(val), x + cw / 2, y + 104, { s: String(val).length > 4 ? 50 : 70, w: 800, c: col, mono: true, glow: col, blur: 14, max: cw - 20 });
    text(ctx, u, x + cw / 2, y + 156, { s: 18, w: 500, c: C.mu, mono: true, shadow: false });
    if (l === 'SpO₂') { ctx.save(); ctx.strokeStyle = C.cy; ctx.lineWidth = 2; ctx.globalAlpha = .5; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const tt = t - (1 - k / 60) * 2.4, yy = y + 136 + plethY(phase(tt) - .1) * 14; k ? ctx.lineTo(x + 20 + k * (cw - 40) / 60, yy) : ctx.moveTo(x + 20, yy); } ctx.stroke(); ctx.restore(); } });
  ctx.restore(); }

// ══════════ paciente em holograma (vista de cima) ══════════
const BX = 540, BY = 900, BS = 1.0;
function bodyPath(ctx) { ctx.beginPath(); ctx.arc(0, -330, 62, 0, 7); ctx.moveTo(-24, -276); ctx.rect(-24, -276, 48, 40);
  ctx.moveTo(-128, -238); ctx.quadraticCurveTo(0, -262, 128, -238); ctx.quadraticCurveTo(150, -230, 146, -190); ctx.lineTo(120, 0); ctx.quadraticCurveTo(110, 40, 96, 52); ctx.lineTo(-96, 52); ctx.quadraticCurveTo(-110, 40, -120, 0); ctx.lineTo(-146, -190); ctx.quadraticCurveTo(-150, -230, -128, -238); ctx.closePath(); }
function limbs(ctx) { ctx.lineCap = 'round'; ctx.beginPath(); for (const k of [-1, 1]) { ctx.moveTo(k * 150, -200); ctx.quadraticCurveTo(k * 178, -70, k * 176, 70); ctx.moveTo(k * 52, 60); ctx.lineTo(k * 66, 400); } }
function body(ctx, t, o = {}) { ctx.save(); ctx.translate(BX, BY); ctx.scale(BS, BS); ctx.globalAlpha *= o.a ?? 1;
  const br = Math.sin(rphase(t) * Math.PI * 2) * .5 + .5;
  // maca
  ctx.save(); rr(ctx, -230, -430, 460, 880, 40); ctx.fillStyle = 'rgba(95,214,255,.03)'; ctx.fill(); ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(95,214,255,.18)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // membros + corpo
  ctx.save(); limbs(ctx); ctx.lineWidth = 64; ctx.strokeStyle = 'rgba(95,214,255,.07)'; ctx.stroke(); ctx.lineWidth = 64; ctx.globalCompositeOperation = 'source-over'; ctx.restore();
  ctx.save(); limbs(ctx); ctx.lineWidth = 66; ctx.strokeStyle = 'rgba(95,214,255,.55)'; ctx.shadowColor = C.holo; ctx.shadowBlur = 14; ctx.stroke(); limbs(ctx); ctx.lineWidth = 60; ctx.strokeStyle = '#0d1820'; ctx.shadowBlur = 0; ctx.stroke(); ctx.restore();
  ctx.save(); bodyPath(ctx); ctx.fillStyle = '#0d1820'; ctx.fill(); const g = ctx.createLinearGradient(0, -400, 0, 60); g.addColorStop(0, 'rgba(95,214,255,.10)'); g.addColorStop(1, 'rgba(95,214,255,.03)'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(95,214,255,.75)'; ctx.lineWidth = 3; ctx.shadowColor = C.holo; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
  // linhas de contorno (wireframe)
  ctx.save(); bodyPath(ctx); ctx.clip(); ctx.strokeStyle = 'rgba(95,214,255,.10)'; ctx.lineWidth = 1.5; for (let y = -400; y < 60; y += 18) { ctx.beginPath(); ctx.moveTo(-160, y); ctx.quadraticCurveTo(0, y + 10, 160, y); ctx.stroke(); } ctx.restore();
  const z = o.z || {}; const hi = (k, col) => z[k] ? z[k] : 0;
  // cérebro
  { const a = .25 + .75 * hi('brain'); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.pu; ctx.lineWidth = 3; ctx.shadowColor = C.pu; ctx.shadowBlur = 14 * a; ctx.beginPath(); ctx.ellipse(0, -338, 44, 40, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -376); ctx.lineTo(0, -300); for (const k of [-1, 1]) { ctx.moveTo(k * 8, -360); ctx.quadraticCurveTo(k * 34, -356, k * 24, -338); ctx.moveTo(k * 8, -330); ctx.quadraticCurveTo(k * 36, -326, k * 20, -310); } ctx.stroke(); ctx.restore(); if (z.brain) glow(ctx, 0, -338, 120, '182,140,255', .35 * z.brain); }
  // via aérea
  { const a = .3 + .7 * hi('air'); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.cy; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = C.cy; ctx.shadowBlur = 16 * a; ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, -190); ctx.quadraticCurveTo(0, -176, -30, -160); ctx.moveTo(0, -190); ctx.quadraticCurveTo(0, -176, 30, -160); ctx.stroke();
    ctx.lineWidth = 3; for (let y = -290; y < -196; y += 12) { ctx.beginPath(); ctx.moveTo(-9, y); ctx.lineTo(9, y); ctx.stroke(); } ctx.restore(); if (z.air) glow(ctx, 0, -250, 130, '63,208,255', .35 * z.air); }
  // pulmões (respiram)
  { const a = .3 + .7 * hi('lung'), sc = 1 + br * .07 * (1 + hi('lung')); const ptx = o.ptx || 0; ctx.save(); for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 62, -112); ctx.scale(sc, sc); ctx.beginPath(); ctx.moveTo(k * -22, -86); ctx.quadraticCurveTo(k * 44, -96, k * 50, -10); ctx.quadraticCurveTo(k * 54, 70, k * 10, 80); ctx.quadraticCurveTo(k * -30, 60, k * -26, -20); ctx.closePath();
      const bad = k > 0 ? ptx : 0; ctx.fillStyle = bad ? `rgba(255,45,61,${.35 * bad})` : `rgba(95,214,255,${.06 + .14 * hi('lung')})`; ctx.fill(); ctx.strokeStyle = bad > .3 ? C.rd : C.holo; ctx.globalAlpha = a; ctx.lineWidth = 3; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 14 * a; ctx.stroke(); ctx.restore(); } ctx.restore(); if (z.lung) glow(ctx, 0, -110, 200, '95,214,255', .22 * z.lung); }
  // coração (bate)
  { const a = .3 + .7 * hi('heart'); const p = phase(t) % 1, beat = 1 + .16 * Math.exp(-Math.pow((p - .2) / .06, 2)) * (.4 + hi('heart')); ctx.save(); ctx.translate(26, -96); ctx.scale(beat, beat); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-46, 0, -34, -40, -8, -30); ctx.bezierCurveTo(0, -26, 0, -22, 0, -20); ctx.bezierCurveTo(4, -40, 44, -40, 36, -6); ctx.bezierCurveTo(30, 14, 10, 24, 0, 30); ctx.fillStyle = 'rgba(255,45,61,.55)'; ctx.fill(); ctx.strokeStyle = C.rd; ctx.lineWidth = 3; ctx.shadowColor = C.rd; ctx.shadowBlur = 18 * a; ctx.stroke(); ctx.restore();
    if (z.heart) { glow(ctx, 26, -96, 110 * beat, '255,45,61', .35 * z.heart); ctx.save(); ctx.globalAlpha *= z.heart * .8; ctx.strokeStyle = C.rd; ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 90; ctx.beginPath(); for (const k of [-1, 1]) { ctx.moveTo(26, -96); ctx.quadraticCurveTo(k * 120, -160, k * 160, -60); ctx.quadraticCurveTo(k * 178, 20, k * 176, 70); ctx.moveTo(26, -60); ctx.quadraticCurveTo(k * 40, 20, k * 56, 80); ctx.lineTo(k * 66, 390); } ctx.stroke(); ctx.restore(); } }
  // exposição: varredura de corpo inteiro
  if (z.all) { ctx.save(); const sy = mix(-420, 440, (o.scan ?? 0)); const g2 = ctx.createLinearGradient(0, sy - 60, 0, sy + 6); g2.addColorStop(0, 'rgba(255,138,61,0)'); g2.addColorStop(1, `rgba(255,138,61,${.45 * z.all})`); ctx.fillStyle = g2; ctx.fillRect(-240, sy - 60, 480, 66); ctx.strokeStyle = C.or; ctx.lineWidth = 3; ctx.shadowColor = C.or; ctx.shadowBlur = 20; ctx.globalAlpha *= z.all; ctx.beginPath(); ctx.moveTo(-240, sy); ctx.lineTo(240, sy); ctx.stroke(); ctx.restore(); }
  ov(ctx, t, o);
  ctx.restore(); }
// itens que vão sendo colocados no paciente
function ov(ctx, t, o) { const p = k => eo(ap(t, K[k], .5)); const BA = ctx.globalAlpha;
  // roupa (sai no "tire a roupa")
  { const off = eio(lin(t, K.strip, K.strip + .9)); if (off < 1) { ctx.save(); ctx.translate(off * 520, -off * 60); ctx.rotate(off * .35); ctx.globalAlpha *= 1 - off * .6; ctx.fillStyle = 'rgba(126,150,176,.42)'; ctx.strokeStyle = 'rgba(190,210,230,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-132, -232); ctx.quadraticCurveTo(0, -250, 132, -232); ctx.lineTo(150, -150); ctx.lineTo(126, -40); ctx.lineTo(120, 40); ctx.lineTo(-120, 40); ctx.lineTo(-126, -40); ctx.lineTo(-150, -150); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); for (const k of [-1, 1]) { ctx.moveTo(k * 50, 50); ctx.lineTo(k * 62, 300); } ctx.lineWidth = 62; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(70,90,120,.5)'; ctx.stroke(); ctx.restore(); } }
  // tubo orotraqueal
  if (t > K.tube) { const q = p('tube'); ctx.save(); ctx.globalAlpha *= q; ctx.strokeStyle = '#e8f4ff'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -292); ctx.lineTo(0, mix(-292, -200, q)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -292); ctx.quadraticCurveTo(50, -330, 120, -350); ctx.stroke(); ctx.fillStyle = C.cy; ctx.beginPath(); ctx.arc(0, mix(-292, -205, q), 9, 0, 7); ctx.fill(); ctx.restore(); }
  // colar cervical
  if (t > K.collar) { const q = p('collar'); ctx.save(); ctx.globalAlpha *= q; ctx.translate(0, -258); ctx.scale(mix(1.6, 1, q), mix(1.6, 1, q)); rr(ctx, -46, -20, 92, 40, 14); ctx.fillStyle = '#ff9f43'; ctx.fill(); ctx.strokeStyle = '#2a1200'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#2a1200'; ctx.fillRect(-6, -14, 12, 28); ctx.restore(); }
  // máscara de O2
  if (t > K.o2) { const q = p('o2'); ctx.save(); ctx.globalAlpha *= q * .9; ctx.translate(0, -310); ctx.beginPath(); ctx.ellipse(0, 0, 40, 34, 0, 0, 7); ctx.fillStyle = 'rgba(120,255,190,.28)'; ctx.fill(); ctx.strokeStyle = '#7dffbd'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(34, 10); ctx.quadraticCurveTo(140, 40, 200, -30); ctx.strokeStyle = 'rgba(125,255,189,.7)'; ctx.lineWidth = 6; ctx.stroke();
    for (let i = 0; i < 4; i++) { const ph = ((t - K.o2) * .9 + i / 4) % 1; ctx.globalAlpha = BA * q * (1 - ph) * .8; ctx.fillStyle = '#7dffbd'; ctx.beginPath(); ctx.arc(mix(200, 30, ph), mix(-30, 6, ph) + Math.sin(ph * 6) * 8, 6, 0, 7); ctx.fill(); } ctx.restore(); }
  // sangramento na coxa
  if (t > K.bleed) { const q = p('bleed'), pr = eo(ap(t, K.press, .5)); ctx.save(); ctx.translate(64, 180); ctx.globalAlpha *= q; ctx.fillStyle = `rgba(220,20,40,${.75 * (1 - pr * .8)})`; ctx.beginPath(); ctx.ellipse(0, 0, 30 + 8 * Math.sin(t * 3), 22, .3, 0, 7); ctx.fill();
    if (pr < 1) for (let i = 0; i < 3; i++) { const ph = ((t - K.bleed) * 1.2 + i / 3) % 1; ctx.globalAlpha = BA * q * (1 - pr) * (1 - ph); ctx.beginPath(); ctx.arc(34 + ph * 60, 10 + ph * 20, 7, 0, 7); ctx.fill(); }
    if (t > K.press) { ctx.globalAlpha = BA * pr; ctx.translate(0, 0); ctx.rotate(.05); rr(ctx, -44, -30, 88, 60, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill(); ctx.strokeStyle = '#9aa6b8'; ctx.lineWidth = 3; ctx.stroke(); ctx.strokeStyle = 'rgba(220,20,40,.6)'; ctx.beginPath(); ctx.moveTo(-10, -30); ctx.lineTo(-10, 30); ctx.moveTo(10, -30); ctx.lineTo(10, 30); ctx.stroke(); } ctx.restore(); }
  // dois acessos calibrosos
  if (t > K.iv) { const q = p('iv'); for (const k of [-1, 1]) { ctx.save(); ctx.globalAlpha *= q; const hx = k * 172, hy = -10; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(k * 240, -200, k * 250, mix(-10, -430, q)); ctx.stroke();
      ctx.fillStyle = '#ffde59'; rr(ctx, hx - 10, hy - 14, 20, 28, 5); ctx.fill(); for (let i = 0; i < 3; i++) { const ph = ((t - K.iv) * .8 + i / 3) % 1; ctx.globalAlpha = BA * q * .9; ctx.fillStyle = C.cy; ctx.beginPath(); const yy = mix(-420, -30, ph); ctx.arc(k * mix(250, 190, ph), yy, 5, 0, 7); ctx.fill(); } ctx.restore(); } }
  // manta térmica
  if (t > K.blanket) { const q = eo(ap(t, K.blanket, .9)); ctx.save(); ctx.beginPath(); ctx.rect(-220, -240, 440, mix(0, 660, q)); ctx.clip(); const g = ctx.createLinearGradient(-200, 0, 200, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, i % 2 ? 'rgba(255,214,120,.55)' : 'rgba(200,150,60,.45)'); rr(ctx, -200, -230, 400, 650, 30); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(255,220,140,.8)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.globalCompositeOperation = 'lighter'; const sx = mix(-260, 260, ((t - K.blanket) * .4) % 1); const s2 = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0); s2.addColorStop(0, 'rgba(255,255,255,0)'); s2.addColorStop(.5, 'rgba(255,255,255,.25)'); s2.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = s2; ctx.fillRect(-200, -230, 400, 650); ctx.restore(); } }

// ══════════ cabeçalho de cada letra ══════════
function slamLetter(ctx, t, L, t0) { const p = lin(t, t0, t0 + .45), col = L[4]; const sc = mix(3.2, 1, eob(p)); const x = 70, y = 170, sz = 220;
  ctx.save(); ctx.globalAlpha *= cl(p * 3); rr(ctx, x, y, sz, sz, 28); ctx.fillStyle = 'rgba(255,45,61,.14)'; ctx.fill(); ctx.strokeStyle = C.rd; ctx.lineWidth = 5; ctx.shadowColor = C.rd; ctx.shadowBlur = 30; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(x + sz / 2, y + sz / 2 + 8); ctx.scale(sc, sc); const gl = Math.max(0, 1 - p * 1.6) * 18 + (Math.sin(t * 40) > .93 ? 6 : 0);
  ctx.globalCompositeOperation = 'lighter'; for (const [dx, c] of [[-gl, 'rgba(255,40,60,.9)'], [gl, 'rgba(60,220,255,.9)']]) text(ctx, L[0], dx, 0, { s: 190, w: 800, c, mono: true, shadow: false, alpha: cl(p * 3) });
  ctx.globalCompositeOperation = 'source-over'; text(ctx, L[0], 0, 0, { s: 190, w: 800, c: '#fff', mono: true, glow: col, blur: 30, alpha: cl(p * 3) }); ctx.restore();
  const q = eo(lin(t, t0 + .15, t0 + .7)); ctx.save(); ctx.globalAlpha *= q; ctx.translate((1 - q) * 60, 0);
  text(ctx, L[2], 322, 250, { s: 78, w: 900, a: 'left', c: '#fff', max: 690, ls: -1 }); text(ctx, L[3], 324, 330, { s: 32, w: 600, a: 'left', c: col, max: 680 }); ctx.restore(); }
function track(ctx, t, cur) { const x0 = 322, y = 380; LET.forEach((L, i) => { const x = x0 + i * 86, done = t > S(L[1]) && i < cur, on = i === cur; rr(ctx, x, y, 72, 44, 10); ctx.fillStyle = on ? C.rd : done ? 'rgba(56,232,143,.16)' : 'rgba(255,255,255,.04)'; ctx.fill(); ctx.strokeStyle = on ? C.rd : done ? C.gr : C.ln; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, done ? '✓' : L[0], x + 36, y + 23, { s: 26, w: 800, c: on ? '#fff' : done ? C.gr : C.mu, mono: !done, shadow: false }); }); }
// chips "avalie" / "trate"
function chips(ctx, t, list, side, t1) { const x = side < 0 ? 70 : W - 70 - 270, wd = 270; let y = 560; const kind = side < 0 ? 'av' : 'tr';
  const out = 1 - eo(lin(t, t1 - .5, t1)); if (out <= 0) return; ctx.save(); ctx.globalAlpha *= out;
  const anyOn = list.some(([, w]) => t > ws(...w)); if (anyOn) text(ctx, kind === 'av' ? 'AVALIE' : 'TRATE', side < 0 ? x : x + wd, 520, { s: 22, w: 800, a: side < 0 ? 'left' : 'right', c: kind === 'av' ? C.cy : C.rd, mono: true, ls: 5, shadow: false });
  for (const [lab, w, warn] of list) { const t0 = ws(...w); const lines = lab.split('\n'); const h = lines.length * 36 + 30; if (t < t0) { y += h + 16; continue; } const p = eob(ap(t, t0, .35));
    ctx.save(); ctx.translate(x + wd / 2, y + h / 2); ctx.scale(p, p); ctx.translate(-(x + wd / 2), -(y + h / 2)); ctx.globalAlpha *= cl(p);
    const col = warn ? C.ye : kind === 'av' ? C.cy : C.rd; rr(ctx, x, y, wd, h, 14); ctx.fillStyle = kind === 'tr' ? `rgba(255,45,61,.18)` : warn ? 'rgba(255,210,63,.14)' : 'rgba(63,208,255,.08)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 12 * Math.exp(-(t - t0) * 2) + 4; ctx.stroke(); ctx.shadowBlur = 0;
    // ícone
    const ix = x + 30, iy = y + h / 2; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (warn) { ctx.beginPath(); ctx.moveTo(ix, iy - 14); ctx.lineTo(ix + 14, iy + 12); ctx.lineTo(ix - 14, iy + 12); ctx.closePath(); ctx.stroke(); ctx.fillRect(ix - 2, iy - 4, 4, 9); }
    else if (kind === 'av') { const ck = eo(ap(t, t0 + .1, .3)); ctx.beginPath(); ctx.arc(ix, iy, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ix - 6, iy); ctx.lineTo(ix - 1, iy + 6 * ck); if (ck > .5) ctx.lineTo(ix + 8, iy - 7); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(ix + 4, iy - 16); ctx.lineTo(ix - 8, iy + 2); ctx.lineTo(ix + 2, iy + 2); ctx.lineTo(ix - 4, iy + 16); ctx.lineTo(ix + 10, iy - 4); ctx.lineTo(ix, iy - 4); ctx.closePath(); ctx.fill(); }
    lines.forEach((ln, i) => text(ctx, ln, x + 58, y + 33 + i * 36, { s: 29, w: 700, a: 'left', c: '#fff', max: wd - 72, shadow: false })); ctx.restore(); y += h + 16; }
  ctx.restore(); }
const AV = { a: [['Fala?', ['a', 'fala']], ['Ronco', ['a', 'ronco']], ['Estridor', ['a', 'estridor']], ['Secreção', ['a', 'secrecao']], ['Corpo\nestranho', ['a', 'estranho']]],
  b: [['Frequência', ['b', 'frequencia']], ['Saturação', ['b', 'saturacao']], ['Expansão', ['b', 'expansao']], ['Ausculta', ['b', 'ausculta']]],
  c: [['Pulso', ['c', 'pulso']], ['Pressão', ['c', 'pressao']], ['Pele fria', ['c', 'fria']], ['Enchimento\ncapilar', ['c', 'enchimento']], ['Sangramentos', ['c', 'sangramentos']]],
  d: [['Glasgow', ['d', 'glasgow']], ['Pupilas', ['d', 'pupilas']], ['Glicemia\ncapilar', ['d', 'glicemia'], 1]],
  e: [['Despir', ['e', 'roupa']], ['Examinar\no corpo todo', ['e', 'corpo']]] };
const TR_ = { a: [['Aspirar', ['a', 'aspire']], ['Posicionar', ['a', 'posicione']], ['Via aérea\ndefinitiva', ['a', 'garanta']], ['Proteger\ncervical', ['a', 'cervical']]],
  b: [['Oxigênio', ['b', 'oxigenio']], ['Pneumotórax\nhipertensivo?', ['b', 'pneumotorax'], 1]],
  c: [['Comprimir\nsangramento', ['c', 'comprima']], ['2 acessos\ncalibrosos', ['c', 'acessos']]], d: [], e: [['Prevenir\nhipotermia', ['e', 'hipotermia']]] };
// pupilas e glicemia (D)
function pupilInset(ctx, t) { if (t < K.pup) return; const p = eob(ap(t, K.pup, .45)), out = 1 - eo(lin(t, TE - .5, TE)); if (out <= 0) return; const x = W - 70 - 270, y = 560, w = 270, h = 250;
  ctx.save(); ctx.globalAlpha *= out * cl(p); ctx.translate(x + w / 2, y + h / 2); ctx.scale(p, p); ctx.translate(-(x + w / 2), -(y + h / 2)); rr(ctx, x, y, w, h, 16); ctx.fillStyle = 'rgba(182,140,255,.08)'; ctx.fill(); ctx.strokeStyle = C.pu; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, 'PUPILAS', x + 20, y + 30, { s: 20, w: 800, a: 'left', c: C.pu, mono: true, ls: 3, shadow: false });
  const lt = ((t - K.pup) % 2.2), light = lt > .6 && lt < 1.5; const r = light ? 8 : 17;
  for (const k of [-1, 1]) { const ex = x + w / 2 + k * 64, ey = y + 130; ctx.beginPath(); ctx.ellipse(ex, ey, 50, 30, 0, 0, 7); ctx.fillStyle = '#f2f4f7'; ctx.fill(); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.arc(ex, ey, 24, 0, 7); ctx.fillStyle = '#5b3a23'; ctx.fill(); ctx.beginPath(); ctx.arc(ex, ey, mix(r, r, 1), 0, 7); ctx.fillStyle = '#05070a'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 7, ey - 7, 4, 0, 7); ctx.fill(); ctx.restore(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.ellipse(ex, ey, 50, 30, 0, 0, 7); ctx.stroke(); }
  if (light) { glow(ctx, x + w / 2, y + 130, 140, '255,250,200', .5); } text(ctx, light ? 'fotorreagentes' : 'isocóricas?', x + w / 2, y + 212, { s: 26, w: 700, c: '#fff', shadow: false }); ctx.restore(); }
function glicoInset(ctx, t) { if (t < K.glic) return; const p = eob(ap(t, K.glic, .45)), out = 1 - eo(lin(t, TE - .5, TE)); if (out <= 0) return; const x = W - 70 - 270, y = 840, w = 270, h = 250;
  ctx.save(); ctx.globalAlpha *= out * cl(p); ctx.translate(x + w / 2, y + h / 2); ctx.scale(p, p); ctx.translate(-(x + w / 2), -(y + h / 2)); rr(ctx, x, y, w, h, 16); ctx.fillStyle = 'rgba(255,210,63,.1)'; ctx.fill(); ctx.strokeStyle = C.ye; ctx.lineWidth = 4; ctx.shadowColor = C.ye; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0;
  rr(ctx, x + 85, y + 40, 100, 140, 18); ctx.fillStyle = '#1a2230'; ctx.fill(); ctx.strokeStyle = '#cfd6e0'; ctx.lineWidth = 3; ctx.stroke(); rr(ctx, x + 98, y + 56, 74, 46, 6); ctx.fillStyle = '#9fe8c0'; ctx.fill(); text(ctx, 'HGT', x + 135, y + 80, { s: 24, w: 800, c: '#0b3020', mono: true, shadow: false }); ctx.fillStyle = '#fff'; ctx.fillRect(x + 128, y + 180, 14, 26);
  const dp = ((t - K.glic) * .8) % 1; ctx.fillStyle = C.rd; ctx.beginPath(); const dy = y + 150 + dp * 0; ctx.moveTo(x + 135, y + 118); ctx.quadraticCurveTo(x + 122, y + 140, x + 135, y + 148); ctx.quadraticCurveTo(x + 148, y + 140, x + 135, y + 118); ctx.fill();
  const bl = Math.sin(t * 8) > 0; rr(ctx, x + 18, y + 208, w - 36, 32, 8); ctx.fillStyle = bl ? C.ye : 'rgba(255,210,63,.5)'; ctx.fill(); text(ctx, 'NUNCA ESQUEÇA', x + w / 2, y + 225, { s: 20, w: 900, c: '#1a1400', mono: true, shadow: false }); ctx.restore(); }
function ptxBadge(ctx, t) { if (t < K.ptx || t > TC) return; const p = eob(ap(t, K.ptx, .4)), out = 1 - eo(lin(t, TC - .5, TC)); ctx.save(); ctx.globalAlpha *= out; ctx.translate(BX + 150, BY - 180); ctx.scale(p, p); ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fillStyle = C.ye; ctx.shadowColor = C.ye; ctx.shadowBlur = 24; ctx.fill(); text(ctx, '!', 0, 2, { s: 48, w: 900, c: '#1a1400', shadow: false }); ctx.restore(); }

// ══════════ legenda karaokê ══════════
const CAP = []; { let cur = []; for (const w of WORDS) { if (cur.length && cur[0].seg !== w.seg) { CAP.push(cur); cur = []; } cur.push(w); if (cur.length >= 5 || /[.,?!:]$/.test(w.text)) { CAP.push(cur); cur = []; } } if (cur.length) CAP.push(cur); }
function caption(ctx, t, y = 1340) { const ch = CAP.find(c => t >= c[0].a - .05 && t < c[c.length - 1].b + .25); if (!ch) return; ctx.save(); ctx.font = F(800, 46); const sp = 14; const ws_ = ch.map(w => ctx.measureText(w.text.replace(/[.,:]$/, '')).width); const tot = ws_.reduce((a, b) => a + b, 0) + sp * (ch.length - 1); let sc = Math.min(1, 940 / tot); let x = 540 - tot * sc / 2;
  rr(ctx, x - 24 * sc, y - 40, tot * sc + 48 * sc, 80, 16); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fill();
  ch.forEach((w, i) => { const on = t >= w.a - .03 && t < w.b + .05, said = t >= w.a; const s = w.text.replace(/[.,:]$/, ''); text(ctx, s, x + ws_[i] * sc / 2, y + 2, { s: 46 * sc, w: 800, c: on ? C.ye : said ? '#fff' : 'rgba(255,255,255,.45)', shadow: false }); x += (ws_[i] + sp) * sc; }); ctx.restore(); }

// ══════════ cenas ══════════
function hook(ctx, t) { const a = 1 - eo(lin(t, TH2 - .3, TH2 + .3)); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const p1 = ap(t, ws('h1', 'paciente'), .5); ctx.save(); ctx.globalAlpha *= eo(p1); text(ctx, 'PACIENTE GRAVE', 540, 250, { s: 96, w: 900, c: '#fff', ls: mix(30, 2, eo(p1)), glow: 'rgba(255,45,61,.8)', blur: 30, max: 960 }); text(ctx, 'chegou agora', 540, 340, { s: 38, w: 600, c: C.mu }); ctx.restore();
  // contador de 60 s
  if (t > K.minute) { const q = eob(ap(t, K.minute, .5)); ctx.save(); ctx.translate(540, 820); ctx.scale(q, q); ctx.beginPath(); ctx.arc(0, 0, 230, 0, 7); ctx.fillStyle = 'rgba(5,8,11,.86)'; ctx.fill(); const pr = cl((t - K.minute) / 4);
    ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(255,45,61,.2)'; ctx.beginPath(); ctx.arc(0, 0, 210, 0, 7); ctx.stroke(); ctx.strokeStyle = C.rd; ctx.shadowColor = C.rd; ctx.shadowBlur = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 210, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - pr * .08)); ctx.stroke(); ctx.shadowBlur = 0;
    text(ctx, '60', 0, -10, { s: 190, w: 800, c: '#fff', mono: true, glow: C.rd, blur: 30 }); text(ctx, 'SEGUNDOS', 0, 110, { s: 34, w: 800, c: C.rd, mono: true, ls: 8, shadow: false }); ctx.restore(); }
  if (t > K.where) { const q = ap(t, K.where, .4), gl = (1 - q) * 20 + (Math.sin(t * 37) > .9 ? 8 : 0); ctx.save(); ctx.globalAlpha *= eo(q); ctx.globalCompositeOperation = 'lighter';
    for (const [dx, c] of [[-gl, 'rgba(255,40,60,.85)'], [gl, 'rgba(60,220,255,.85)']]) { text(ctx, 'POR ONDE', 540 + dx, 1130, { s: 92, w: 900, c, shadow: false }); text(ctx, 'COMEÇA?', 540 + dx, 1230, { s: 92, w: 900, c, shadow: false }); }
    ctx.globalCompositeOperation = 'source-over'; text(ctx, 'POR ONDE', 540, 1130, { s: 92, w: 900, c: '#fff' }); text(ctx, 'COMEÇA?', 540, 1230, { s: 92, w: 900, c: C.ye }); ctx.restore(); }
  ctx.restore(); }
function intro2(ctx, t) { const a = eo(lin(t, TH2 - .2, TH2 + .4)) * (1 - eo(lin(t, TA - .5, TA))); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const names = ['Via aérea', 'Respiração', 'Circulação', 'Neuro', 'Exposição'], cols = [C.cy, C.holo, C.rd, C.pu, C.or];
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => { const t0 = H2L[i]; if (t < t0) return; const p = lin(t, t0, t0 + .35), sc = mix(2.6, 1, eob(p)); const x = 80 + i * 186 + 80, y = 300;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= cl(p * 3); rr(ctx, -80, -80, 160, 160, 24); ctx.fillStyle = 'rgba(5,8,11,.9)'; ctx.fill(); ctx.strokeStyle = cols[i]; ctx.lineWidth = 5; ctx.shadowColor = cols[i]; ctx.shadowBlur = 24; ctx.stroke(); ctx.shadowBlur = 0;
    text(ctx, l, 0, 6, { s: 120, w: 800, c: '#fff', mono: true, glow: cols[i], blur: 24 }); ctx.restore(); text(ctx, names[i], x, y + 118, { s: 26, w: 700, c: cols[i], alpha: cl(p * 2), shadow: false }); });
  if (t > K.rule) { const q = eob(ap(t, K.rule, .5)); const x = 380, y = 560, w = 630, h = 460; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(q, q); ctx.translate(-(x + w / 2), -(y + h / 2)); ctx.globalAlpha *= cl(q);
    rr(ctx, x, y, w, h, 24); ctx.fillStyle = 'rgba(5,8,11,.92)'; ctx.fill(); ctx.strokeStyle = C.ye; ctx.lineWidth = 4; ctx.shadowColor = C.ye; ctx.shadowBlur = 26; ctx.stroke(); ctx.shadowBlur = 0;
    text(ctx, 'REGRA DE OURO', x + w / 2, y + 60, { s: 30, w: 800, c: C.ye, mono: true, ls: 6, shadow: false });
    const s1 = ws('h2', 'achou'), s2 = ws('h2', 'trata'), s3 = ws('h2', 'antes');
    text(ctx, 'Achou problema?', x + w / 2, y + 150, { s: 52, w: 800, c: '#fff', alpha: eo(ap(t, s1)) });
    if (t > s2) { const k = eob(ap(t, s2, .4)); ctx.save(); ctx.translate(x + w / 2, y + 260); ctx.scale(k, k); rr(ctx, -270, -58, 540, 116, 18); ctx.fillStyle = C.rd; ctx.shadowColor = C.rd; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0; text(ctx, 'TRATE NA HORA', 0, 4, { s: 62, w: 900, c: '#fff', shadow: false }); ctx.restore(); }
    text(ctx, 'antes da próxima letra', x + w / 2, y + 385, { s: 40, w: 700, c: C.mu, alpha: eo(ap(t, s3)) }); ctx.restore(); }
  ctx.restore(); }
function edu(ctx, t, x, y, s, pose, face = {}) { chibi(ctx, 'edu', x, y, s, { t, pose, talk: talkAny(['h2', 'f'], t), face: { look: [.3, 0], ...face }, seed: 1 }); }
function letters(ctx, t) { LET.forEach((L, i) => { const a0 = S(L[1]), a1 = i < 4 ? S(LET[i + 1][1]) : TR; if (t < a0 - .1 || t > a1) return; const out = 1 - eo(lin(t, a1 - .4, a1)); ctx.save(); ctx.globalAlpha *= out;
  slamLetter(ctx, t, L, a0); track(ctx, t, i); chips(ctx, t, AV[L[1]], -1, a1); chips(ctx, t, TR_[L[1]], 1, a1); ctx.restore(); }); pupilInset(ctx, t); glicoInset(ctx, t); ptxBadge(ctx, t); }
function reav(ctx, t) { if (t < TR - .2 || t > TF + .2) return; const a = eo(lin(t, TR - .2, TR + .3)) * (1 - eo(lin(t, TF - .3, TF + .2))); ctx.save(); ctx.globalAlpha *= a;
  const q = ap(t, K.worse, .4), gl = (1 - q) * 24 + (Math.sin(t * 41) > .9 ? 8 : 0); ctx.save(); ctx.globalAlpha *= eo(q); ctx.globalCompositeOperation = 'lighter'; for (const [dx, c] of [[-gl, 'rgba(255,40,60,.85)'], [gl, 'rgba(60,220,255,.85)']]) text(ctx, 'PIOROU?', 540 + dx, 250, { s: 130, w: 900, c, shadow: false }); ctx.globalCompositeOperation = 'source-over'; text(ctx, 'PIOROU?', 540, 250, { s: 130, w: 900, c: '#fff', glow: C.rd, blur: 30 }); ctx.restore();
  // ciclo A→E→A
  const cx = 540, cy = 830, R = 250, cols = [C.cy, C.holo, C.rd, C.pu, C.or]; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R + 95, 0, 7); ctx.fillStyle = 'rgba(5,8,11,.86)'; ctx.fill(); ctx.restore();
  const pr = eio(lin(t, K.back, K.back + 1.3)); ctx.save(); ctx.strokeStyle = C.gr; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = C.gr; ctx.shadowBlur = 20; ctx.beginPath(); const a0 = -Math.PI / 2 + Math.PI * 2 * .8 + .25, a1 = a0 + (Math.PI * 2 * .2 - .5) * pr; ctx.arc(cx, cy, R, a0, a1); ctx.stroke();
  if (pr > .05) { ctx.translate(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R); ctx.rotate(a1 + Math.PI / 2); ctx.fillStyle = C.gr; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-14, -16); ctx.lineTo(-14, 16); ctx.closePath(); ctx.fill(); } ctx.restore();
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => { const an = -Math.PI / 2 + i * Math.PI * 2 / 5, x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R; const hot = i === 0 && t > K.back + 1.1; const sc = hot ? 1 + .15 * Math.sin(t * 10) : 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fillStyle = hot ? C.gr : '#05080b'; ctx.fill(); ctx.strokeStyle = cols[i]; ctx.lineWidth = 5; ctx.shadowColor = cols[i]; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0; text(ctx, l, 0, 4, { s: 70, w: 800, c: hot ? '#05080b' : '#fff', mono: true, shadow: false }); ctx.restore(); });
  text(ctx, 'VOLTE AO', cx, cy - 20, { s: 40, w: 800, c: C.mu, mono: true, ls: 4, alpha: eo(ap(t, K.back)), shadow: false }); text(ctx, 'A', cx, cy + 50, { s: 110, w: 800, c: C.gr, mono: true, glow: C.gr, blur: 30, alpha: eo(ap(t, K.back + .3)) });
  if (t > K.reav) { const k = eob(ap(t, K.reav, .4)); ctx.save(); ctx.translate(540, 1240); ctx.scale(k, k); rr(ctx, -330, -50, 660, 100, 18); ctx.fillStyle = 'rgba(56,232,143,.16)'; ctx.fill(); ctx.strokeStyle = C.gr; ctx.lineWidth = 4; ctx.stroke(); text(ctx, 'REAVALIE SEMPRE', 0, 4, { s: 52, w: 900, c: C.gr, shadow: false }); ctx.restore(); }
  ctx.restore(); }
function cta(ctx, t) { if (t < TF - .3) return; const a = eo(lin(t, TF - .3, TF + .3)); ctx.save(); ctx.globalAlpha *= a;
  const cols = [C.cy, C.holo, C.rd, C.pu, C.or]; ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => { const p = eob(ap(t, TF + i * .08, .4)); ctx.save(); ctx.translate(176 + i * 182, 260); ctx.scale(p, p); rr(ctx, -74, -74, 148, 148, 22); ctx.fillStyle = '#05080b'; ctx.fill(); ctx.strokeStyle = cols[i]; ctx.lineWidth = 5; ctx.shadowColor = cols[i]; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0; text(ctx, l, 0, 6, { s: 110, w: 800, c: '#fff', mono: true, glow: cols[i], blur: 18 }); ctx.restore(); });
  text(ctx, 'o primeiro minuto do paciente grave', 540, 390, { s: 38, w: 700, c: C.mu });
  // salvar
  { const k = eob(ap(t, K.save, .4)); ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); rr(ctx, -300, -52, 600, 104, 20); ctx.fillStyle = 'rgba(255,210,63,.14)'; ctx.fill(); ctx.strokeStyle = C.ye; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = C.ye; ctx.beginPath(); ctx.moveTo(-262, -28); ctx.lineTo(-226, -28); ctx.lineTo(-226, 30); ctx.lineTo(-244, 14); ctx.lineTo(-262, 30); ctx.closePath(); ctx.fill(); text(ctx, 'SALVE PRO PLANTÃO', 40, 4, { s: 44, w: 900, c: C.ye, shadow: false }); ctx.restore(); }
  edu(ctx, t, 540, 1300, .82, t > K.handle ? 'cheer' : 'wave', { mouth: 'grin' });
  if (t > K.handle) { const s = '@marceloeduardo.med', n = Math.floor(cl((t - K.handle) / 1.1) * s.length); const k = eob(ap(t, K.handle, .35)); ctx.save(); ctx.translate(540, 1420); ctx.scale(k, k); rr(ctx, -380, -58, 760, 116, 22); ctx.fillStyle = C.rd; ctx.shadowColor = C.rd; ctx.shadowBlur = 34; ctx.fill(); ctx.shadowBlur = 0; text(ctx, s.slice(0, n) + (Math.sin(t * 12) > 0 ? '|' : ''), 0, 4, { s: 52, w: 900, c: '#fff', shadow: false, max: 720 }); ctx.restore(); }
  ctx.restore(); }

// ══════════ composição ══════════
const CUTS = [TH2, ...SLAM, TR, TF];
window.CUES = { off: OFF, total: TOTAL, slams: SLAM, cuts: CUTS, beats, alarm: [[0, K.iv + 4], [K.worse + .5, K.reav + 2.5]], chips: [...Object.values(AV).flat(), ...Object.values(TR_).flat()].map(c => ws(...c[1])), pop: [K.minute, K.where, K.rule, K.worse, K.back, K.reav, K.save, K.handle, ...H2L], o2: K.o2, glitch: [K.where, K.worse], cta: TF };
function draw(t) { const ctx = X; ctx.save(); const [sx, sy] = shakeAt(t, [TH + .05, ...SLAM, K.worse], 12); ctx.translate(sx, sy);
  bg(ctx, t);
  // foco do corpo por letra
  const zz = (a, b) => eo(lin(t, a, a + .5)) * (1 - eo(lin(t, b - .4, b)));
  const z = { air: zz(TA, TB), lung: zz(TB, TC), heart: zz(TC, TD), brain: zz(TD, TE), all: zz(TE, TR) };
  const bodyA = t < TH2 ? .55 : t < TA ? mix(.55, .22, eo(lin(t, TH2, TH2 + .5))) + .6 * eo(lin(t, TA - .6, TA)) : t < TR ? 1 : t < TF ? .25 : mix(.25, 0, eo(lin(t, TF, TF + .5)));
  // câmera: aproxima da região avaliada
  const zoomK = [[TA - .5, 1, 0], [TA + .3, 1.06, -40], [TB, 1.06, -30], [TC, 1.04, -10], [TD, 1.08, -60], [TE, 1, 0]];
  ctx.save(); body(ctx, t, { a: cl(bodyA), z, ptx: t > K.ptx && t < TC ? .5 + .5 * Math.sin(t * 9) : 0, scan: ((t - K.scan) / 1.6) % 1 }); ctx.restore();
  hook(ctx, t); intro2(ctx, t);
  if (t > TH2 - .2 && t < TA) { const q = eo(lin(t, TH2, TH2 + .6)) * (1 - eo(lin(t, TA - .5, TA))); ctx.save(); ctx.globalAlpha *= q; edu(ctx, t, mix(-200, 220, eo(lin(t, TH2, TH2 + .7))), 1330, .8, t > K.rule ? 'point' : 'wave'); ctx.restore(); }
  letters(ctx, t); reav(ctx, t); cta(ctx, t);
  monitor(ctx, t, t < TF ? 1 : 1 - eo(lin(t, TF, TF + .4)));
  if (t < TF - .3) caption(ctx, t); else caption(ctx, t, 1580);
  hud(ctx, t); frame(ctx, t);
  // flash / glitch nos cortes
  const fl = flashAt(t, [...SLAM, K.worse]); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${.35 * fl})`; ctx.fillRect(-50, -50, W + 100, H + 100); }
  for (const g0 of [...SLAM, K.where, K.worse]) { const d = t - g0; if (d > 0 && d < .16) { for (let i = 0; i < 7; i++) { const y = hash(i + g0 * 10) * H, h = 10 + hash(i + 3) * 60; ctx.drawImage(cv, 0, y, W, h, (hash(i + 7) - .5) * 80, y, W, h); } } }
  // entrada/saída
  ctx.fillStyle = `rgba(0,0,0,${1 - eo(lin(t, 0, .5)) + eo(lin(t, TOTAL - .6, TOTAL))})`; ctx.fillRect(-50, -50, W + 100, H + 100);
  ctx.restore(); }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
Promise.all(['800 40px JBM', '700 40px JBM', '500 40px JBM', '900 40px Inter', '800 40px Inter', '700 40px Inter', '600 40px Inter', '500 40px Inter'].map(f => document.fonts.load(f, 'AÁÃÇÕÉ@₂'))).then(() => { window.ready = true; });

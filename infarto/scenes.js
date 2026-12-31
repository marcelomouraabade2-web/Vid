
// ══════════ elenco ══════════
Object.assign(PAL, {
  paulo: { skin: '#d9a27c', hair: '#8a8a8a', shirt: '#4a6fa5', suit: '#f7f9fb', tie: '#a3141c', pants: '#2b3245', shoe: '#1b1b1f', style: 'short', glasses: true, beard: true },
  marta: { skin: '#e0b090', hair: '#c9c4bd', shirt: '#9a6ad9', pants: '#3a3550', shoe: '#5a3a2a', style: 'bun', lash: true },
  martaP: { skin: '#e3c4b2', hair: '#c9c4bd', shirt: '#9a6ad9', pants: '#3a3550', shoe: '#5a3a2a', style: 'bun', lash: true, blush: .05 },
  enf: { skin: '#8d5a3b', hair: '#121212', shirt: '#3fb5a5', pants: '#3fb5a5', shoe: '#eee', style: 'bun', lash: true },
});
const RED = '#e5484d';
const tFr0 = SE('e1') + .5, tFr1 = S('p4') - .25, tFinal = SE('p7') + .35;
const marta = t => (t > S('m1') && t < S('m3') - 2 ? 'martaP' : 'marta');
const SICK = { look: [1, .1], worry: .9, brow: .3, lid: .25, sweat: true, mouth: 'flat' };

// ══════════ cenários ══════════
function office(ctx, t) { wall(ctx, '#e6eef6', '#d6e2ee', 1500, '#b9a58c', '#9a8670');
  windowFrame(ctx, 60, 300, 290, 330, ['#9fd8ff', '#d9f2ff'], t, { frame: '#fff' });
  // pôster do coração
  ctx.save(); ctx.translate(420, 320); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 260, 320); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 260, 320); text(ctx, 'O CORAÇÃO', 130, 34, { s: 24, w: 800, c: '#2a3448', shadow: false }); heart(ctx, 130, 175, .9, t); ctx.restore();
  // tira de ECG emoldurada
  ctx.save(); ctx.translate(730, 360); ctx.fillStyle = '#fff3f3'; ctx.fillRect(0, 0, 300, 140); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 300, 140); ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 300; i += 2) { const y = 70 - beat((i / 100 + t * .2) % 1, 0) * 45; i ? ctx.lineTo(i, y) : ctx.moveTo(i, y); } ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(880, 620); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineCap = 'round'; const ah = (10 + 20 / 60) / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ah) * 36, -Math.cos(ah) * 36); ctx.stroke(); ctx.lineWidth = 5; const am = (20 + t * .3) / 60 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * 54, -Math.cos(am) * 54); ctx.stroke(); ctx.restore(); }
function heart(ctx, x, y, s, t, o = {}) { const b = 1 + .05 * Math.max(0, Math.sin(t * (o.fast ? 12 : 7))); ctx.save(); ctx.translate(x, y); ctx.scale(s * b, s * b); ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-110, 0, -90, -90, -20, -80); ctx.quadraticCurveTo(0, -78, 0, -50); ctx.quadraticCurveTo(0, -78, 20, -80); ctx.bezierCurveTo(90, -90, 110, 0, 0, 70); ctx.fillStyle = o.col || '#e5484d'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -70); ctx.quadraticCurveTo(-50, -20, -30, 30); ctx.moveTo(10, -60); ctx.quadraticCurveTo(50, -10, 25, 40); ctx.stroke();
  if (o.dead) { ctx.fillStyle = 'rgba(40,20,40,.75)'; ctx.beginPath(); ctx.ellipse(0, 40, 38, 24, 0, 0, 7); ctx.fill(); } ctx.restore(); }
// batimento: u em [0,1), st = desnível do ST
function beat(u, st) { const g = (c, w) => Math.exp(-(((u - c) / w) ** 2)); const sm = (a, b) => cl((u - a) / (b - a));
  return .12 * g(.12, .03) - .1 * g(.22, .008) + 1 * g(.245, .012) - .28 * g(.27, .01) + st * sm(.28, .31) * (1 - sm(.46, .56)) + (.28 + .2 * Math.max(0, st)) * g(.45, .05); }
function ecg(ctx, x, y, w, h, lead, st, p, o = {}) { ctx.save(); ctx.fillStyle = '#fff6f6'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(229,72,77,.18)'; ctx.lineWidth = 1.5; for (let i = 0; i <= w; i += 20) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i, y + h); ctx.stroke(); } for (let j = 0; j <= h; j += 20) { ctx.beginPath(); ctx.moveTo(x, y + j); ctx.lineTo(x + w, y + j); ctx.stroke(); }
  ctx.beginPath(); ctx.rect(x, y, w * cl(p), h); ctx.clip(); ctx.strokeStyle = '#1b2233'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); const per = w / 2.2; for (let i = 0; i <= w; i += 2) { const yy = y + h * .62 - beat(((i + per * .3) / per) % 1, st) * h * .45; i ? ctx.lineTo(x + i, yy) : ctx.moveTo(x + i, yy); } ctx.stroke(); ctx.restore();
  text(ctx, lead, x + 12, y + 26, { s: 28, w: 800, c: '#1b2233', a: 'left', shadow: false });
  if (o.hl > 0) { ctx.save(); ctx.globalAlpha = o.hl; ctx.lineWidth = 8; ctx.strokeStyle = o.hc || RED; rr(ctx, x - 6, y - 6, w + 12, h + 12, 14); ctx.stroke(); ctx.restore(); } ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.strokeRect(x, y, w, h); }
function cardioDesk(ctx) { desk(ctx); }
function consult(ctx, t, o = {}) { office(ctx, t);
  fig(ctx, 'paulo', 790, 1440, .8, { t, sit: true, flip: true, seed: 1, talk: talk('paulo', t), side: -1, over: steth, face: o.paulo || { look: [1, 0], brow: .15, mouth: 'smile' }, pose: o.ppose || 'idle' });
  fig(ctx, marta(t), 300, 1440, .8, { t, sit: true, seed: 2, talk: talk('marta', t), face: o.marta || SICK, pose: o.mpose || 'belly' });
  if (o.enf) fig(ctx, 'enf', o.enfX ?? 990, 1560, .78, { t, seed: 4, flip: true, side: -1, talk: talk('enf', t), face: { look: [1, 0], brow: .3, mouth: 'flat' }, pose: o.epose || 'idle' });
  desk(ctx); }
function hospital(ctx, t) { wall(ctx, '#eaf2ef', '#dde9e5', 1500, '#cfd8d6', '#b5c0be'); windowFrame(ctx, 640, 300, 360, 380, ['#ffd59a', '#fff1d6'], t, { frame: '#fff', sun: true }); rays(ctx, 820, 500, t, 'rgba(255,220,150,A)', .12, 7, 1400);
  // monitor de sinais vitais
  ctx.save(); ctx.translate(90, 330); rr(ctx, 0, 0, 380, 260, 18); ctx.fillStyle = '#1b2233'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 340; i += 2) { const y = 110 - beat((i / 120 + t * .9) % 1, 0) * 60; i ? ctx.lineTo(20 + i, y) : ctx.moveTo(20 + i, y); } ctx.stroke(); text(ctx, 'FC 72', 40, 210, { s: 40, w: 800, c: '#4ade80', a: 'left', shadow: false }); text(ctx, 'SpO₂ 97%', 360, 210, { s: 34, w: 800, c: '#5ad1ff', a: 'right', shadow: false }); ctx.restore(); }

// ══════════ cenas ══════════
const SC = [
  { id: 'chegada', at: 0, draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[0, 1.0, 540, 980], [2.4, 1.08, 520, 1000]]); office(ctx, t);
    fig(ctx, 'paulo', 790, 1440, .8, { t, sit: true, flip: true, seed: 1, side: -1, over: steth, face: { look: [-1, .1], brow: .1, mouth: 'smile' }, pose: 'idle' });
    const x = mix(-150, 300, eo(lin(t, .2, 2.4))); fig(ctx, 'marta', x, 1640 - eo(lin(t, 2.2, 2.8)) * 200, .8, { t, walk: t < 2.3 ? t * 5 : null, sit: t > 2.6, seed: 2, face: { look: [1, .1], worry: .7, lid: .3 }, pose: 'belly' });
    desk(ctx); ctx.restore();
    title(ctx, 'CLÍNICA MÉDICA', W / 2, 860, 90, '#fff', ap(t, .25, .6) * (1 - ap(t, 2.2, .4)), { ls: 5, glow: 'rgba(10,20,40,.9)', blur: 30 }); chip(ctx, 'Ambulatório · Terça · 10h20', W / 2, 360, '#ffd23f', ap(t, .6), { s: 34 }); } },

  { id: 'consulta', at: S('p1') - .5, tr: 'fade', draw(ctx, t) {
    const K = [[S('p1') - .5, 1.05, 540, 980], [S('p1') + .2, 1.45, 780, 920], [S('m1') - .3, 1.45, 780, 920], [S('m1') + .3, 1.4, 330, 940], [SE('m1'), 1.45, 320, 950]];
    ctx.save(); camera(ctx, t, K); consult(ctx, t, { paulo: t > ws('m1', 'queixo') ? { look: [1, .2], brow: .5, worry: .3, mouth: 'flat' } : undefined, marta: t < S('m1') ? { look: [1, 0], lid: .2, mouth: 'smile', worry: .3 } : SICK }); ctx.restore();
    // corpo com a dor
    const pb = ap(t, ws('m1', 'queimacao') - .2); ov(ctx, pb, () => { card(ctx, 640, 300, 380, 520, { fill: '#fffaf0' }); ctx.save(); ctx.translate(830, 560); ctx.fillStyle = '#e0b090'; ctx.beginPath(); ctx.arc(0, -170, 55, 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); rr(ctx, -95, -105, 190, 300, 50); ctx.fillStyle = '#9a6ad9'; ctx.fill(); ctx.stroke();
      const q = Math.sin(t * 8) * .5 + .5; glow(ctx, 0, 30, 70 + q * 15, 'rgba(255,120,60,A)', .9); const pj = lin(t, ws('m1', 'sobe') - .1, ws('m1', 'queixo') + .2); ctx.strokeStyle = '#ff6b2c'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, 30 - 180 * pj); ctx.stroke(); if (pj > .95) glow(ctx, 0, -130, 50, 'rgba(255,120,60,A)', .9); ctx.restore();
      text(ctx, 'estômago → queixo', 830, 785, { s: 32, w: 800, c: OUT, shadow: false }); });
    chip(ctx, 'Cansaço', 250, 420, '#ffe9a6', ap(t, ws('m1', 'cansada') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: -4 });
    chip(ctx, 'Enjoo', 220, 540, '#cde9ff', ap(t, ws('m1', 'enjoada') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: 3 });
    chip(ctx, 'Queimação', 280, 660, '#ffd0cc', ap(t, ws('m1', 'queimacao') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: -2 }); } },

  { id: 'pensa', at: S('p2') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('p2') - .4, 1.6, 780, 900], [SE('p2'), 1.8, 790, 880]]); consult(ctx, t, { paulo: { look: [-.6, -.7], brow: .7, worry: .4, mouth: 'flat' }, ppose: { L: [.13, .1], R: [2.35, -2.9] } }); ctx.restore();
    ctx.fillStyle = 'rgba(10,16,30,.62)'; ctx.fillRect(0, 0, W, H); text(ctx, 'Pensando…', W / 2, 300, { s: 40, w: 700, c: '#9fb0c4', ls: 6, alpha: ap(t, S('p2')) });
    [['62 anos', 'sessenta', '#ffe9a6'], ['Diabética', 'diabetica', '#ffd0cc'], ['Hipertensa', 'hipertensa', '#cde9ff'], ['Suor frio', 'suando', '#e7dcff']].forEach(([s, w, c], i) => chip(ctx, s, i % 2 ? 760 : 320, 450 + Math.floor(i / 2) * 150, c, ap(t, ws('p2', w) - .1), { s: 48, rot: i % 2 ? 3 : -3 }));
    const ph = ap(t, ws('p2', 'coracao') - .3, .5); if (ph > 0) { ctx.save(); pop(ctx, ph, W / 2, 1000); glow(ctx, W / 2, 1000, 300, 'rgba(229,72,77,A)', .6); heart(ctx, W / 2, 1000, 1.8, t, { fast: true }); ctx.restore(); text(ctx, 'Pode ser o CORAÇÃO', W / 2, 1230, { s: 60, w: 800, c: '#fff', alpha: ph }); } } },

  { id: 'eletro', at: S('p3') - .35, tr: 'fade', draw(ctx, t) {
    const ein = eo(lin(t, S('p3') + .6, S('p3') + 1.8));
    ctx.save(); camera(ctx, t, [[S('p3') - .35, 1.25, 620, 980], [SE('p3'), 1.1, 600, 1000]]); consult(ctx, t, { paulo: { look: [1, 0], brow: .5, mouth: 'flat' }, ppose: t < SE('p3') ? { L: [.13, .1], R: [1.2, -.4] } : 'idle', enf: true, enfX: mix(1300, 990, ein) }); ctx.restore();
    // aparelho de ECG imprimindo
    const pe = ap(t, SE('p3') + .2, .5); ov(ctx, pe, () => { card(ctx, 140, 330, 800, 520, { fill: '#2a3448' }); rr(ctx, 180, 370, 720, 110, 14); ctx.fillStyle = '#1b2233'; ctx.fill(); text(ctx, 'ELETROCARDIOGRAMA', 540, 425, { s: 38, w: 800, c: '#4ade80', ls: 4, shadow: false });
      const pr = lin(t, SE('p3') + .6, S('e1') + .6); ctx.save(); ctx.beginPath(); ctx.rect(180, 500, 720, 330); ctx.clip(); ctx.translate(0, -330 + 330 * pr); ecg(ctx, 200, 520, 680, 130, 'DII', .35, 1); ecg(ctx, 200, 670, 680, 130, 'DIII', .45, 1); ctx.restore(); });
    chip(ctx, 'ECG em até 10 min', W / 2, 960, '#ffd23f', ap(t, S('e1') - .2) * (1 - ap(t, tFr0, .3)), { s: 40 }); } },

  { id: 'ecg', at: tFr0 - .2, tr: 'fade', draw(ctx, t) { ctx.fillStyle = '#121b2b'; ctx.fillRect(0, 0, W, H);
    const fr = ap(t, tFr0, .3) * (1 - ap(t, tFr1, .3)); const pr = lin(t, tFr0 - .2, tFr0 + 1.4);
    const hlInf = ap(t, ws('p4', 'supra') - .1, .4), hlRec = ap(t, ws('p4', 'inferior') + .2, .4);
    text(ctx, 'ECG · DONA MARTA, 62', W / 2, 300, { s: 34, w: 800, c: '#9fb0c4', ls: 4 });
    const L = [['DI', -.22, 'r'], ['aVR', -.06, ''], ['DII', .55, 'i'], ['aVL', -.3, 'r'], ['DIII', .72, 'i'], ['aVF', .62, 'i']];
    L.forEach(([n, st, k], i) => { const col = i % 2, row = Math.floor(i / 2); ecg(ctx, 60 + col * 490, 370 + row * 200, 470, 170, n, st, pr, { hl: k === 'i' ? hlInf : k === 'r' ? hlRec * .9 : 0, hc: k === 'r' ? '#5ad1ff' : RED }); });
    chip(ctx, '↑ Supra de ST: DII, DIII, aVF', W / 2, 1020, '#ffd0cc', hlInf, { s: 40 }); chip(ctx, '↓ Infra recíproco: DI, aVL', W / 2, 1130, '#cde9ff', hlRec, { s: 38 });
    const ps = ap(t, ws('p4', 'infarto') - .1, .45); if (ps > 0) { ctx.save(); ctx.translate(W / 2, 1320); ctx.rotate(-.06); const s = mix(1.7, 1, eob(ps)); ctx.scale(s, s); ctx.globalAlpha = cl(ps * 3); card(ctx, -440, -110, 880, 220); ctx.lineWidth = 7; ctx.strokeStyle = RED; rr(ctx, -415, -85, 830, 170, 14); ctx.stroke(); text(ctx, 'INFARTO COM SUPRA', 0, -22, { s: 70, w: 800, c: RED, shadow: false, max: 780 }); text(ctx, 'parede inferior', 0, 48, { s: 44, w: 700, c: OUT, shadow: false }); ctx.restore(); }
    if (fr > 0) { ctx.save(); ctx.globalAlpha = fr; ctx.fillStyle = 'rgba(8,14,26,.55)'; ctx.fillRect(0, 1000, W, 600); chip(ctx, '⏸  PAUSE', W / 2, 1080, '#ffd23f', fr, { s: 44 }); text(ctx, 'Qual é o diagnóstico?', W / 2, 1200, { s: 72, w: 800, c: '#fff' });
      const rem = Math.max(0, tFr1 - t); ctx.beginPath(); ctx.arc(W / 2, 1380, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(W / 2, 1380, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem / (tFr1 - tFr0)); ctx.lineWidth = 14; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, String(Math.max(1, Math.ceil(rem))), W / 2, 1386, { s: 90, w: 800, c: OUT, shadow: false }); ctx.restore(); } } },

  { id: 'atipico', at: S('m2') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m2') - .4, 1.5, 330, 960], [SE('m2'), 1.5, 330, 960], [S('p5') + .3, 1.15, 560, 1080], [SE('p5') + .5, 1.18, 560, 1090]]); consult(ctx, t, { marta: { look: [1, 0], worry: 1, brow: .6, wide: true, sweat: true, mouth: t < SE('m2') ? 'o' : 'frown' }, paulo: { look: [1, 0], brow: .3, worry: .2, mouth: 'smile' }, ppose: t > S('p5') ? { L: [.13, .1], R: [1.05, -.9] } : 'idle' }); ctx.restore();
    const pc = ap(t, S('p5') - .1); ov(ctx, pc, () => { card(ctx, 90, 300, 900, 610, { fill: '#fffaf0' }); text(ctx, 'INFARTO "ATÍPICO"', W / 2, 370, { s: 46, w: 800, c: RED, ls: 2, shadow: false });
      [['Mulheres', 'mulheres'], ['Idosos', 'idosos'], ['Diabéticos', 'diabeticos']].forEach(([s, w], i) => chip(ctx, s, 240 + i * 300, 470, ['#ffd0cc', '#e7dcff', '#cde9ff'][i], ap(t, ws('p5', w) - .1), { s: 40 }));
      text(ctx, 'podem ter:', W / 2, 570, { s: 34, w: 700, c: '#555', shadow: false, alpha: ap(t, ws('p5', 'assim') - .2) });
      [['Cansaço', 'cansaco'], ['Enjoo', 'enjoo'], ['Dor no estômago', 'estomago'], ['Dor no queixo', 'queixo']].forEach(([s, w], i) => chip(ctx, s, i % 2 ? 760 : 320, 680 + Math.floor(i / 2) * 120, '#ffe9a6', ap(t, ws('p5', w) - .1), { s: 40 })); });
    text(ctx, 'sem dor no peito', W / 2, 980, { s: 48, w: 800, c: '#fff', alpha: ap(t, SE('p5') - .3), glow: 'rgba(229,72,77,.8)' }); } },

  { id: 'conduta', at: S('p6') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('p6') - .4, 1.1, 600, 1080], [SE('p6') + 2, 1.15, 600, 1090]]); consult(ctx, t, { paulo: { look: [-1, 0], brow: .5, mouth: 'flat' }, enf: true, epose: 'phone', ppose: { L: [.13, .1], R: [1.3, -.6] } }); ctx.restore();
    ov(ctx, ap(t, S('p6') - .1), () => { card(ctx, 90, 300, 900, 660, { fill: '#fffaf0' }); text(ctx, 'CONDUTA IMEDIATA', W / 2, 370, { s: 44, w: 800, c: '#3f6fb5', ls: 3, shadow: false });
      [['AAS mastigado', 'aas'], ['Monitor cardíaco', 'monitor'], ['Acesso venoso', 'acesso'], ['SAMU 192 → hemodinâmica', 'samu']].forEach(([s, w], i) => { const q = ap(t, ws('p6', w) - .15, .4); if (q <= 0) return; const y = 470 + i * 110; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 50, 0); ctx.beginPath(); ctx.arc(170, y, 30, 0, 7); ctx.fillStyle = '#4ade80'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '✓', 170, y + 3, { s: 38, w: 800, c: OUT, shadow: false }); text(ctx, s, 225, y + 2, { s: 46, w: 800, c: OUT, a: 'left', shadow: false, max: 720 }); ctx.restore(); });
      // artéria com coágulo
      const pa = ap(t, ws('p6', 'arteria') - .3); if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; ctx.translate(540, 900); rr(ctx, -360, -34, 720, 68, 34); ctx.fillStyle = '#ffd0cc'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); for (let i = 0; i < 9; i++) { const xx = -340 + ((t * 120 + i * 40) % 300); ctx.fillStyle = '#c62828'; ctx.beginPath(); ctx.ellipse(xx, Math.sin(i) * 12, 12, 8, 0, 0, 7); ctx.fill(); } ctx.fillStyle = '#5a1a1f'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 32, 0, 0, 7); ctx.fill(); ctx.restore(); } });
    // ambulância
    const pm = lin(t, SE('p6') - .3, SE('p6') + 2.4); if (pm > 0 && pm < 1) { const x = mix(-300, 1300, pm); ctx.save(); ctx.translate(x, 1450); rr(ctx, -150, -110, 300, 130, 16); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-150, -50, 300, 20); text(ctx, 'SAMU', -40, -80, { s: 34, w: 800, c: RED, shadow: false }); ctx.fillStyle = Math.sin(t * 20) > 0 ? '#ff3b3b' : '#3b8bff'; rr(ctx, -20, -135, 40, 25, 6); ctx.fill(); for (const k of [-90, 90]) { ctx.beginPath(); ctx.arc(k, 20, 30, 0, 7); ctx.fillStyle = '#222'; ctx.fill(); } ctx.restore(); }
    chip(ctx, 'TEMPO É MÚSCULO', W / 2, 1060, '#ffd23f', ap(t, SE('p6') + .2) * (1 - ap(t, S('m3') - 2.4, .3)), { s: 48 }); } },

  { id: 'dias', at: S('m3') - 2.3, tr: 'fade', draw(ctx, t) { cut(ctx, '2 DIAS', 'DEPOIS', t, S('m3') - 2.3); } },

  { id: 'hospital', at: S('m3') - .8, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m3') - .8, 1.25, 500, 1100], [S('p7'), 1.15, 560, 1080], [TOTAL, 1.05, 540, 1060]]); hospital(ctx, t);
    bed(ctx, 330, 1380, 560, '#dfe6f2', { frame: '#9aa6b2' }); fig(ctx, 'marta', 380, 1440, .75, { t, sit: true, seed: 2, talk: talk('marta', t), face: { look: [1, -.1], mouth: 'smile', brow: .3, lid: .15 }, pose: 'belly' }); blanket(ctx, 160, 600, 1300, '#cfe0f5', 1250);
    fig(ctx, 'paulo', 790, 1660, .85, { t, seed: 1, flip: true, side: -1, talk: talk('paulo', t), over: steth, face: { look: [1, .1], mouth: 'smile', brow: .2 }, pose: 'idle' }); ctx.restore();
    // stent
    const ps = ap(t, S('m3') - .3) * (1 - ap(t, tFinal - .2, .3)); ov(ctx, ps, () => { card(ctx, 140, 300, 800, 300, { fill: '#fffaf0' }); text(ctx, 'Artéria aberta com stent ✓', W / 2, 360, { s: 40, w: 800, c: '#1b7a43', shadow: false }); ctx.save(); ctx.translate(540, 480); rr(ctx, -330, -40, 660, 80, 40); ctx.fillStyle = '#ffd0cc'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = '#8a95a5'; ctx.lineWidth = 5; for (let i = -100; i <= 100; i += 25) { ctx.beginPath(); ctx.moveTo(i, -38); ctx.lineTo(i + 25, 38); ctx.moveTo(i + 25, -38); ctx.lineTo(i, 38); ctx.stroke(); } for (let i = 0; i < 12; i++) { const xx = -320 + ((t * 220 + i * 55) % 640); ctx.fillStyle = '#c62828'; ctx.beginPath(); ctx.ellipse(xx, Math.sin(i * 2) * 14, 12, 8, 0, 0, 7); ctx.fill(); } ctx.restore(); });
    // resumo final
    const pf = ap(t, tFinal, .6); if (pf > 0) { ctx.save(); ctx.fillStyle = `rgba(8,14,26,${.78 * eo(pf)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ov(ctx, pf, () => { card(ctx, 80, 330, 920, 1060, { fill: '#fffaf0' }); text(ctx, 'INFARTO NEM SEMPRE', W / 2, 420, { s: 54, w: 800, c: RED, shadow: false }); text(ctx, 'DÓI NO PEITO', W / 2, 490, { s: 54, w: 800, c: RED, shadow: false });
      ['Cansaço, enjoo, suor frio', 'Dor no estômago, queixo ou braço', 'Mais comum: mulher, idoso, diabético', 'ECG em até 10 minutos', 'Supra de ST: abrir a artéria rápido'].forEach((s, i) => { const q = ap(t, tFinal + .4 + i * .3, .4); if (q <= 0) return; const y = 620 + i * 125; ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(170, y, 16, 0, 7); ctx.fill(); text(ctx, s, 210, y + 2, { s: 42, w: 700, c: OUT, a: 'left', shadow: false, max: 740 }); ctx.restore(); });
      text(ctx, 'Siga @marceloeduardo.med', W / 2, 1320, { s: 44, w: 800, c: OUT, shadow: false, alpha: ap(t, tFinal + 2.2) }); }); } } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { paulo: { on: '#b4ccff', lab: 'DR. PAULO · CLÍNICO', col: '#3f6fb5' }, marta: { on: '#e2ccff', lab: 'DONA MARTA · 62 ANOS', col: '#9a6ad9' }, enf: { on: '#9ff0dd', lab: 'ENFERMEIRA', col: '#3fb5a5' } };
function captions(ctx, t) { if (t > tFinal - .1) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = { ...STY[g[0].who] }; if (g[0].seg === 'p2') st.lab = 'DR. PAULO · PENSAMENTO'; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (g[0].seg === 'p2') ctx.font = 'italic ' + F(800, 62);
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, tFinal, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = RED; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t > 2.6 && t < tFinal) text(ctx, 'DRAMATIZAÇÃO · CARDIOLOGIA', 40, 200, { s: 24, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 4, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, 2.6, .5) * .9 }); }
const GR = [...Array(4)].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t) { const vg = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const top = ctx.createLinearGradient(0, 0, 0, 300); top.addColorStop(0, 'rgba(0,0,0,.35)'); top.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = top; ctx.fillRect(0, 0, W, 300);
  const bot = ctx.createLinearGradient(0, 1450, 0, H); bot.addColorStop(0, 'rgba(0,0,0,0)'); bot.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = bot; ctx.fillRect(0, 1450, W, H - 1450);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .05; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore(); }
const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .45;
function scene(ctx, i, t) { ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), sc = SC[i], lt = t - sc.at; X.clearRect(0, 0, W, H);
  if (i > 0 && sc.tr === 'fade' && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else scene(X, i, t);
  post(X, t); hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .3), lin(t, TOTAL - .8, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), door: .2, steps: [.2, 2.3], symptoms: [ws('m1', 'cansada'), ws('m1', 'enjoada'), ws('m1', 'queimacao')], think: S('p2'), risk: [ws('p2', 'sessenta'), ws('p2', 'diabetica'), ws('p2', 'hipertensa'), ws('p2', 'suando')], heart: ws('p2', 'coracao'), print: [SE('p3') + .6, S('e1') + .6],
  freeze: [tFr0, tFr1], stamp: ws('p4', 'infarto') + .25, hl: [ws('p4', 'supra'), ws('p4', 'inferior') + .2], atyp: [ws('p5', 'mulheres'), ws('p5', 'idosos'), ws('p5', 'diabeticos'), ws('p5', 'cansaco'), ws('p5', 'enjoo'), ws('p5', 'estomago'), ws('p5', 'queixo')], checks: [ws('p6', 'aas'), ws('p6', 'monitor'), ws('p6', 'acesso'), ws('p6', 'samu')], siren: [SE('p6') - .3, SE('p6') + 2.4], happy: S('m3') - .8, final: tFinal, tense: [S('p2'), SE('p6') + 2.4] };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;

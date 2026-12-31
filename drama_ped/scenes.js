
// ══════════ objetos ══════════
const MK = (w, s) => `${w} ${s}px Marker`;
function hand(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 60; ctx.font = MK(400, sz); ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width; const p = o.p ?? 1; if (p <= 0) { ctx.restore(); return; }
  ctx.beginPath(); const x0 = o.a === 'center' ? x - w / 2 : x; ctx.rect(x0 - 10, y - sz, (w + 20) * cl(p), sz * 2); ctx.clip(); ctx.fillStyle = o.c || '#1d3a8a'; ctx.fillText(s, x, y); ctx.restore(); }
function bottle(ctx, x, y, rot = 0, s = 1, lvl = .75) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -30, -70, 60, 140, 20); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); ctx.save(); rr(ctx, -30, -70, 60, 140, 20); ctx.clip(); ctx.fillStyle = '#fffaf0'; ctx.fillRect(-30, 70 - 140 * lvl, 60, 140 * lvl); ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; rr(ctx, -30, -70, 60, 140, 20); ctx.stroke(); ctx.strokeStyle = 'rgba(80,120,170,.6)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-30, -30 + i * 30); ctx.lineTo(-14, -30 + i * 30); ctx.stroke(); }
  ctx.fillStyle = '#7cc6f0'; rr(ctx, -34, -94, 68, 28, 8); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -110, 15, 20, 0, 0, 7); ctx.fillStyle = '#f3c08f'; ctx.fill(); ctx.stroke(); ctx.restore(); }
function paper(ctx, x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.fillRect(-70, -95, 140, 190); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(-70, -95, 140, 190); ctx.strokeStyle = '#9aa7b8'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50, -60 + i * 26); ctx.lineTo(i % 2 ? 20 : 45, -60 + i * 26); ctx.stroke(); } ctx.fillStyle = '#e5484d'; ctx.fillRect(-50, -88, 60, 12); ctx.restore(); }
function spoon(ctx, x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -80); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ff8a3d'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -110, 30, 38, 0, 0, 7); ctx.fillStyle = '#ff8a3d'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#5b2f1c'; for (const [a, b] of [[-10, -116], [8, -108], [-2, -124], [12, -122]]) { ctx.beginPath(); ctx.ellipse(a, b, 9, 6, .4, 0, 7); ctx.fill(); } ctx.restore(); }
// estetoscópio no pescoço (coordenadas do personagem)
const steth = (ctx, sh) => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2b3140'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-46, sh - 4); ctx.quadraticCurveTo(-62, sh + 110, -24, sh + 160); ctx.moveTo(46, sh - 4); ctx.quadraticCurveTo(58, sh + 90, 30, sh + 120); ctx.stroke();
  ctx.beginPath(); ctx.arc(-20, sh + 176, 19, 0, 7); ctx.fillStyle = '#c9d3df'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); };
const badge = name => (ctx, sh) => { ctx.save(); ctx.fillStyle = '#fff'; rr(ctx, 30, sh + 70, 62, 30, 6); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#8aa'; ctx.stroke(); ctx.fillStyle = '#3c6'; ctx.fillRect(34, sh + 74, 54, 8); ctx.restore(); };

// ══════════ cenários ══════════
function room(ctx, t, o = {}) { wall(ctx, o.top || '#e3f1ee', o.bot || '#d3e8e3', 1500, '#c9a77c', '#a98659');
  ctx.save(); ctx.strokeStyle = 'rgba(120,90,60,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 160, 1500); ctx.lineTo(-700 + i * 260, 2200); ctx.stroke(); } ctx.restore();
  // faixa decorativa de bichinhos
  ctx.fillStyle = '#bfe0da'; ctx.fillRect(-600, 1040, W + 1200, 40); for (let i = -4; i < 16; i++) { ctx.fillStyle = ['#ffd23f', '#ff9f8a', '#8fd3ff', '#b59bff'][(i + 8) % 4]; ctx.beginPath(); ctx.arc(i * 90 + 45, 1060, 13, 0, 7); ctx.fill(); }
}
function clinicDecor(ctx, t) {
  windowFrame(ctx, 60, 300, 290, 330, ['#9fd8ff', '#d9f2ff'], t, { frame: '#ffffff' });
  // curva de crescimento
  ctx.save(); ctx.translate(430, 330); ctx.rotate(-.02); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 240, 300); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 240, 300); text(ctx, 'CURVA DE', 120, 34, { s: 22, w: 800, c: '#2a3448', shadow: false }); text(ctx, 'CRESCIMENTO', 120, 60, { s: 22, w: 800, c: '#2a3448', shadow: false });
  ['#f4a3a3', '#9fd39f', '#9fbff4'].forEach((c, k) => { ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = 20 + i * 10, y = 270 - (Math.log(1 + i) * 55) - k * 28; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); ctx.restore();
  // relógio 8h12
  ctx.save(); ctx.translate(840, 420); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); const ah = (8 + 12 / 60) / 12 * Math.PI * 2; ctx.lineTo(Math.sin(ah) * 40, -Math.cos(ah) * 40); ctx.stroke(); ctx.lineWidth = 6; const am = (12 + t * .3) / 60 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * 62, -Math.cos(am) * 62); ctx.stroke(); ctx.restore();
  // régua de altura com girafa
  ctx.save(); ctx.fillStyle = '#ffd98a'; rr(ctx, 1000, 520, 56, 520, 10); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(1000, 560 + i * 40); ctx.lineTo(1000 + (i % 2 ? 18 : 30), 560 + i * 40); ctx.stroke(); } ctx.restore();
  // prateleira com brinquedos
  ctx.fillStyle = '#b07d4f'; ctx.fillRect(400, 760, 300, 18); ctx.fillStyle = '#ff6b5e'; rr(ctx, 420, 700, 60, 60, 8); ctx.fill(); ctx.fillStyle = '#5ad1ff'; ctx.beginPath(); ctx.arc(530, 730, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(590, 760); ctx.lineTo(630, 690); ctx.lineTo(670, 760); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(420, 700, 60, 60); ctx.beginPath(); ctx.arc(530, 730, 30, 0, 7); ctx.stroke();
}
function desk(ctx) { ctx.save(); ctx.fillStyle = '#e9edf2'; rr(ctx, 40, 1160, 1000, 40, 10); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#9aa9bb'; ctx.fillRect(70, 1200, 940, 420); ctx.strokeRect(70, 1200, 940, 420); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(70, 1200, 940, 30);
  // monitor e papéis
  ctx.fillStyle = '#2a3448'; rr(ctx, 600, 1000, 170, 120, 10); ctx.fill(); ctx.fillStyle = '#7fd8c8'; rr(ctx, 612, 1012, 146, 96, 6); ctx.fill(); ctx.fillStyle = '#2a3448'; ctx.fillRect(672, 1120, 26, 40);
  ctx.save(); ctx.translate(500, 1150); ctx.rotate(-.06); ctx.fillStyle = '#fff'; ctx.fillRect(-70, -16, 140, 22); ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.strokeRect(-70, -16, 140, 22); ctx.restore(); ctx.restore(); }
function ov(ctx, p, fn) { if (p <= 0) return; ctx.save(); enter(ctx, p, 0, 40); fn(); ctx.restore(); }
function card(ctx, x, y, w, h, o = {}) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rr(ctx, x, y, w, h, o.r ?? 30); ctx.fillStyle = o.fill || '#fff'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
function chip(ctx, s, x, y, col, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.font = F(800, o.s || 38); const w = ctx.measureText(s).width + 56, h = (o.s || 38) * 1.7; ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); rr(ctx, -w / 2 + 6, -h / 2 + 6, w, h, h / 2); ctx.fillStyle = OUT; ctx.fill(); rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, s, 0, 3, { s: o.s || 38, w: 800, c: o.c || OUT, shadow: false }); ctx.restore(); }
function bubble(ctx, s, x, y, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.font = F(800, o.s || 44); const w = ctx.measureText(s).width + 70, h = (o.s || 44) * 2; ctx.fillStyle = '#fff'; ctx.strokeStyle = OUT; ctx.lineWidth = 6;
  if (o.think) { for (const [dx, dy, r] of [[-w / 2 + 40, h / 2 + 30, 18], [-w / 2 + 10, h / 2 + 62, 11]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, 7); ctx.fill(); ctx.stroke(); } }
  rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke(); text(ctx, s, x, y + 3, { s: o.s || 44, w: 800, c: o.c || OUT, shadow: false }); ctx.restore(); }
function cut(ctx, title, sub, t, a) { const lt = t - a; ctx.fillStyle = '#10202a'; ctx.fillRect(0, 0, W, H); dust(ctx, t, 'rgba(160,220,255,A)', 24);
  title && text(ctx, title, W / 2, 900 - (1 - eo(lt / .5)) * 30, { s: 110, w: 800, c: '#fff', alpha: eo(lt / .4), ls: mix(20, 2, eo(lt / .6)) }); sub && text(ctx, sub, W / 2, 1010, { s: 40, w: 600, c: '#9fe6d6', alpha: eo((lt - .2) / .4), ls: 6 }); }


// ══════════ cena: consultório (personagens) ══════════
function consult(ctx, t, o = {}) { room(ctx, t); clinicDecor(ctx, t);
  const tm = talk('mae', t), td = talk('dra', t), tl = talk('lucas', t), tp = talk('pedro', t);
  // lucas em pé atrás
  fig(ctx, 'lucas', 975, 1420, .7, { t, flip: true, seed: 3, talk: tl, side: -1, over: steth, face: o.lucas || { look: [1, 0], brow: .2 }, pose: o.lpose || 'idle', lean: o.llean || 0 });
  fig(ctx, 'dra', 790, 1440, .8, { t, sit: true, flip: true, seed: 1, talk: td, side: -1, over: steth, face: o.dra || { look: [1, 0], brow: .15 }, pose: o.dpose || 'idle', item: o.ditem });
  fig(ctx, 'mae', 300, 1440, .8, { t, sit: true, seed: 2, talk: tm, face: o.mae || { look: [1, 0], worry: .6 }, pose: o.mpose || 'hug' });
  fig(ctx, 'pedro', 350, 1330, .62, { t, sit: true, seed: 5, talk: tp, face: o.pedro || { look: [1, .2], lid: .35, mouth: 'flat' }, pose: o.ppose || { L: [.5, -1.2], R: [.9, -1.6] }, item: (c, x, y) => bottle(c, x + 10, y - 40, .5 + (o.shake || 0), 1.15, .8) });
  desk(ctx); }

// ══════════ cenas ══════════
const tM1 = S('m1'), tD2 = S('d2'), tD3 = S('d3'), tI2 = S('i2'), tM3 = S('m3'), tP2 = S('p2');
const tFreeze0 = SE('d3') + .35, tFreeze1 = tI2 - .3, tFinal = SE('p2') + .7;
const SC = [
  { id: 'porta', at: 0, draw(ctx, t) { // corredor; mãe chega com Pedro
    wall(ctx, '#e6eef3', '#d7e3ea', 1500, '#b9c3cc', '#9aa6b2');
    ctx.fillStyle = '#c9d8e2'; ctx.fillRect(-100, 1080, W + 200, 30);
    // porta
    const op = eio(lin(t, 1.7, 2.5)); ctx.fillStyle = '#2a3448'; ctx.fillRect(560, 640, 330, 860); ctx.fillStyle = '#fff6e0'; ctx.fillRect(570, 650, 310, 850); ctx.save(); ctx.translate(570, 650); ctx.scale(1 - op * .75, 1); ctx.fillStyle = '#5fa89c'; ctx.fillRect(0, 0, 310, 850); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 310, 850); ctx.beginPath(); ctx.arc(270, 450, 14, 0, 7); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.strokeRect(560, 640, 330, 860);
    card(ctx, 560, 470, 330, 120, { fill: '#5ad1ff', r: 20 }); text(ctx, 'PEDIATRIA', 725, 515, { s: 46, w: 800, c: OUT, shadow: false }); text(ctx, 'Consultório 3', 725, 563, { s: 28, w: 700, c: OUT, shadow: false });
    // banco de espera
    ctx.fillStyle = '#ff9f8a'; for (let i = 0; i < 2; i++) { rr(ctx, 40 + i * 190, 1270, 170, 60, 14); ctx.fill(); } ctx.fillStyle = '#555'; ctx.fillRect(60, 1330, 12, 170); ctx.fillRect(390, 1330, 12, 170);
    const x = mix(-180, 420, eo(lin(t, .1, 2.3))); fig(ctx, 'mae', x, 1640, .85, { t, walk: t < 2.3 ? t * 7 : null, seed: 2, face: { look: [1, 0], worry: .7 }, pose: 'hug' });
    fig(ctx, 'pedro', x + 18, 1640 - 380 * .85, .55, { t, sit: true, seed: 5, face: { look: [1, .3], lid: .4, mouth: 'flat' }, pose: { L: [.5, -1.2], R: [.9, -1.6] }, item: (c, hx, hy) => bottle(c, hx + 10, hy - 40, .5, 1.15) });
    title(ctx, 'AMBULATÓRIO', W / 2, 260, 84, '#10202a', ap(t, .25, .6), { ls: 6 }); chip(ctx, 'Segunda · 8h12', W / 2, 360, '#ffd23f', ap(t, .6), { s: 34 }); } },

  { id: 'consulta', at: tM1 - .6, tr: 'fade', draw(ctx, t) {
    const K = [[tM1 - .6, 1.02, 540, 990], [tM1 + .3, 1.5, 330, 930], [S('d1') - .3, 1.5, 330, 930], [S('d1') + .25, 1.55, 790, 930], [S('m2') - .2, 1.55, 790, 930], [S('m2') + .3, 1.45, 340, 960], [S('p1') - .35, 1.45, 340, 960], [S('p1') + .1, 2.4, 350, 1040], [S('i1') - .3, 2.4, 350, 1040], [S('i1') + .2, 1.9, 960, 860], [SE('i1') + 1.4, 1.95, 960, 860]];
    const love = ws('m2', 'AMA!'); const sh = t > S('p1') && t < SE('p1') + .3 ? Math.sin(t * 30) * .25 : 0;
    ctx.save(); camera(ctx, t, K); consult(ctx, t, {
      mae: t < S('m2') ? { look: [1, 0], worry: .9, brow: .3 } : t < SE('m2') + .3 ? { look: [1, 0], brow: .5, mouth: t > love - .2 ? 'grin' : 'smile' } : { look: [.4, .6], mouth: 'smile', brow: .2 },
      dra: { look: [1, 0], brow: t > S('d1') && t < SE('d1') ? .3 : .1, mouth: 'smile' },
      lucas: t > S('i1') - .3 ? { look: [1, .6], wide: true, brow: .7 } : { look: [1, 0], brow: .1 },
      pedro: t > S('p1') - .2 && t < SE('p1') + .4 ? { look: [-.2, -.4], mouth: 'grin', brow: .6 } : { look: [1, .2], lid: .35, mouth: 'flat' }, shake: sh,
      lpose: t > S('i1') - .3 ? { L: [.13, .1], R: [1.9, -2.6] } : 'idle' });
    ctx.restore();
    // contador de mamadeiras
    const tb = ws('m2', 'seis'); for (let i = 0; i < 6; i++) { const p = ap(t, tb + i * .09, .35) * (1 - ap(t, S('p1') + .2, .3)); if (p > 0) { ctx.save(); pop(ctx, p, 170 + i * 148, 1260); bottle(ctx, 170 + i * 148, 1270, (i % 2 ? .12 : -.12), 1.1); ctx.restore(); } }
    chip(ctx, '6 mamadeiras por dia', W / 2, 1430, '#ffd23f', ap(t, tb + .5) * (1 - ap(t, S('p1') + .2, .3)), { s: 40 });
    const pc = ap(t, ws('i1', 'litro') - .2) * (1 - ap(t, SE('i1') + 1, .3)); if (pc > 0) { ctx.save(); enter(ctx, pc, 0, 30); card(ctx, 120, 330, 840, 260, { fill: '#fff' }); text(ctx, '6 × 250 mL', W / 2, 410, { s: 70, w: 800, c: OUT, shadow: false }); text(ctx, '≈ 1,5 litro de leite de vaca/dia', W / 2, 510, { s: 44, w: 700, c: '#e5484d', shadow: false }); ctx.restore(); }
  } },

  { id: 'exame', at: tD2 - .7, tr: 'fade', draw(ctx, t) {
    const K = [[tD2 - .7, 1.05, 540, 1000], [tD2 + .8, 1.4, 520, 1040], [SE('d2') + 1, 1.45, 520, 1040]]; ctx.save(); camera(ctx, t, K); room(ctx, t, { top: '#e9f3f7', bot: '#dbe9ef' });
    windowFrame(ctx, 660, 300, 300, 330, ['#9fd8ff', '#d9f2ff'], t, { frame: '#fff' });
    // maca
    ctx.fillStyle = '#7f97ad'; ctx.fillRect(250, 1240, 20, 270); ctx.fillRect(760, 1240, 20, 270); ctx.fillStyle = '#bfe6ff'; rr(ctx, 210, 1190, 610, 60, 18); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(300, 1186, 420, 14);
    fig(ctx, 'mae', 120, 1650, .82, { t, seed: 2, face: { look: [1, 0], worry: .8 }, pose: 'belly' });
    // pernas do Pedro penduradas
    for (const k of [-1, 1]) { limb(ctx, 430 + k * 16, 1190, 440 + k * 18, 1290, 26, '#3f7fd6'); ctx.beginPath(); ctx.ellipse(446 + k * 20, 1300, 22, 12, 0, 0, 7); ctx.fillStyle = '#e33'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); }
    fig(ctx, 'pedro', 430, 1190 + 360 * .434, .62, { t, sit: true, seed: 5, face: { look: [1, -.2], lid: .3, mouth: 'flat' }, pose: { L: [.25, .1], R: [.25, .1] } });
    fig(ctx, 'dra', 740, 1640, .85, { t, seed: 1, flip: true, side: -1, over: steth, talk: talk('dra', t), face: { look: [1, .1], brow: .2, mouth: 'flat' }, pose: t > tD2 - .2 && t < ws('d2', 'figado') ? { L: [.13, .1], R: [1.15, -.45] } : t < ws('d2', 'ganglios') + .4 ? { L: [.13, .1], R: [.55, -.6] } : 'idle' });
    ctx.restore();
    // lupa: conjuntiva pálida
    const pe = ap(t, ws('d2', 'mucosas') - .3, .5) * (1 - ap(t, ws('d2', 'figado') - .1, .3)); if (pe > 0) { ctx.save(); pop(ctx, pe, 540, 560); ctx.beginPath(); ctx.arc(540, 560, 250, 0, 7); ctx.fillStyle = '#f1e2d4'; ctx.fill(); ctx.save(); ctx.clip();
      ctx.beginPath(); ctx.ellipse(540, 520, 190, 95, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(540, 520, 70, 0, 7); ctx.fillStyle = '#6b4a2b'; ctx.fill(); ctx.beginPath(); ctx.arc(540, 520, 32, 0, 7); ctx.fillStyle = '#111'; ctx.fill(); ctx.beginPath(); ctx.arc(560, 500, 12, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(540, 640, 180, 56, 0, 0, Math.PI); ctx.fillStyle = '#f4dcd6'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.ellipse(540, 760, 80, 60, 0, 0, 7); ctx.fillStyle = '#d9a27c'; ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.arc(540, 560, 250, 0, 7); ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); chip(ctx, 'Mucosa descorada', 540, 860, '#ff9f8a', ap(t, ws('d2', 'descoradas') - .1), { s: 42 }); }
    chip(ctx, 'Fígado e baço normais', W / 2, 420, '#bff3c8', ap(t, ws('d2', 'figado') - .05) * (1 - ap(t, SE('d2') + .6, .3)), { s: 40 });
    chip(ctx, 'Sem gânglios', W / 2, 530, '#bff3c8', ap(t, ws('d2', 'ganglios') - .05) * (1 - ap(t, SE('d2') + .6, .3)), { s: 40 });
    chip(ctx, 'Pedir exames', W / 2, 640, '#ffd23f', ap(t, ws('d2', 'exames') - .1) * (1 - ap(t, SE('d2') + .6, .3)), { s: 40 }); } },

  { id: 'dias', at: tD3 - 2.0, tr: 'fade', draw(ctx, t) { cut(ctx, null, null, t, tD3 - 2.0); calendar(ctx, W / 2, 860, 1.1, 'DIA', '4', ap(t, tD3 - 1.9, .4), { flip: eio(lin(t, tD3 - 1.4, tD3 - 1.0)), from: '1' }); text(ctx, 'DIAS DEPOIS · RESULTADOS', W / 2, 1150, { s: 52, w: 800, c: '#fff', ls: 8, alpha: ap(t, tD3 - 1.3) }); } },

  { id: 'lab', at: tD3 - .35, tr: 'fade', draw(ctx, t) {
    const fr = ap(t, tFreeze0, .4) * (1 - ap(t, tFreeze1, .3));
    ctx.save(); camera(ctx, t, [[tD3 - .35, 1.6, 760, 980], [SE('d3'), 1.75, 770, 990]]); consult(ctx, fr > 0 && t > tFreeze0 ? tFreeze0 : t, { dra: { look: [.3, .8], brow: .4, mouth: 'flat' }, dpose: { L: [.6, -1.5], R: [.6, -1.5] }, ditem: (c, x, y) => paper(c, x + 30, y - 90, -.1, 1.3), mae: { look: [1, 0], worry: 1 } }); ctx.restore();
    const pl = ap(t, tD3 - .1, .5); if (pl > 0) { ctx.save(); enter(ctx, pl, 0, 40); card(ctx, 110, 300, 860, 560); text(ctx, 'HEMOGRAMA · FERRO', W / 2, 370, { s: 34, w: 800, c: '#6e6e7a', ls: 4, shadow: false });
      [['Hemoglobina', '9 g/dL', 'hemoglobina'], ['VCM', '64 fL', 'vcm'], ['Ferritina', '6 ng/mL', 'ferritina']].forEach((r, i) => { const q = ap(t, ws('d3', r[2]) - .1, .4); if (q <= 0) return; const y = 480 + i * 130; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 40, 0); ctx.fillStyle = '#ffe3dd'; rr(ctx, 150, y - 52, 780, 104, 20); ctx.fill(); text(ctx, r[0], 190, y, { s: 50, w: 800, c: OUT, a: 'left', shadow: false }); text(ctx, r[1] + '  ▼', 890, y, { s: 54, w: 800, c: '#e5484d', a: 'right', shadow: false }); ctx.restore(); });
      ctx.restore(); }
    if (fr > 0) { ctx.save(); ctx.globalAlpha = fr; ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#888'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(8,14,26,.55)'; ctx.fillRect(0, 0, W, H);
      chip(ctx, '⏸  PAUSE', W / 2, 1000, '#ffd23f', fr, { s: 44 }); text(ctx, 'Qual é o diagnóstico?', W / 2, 1120, { s: 72, w: 800, c: '#fff' });
      const rem = Math.max(0, tFreeze1 - t), n = Math.ceil(rem); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem / (tFreeze1 - tFreeze0)); ctx.lineWidth = 14; ctx.strokeStyle = '#ff6b5e'; ctx.stroke(); text(ctx, String(Math.max(1, n)), W / 2, 1306, { s: 90, w: 800, c: OUT, shadow: false }); ctx.restore(); } } },

  { id: 'quadro', at: tI2 - .25, tr: 'fade', draw(ctx, t) {
    const K = [[tI2 - .25, 1.55, 330, 1000], [SE('i2') - .2, 1.55, 330, 1000], [S('d4') + .3, 1.0, 540, 960], [SE('d4') + 1, 1.0, 540, 960]]; ctx.save(); camera(ctx, t, K); room(ctx, t, { top: '#e7eef6', bot: '#d9e3ee' });
    // quadro branco
    ctx.fillStyle = '#c9d2dc'; rr(ctx, 60, 250, 960, 760, 18); ctx.fill(); ctx.fillStyle = '#fbfdff'; rr(ctx, 80, 270, 920, 720, 12); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; rr(ctx, 60, 250, 960, 760, 18); ctx.stroke();
    hand(ctx, 'Índice de Mentzer', 130, 360, { s: 64, p: lin(t, ws('d4', 'mentzer') - .3, ws('d4', 'mentzer') + .5), c: '#1d3a8a' });
    hand(ctx, 'VCM ÷ hemácias (milhões)', 130, 470, { s: 50, p: lin(t, ws('d4', 'dividido') - .4, ws('d4', 'hemacias') + .2), c: '#333' });
    hand(ctx, '64 ÷ 4,0 = 16', 130, 600, { s: 84, p: lin(t, ws('d4', '64') - .2, ws('d4', '16') + .2), c: '#c62828' });
    hand(ctx, '> 13 → falta de ferro ✓', 130, 740, { s: 58, p: lin(t, ws('d4', 'acima') - .2, ws('d4', 'ferro') + .1), c: '#1b7a43' });
    hand(ctx, '< 13 → pensar em talassemia', 130, 850, { s: 46, p: lin(t, ws('d4', 'ferro') + .1, ws('d4', 'ferro') + 1.2), c: '#888' });
    const ci = ap(t, ws('d4', '16') + .2, .6); if (ci > 0) { ctx.save(); ctx.strokeStyle = '#c62828'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(590, 600, 110, 70, -.1, 0, Math.PI * 2 * eo(ci)); ctx.stroke(); ctx.restore(); }
    fig(ctx, 'lucas', 300, 1650, .9, { t, seed: 3, talk: talk('lucas', t), over: steth, face: t < SE('i2') + .3 ? { look: [.6, -.8], brow: .8 } : { look: [1, -.3], brow: .5, mouth: 'smile' }, pose: t < SE('i2') + .2 ? { L: [.13, .1], R: [2.2, -2.4] } : 'idle' });
    fig(ctx, 'dra', 830, 1650, .9, { t, seed: 1, flip: true, side: -1, talk: talk('dra', t), over: steth, face: { look: t < S('d4') + .5 ? [1, 0] : [-.6, -.8], brow: .3, mouth: 'smile' }, pose: t > S('d4') + .4 ? { L: [.13, .1], R: [2.35, -.5] } : 'idle' });
    ctx.restore();
    bubble(ctx, 'talassemia?', 470, 560, ap(t, ws('i2', 'talassemia') - .2) * (1 - ap(t, S('d4') + .2, .3)), { think: true, s: 58 });
    chip(ctx, 'Microcítica', 360, 420, '#bfe0ff', ap(t, ws('i2', 'microcitica')) * (1 - ap(t, S('d4') + .2, .3)), { s: 40, rot: -4 }); } },

  { id: 'conversa', at: tM3 - .5, tr: 'fade', draw(ctx, t) {
    const K = [[tM3 - .5, 1.45, 330, 990], [SE('m3') + .1, 1.45, 330, 990], [S('d5') + .2, 1.18, 560, 1130], [SE('d7') + 1, 1.22, 560, 1140]];
    const relief = ws('d5', 'tratamento');
    ctx.save(); camera(ctx, t, K); consult(ctx, t, { mae: t < relief ? { look: [1, 0], worry: 1, brow: .4, sweat: true } : { look: [1, 0], mouth: 'smile', brow: .2 }, dra: { look: [1, 0], brow: .2, mouth: 'smile' }, dpose: t > S('d6') && t < SE('d6') ? { L: [.13, .1], R: [.8, -1.3] } : 'idle', ditem: t > S('d6') && t < SE('d6') ? (c, x, y) => { c.save(); c.lineWidth = 10; c.strokeStyle = '#1d3a8a'; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 40, y - 60); c.stroke(); c.restore(); } : null }); ctx.restore();
    // carimbo do diagnóstico
    const ps = ap(t, ws('d5', 'anemia') - .1, .45) * (1 - ap(t, ws('d5', 'leite') - .2, .35)); if (ps > 0) { ctx.save(); ctx.translate(W / 2, 560); ctx.rotate(-.07); const s = mix(1.7, 1, eob(ps)); ctx.scale(s, s); ctx.globalAlpha *= cl(ps * 3); card(ctx, -420, -150, 840, 300, { fill: '#fff' }); ctx.lineWidth = 7; ctx.strokeStyle = '#e5484d'; rr(ctx, -395, -125, 790, 250, 16); ctx.stroke(); text(ctx, 'ANEMIA', 0, -40, { s: 110, w: 800, c: '#e5484d', shadow: false }); text(ctx, 'FERROPRIVA', 0, 70, { s: 110, w: 800, c: '#e5484d', shadow: false, max: 740 }); ctx.restore(); }
    // por que: 3 motivos
    const why = [['pouco', 'Pouco ferro', '#ffd23f'], ['atrapalha', 'Atrapalha a absorção', '#ff9f8a'], ['fome', 'Tira a fome de comida', '#bfe0ff']];
    const wo = 1 - ap(t, S('d6') - .2, .3); ov(ctx, ap(t, ws('d5', 'leite') - .1) * wo, () => { card(ctx, 110, 300, 860, 640, { fill: '#fffaf0' }); bottle(ctx, 210, 430, -.15, 1.1); text(ctx, 'Leite de vaca em excesso', 590, 430, { s: 44, w: 800, c: OUT, shadow: false, max: 600 });
      why.forEach((w, i) => { const q = ap(t, ws('d5', w[0]) - .15, .4); if (q <= 0) return; const y = 600 + i * 120; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 50, 0); ctx.fillStyle = w[2]; rr(ctx, 160, y - 46, 760, 92, 46); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, (i + 1) + '. ' + w[1], 200, y + 2, { s: 44, w: 800, c: OUT, a: 'left', shadow: false }); ctx.restore(); }); });
    // receita
    const pr = ap(t, S('d6') - .1) * (1 - ap(t, S('d7') - .1, .3)); ov(ctx, pr, () => { ctx.save(); ctx.translate(W / 2, 640); ctx.rotate(-.025); card(ctx, -420, -340, 840, 680, { fill: '#fffef8', r: 12 }); ctx.strokeStyle = 'rgba(80,120,200,.25)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-380, -200 + i * 62); ctx.lineTo(380, -200 + i * 62); ctx.stroke(); } text(ctx, 'RECEITUÁRIO', 0, -270, { s: 40, w: 800, c: '#5fa89c', ls: 6, shadow: false }); ctx.restore();
      hand(ctx, '1) Ferro em gotas', 150, 470, { s: 56, p: lin(t, ws('d6', 'ferro') - .1, ws('d6', 'gotas') + .3) }); hand(ctx, '    longe do leite', 150, 540, { s: 50, p: lin(t, ws('d6', 'longe') - .1, ws('d6', 'leite') + .4), c: '#c62828' });
      hand(ctx, '2) Leite: máx. 500 mL/dia', 150, 650, { s: 52, p: lin(t, ws('d6', 'maximo') - .2, ws('d6', 'dia') + .2) });
      hand(ctx, '3) Feijão, carne,', 150, 760, { s: 54, p: lin(t, ws('d6', 'feijao') - .3, ws('d6', 'carne') + .3) }); hand(ctx, '    folha verde-escura', 150, 830, { s: 54, p: lin(t, ws('d6', 'folha') - .1, ws('d6', 'verde-escura') + .4) }); });
    chip(ctx, 'Fezes escuras = esperado', W / 2, 470, '#e6f8c4', ap(t, ws('d7', 'fezes') - .1) * (1 - ap(t, SE('d7') + .7, .3)), { s: 42 });
    calendar(ctx, W / 2, 760, .8, 'RETORNO', '30', ap(t, ws('d7', 'volta') - .1, .4) * (1 - ap(t, SE('d7') + .7, .3))); } },

  { id: 'mes', at: SE('d7') + .7, tr: 'fade', draw(ctx, t) { cut(ctx, '1 MÊS', 'DEPOIS', t, SE('d7') + .7); } },

  { id: 'cozinha', at: tP2 - 1.3, tr: 'fade', draw(ctx, t) {
    const K = [[tP2 - 1.3, 1.25, 540, 1080], [tP2 + .4, 1.55, 500, 1020], [tFinal, 1.3, 540, 1060], [TOTAL, 1.25, 540, 1070]]; ctx.save(); camera(ctx, t, K);
    wall(ctx, '#fff0d6', '#fde2b8', 1500, '#e9c08f', '#c99a64'); ctx.fillStyle = '#fff'; for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) { ctx.strokeStyle = 'rgba(200,160,110,.35)'; ctx.lineWidth = 3; ctx.strokeRect(-100 + i * 110, 1060 + j * 110, 110, 110); }
    windowFrame(ctx, 600, 330, 360, 380, ['#ffd59a', '#fff1d6'], t, { frame: '#fff', sun: true }); rays(ctx, 780, 520, t, 'rgba(255,220,150,A)', .14, 7, 1400);
    // cadeirão
    ctx.fillStyle = '#ff8a3d'; ctx.fillRect(390, 1250, 22, 280); ctx.fillRect(570, 1250, 22, 280); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(390, 1250, 22, 280); ctx.strokeRect(570, 1250, 22, 280); rr(ctx, 360, 980, 260, 290, 30); ctx.fillStyle = '#ffb27a'; ctx.fill(); ctx.stroke();
    const ys = t > tP2 - .2 && t < SE('p2') + .3 ? Math.sin((t - tP2) * 14) * 6 : 0;
    fig(ctx, 'pedroR', 490, 1250 + 360 * .5 + ys, .72, { t, sit: true, seed: 5, talk: talk('pedro', t), face: { look: [.6, -.2], mouth: 'grin', brow: .6 }, pose: { L: [.4, -1.3], R: [2.1, -1.1] }, item: (c, x, y) => spoon(c, x, y - 10, .35 + Math.sin(t * 5) * .12, 1.2) });
    rr(ctx, 330, 1240, 330, 46, 16); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(430, 1236, 70, 26, 0, 0, Math.PI); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5b2f1c'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(390 + i * 10, 1240 + (i % 2) * 6, 9, 6, .3, 0, 7); ctx.fill(); }
    fig(ctx, 'mae', 800, 1640, .78, { t, seed: 2, flip: true, side: -1, face: { look: [1, .3], mouth: t > tP2 + .3 ? 'grin' : 'smile', brow: .3 }, pose: 'cheer' });
    hearts(ctx, 500, 900, t, 5, ap(t, tP2 + .2, .5)); ctx.restore();
    chip(ctx, 'Corado e comendo bem', W / 2, 420, '#bff3c8', ap(t, tP2 + .5) * (1 - ap(t, tFinal - .2, .3)), { s: 42 });
    // fechamento: resumo do caso
    const pf = ap(t, tFinal, .6); if (pf > 0) { ctx.save(); ctx.fillStyle = `rgba(8,14,26,${.78 * eo(pf)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ov(ctx, pf, () => { card(ctx, 90, 380, 900, 960, { fill: '#fffaf0' }); text(ctx, 'RESUMO DO CASO', W / 2, 470, { s: 40, w: 800, c: '#5fa89c', ls: 6, shadow: false }); text(ctx, 'Anemia ferropriva', W / 2, 560, { s: 72, w: 800, c: '#e5484d', shadow: false });
      ['Criança pequena + muito leite de vaca', 'Palidez, VCM ↓ e ferritina ↓', 'Mentzer > 13: falta de ferro', 'Ferro VO longe do leite', 'Leite ≤ 500 mL/dia + comida de verdade'].forEach((s, i) => { const q = ap(t, tFinal + .4 + i * .3, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = '#5fa89c'; ctx.beginPath(); ctx.arc(170, 690 + i * 120, 16, 0, 7); ctx.fill(); text(ctx, s, 210, 692 + i * 120, { s: 40, w: 700, c: OUT, a: 'left', shadow: false, max: 740 }); ctx.restore(); });
      text(ctx, 'Siga @marceloeduardo.med', W / 2, 1290, { s: 44, w: 800, c: OUT, shadow: false, alpha: ap(t, tFinal + 2.1) }); }); } } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas por personagem
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { mae: { on: '#ffd38a', lab: 'MÃE', col: '#e0a458' }, dra: { on: '#9ff0dd', lab: 'DRA. HELENA · PEDIATRA', col: '#5fa89c' }, lucas: { on: '#b4ccff', lab: 'LUCAS · INTERNO', col: '#4a6fa5' }, pedro: { on: '#ffe066', lab: 'PEDRO · 1 ANO E MEIO', col: '#7cc6f0' } };
function captions(ctx, t) { if (t > tFinal - .1) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = STY[g[0].who]; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, tFinal, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = '#5fa89c'; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t > 2.6 && t < tFinal) text(ctx, 'DRAMATIZAÇÃO · CASO CLÍNICO', 40, 200, { s: 24, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 4, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, 2.6, .5) * .9 }); }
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
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), door: 1.7, steps: [.3, 2.2], bottles: ws('m2', 'seis'), shake: [S('p1'), SE('p1')], calc: ws('i1', 'litro'), magnify: ws('d2', 'mucosas') - .3, chips: [ws('d2', 'descoradas'), ws('d2', 'figado'), ws('d2', 'ganglios'), ws('d2', 'exames')],
  calflip: tD3 - 1.4, lab: [ws('d3', 'hemoglobina'), ws('d3', 'vcm'), ws('d3', 'ferritina')], freeze: [tFreeze0, tFreeze1], think: ws('i2', 'talassemia'), marker: [[ws('d4', 'mentzer') - .3, ws('d4', 'mentzer') + .5], [ws('d4', 'dividido') - .4, ws('d4', 'hemacias') + .2], [ws('d4', '64') - .2, ws('d4', '16') + .2], [ws('d4', 'acima') - .2, ws('d4', 'ferro') + .1]],
  stamp: ws('d5', 'anemia') + .25, why: [ws('d5', 'pouco'), ws('d5', 'atrapalha'), ws('d5', 'fome')], write: [[ws('d6', 'ferro'), ws('d6', 'leite') + .4], [ws('d6', 'maximo') - .2, ws('d6', 'dia') + .2], [ws('d6', 'feijao') - .3, ws('d6', 'verde-escura') + .4]], cal2: ws('d7', 'volta'), happy: tP2 - 1.3, final: tFinal, relief: ws('d5', 'tratamento') };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;

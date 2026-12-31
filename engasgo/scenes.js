
// ══════════ elenco ══════════
Object.assign(PAL, {
  roberto: { skin: '#e2a982', hair: '#2b1a10', shirt: '#3f6fb5', pants: '#2b3245', shoe: '#1b1b1f', beard: true, style: 'short' },
  robertoC: { skin: '#c98f9a', hair: '#2b1a10', shirt: '#3f6fb5', pants: '#2b3245', shoe: '#1b1b1f', beard: true, style: 'short', blush: .5 },
  ana: { skin: '#c68863', hair: '#24140c', shirt: '#d9667a', pants: '#3a3550', shoe: '#222', style: 'long', lash: true },
});
POSE.neck = { L: [2.6, -3.61], R: [2.6, -3.61] };
const CHOKE = { wide: true, brow: .9, worry: 1, mouth: 'o', sweat: true, look: [0, -.4] };
const tC = 1.7;                         // momento do engasgo
const tR = S('r1') + .12;              // objeto sai
const rob = t => (t > tC && t < tR + .6 ? 'robertoC' : 'roberto');

// ══════════ cenário: sala de jantar à noite ══════════
function dining(ctx, t, o = {}) { wall(ctx, '#3b3550', '#4a4262', 1500, '#7a5a40', '#5a402c');
  windowFrame(ctx, 90, 330, 300, 380, ['#0f1a33', '#24365e'], t, { moon: true, city: '#111a2c', frame: '#e8e0d0' });
  ctx.fillStyle = '#c8a96a'; rr(ctx, 690, 380, 230, 170, 8); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#6aa3c9'; ctx.fillRect(705, 395, 200, 140); ctx.fillStyle = '#e9d58a'; ctx.beginPath(); ctx.arc(860, 430, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#3f6e4a'; ctx.beginPath(); ctx.moveTo(705, 535); ctx.lineTo(790, 450); ctx.lineTo(905, 535); ctx.fill();
  // luminária pendente
  ctx.strokeStyle = '#222'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540, 0); ctx.lineTo(540, 600); ctx.stroke(); ctx.fillStyle = '#2b2b33'; ctx.beginPath(); ctx.moveTo(470, 660); ctx.lineTo(610, 660); ctx.lineTo(570, 600); ctx.lineTo(510, 600); ctx.closePath(); ctx.fill();
  glow(ctx, 540, 760, 520, 'rgba(255,200,120,A)', .32); if (o.table !== false) table(ctx, t, o); }
function table(ctx, t, o = {}) { ctx.fillStyle = '#8a5a3a'; rr(ctx, 30, 1200, 1020, 44, 12); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#6e4630'; ctx.fillRect(80, 1244, 40, 400); ctx.fillRect(960, 1244, 40, 400); ctx.fillStyle = '#efe6d6'; ctx.fillRect(60, 1244, 960, 120); ctx.strokeRect(60, 1244, 960, 120);
  for (const [x, f] of [[320, o.plateL ?? 1], [760, 1]]) { ctx.beginPath(); ctx.ellipse(x, 1196, 120, 26, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#7a3d22'; for (let i = 0; i < 3 * f; i++) { ctx.beginPath(); ctx.ellipse(x - 40 + i * 34, 1188, 22, 11, .2, 0, 7); ctx.fill(); } ctx.fillStyle = '#f5f0e0'; ctx.beginPath(); ctx.ellipse(x + 50, 1186, 26, 10, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(200,230,255,.6)'; rr(ctx, 520, 1100, 46, 96, 8); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); }
function meat(ctx, x, y, r = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 26, 17, 0, 0, 7); ctx.fillStyle = '#7a3d22'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = 'rgba(255,200,170,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(10, 3); ctx.stroke(); ctx.restore(); }
function burst(ctx, x, y, p, col = '#fff') { if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r1 = 30 + p * 40, r2 = 60 + p * 70; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); ctx.stroke(); } ctx.restore(); }
function counter(ctx, T, t, x, y, col) { let n = 0, last = -9; T.forEach((a, i) => { if (t >= a) { n = i + 1; last = a; } }); if (!n) return; const p = lin(t, last, last + .3); ctx.save(); ctx.translate(x, y); const s = mix(1.5, 1, eob(p)); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, String(n), 0, 6, { s: 96, w: 800, c: OUT, shadow: false }); text(ctx, 'de 5', 0, 112, { s: 34, w: 800, c: '#fff' }); ctx.restore(); }
// Dra. Helena em "picture-in-picture"
function pip(ctx, t) { const sp = window.SEGS.filter(s => s.who === 'dra'); let a = 0; for (const s of sp) a = Math.max(a, ap(t, s.start + OFF - .3, .3) * (1 - ap(t, s.end + OFF + .4, .3))); if (a <= 0 || t > S('h6') - .2) return;
  ctx.save(); ctx.globalAlpha = a; const x = 150, y = 400, r = 96; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, 7); ctx.fillStyle = '#5fa89c'; ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.fillStyle = '#e3f1ee'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  fig(ctx, 'dra', x, y + 300, .42, { t, seed: 1, talk: talk('dra', t), over: steth, face: { look: [.3, 0], brow: .3, mouth: 'smile' } }); ctx.restore(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, 7); ctx.stroke();
  ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(x + 70, y - 70, 14, 0, 7); ctx.fill(); ctx.globalAlpha = a * (.5 + .5 * Math.sin(t * 6)); ctx.strokeStyle = '#e5484d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + 70, y - 70, 22, 0, 7); ctx.stroke(); ctx.restore(); }
function backIcon(ctx, x, y, t, tS) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#3f6fb5'; ctx.beginPath(); ctx.moveTo(-130, -80); ctx.quadraticCurveTo(0, -120, 130, -80); ctx.lineTo(100, 160); ctx.lineTo(-100, 160); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(0, -150, 52, 0, 7); ctx.fillStyle = '#e2a982'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2b1a10'; ctx.beginPath(); ctx.arc(0, -165, 50, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 5; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 25, -60); ctx.lineTo(k * 80, -50); ctx.lineTo(k * 45, 40); ctx.closePath(); ctx.stroke(); }
  const pul = .5 + .5 * Math.sin(t * 9); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -10, 30 + pul * 8, 0, 7); ctx.stroke(); text(ctx, 'X', 0, -6, { s: 40, w: 800, c: '#ffd23f', shadow: false }); ctx.restore(); }
function bellyIcon(ctx, x, y, t, k) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#e2a982'; ctx.beginPath(); ctx.moveTo(-120, -140); ctx.quadraticCurveTo(0, -170, 120, -140); ctx.lineTo(100, 150); ctx.lineTo(-100, 150); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.strokeStyle = 'rgba(80,40,20,.45)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(0, -40); ctx.stroke(); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(s * 60, -20, s * 100, -60); ctx.stroke(); }
  ctx.fillStyle = 'rgba(80,40,20,.6)'; ctx.beginPath(); ctx.ellipse(0, 80, 8, 10, 0, 0, 7); ctx.fill(); text(ctx, 'umbigo', 60, 82, { s: 24, w: 700, c: '#5a3520', a: 'left', shadow: false }); text(ctx, 'esterno', 14, -110, { s: 24, w: 700, c: '#5a3520', a: 'left', shadow: false });
  const dy = -12 * k; ctx.beginPath(); ctx.arc(0, 25 + dy, 32, 0, 7); ctx.fillStyle = '#d9667a'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'punho', 0, 27 + dy, { s: 20, w: 800, c: '#fff', shadow: false });
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, 70); ctx.quadraticCurveTo(-80, 0, -40, -40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-58, -46); ctx.lineTo(-40, -40); ctx.lineTo(-44, -60); ctx.stroke(); ctx.restore(); }
function panel(ctx, p, x, y, w, h, col, title, sub, o = {}) { ov(ctx, p, () => { card(ctx, x, y, w, h, { fill: col }); text(ctx, title, x + w / 2, y + (sub ? h * .36 : h / 2), { s: o.s || 54, w: 800, c: o.c || OUT, shadow: false, max: w - 60 }); if (sub) text(ctx, sub, x + w / 2, y + h * .7, { s: o.s2 || 40, w: 700, c: o.c || OUT, shadow: false, max: w - 60 }); }); }

// ══════════ cenas ══════════
const tS0 = ws('h2', 'tapas') - .05, SL = [0, 1, 2, 3, 4].map(i => tS0 + .2 + i * .55);
const tH0 = ws('h3', 'cinco'), TH = [0, 1, 2, 3, 4].map(i => tH0 + .15 + i * .6);
const pulse = (t, T, d = .28) => T.reduce((m, a) => Math.max(m, t >= a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0), 0);
const SC = [
  { id: 'jantar', at: 0, draw(ctx, t) {
    const K = [[0, 1.0, 540, 960], [tC, 1.08, 520, 980], [tC + .25, 1.45, 360, 980], [S('a1') - .3, 1.45, 360, 980], [S('a1') + .3, 1.25, 600, 1000], [S('h1'), 1.3, 560, 1000]];
    const shake = t > tC && t < tC + .6 ? 6 : 0; ctx.save(); camera(ctx, t, K, shake); dining(ctx, t, { table: false });
    const ch = t > tC; const jerk = ch ? Math.sin(t * 22) * .03 : 0;
    fig(ctx, rob(t), 330, 1440, .8, { t, sit: true, seed: 3, rot: jerk, face: ch ? CHOKE : { look: [1, 0], mouth: 'grin', brow: .3 }, pose: ch ? 'neck' : { L: [.13, .1], R: [.8, -1.2] }, item: ch ? null : (c, x, y) => { c.save(); c.strokeStyle = '#bbb'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30, y - 70); c.stroke(); c.restore(); } });
    const up = eo(lin(t, tC + .5, tC + 1.1)); fig(ctx, 'ana', 760, 1440 - up * 120, .8, { t, sit: up < .5, seed: 2, flip: true, side: -1, talk: talk('ana', t), face: t < tC + .3 ? { look: [1, 0], mouth: 'grin', brow: .2 } : { look: [1, .1], wide: true, worry: 1, brow: .6 }, pose: t < tC + .4 ? 'idle' : 'reach' });
    table(ctx, t); ctx.restore();
    chip(ctx, 'Sexta · 20h41', W / 2, 300, '#ffd23f', ap(t, .3) * (1 - ap(t, tC, .2)), { s: 36 });
    const hp = ap(t, tC + .1, .3); if (hp > 0) { ctx.save(); ctx.globalAlpha = hp * (.25 + .2 * Math.sin(t * 7)); const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .8); g.addColorStop(0, 'rgba(200,0,0,0)'); g.addColorStop(1, 'rgba(200,0,0,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    title(ctx, 'ENGASGO', W / 2, 520, 130, '#fff', ap(t, tC + .9, .4) * (1 - ap(t, S('a1') + .2, .3)), { glow: 'rgba(229,72,77,.9)', blur: 30 }); } },

  { id: 'sinais', at: S('h1') - .35, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('h1') - .35, 1.3, 560, 1000], [SE('h1'), 1.4, 420, 1000]]); dining(ctx, t, { table: false });
    fig(ctx, 'robertoC', 330, 1440, .8, { t, sit: true, seed: 3, rot: Math.sin(t * 22) * .03, face: CHOKE, pose: 'neck' }); fig(ctx, 'ana', 760, 1320, .8, { t, seed: 2, flip: true, side: -1, face: { look: [1, .1], wide: true, worry: 1, brow: .6 }, pose: 'reach' }); table(ctx, t); ctx.restore();
    ctx.fillStyle = 'rgba(8,14,26,.55)'; ctx.fillRect(0, 0, W, H);
    const p1 = ap(t, ws('h1', 'tosse') - .15), p2 = ap(t, ws('h1', 'mao') - .15);
    panel(ctx, p1 * (1 - .45 * p2), 300, 300, 700, 230, '#bff3c8', 'Tosse ou fala?', '✓ Deixe tossir. Observe.', { s: 52 });
    panel(ctx, p2, 120, 600, 840, 330, '#ffd0cc', 'Mão no pescoço', 'Sem voz · sem tosse', { s: 60, s2: 46 });
    const pg = ap(t, ws('h1', 'grave') - .1, .4); if (pg > 0) { ctx.save(); ctx.translate(780, 900); ctx.rotate(-.12); const s = mix(1.8, 1, eob(pg)); ctx.scale(s, s); ctx.globalAlpha = cl(pg * 3); rr(ctx, -150, -55, 300, 110, 16); ctx.fillStyle = '#e5484d'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'GRAVE', 0, 4, { s: 70, w: 800, c: '#fff', shadow: false }); ctx.restore(); }
    const pp = ap(t, ws('h1', '192!') - .2); ov(ctx, pp, () => { ctx.save(); ctx.translate(W / 2, 1220); ctx.rotate(Math.sin(t * 30) * .03 * (1 - lin(t, ws('h1', '192!'), ws('h1', '192!') + 1))); rr(ctx, -130, -200, 260, 400, 36); ctx.fillStyle = '#1b2233'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); rr(ctx, -110, -170, 220, 320, 20); ctx.fillStyle = '#e5484d'; ctx.fill();
      text(ctx, '192', 0, -70, { s: 88, w: 800, c: '#fff', shadow: false }); text(ctx, 'SAMU', 0, 10, { s: 40, w: 800, c: '#fff', ls: 6, shadow: false }); ctx.beginPath(); ctx.arc(0, 95, 34, 0, 7); ctx.fillStyle = '#4ade80'; ctx.fill(); ctx.restore(); }); } },

  { id: 'tapas', at: S('h2') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('h2') - .4, 1.0, 540, 1100], [tS0, 1.15, 480, 1150], [S('h3') - .3, 1.2, 470, 1160]]); dining(ctx, t, { table: false });
    const lean = -mix(0, .38, eo(lin(t, ws('h2', 'incline') - .1, ws('h2', 'frente') + .2))), hit = pulse(t, SL, .25);
    fig(ctx, 'ana', 650, 1680, .85, { t, seed: 2, flip: true, side: -1, talk: 0, face: { look: [1, .3], brow: .6, worry: .5, mouth: 'flat' }, pose: t > tS0 - .3 ? { L: [.13, .1], R: [mix(1.25, 1.6, hit), -.15] } : 'idle', item: (c, x, y) => { SL.forEach(a => burst(c, x - 20, y, lin(t, a + .1, a + .5), '#ffd23f')); } });
    fig(ctx, 'robertoC', 480, 1680, .85, { t, seed: 3, lean: lean + hit * -.05, face: CHOKE, pose: 'neck' }); ctx.restore();
    ov(ctx, ap(t, ws('h2', 'tapas') - .3), () => { card(ctx, 600, 260, 420, 470, { fill: '#fffaf0' }); backIcon(ctx, 810, 470, t); text(ctx, 'Entre as escápulas', 810, 685, { s: 30, w: 800, c: OUT, shadow: false }); });
    counter(ctx, SL, t, 880, 900, '#ffd23f'); text(ctx, '5 TAPAS', 880, 790, { s: 44, w: 800, c: '#fff', alpha: ap(t, SL[0]) }); } },

  { id: 'heimlich', at: S('h3') - .35, tr: 'fade', draw(ctx, t) {
    const alt = t > S('h4') - .2; const TT = alt ? [...TH, ...[0, 1, 2, 3, 4].map(i => S('h4') + 1.3 + i * .55)] : TH; const k = pulse(t, TT, .3);
    ctx.save(); camera(ctx, t, [[S('h3') - .35, 1.05, 540, 1150], [ws('h3', 'punho'), 1.35, 540, 1250], [tH0, 1.2, 540, 1200], [S('h4'), 1.05, 540, 1150]]); dining(ctx, t, { table: false });
    fig(ctx, 'ana', 650, 1640, .95, { t, seed: 2, face: { look: [-.6, .5], brow: .6, mouth: 'flat' }, pose: { L: [.15, .1], R: [.15, .1] } });
    fig(ctx, 'robertoC', 540, 1740 - k * 18, .9, { t, seed: 3, lean: k * .03, face: CHOKE, pose: 'neck' });
    const fx = 540, fy = 1740 - 425 * .9 - k * 34; for (const s of [-1, 1]) limb(ctx, 540 + s * 140, 1740 - 350 * .9, fx + s * 18, fy + 8, 42, '#d9667a');
    ctx.beginPath(); ctx.arc(fx, fy, 30, 0, 7); ctx.fillStyle = PAL.ana.skin; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); burst(ctx, fx, fy - 30, k > .9 ? .3 : 0); ctx.restore();
    ov(ctx, ap(t, ws('h3', 'punho') - .3) * (1 - ap(t, S('h4') - .3, .3)), () => { card(ctx, 600, 260, 420, 470, { fill: '#fffaf0' }); bellyIcon(ctx, 810, 500, t, k); text(ctx, 'Acima do umbigo', 810, 690, { s: 30, w: 800, c: OUT, shadow: false }); });
    if (!alt) { counter(ctx, TH, t, 230, 840, '#5ad1ff'); text(ctx, '5 COMPRESSÕES', 250, 710, { s: 40, w: 800, c: '#fff', alpha: ap(t, TH[0]) }); text(ctx, '↑ para dentro e para cima', W / 2, 1480, { s: 44, w: 800, c: '#ffd23f', alpha: ap(t, ws('h3', 'dentro') - .2) * (1 - ap(t, S('h4') - .3, .3)) }); }
    // alternância
    const pa = ap(t, S('h4') - .1); ov(ctx, pa, () => { card(ctx, 90, 280, 900, 330, { fill: '#fffaf0' }); const hl1 = t > ws('h4', 'tapas') - .2 && t < ws('h4', 'compressoes') - .1, hl2 = t > ws('h4', 'compressoes') - .1;
      for (const [x, s, on, col] of [[300, '5 TAPAS', hl1, '#ffd23f'], [780, '5 COMPRESSÕES', hl2, '#5ad1ff']]) { ctx.save(); rr(ctx, x - 190, 360, 380, 120, 60); ctx.fillStyle = on ? col : '#eee'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, s, x, 422, { s: 40, w: 800, c: OUT, shadow: false, max: 340 }); ctx.restore(); }
      ctx.save(); ctx.translate(540, 420); text(ctx, '↔', 0, 0, { s: 70, w: 800, c: OUT, shadow: false }); ctx.restore(); text(ctx, 'até o objeto sair', 540, 548, { s: 40, w: 800, c: '#e5484d', shadow: false }); }); } },

  { id: 'alivio', at: tR - .5, tr: 'flash', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[tR - .5, 1.35, 520, 1150], [tR + 1.5, 1.2, 540, 1150], [SE('r1') + 1, 1.1, 540, 1150]]); dining(ctx, t, { table: false });
    const fl = lin(t, tR, tR + 1.1); const hug = ap(t, ws('r1', 'valeu') - .6, .5);
    fig(ctx, rob(t), 470, 1700, .85, { t, seed: 3, talk: talk('roberto', t), lean: t < ws('r1', 'saiu') ? -.12 + Math.sin(t * 18) * .04 : 0, face: t < ws('r1', 'saiu') ? { look: [0, .5], lid: .5, brow: .6, mouth: 'o' } : { look: [1, 0], brow: .3, mouth: 'smile', lid: .2 }, pose: t < ws('r1', 'saiu') ? 'belly' : 'hug' });
    fig(ctx, 'ana', mix(760, 650, hug), 1700, .85, { t, seed: 2, flip: true, side: -1, face: { look: [1, 0], mouth: hug > .5 ? 'grin' : 'o', brow: .4, lid: hug > .5 ? .3 : 0 }, pose: hug > .5 ? 'hug' : 'open' });
    if (fl > 0 && fl < 1) meat(ctx, mix(470, 980, fl), 1700 - 760 * .85 - Math.sin(fl * Math.PI) * 300 + fl * 500, fl * 12, 1.4); if (fl >= 1) meat(ctx, 960, 1650, 1, 1.2);
    hearts(ctx, 560, 900, t, 6, hug); ctx.restore(); burst(ctx, 470, 1700 - 790 * .85, lin(t, tR, tR + .5), '#ffd23f');
    chip(ctx, 'Objeto expelido ✓', W / 2, 360, '#bff3c8', ap(t, tR + .4) * (1 - ap(t, SE('r1') + .8, .3)), { s: 44 }); } },

  { id: 'alertas', at: S('h5') - .4, tr: 'fade', draw(ctx, t) { ctx.fillStyle = '#121b2b'; ctx.fillRect(0, 0, W, H); dust(ctx, t, 'rgba(255,120,120,A)', 20);
    const p1 = ap(t, ws('h5', 'desmaiar') - .2), p2 = ap(t, ws('h5', 'nunca') - .2);
    ov(ctx, p1, () => { card(ctx, 90, 330, 900, 520, { fill: '#ffe9c4' }); text(ctx, 'DESMAIOU?', W / 2, 410, { s: 64, w: 800, c: '#c62828', shadow: false });
      ctx.save(); ctx.translate(W / 2, 560); ctx.fillStyle = '#3f6fb5'; rr(ctx, -200, -40, 300, 80, 40); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(150, 0, 48, 0, 7); ctx.fillStyle = '#e2a982'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2b3245'; rr(ctx, -330, -30, 140, 60, 30); ctx.fill(); ctx.stroke();
        const c = Math.abs(Math.sin(t * 6)); ctx.fillStyle = '#d9667a'; rr(ctx, -40, -110 + c * 30, 70, 70, 20); ctx.fill(); ctx.stroke(); ctx.restore();
      const steps = [['Chão', 'deite'], ['192', 'deite'], ['RCP', 'reanimacao']]; steps.forEach(([s, w], i) => chip(ctx, s, 250 + i * 290, 750, ['#ffd23f', '#ff9f8a', '#9ff0dd'][i], ap(t, ws('h5', w) - .1 + i * .25), { s: 46 })); });
    ov(ctx, p2, () => { card(ctx, 90, 930, 900, 460, { fill: '#ffd0cc' }); text(ctx, 'NUNCA', W / 2, 1010, { s: 64, w: 800, c: '#c62828', shadow: false }); text(ctx, 'dedo às cegas na boca', W / 2, 1090, { s: 50, w: 800, c: OUT, shadow: false });
      ctx.save(); ctx.translate(W / 2, 1250); ctx.fillStyle = '#e2a982'; ctx.lineWidth = 6; ctx.strokeStyle = OUT; rr(ctx, -30, -90, 60, 160, 30); ctx.fill(); ctx.stroke(); rr(ctx, -70, 20, 140, 100, 30); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#e5484d'; ctx.lineWidth = 16; ctx.lineCap = 'round'; const q = eo(ap(t, ws('h5', 'cegas') - .2, .4)); ctx.beginPath(); ctx.moveTo(-110, -110); ctx.lineTo(-110 + 220 * q, -110 + 220 * q); ctx.moveTo(110, -110); ctx.lineTo(110 - 220 * q, -110 + 220 * q); ctx.stroke(); ctx.restore(); }); } },

  { id: 'final', at: S('h6') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('h6') - .4, 1.1, 540, 1000], [TOTAL, 1.0, 540, 980]]); dining(ctx, t, { table: false });
    fig(ctx, 'roberto', 330, 1440, .8, { t, sit: true, seed: 3, face: { look: [1, 0], mouth: 'smile' }, pose: 'idle' }); fig(ctx, 'ana', 760, 1440, .8, { t, sit: true, seed: 2, flip: true, side: -1, face: { look: [1, 0], mouth: 'smile' }, pose: 'idle' }); table(ctx, t, { plateL: 0 }); ctx.restore();
    ctx.fillStyle = 'rgba(8,14,26,.72)'; ctx.fillRect(0, 0, W, H);
    ov(ctx, ap(t, S('h6') - .2, .5), () => { card(ctx, 80, 300, 920, 1120, { fill: '#fffaf0' }); text(ctx, 'ENGASGO NO ADULTO', W / 2, 390, { s: 50, w: 800, c: '#c62828', ls: 3, shadow: false });
      [['Tosse ou fala?', 'Deixe tossir', '#bff3c8'], ['Sem voz, sem tosse?', 'Ligue 192', '#ffd0cc'], ['5 tapas', 'entre as escápulas', '#ffe9a6'], ['5 compressões', 'acima do umbigo', '#cde9ff'], ['Desmaiou?', 'Chão + RCP', '#e7dcff']].forEach(([a, b, c], i) => { const q = ap(t, S('h6') + .1 + i * .22, .35); if (q <= 0) return; const y = 500 + i * 170; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 60, 0); rr(ctx, 130, y - 70, 820, 140, 26); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
        ctx.beginPath(); ctx.arc(200, y, 38, 0, 7); ctx.fillStyle = OUT; ctx.fill(); text(ctx, String(i + 1), 200, y + 3, { s: 44, w: 800, c: '#fff', shadow: false }); text(ctx, a, 270, y - 24, { s: 44, w: 800, c: OUT, a: 'left', shadow: false, max: 650 }); text(ctx, b, 270, y + 28, { s: 36, w: 600, c: '#333', a: 'left', shadow: false, max: 650 }); ctx.restore(); });
      text(ctx, 'Salve e compartilhe', W / 2, 1360, { s: 40, w: 800, c: OUT, shadow: false, alpha: ap(t, ws('h6', 'salve') + .8) }); });
    text(ctx, '@marceloeduardo.med', W / 2, 1500, { s: 46, w: 800, c: '#fff', alpha: ap(t, SE('h6') + .2) }); } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };
const tFinal = SE('h6') + .3;

// ── legendas
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…)]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { ana: { on: '#ffc2d0', lab: 'ANA', col: '#d9667a' }, dra: { on: '#9ff0dd', lab: 'DRA. HELENA · MÉDICA', col: '#5fa89c' }, roberto: { on: '#b4ccff', lab: 'ROBERTO', col: '#3f6fb5' } };
function captions(ctx, t) { if (t > tFinal) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = STY[g[0].who]; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, SE('h6'), .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); pip(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = '#e5484d'; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t < tFinal - .3) text(ctx, 'DRAMATIZAÇÃO · PRIMEIROS SOCORROS', 40, 200, { s: 22, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 3, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, .6, .5) * .9 }); }
const GR = [...Array(4)].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t) { const vg = ctx.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const top = ctx.createLinearGradient(0, 0, 0, 300); top.addColorStop(0, 'rgba(0,0,0,.4)'); top.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = top; ctx.fillRect(0, 0, W, 300);
  const bot = ctx.createLinearGradient(0, 1450, 0, H); bot.addColorStop(0, 'rgba(0,0,0,0)'); bot.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = bot; ctx.fillRect(0, 1450, W, H - 1450);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .05; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore(); }
const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .4;
function scene(ctx, i, t) { ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), sc = SC[i], lt = t - sc.at; X.clearRect(0, 0, W, H);
  if (i > 0 && sc.tr === 'fade' && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else scene(X, i, t);
  post(X, t); if (sc.tr === 'flash' && lt < .7) { X.fillStyle = `rgba(255,248,235,${1 - eo(lt / .7)})`; X.fillRect(0, 0, W, H); }
  hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .3), lin(t, TOTAL - .8, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
const TH2 = [0, 1, 2, 3, 4].map(i => S('h4') + 1.3 + i * .55);
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), choke: tC, relief: tR, slaps: SL, thrusts: [...TH, ...TH2], phone: ws('h1', '192!'), grave: ws('h1', 'grave'), cards: [ws('h1', 'tosse'), ws('h1', 'mao'), ws('h5', 'desmaiar'), ws('h5', 'nunca')], cross: ws('h5', 'cegas'), final: S('h6'), tense: [tC, tR] };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;

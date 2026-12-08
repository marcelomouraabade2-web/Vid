// Short vertical 1080×1920 — "X-Men em 1 minuto". window.grab(t) → JPEG.
import { drawChar, shade } from './chars.js';
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.35; // voz começa em OFF
export const TOTAL = 58;
window.TOTAL = TOTAL;
const C = { red: '#E3191F', red2: '#9E0E13', blue: '#2E8BFF', yel: '#FFC42E', pur: '#A35BFF', green: '#2BD46B', white: '#F5F3EE', ink: '#111' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3);
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eob = x => { x = cl(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const font = (f, s) => `${s}px ${f}`;
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function txt(ctx, s, x, y, o = {}) {
  ctx.save(); const f = o.f || 'Anton'; let sz = o.s || 80; ctx.font = font(f, sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px';
  if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz -= 2; ctx.font = font(f, sz); }
  if (o.shadow) { ctx.fillStyle = o.shadow; ctx.fillText(s, x + (o.sx ?? 8), y + (o.sy ?? 8)); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || 12; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.fill || C.white; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w;
}
// palavra → tempo
const wt = i => WORDS[i].start + OFF;
const nrm = s => s.toLowerCase().replace(/[^0-9a-zà-ú-]/g, '');
const findW = (s, after = 0) => { const k = nrm(s); for (let i = 0; i < WORDS.length; i++) if (WORDS[i].start >= after && nrm(WORDS[i].text).startsWith(k)) return wt(i); console.error('palavra não achada', s); return 0; };

// ───────── texturas
let HALF, HALFW, IMG = {};
function prep() {
  HALF = mk(22, 22); { const g = HALF.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(5.5, 5.5, 3.6, 0, 7); g.arc(16.5, 16.5, 3.6, 0, 7); g.fill(); }
  HALFW = mk(26, 26); { const g = HALFW.getContext('2d'); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(6.5, 6.5, 3, 0, 7); g.arc(19.5, 19.5, 3, 0, 7); g.fill(); }
}
function halftone(ctx, a = .5, light) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(light ? HALFW : HALF, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function burst(ctx, cx, cy, c1, c2, t, n = 28, rot = .05) { // fundo de raios (quadrinhos)
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * rot); ctx.fillStyle = c2;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 2600, Math.sin(a) * 2600); ctx.lineTo(Math.cos(a + Math.PI / n) * 2600, Math.sin(a + Math.PI / n) * 2600); ctx.fill(); }
  ctx.restore();
}
function radial(ctx, cx, cy, r, c0, c1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function vign(ctx, a = .6) { const g = ctx.createRadialGradient(W / 2, H * .45, 300, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function speedLines(ctx, cx, cy, t, a = .5, col = '255,255,255') { ctx.save(); ctx.translate(cx, cy); for (let i = 0; i < 70; i++) { const an = rnd(i) * 6.283 + t * .02, r0 = 380 + rnd(i + 5) * 260 + ((t * 900 + rnd(i) * 900) % 500); ctx.strokeStyle = `rgba(${col},${a * (.3 + rnd(i + 2) * .7)})`; ctx.lineWidth = 3 + rnd(i + 3) * 6; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * (r0 + 160 + rnd(i) * 200), Math.sin(an) * (r0 + 160 + rnd(i) * 200)); ctx.stroke(); } ctx.restore(); }
function sparks(ctx, t, t0, cx, cy, n = 26, col = '255,220,120') { const lt = t - t0; if (lt < 0 || lt > 1.2) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const a = rnd(i) * 6.283, v = 300 + rnd(i + 9) * 900, x = cx + Math.cos(a) * v * lt, y = cy + Math.sin(a) * v * lt + 900 * lt * lt; ctx.strokeStyle = `rgba(${col},${1 - lt / 1.2})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * 30, y - Math.sin(a) * 30); ctx.stroke(); } ctx.restore(); }
function sfxText(ctx, s, x, y, t, t0, o = {}) { // onomatopeia de quadrinhos
  const p = lin(t, t0, t0 + .18); if (p <= 0 || t > t0 + (o.dur || 1.3)) return; const out = lin(t, t0 + (o.dur || 1.3) - .25, t0 + (o.dur || 1.3));
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.12); const sc = mix(2.2, 1, eob(p)) * (1 - out * .3); ctx.scale(sc, sc); ctx.globalAlpha = 1 - out;
  txt(ctx, s, 0, 0, { f: 'Bangers', s: o.s || 150, fill: o.fill || C.yel, stroke: '#000', sw: 16, shadow: o.shadow || C.red, sx: 10, sy: 10, ls: 4 }); ctx.restore();
}
function tag(ctx, s, x, y, p, col = C.yel, rot = -.04, sz = 56) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = eob(p); ctx.scale(sc, sc); ctx.font = font('Bangers', sz); ctx.letterSpacing = '2px'; const w = ctx.measureText(s).width + 50, h = sz * 1.35;
  ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 9, -h / 2 + 9, w, h); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore(); }
function char(ctx, id, x, y, s, o) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); const r = drawChar(ctx, id, o); ctx.restore(); return r; }
function shadowE(ctx, x, y, w) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .16, 0, 0, 7); ctx.fill(); ctx.restore(); }
const pop = (t, t0, d = .35) => eob(lin(t, t0, t0 + d));
const wave = (t, a = 1, f = 2) => Math.sin(t * f) * a;

// ───────── cenas (t = tempo do vídeo)
const T = {
  hook: OFF, s2000: findW('Tudo'), wolv: findW('E', 11) , dofp: findW('Mas'), logan: findW('Depois'), dp: findW('Até'), vets: findW('Agora'), doom: findW('Do', 40), cyc: findW('E', 44), cta: findW('Qual'), end: TOTAL,
};
const SC = [];
// 1) GANCHO: 14 filmes · 3 linhas · 1 destino
SC.push({ t0: 0, t1: T.s2000, draw(ctx, t) {
  burst(ctx, W / 2, H * .42, '#140406', '#22070a', t); radial(ctx, W / 2, H * .42, 900, 'rgba(227,25,31,.45)', 'rgba(0,0,0,0)'); halftone(ctx, .35, true);
  const tF = findW('Catorze'), tL = findW('Três'), tD = findW('destino:'), tV = findW('Vingadores');
  // 14
  const p = pop(t, tF - .05, .4), out = lin(t, tD - .1, tD + .2);
  if (p > 0 && out < 1) { ctx.save(); ctx.translate(W / 2, 600); ctx.scale(p * (1 - out * .4), p * (1 - out * .4)); ctx.globalAlpha = 1 - out; txt(ctx, '14', 0, 0, { f: 'Anton', s: 420, fill: C.white, stroke: '#000', sw: 22, shadow: C.red, sx: 18, sy: 18 }); txt(ctx, 'FILMES', 0, 250, { f: 'Bangers', s: 130, fill: C.yel, stroke: '#000', sw: 16, ls: 10 }); ctx.restore(); }
  // 3 linhas do tempo
  const cols = [C.blue, C.yel, C.pur], labs = ['ORIGINAL', 'ALTERADA', 'MULTIVERSO'];
  cols.forEach((c, i) => { const q = eo(lin(t, tL + i * .22, tL + i * .22 + .5)); if (q <= 0 || out >= 1) return; const y = 1000 + i * 110; ctx.save(); ctx.globalAlpha = 1 - out; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(110, y); ctx.lineTo(110 + 860 * q, y); ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = c; ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(110 + 860 * q, y, 26, 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, labs[i], 140, y - 46, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 6 }); ctx.restore(); });
  // Doom surge
  const d = eo(lin(t, tD - .1, tD + .9));
  if (d > 0) { ctx.save(); ctx.globalAlpha = d * .85; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); radial(ctx, W / 2, 900, 900 * d, 'rgba(40,220,110,.35)', 'rgba(0,0,0,0)');
    char(ctx, 'doom', W / 2, mix(2300, 1500, d), 1.55, { t, glow: .4 + .6 * Math.abs(Math.sin(t * 3)), pose: { armL: [.5, .6], armR: [.5, .6] }, energy: 'rgba(60,255,130,.85)', seed: 3 });
    const v = pop(t, tV - .05, .45); if (v > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.rotate(-.05); ctx.scale(v, v); txt(ctx, 'VINGADORES', 0, -80, { f: 'Anton', s: 150, fill: '#fff', stroke: '#000', sw: 16, shadow: '#0a5a2a', sx: 10, sy: 10, max: 980 }); txt(ctx, 'DOUTOR DESTINO', 0, 80, { f: 'Anton', s: 120, fill: '#3dff88', stroke: '#000', sw: 16, shadow: '#000', sx: 8, sy: 8, max: 980 }); ctx.restore(); }
  }
} });
// 2) 2000 · Professor X × Magneto
SC.push({ t0: T.s2000, t1: T.wolv, draw(ctx, t) {
  const t2 = findW('2000.'), tP = findW('Professor'), tM = findW('Magneto:'), tI = findW('inimigos.');
  const split = eio(lin(t, tI - .1, tI + .25));
  // fundo dividido: azul (Xavier) × vermelho (Magneto)
  ctx.fillStyle = '#16306e'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.moveTo(W * .58 + split * 40, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W * .42 - split * 40, H); ctx.closePath(); ctx.fillStyle = '#7a0d12'; ctx.fill(); ctx.restore();
  halftone(ctx, .4, true); speedLines(ctx, W / 2, H * .45, t, .18);
  // raio da divisão
  if (split > 0) { ctx.save(); ctx.lineWidth = 18 * split; ctx.strokeStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; ctx.beginPath(); const zz = [[W * .58 + 40, 0], [W * .55, 380], [W * .6, 640], [W * .5, 980], [W * .54, 1260], [W * .42 - 40, H]]; zz.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); }
  // ano
  const y = pop(t, t2 - .1, .4); if (y > 0) { ctx.save(); ctx.translate(W / 2, 300); ctx.rotate(-.06); ctx.scale(y, y); txt(ctx, '2000', 0, 0, { f: 'Anton', s: 230, fill: C.yel, stroke: '#000', sw: 20, shadow: '#000', sx: 14, sy: 14 }); ctx.restore(); }
  // personagens
  const px = pop(t, tP - .3, .5), pm = pop(t, tM - .3, .5);
  const ang = split; // ficam bravos
  if (px > 0) { shadowE(ctx, mix(-200, 290, px), 1480, 200); char(ctx, 'xavier', mix(-200, 290, px), 1480, 1.0, { t, mouth: ang > .5 ? 'frown' : 'smile', angry: ang, look: 1, pose: { armL: [.35, -.1], armR: [ang > .5 ? 2.4 : .35, ang > .5 ? .9 : -.1] }, seed: 1 }); if (ang > .5) { const hx = mix(-200, 300, px) + 140 * .9; for (let k = 0; k < 3; k++) { const r = ((t * 1.2 + k / 3) % 1); ctx.save(); ctx.strokeStyle = `rgba(160,210,255,${1 - r})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(mix(-200, 290, px) + 60, 1480 - 700, 60 + r * 220, -.8, .8); ctx.stroke(); ctx.restore(); } } }
  if (pm > 0) { shadowE(ctx, mix(1300, 800, pm), 1480, 180); char(ctx, 'magneto', mix(1300, 800, pm), 1480, 1.0, { t, flip: true, look: 1, mouth: 'frown', energy: ang > .3 ? 'rgba(200,110,255,.9)' : null, energyHand: 1, pose: { armL: [.3, .15], armR: ang > .3 ? [2.0, .5] : [.3, .15] }, seed: 2 }); }
  // "AMIGOS → INIMIGOS"
  const a1 = pop(t, findW('amigos') - .05, .3); tag(ctx, ang > .5 ? 'INIMIGOS' : 'AMIGOS', W / 2, 560, a1, ang > .5 ? C.red : '#9fd3ff', -.05, 70);
} });
// 3) Wolverine — garras de adamantium
SC.push({ t0: T.wolv, t1: T.dofp, draw(ctx, t) {
  const tG = findW('garras'), tA = findW('adamantium,');
  burst(ctx, W / 2, 900, '#f2b705', '#ffd23f', t, 30, .08); halftone(ctx, .25); vign(ctx, .45);
  const zoom = 1 + lin(t, T.wolv, T.dofp) * .08; ctx.save(); ctx.translate(W / 2, 1000); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -1000);
  const cp = eo(lin(t, tG - .05, tG + .12)); const sh = (t > tG && t < tG + .3) ? Math.sin(t * 90) * 14 * (1 - (t - tG) / .3) : 0;
  shadowE(ctx, W / 2, 1520, 240); char(ctx, 'logan', W / 2 + sh, 1520, 1.05, { t, claws: cp, mouth: cp > .5 ? 'shout' : 'frown', pose: { armL: [mix(.3, 1.1, cp), mix(.1, 1.0, cp)], armR: [mix(.3, 1.1, cp), mix(.1, 1.0, cp)], crouch: cp * .5, spread: 30 + cp * 40 }, seed: 4 });
  ctx.restore();
  // brilho de metal nas garras
  for (const [sx, sy, d] of [[150, 830, 0], [930, 830, .15], [205, 880, .3], [880, 880, .45]]) { const q = lin(t, tA + d, tA + d + .35); if (q <= 0 || q >= 1) continue; ctx.save(); ctx.translate(sx, sy); ctx.rotate(q * 2); ctx.scale(Math.sin(q * Math.PI) * 1.4, Math.sin(q * Math.PI) * 1.4); ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 10 : 46, a = k / 8 * 6.283; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.restore(); }
  sparks(ctx, t, tG + .05, 260, 900); sparks(ctx, t, tG + .05, 820, 900);
  sfxText(ctx, 'SNIKT!', W / 2, 330, t, tG + .02, { s: 190 });
  tag(ctx, 'ADAMANTIUM', W / 2, 520, pop(t, tA - .05, .3), '#dfe6ec', .04, 64);
} });
// 4) Dias de um Futuro Esquecido — viagem no tempo
SC.push({ t0: T.dofp, t1: T.logan, draw(ctx, t) {
  const tV = findW('viagem'), tT = findW('TUDO', 18), tN = findW('nova');
  ctx.fillStyle = '#050a1e'; ctx.fillRect(0, 0, W, H);
  // túnel do tempo
  ctx.save(); ctx.translate(W / 2, 820); for (let i = 0; i < 16; i++) { const r = ((i / 16 + t * .35) % 1); const rr = Math.pow(r, 2.2) * 1500; ctx.strokeStyle = `rgba(${i % 2 ? '80,160,255' : '255,196,46'},${.15 + r * .6})`; ctx.lineWidth = 3 + r * 18; ctx.beginPath(); ctx.arc(0, 0, rr, 0, 7); ctx.stroke(); } ctx.restore();
  // relógio
  ctx.save(); ctx.translate(W / 2, 820); const spin = t * (t > tV ? 8 : 1.5); ctx.globalAlpha = .9; ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 300, 0, 7); ctx.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 260, Math.sin(a) * 260); ctx.lineTo(Math.cos(a) * 290, Math.sin(a) * 290); ctx.stroke(); } ctx.rotate(spin); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -230); ctx.stroke(); ctx.rotate(-spin * 1.08 + spin / 12); ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); ctx.restore();
  // Wolverine flutuando, girando
  const f = lin(t, T.dofp, tN); ctx.save(); ctx.translate(W / 2, 1000 + Math.sin(t * 2) * 20); ctx.rotate(Math.sin(t * 1.5) * .25 + f * 1.2); ctx.scale(.55, .55); ctx.globalAlpha = .95; drawChar(ctx, 'logan', { t, pose: { armL: [1.6, .4], armR: [1.6, .4], spread: 90 }, mouth: 'shout' }); ctx.restore();
  // título do filme
  const tp = pop(t, T.dofp, .45); if (tp > 0) { ctx.save(); ctx.translate(W / 2, 250); ctx.scale(tp, tp); txt(ctx, 'DIAS DE UM', 0, -50, { f: 'Anton', s: 90, fill: '#fff', stroke: '#000', sw: 12 }); txt(ctx, 'FUTURO ESQUECIDO', 0, 50, { f: 'Anton', s: 100, fill: C.yel, stroke: '#000', sw: 12, max: 1000 }); ctx.restore(); }
  sfxText(ctx, 'TUDO!', W / 2, 520, t, tT, { s: 170, fill: '#fff', shadow: C.blue, dur: 1.0 });
  // linha que se divide
  const q = eo(lin(t, tN - .4, tN + .4)); if (q > 0) { const y0 = 1330; ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(80, y0); ctx.lineTo(540, y0); ctx.lineTo(540 + 460 * q, y0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(540, y0); ctx.lineTo(540 + 460 * q, y0 - 120 * q); ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = C.blue; ctx.beginPath(); ctx.moveTo(80, y0); ctx.lineTo(540 + 460 * q, y0); ctx.stroke(); ctx.strokeStyle = C.yel; ctx.beginPath(); ctx.moveTo(540, y0); ctx.lineTo(540 + 460 * q, y0 - 120 * q); ctx.stroke(); ctx.restore(); tag(ctx, 'NOVA LINHA DO TEMPO', W / 2 + 120, y0 - 230, pop(t, tN, .3), C.yel, -.05, 50); }
} });
// 5) Logan — a despedida
SC.push({ t0: T.logan, t1: T.dp, draw(ctx, t) {
  const tX = findW('Wolverine', 24); const lt = t - T.logan;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0e1c'); g.addColorStop(.45, '#c4471b'); g.addColorStop(.62, '#ffb347'); g.addColorStop(.63, '#2a1a12'); g.addColorStop(1, '#120a06'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,220,150,.9)'; ctx.beginPath(); ctx.arc(W / 2, H * .62, 230, Math.PI, 0); ctx.fill();
  // poeira
  ctx.save(); for (let i = 0; i < 50; i++) { const x = (rnd(i) * W + t * 60 * (.5 + rnd(i + 1))) % W, y = H * .3 + rnd(i + 4) * H * .5; ctx.fillStyle = `rgba(255,220,180,${.25 * rnd(i + 7)})`; ctx.beginPath(); ctx.arc(x, y, 2 + rnd(i) * 3, 0, 7); ctx.fill(); } ctx.restore();
  // título
  const tp = pop(t, T.logan + .2, .45); if (tp > 0) { ctx.save(); ctx.translate(W / 2, 260); ctx.scale(tp, tp); txt(ctx, 'LOGAN', 0, 0, { f: 'Anton', s: 200, fill: '#fff', stroke: '#000', sw: 18, shadow: '#5a1a0a', sx: 12, sy: 12, ls: 10 }); txt(ctx, 'A DESPEDIDA', 0, 150, { f: 'Bebas', s: 70, fill: '#ffd9a0', stroke: '#000', sw: 8, ls: 16 }); ctx.restore(); }
  // Logan velho, de costas p/ o sol (silhueta) com zoom lento
  const z = 1 + lt * .05; ctx.save(); ctx.translate(W * .38, 1560); ctx.scale(z, z);
  char(ctx, 'oldlogan', 0, 0, .95, { t, mouth: 'frown', pose: { armL: [.15, .05], armR: [.2, .1], tilt: .12 }, seed: 5 }); ctx.restore();
  // cruz que vira X
  const xr = eio(lin(t, tX - .2, tX + .5)); ctx.save(); ctx.translate(W * .78, 1500); ctx.rotate(xr * Math.PI / 4); ctx.fillStyle = '#3a2414'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8;
  const arm = mix(110, 170, xr); ctx.beginPath(); ctx.rect(-22, -arm - 60 * (1 - xr), 44, arm * 2 + 60 * (1 - xr)); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(-arm, -22 - 70 * (1 - xr), arm * 2, 44); ctx.fill(); ctx.stroke(); ctx.restore();
  vign(ctx, .55);
} });
// 6) Deadpool quebra a quarta parede → multiverso
SC.push({ t0: T.dp, t1: T.vets, draw(ctx, t) {
  const tQ = findW('quebrou'), tM = findW('multiverso!');
  const multi = eo(lin(t, tM - .6, tM + .2));
  burst(ctx, W / 2, 900, multi > 0 ? '#2a0f4a' : '#7d0a12', multi > 0 ? '#3c1670' : '#9e111a', t, 26, .06); halftone(ctx, .3);
  // portais do multiverso
  if (multi > 0) { [[220, 560, '#a35bff'], [860, 700, '#2e8bff'], [540, 380, '#ffc42e'], [180, 1180, '#2bd46b'], [900, 1230, '#ff5ad1']].forEach(([x, y, c], i) => { const r = 150 * eob(lin(t, tM - .6 + i * .1, tM + i * .1)); if (r <= 70) return; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 * (i % 2 ? 1 : -1)); for (let k = 0; k < 4; k++) { ctx.strokeStyle = c; ctx.globalAlpha = .9 - k * .2; ctx.lineWidth = 12 - k * 2; ctx.beginPath(); ctx.ellipse(0, 0, r - k * 22, (r - k * 22) * .75, k, 0, 5.4); ctx.stroke(); } ctx.globalAlpha = .9; const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * .7); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * .7, 0, 7); ctx.fill(); ctx.restore(); }); }
  // Deadpool acenando → soco na tela
  const punch = eio(lin(t, tQ - .15, tQ + .05)); const wav = Math.sin(t * 9) * (1 - punch);
  const sc = mix(1.0, 1.25, punch); shadowE(ctx, W / 2, 1560, 230);
  char(ctx, 'deadpool', W / 2, 1560, sc, { t, squint: punch, pose: { armL: [.35, .2], armR: punch > 0 ? [mix(2.6, 1.6, punch), mix(.4, -.1, punch)] : [2.6 + wav * .2, .4 + wav * .3], tilt: wav * .05 }, seed: 6 });
  // vidro rachado
  if (t > tQ) { const p = eo(lin(t, tQ, tQ + .15)); ctx.save(); ctx.translate(700, 760); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 5; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + rnd(i) * .3, L = (300 + rnd(i + 3) * 700) * p; ctx.beginPath(); ctx.moveTo(0, 0); let x = 0, y = 0; for (let k = 1; k <= 4; k++) { x = Math.cos(a + (rnd(i * 7 + k) - .5) * .4) * L * k / 4; y = Math.sin(a + (rnd(i * 7 + k) - .5) * .4) * L * k / 4; ctx.lineTo(x, y); } ctx.stroke(); } for (let r = 1; r <= 3; r++) { ctx.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, rr = r * 110 * p * (.8 + rnd(i + r) * .4); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.stroke(); } ctx.restore(); }
  sfxText(ctx, 'CRACK!', 330, 420, t, tQ, { s: 170, fill: '#fff', shadow: C.red, rot: .1 });
  tag(ctx, 'MULTIVERSO', W / 2, 300, pop(t, tM - .1, .35), C.pur, -.04, 76);
} });
// 7) Os veteranos estão de volta
const VETS = [ // id, palavra-gatilho, x, chão, escala, nome, ator
  ['fera', 'Fera,', 160, 870, .44, 'FERA', 'Kelsey Grammer'], ['noturno', 'Noturno,', 410, 870, .44, 'NOTURNO', 'Alan Cumming'], ['mistica', 'Mística', 660, 870, .44, 'MÍSTICA', 'Rebecca Romijn'], ['gambit', 'Gambit.', 910, 870, .44, 'GAMBIT', 'Channing Tatum'],
  ['xavier', 'Professor', 200, 1500, .56, 'PROFESSOR X', 'Patrick Stewart'], ['magneto', 'McKellen', 540, 1500, .6, 'MAGNETO', 'Ian McKellen'], ['cyclops', 'Marsden', 880, 1500, .6, 'CICLOPE', 'James Marsden'],
];
SC.push({ t0: T.vets, t1: T.doom, draw(ctx, t) {
  burst(ctx, W / 2, 1100, '#0e1a3d', '#14244f', t, 30, .03); halftone(ctx, .3, true);
  // palco
  ctx.fillStyle = '#0a0f22'; ctx.fillRect(0, 1500, W, H - 1500); ctx.fillStyle = C.yel; ctx.fillRect(0, 1494, W, 10);
  const hp = pop(t, T.vets, .4); if (hp > 0) { ctx.save(); ctx.translate(W / 2, 240); ctx.rotate(-.04); ctx.scale(hp, hp); txt(ctx, 'OS VETERANOS', 0, -55, { f: 'Anton', s: 130, fill: '#fff', stroke: '#000', sw: 14, shadow: C.red, sx: 10, sy: 10 }); txt(ctx, 'ESTÃO DE VOLTA', 0, 75, { f: 'Anton', s: 110, fill: C.yel, stroke: '#000', sw: 14, shadow: '#000', sx: 8, sy: 8 }); ctx.restore(); }
  for (const [id, w, x, gy, s, nm, act] of VETS) {
    const tw = id === 'xavier' ? findW('Professor', 33) : findW(w, 30); const p = eob(lin(t, tw - .25, tw + .2)); if (p <= 0) continue;
    const yy = gy + (1 - p) * 500; ctx.save(); ctx.globalAlpha = cl(p * 2);
    shadowE(ctx, x, gy, 130 * s / .5);
    const pose = id === 'magneto' ? { armL: [.3, .2], armR: [2.3, .3] } : id === 'cyclops' ? { armL: [.4, .3], armR: [.9, 1.6] } : id === 'gambit' ? { armL: [.3, .2], armR: [1.3, .9] } : id === 'fera' ? { armL: [.8, .9], armR: [.8, .9], crouch: .3 } : {};
    char(ctx, id, x, yy, s, { t, pose, seed: x, energy: id === 'gambit' ? 'rgba(255,60,200,.85)' : (id === 'magneto' ? 'rgba(200,110,255,.8)' : null), mouth: 'smile' });
    // nome
    const np = eob(lin(t, tw, tw + .3)); if (np > 0) { ctx.save(); ctx.translate(x, gy + 40); ctx.scale(np, np); ctx.font = font('Bangers', s > .5 ? 46 : 36); const ww = ctx.measureText(nm).width + 30; ctx.fillStyle = '#000'; ctx.fillRect(-ww / 2 + 6, -24 + 6, ww, 50); ctx.fillStyle = id === 'xavier' || id === 'magneto' || id === 'cyclops' ? C.yel : '#fff'; ctx.fillRect(-ww / 2, -24, ww, 50); ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.strokeRect(-ww / 2, -24, ww, 50); txt(ctx, nm, 0, 3, { f: 'Bangers', s: s > .5 ? 46 : 36, fill: '#111' }); txt(ctx, act, 0, 58, { f: 'Bebas', s: s > .5 ? 38 : 30, fill: '#fff', stroke: '#000', sw: 6 }); ctx.restore(); }
    ctx.restore();
  }
} });
// 8) Victor von Doom
SC.push({ t0: T.doom, t1: T.cyc, draw(ctx, t) {
  const tV = findW('Victor'), tR = findW('Robert'); const lt = t - T.doom;
  ctx.fillStyle = '#03140a'; ctx.fillRect(0, 0, W, H); radial(ctx, W / 2, 800, 1000, 'rgba(40,200,100,.45)', 'rgba(0,0,0,0)');
  // relâmpagos verdes
  for (let k = 0; k < 3; k++) { const ph = (t * 1.3 + k * .37) % 1; if (ph > .12) continue; ctx.save(); ctx.strokeStyle = `rgba(150,255,190,${1 - ph / .12})`; ctx.lineWidth = 8; ctx.shadowColor = '#3dff88'; ctx.shadowBlur = 30; ctx.beginPath(); let x = 150 + k * 380, y = 0; ctx.moveTo(x, y); while (y < 900) { x += (rnd(x + y + k) - .5) * 160; y += 60 + rnd(y + k) * 60; ctx.lineTo(x, y); } ctx.stroke(); ctx.restore(); }
  halftone(ctx, .3, true);
  const z = 1.25 + lt * .04; const d = eo(lin(t, T.doom - .1, T.doom + .6));
  char(ctx, 'doom', W / 2, mix(2100, 1720, d), z, { t, glow: .5 + .5 * Math.abs(Math.sin(t * 4)), energy: 'rgba(60,255,130,.9)', pose: { armL: [1.2, 1.2], armR: [1.2, 1.2] }, seed: 8 });
  const p = pop(t, tV - .1, .4); if (p > 0) { ctx.save(); ctx.translate(W / 2, 250); ctx.rotate(-.04); ctx.scale(p, p); txt(ctx, 'VICTOR VON DOOM', 0, 0, { f: 'Anton', s: 120, fill: '#3dff88', stroke: '#000', sw: 14, shadow: '#000', sx: 10, sy: 10, max: 1000 }); ctx.restore(); }
  tag(ctx, 'ROBERT DOWNEY JR.', W / 2, 420, pop(t, tR - .05, .3), '#dfe6ec', .03, 58);
  vign(ctx, .6);
} });
// 9) Ciclope: "A mim, meus X-Men!"
SC.push({ t0: T.cyc, t1: T.cta, draw(ctx, t) {
  const tS = findW('mim,'); const sh = lin(t, tS - .1, tS + .1);
  burst(ctx, W / 2, 700, '#7a0d12', '#a3121a', t, 30, .1); halftone(ctx, .3); speedLines(ctx, W / 2, 800, t, .25);
  // equipe ao fundo
  [['fera', 160], ['noturno', 330], ['mistica', 750], ['gambit', 920]].forEach(([id, x], i) => char(ctx, id, x, 1330, .42, { t, seed: i + 20, pose: { armL: [.3, .2], armR: [sh > 0 ? 2.6 : .3, .2] }, mouth: sh > 0 ? 'shout' : 'smile' }));
  [['xavier', 250], ['magneto', 830]].forEach(([id, x], i) => char(ctx, id, x, 1520, .5, { t, seed: i + 30, flip: id === 'magneto', pose: id === 'magneto' ? { armL: [.3, .2], armR: [2.2, .3] } : {}, energy: id === 'magneto' ? 'rgba(200,110,255,.8)' : null }));
  // Ciclope na frente
  const beam = sh; shadowE(ctx, W / 2, 1650, 220);
  const r = char(ctx, 'cyclops', W / 2, 1650, .95, { t, glow: .4 + beam * .6, mouth: sh > 0 ? 'shout' : 'flat', pose: { armL: [.4, .2], armR: sh > 0 ? [2.9, .1] : [.6, 1.5] }, seed: 9 });
  if (beam > 0) { const ey = 1650 - 650 * .95 * 1.0 - 20; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, ey, 0, 0); g.addColorStop(0, 'rgba(255,60,60,.95)'); g.addColorStop(1, 'rgba(255,0,0,.2)'); ctx.fillStyle = g; const w = 70 + Math.sin(t * 40) * 8; ctx.beginPath(); ctx.moveTo(W / 2 - 60, ey); ctx.lineTo(W / 2 - w * 2, 0); ctx.lineTo(W / 2 + w * 2, 0); ctx.lineTo(W / 2 + 60, ey); ctx.fill(); ctx.fillStyle = 'rgba(255,240,240,.9)'; ctx.beginPath(); ctx.moveTo(W / 2 - 20, ey); ctx.lineTo(W / 2 - w * .6, 0); ctx.lineTo(W / 2 + w * .6, 0); ctx.lineTo(W / 2 + 20, ey); ctx.fill(); ctx.restore(); }
  const q = pop(t, tS - .05, .35); if (q > 0) { ctx.save(); ctx.translate(W / 2, 330); ctx.rotate(-.06); ctx.scale(q, q); txt(ctx, 'A MIM,', 0, -90, { f: 'Bangers', s: 170, fill: '#fff', stroke: '#000', sw: 16, shadow: '#000', sx: 10, sy: 10, ls: 6 }); txt(ctx, 'MEUS X-MEN!', 0, 80, { f: 'Bangers', s: 170, fill: C.yel, stroke: '#000', sw: 16, shadow: C.red, sx: 10, sy: 10, ls: 6, max: 1000 }); ctx.restore(); }
} });
// 10) CTA
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tC = findW('Comenta'), tS = findW('segue'); const lt = t - T.cta;
  burst(ctx, W / 2, 900, '#151515', '#1f1f1f', t, 30, .04); radial(ctx, W / 2, 900, 900, 'rgba(227,25,31,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  const q = pop(t, T.cta, .4); if (q > 0) { ctx.save(); ctx.translate(W / 2, 260); ctx.rotate(-.04); ctx.scale(q, q); txt(ctx, 'QUAL É O SEU', 0, -60, { f: 'Anton', s: 110, fill: '#fff', stroke: '#000', sw: 14 }); txt(ctx, 'X-MEN FAVORITO?', 0, 70, { f: 'Anton', s: 120, fill: C.yel, stroke: '#000', sw: 14, shadow: C.red, sx: 8, sy: 8, max: 1000 }); ctx.restore(); }
  // grade de "votação" com bustos
  const ids = ['logan', 'xavier', 'magneto', 'cyclops', 'deadpool', 'mistica'];
  ids.forEach((id, i) => { const p = pop(t, T.cta + .2 + i * .1, .35); if (p <= 0) return; const cx = 200 + (i % 3) * 340, cy = 570 + Math.floor(i / 3) * 355; const hl = Math.floor((lt * 2.2) % 6) === i && lt > 1.2;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(p * (hl ? 1.08 : 1), p * (hl ? 1.08 : 1)); ctx.beginPath(); ctx.roundRect(-150, -170, 300, 340, 28); ctx.fillStyle = hl ? C.yel : '#2a2a2a'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.clip();
    ctx.save(); ctx.translate(0, 560); ctx.scale(.8, .8); drawChar(ctx, id, { t, seed: i * 3, mouth: 'smile', pose: { armL: [.3, .2], armR: [.3, .2] } }); ctx.restore(); ctx.restore(); });
  // comentar
  const cp = pop(t, tC - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(250, 1450); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-150, -80, 300, 140, 40); ctx.moveTo(-60, 60); ctx.lineTo(-100, 110); ctx.lineTo(-20, 60); ctx.fill(); ctx.stroke(); txt(ctx, 'COMENTA!', 0, -8, { f: 'Bangers', s: 64, fill: '#111' }); ctx.restore(); }
  // seguir
  const sp = pop(t, tS - .1, .35); if (sp > 0) { const click = lin(t, tS + .5, tS + .7), done = t > tS + .7; ctx.save(); ctx.translate(760, 1450); ctx.scale(sp * (1 - .08 * Math.sin(click * Math.PI)), sp * (1 - .08 * Math.sin(click * Math.PI))); ctx.beginPath(); ctx.roundRect(-210, -70, 420, 140, 70); ctx.fillStyle = done ? '#444' : C.red; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, done ? 'SEGUINDO ✓' : 'SEGUIR', 0, 4, { f: 'Bangers', s: 70, fill: '#fff', ls: 3 }); ctx.restore();
    // mão clicando
    const hx = mix(1000, 820, eo(lin(t, tS, tS + .5))), hy = mix(1700, 1500, eo(lin(t, tS, tS + .5))) + Math.sin(click * Math.PI) * 14; ctx.save(); ctx.translate(hx, hy); ctx.rotate(-.4); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-14, -70, 28, 90, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-40, 0, 80, 90, 24); ctx.fill(); ctx.stroke(); ctx.restore(); }
  // assinatura do canal
  const ep = pop(t, tS + 1.2, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1200); ctx.rotate(-.05); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 90, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore();
    const vp = pop(t, tS + 1.8, .4); tag(ctx, 'VÍDEO COMPLETO NO CANAL', W / 2, 1320, vp, '#fff', .03, 46); }
} });

// ───────── legendas palavra a palavra (grupos curtos)
const GROUPS = []; { let g = []; WORDS.forEach((w, i) => { if (w.text === '—') return; g.push(i); const end = /[.,!?:…”]$/.test(w.text); if (g.length >= 3 || end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
function captions(ctx, t) {
  const v = t - OFF; let gi = -1; for (let i = 0; i < GROUPS.length; i++) { const g = GROUPS[i]; if (v >= WORDS[g[0]].start - .05 && v < (GROUPS[i + 1] ? WORDS[GROUPS[i + 1][0]].start - .05 : WORDS[g[g.length - 1]].end + .4)) gi = i; }
  if (gi < 0) return; const g = GROUPS[gi]; const words = g.map(i => WORDS[i].text.replace(/[—“”]/g, '').toUpperCase());
  const y = 1350, sz = 92; ctx.save(); ctx.font = font('Anton', sz); const sp = 38; const ws = words.map(s => ctx.measureText(s).width); let tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let scale = Math.min(1, 980 / tw);
  const pIn = eob(lin(v, WORDS[g[0]].start - .05, WORDS[g[0]].start + .12));
  ctx.translate(W / 2, y); ctx.scale(scale * mix(.85, 1, pIn), scale * mix(.85, 1, pIn)); let x = -tw / 2;
  g.forEach((wi, k) => { const act = v >= WORDS[wi].start - .03 && v < WORDS[wi].end + .08; const said = v >= WORDS[wi].start - .03; const s = act ? 1.12 : 1; ctx.save(); ctx.translate(x + ws[k] / 2, 0); ctx.scale(s, s); ctx.rotate(act ? -.03 : 0);
    txt(ctx, words[k], 0, 0, { f: 'Anton', s: sz, fill: act ? C.yel : (said ? '#fff' : 'rgba(255,255,255,.85)'), stroke: '#000', sw: 16, shadow: 'rgba(0,0,0,.7)', sx: 6, sy: 8 }); ctx.restore(); x += ws[k] + sp; });
  ctx.restore();
}
// HUD: barra de progresso + selo do canal
function hud(ctx, t) {
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = C.red; ctx.fillRect(0, 0, W * cl(t / TOTAL), 12);
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'X-MEN EM 1 MINUTO', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
}

// ───────── composição com transição em "rasgo" diagonal
const A = mk(), B = mk(); const a = A.getContext('2d'), b = B.getContext('2d');
const TR = .32;
function sceneAt(t) { for (let i = SC.length - 1; i >= 0; i--) if (t >= SC[i].t0) return i; return 0; }
function draw(t) {
  const i = sceneAt(t), s = SC[i]; const lt = t - s.t0;
  if (i > 0 && lt < TR) {
    a.clearRect(0, 0, W, H); SC[i - 1].draw(a, t); b.clearRect(0, 0, W, H); s.draw(b, t);
    X.drawImage(A, 0, 0); const p = eio(lt / TR); const x0 = mix(-600, W + 600, p);
    X.save(); X.beginPath(); X.moveTo(x0 + 300, 0); X.lineTo(-2000, 0); X.lineTo(-2000, H); X.lineTo(x0 - 300, H); X.closePath(); X.clip(); X.drawImage(B, 0, 0); X.restore();
    X.save(); X.strokeStyle = '#fff'; X.lineWidth = 26; X.beginPath(); X.moveTo(x0 + 300, 0); X.lineTo(x0 - 300, H); X.stroke(); X.strokeStyle = '#000'; X.lineWidth = 10; X.stroke(); X.restore();
  } else { X.clearRect(0, 0, W, H); s.draw(X, t); }
  // flash nos cortes
  if (i > 0 && lt < .12) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .12)})`; X.fillRect(0, 0, W, H); }
  captions(X, t); hud(X, t);
  const fo = lin(t, TOTAL - .5, TOTAL); if (fo > 0) { X.fillStyle = `rgba(0,0,0,${fo})`; X.fillRect(0, 0, W, H); }
}
window.grab = (t, q = .92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.SCENES = SC.map(s => [s.t0, s.t1]);
(async () => {
  prep();
  await new Promise(r => { const i = new Image(); i.onload = () => { IMG.perfil = i; r(); }; i.onerror = r; i.src = '../assets/img/perfil.jpg'; });
  await Promise.all(['Anton', 'Bangers', 'Bebas', 'Sedgwick'].map(f => document.fonts.load(`40px ${f}`, 'ÁÉÍÓÚÃÕÇ áéíóúãõç')));
  window.ready = true;
})();

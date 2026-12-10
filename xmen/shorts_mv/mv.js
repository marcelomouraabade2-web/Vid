// Short vertical 1080×1920 — "Multiverso Marvel em 1 minuto". window.grab(t) → JPEG.
import { drawChar, shade, emblem4 } from '../shorts/chars.js';
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.35; // voz começa em OFF
export const TOTAL = 59.3;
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

// ───────── cenas — Multiverso Marvel em 1 minuto
const G = { green: '#3dff88', gold: '#ffc42e', blue: '#3f7fd6', tva: '#c8742a' };
const T = {
  idea: findW('Tudo'), loki: findW('Na', 11), nwh: findW('Aí'), mom: findW('Em', 22.5), inc: findW('e', 27.4),
  nums: findW('Agora'), col: findW('Pelo'), cta: findW('Se', 53.5),
};
const SC = [];
function title2(ctx, a, b, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(o.rot ?? -.04); ctx.scale(p, p); txt(ctx, a, 0, -62, { f: 'Anton', s: o.s1 || 104, fill: o.c1 || '#fff', stroke: '#000', sw: 14, shadow: o.sh || '#000', sx: 8, sy: 8, max: 1000 }); txt(ctx, b, 0, 62, { f: 'Anton', s: o.s2 || 112, fill: o.c2 || C.yel, stroke: '#000', sw: 14, shadow: o.sh2 || C.red, sx: 8, sy: 8, max: 1000 }); ctx.restore(); }
function stars(ctx, t, n = 90, a = .8) { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 50) * H, tw = .5 + .5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,255,${a * tw * rnd(i + 3)})`; ctx.fillRect(x, y, 3 + rnd(i) * 3, 3 + rnd(i) * 3); } }
function planet(ctx, x, y, r, c1, c2, label, p = 1, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  ctx.save(); ctx.shadowColor = c1; ctx.shadowBlur = 40; const g = ctx.createRadialGradient(-r * .3, -r * .3, 6, 0, 0, r); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.restore(); ctx.lineWidth = Math.max(5, r * .06); ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  if (o.ring) { ctx.save(); ctx.rotate(-.3); ctx.lineWidth = r * .09; ctx.strokeStyle = o.ring; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.55, r * .33, 0, .15, Math.PI - .15); ctx.stroke(); ctx.restore(); }
  if (o.crack) { ctx.save(); ctx.strokeStyle = `rgba(255,240,200,${o.crack})`; ctx.lineWidth = 6; ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 20; for (let i = 0; i < 7; i++) { const a = rnd(i + x) * 6.283; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .5, Math.sin(a + .3) * r * .5); ctx.lineTo(Math.cos(a + .2) * r * o.crack, Math.sin(a) * r * o.crack); ctx.stroke(); } ctx.restore(); }
  if (label) txt(ctx, label, 0, 4, { f: 'Anton', s: o.ls || r * .55, fill: '#fff', stroke: '#000', sw: 10, max: r * 1.8 });
  ctx.restore(); }
function shield(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.lineWidth = 7; ctx.strokeStyle = '#000'; [['#c4161c', 1], ['#eee', .72], ['#c4161c', .5], ['#1f4fa8', .3]].forEach(([c, k]) => { ctx.beginPath(); ctx.arc(0, 0, r * k, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.stroke(); }); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .11 : r * .27, a = j / 10 * 6.283 - Math.PI / 2; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.fill(); ctx.restore(); }
function portal(ctx, x, y, r, t, col, k = 1) { if (r <= 20) return; ctx.save(); ctx.translate(x, y); for (let i = 0; i < 4; i++) { ctx.rotate(t * (i % 2 ? 1.4 : -1.1) * k); ctx.strokeStyle = col; ctx.globalAlpha = .9 - i * .18; ctx.lineWidth = 12 - i * 2; ctx.setLineDash([40, 18]); ctx.beginPath(); ctx.arc(0, 0, r - i * 20, 0, 7); ctx.stroke(); } ctx.setLineDash([]); ctx.globalAlpha = .85; const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * .8); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, 7); ctx.fill(); ctx.restore(); }

// 1) GANCHO
SC.push({ t0: 0, t1: T.idea, draw(ctx, t) {
  const tM = findW('Marvel'), tV = findW('Vingadores:');
  ctx.fillStyle = '#0a0618'; ctx.fillRect(0, 0, W, H); stars(ctx, t); radial(ctx, W / 2, 900, 1000, 'rgba(163,91,255,.35)', 'rgba(0,0,0,0)');
  const P = [[200, 640, 90, '#ff7a59', '#8a1f0a'], [880, 560, 110, '#7fc0ff', '#1d3d8f'], [300, 1150, 120, '#3dff88', '#0a5a2a'], [820, 1080, 80, '#ffc42e', '#8a5a0a'], [560, 880, 150, '#c9a6ff', '#3d1a66']];
  P.forEach(([x, y, r, a, b], i) => planet(ctx, x + Math.sin(t + i) * 12, y + Math.cos(t * .8 + i) * 12, r, a, b, '', pop(t, .1 + i * .12, .4)));
  title2(ctx, 'MULTIVERSO', 'MARVEL', 280, pop(t, .05, .4), { s1: 150, s2: 150, c2: C.yel });
  tag(ctx, 'EM 1 MINUTO', W / 2, 470, pop(t, findW('minuto!') - .1, .35), '#fff', .04, 64);
  const v = pop(t, tV - .05, .4); if (v > 0) { ctx.save(); ctx.translate(W / 2, 1300); ctx.rotate(-.04); ctx.scale(v, v); ctx.fillStyle = '#000'; ctx.fillRect(-440 + 10, -70 + 10, 880, 140); ctx.fillStyle = G.green; ctx.fillRect(-440, -70, 880, 140); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeRect(-440, -70, 880, 140); txt(ctx, 'ANTES DE DOUTOR DESTINO', 0, 6, { f: 'Bangers', s: 84, fill: '#111', max: 830, ls: 2 }); ctx.restore(); }
} });
// 2) Cada escolha cria uma realidade
SC.push({ t0: T.idea, t1: T.loki, draw(ctx, t) {
  const tE = findW('escolha'), tR = findW('realidade');
  ctx.fillStyle = '#081226'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 60, .5); halftone(ctx, .2, true);
  title2(ctx, 'CADA ESCOLHA', 'UMA REALIDADE', 260, pop(t, T.idea + .1, .4), { c2: '#7fc0ff', sh2: '#0b2350' });
  // árvore de linhas que se ramifica
  const grow = (x, y, ang, len, d, t0) => { const p = eo(lin(t, t0, t0 + .45)); if (p <= 0) return; const x2 = x + Math.cos(ang) * len * p, y2 = y + Math.sin(ang) * len * p; ctx.lineCap = 'round'; ctx.lineWidth = 24 - d * 4; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); ctx.lineWidth = 12 - d * 2; ctx.strokeStyle = ['#ffc42e', '#7fc0ff', '#c9a6ff', '#3dff88'][d]; ctx.stroke();
    if (p >= 1 && d < 3) { grow(x2, y2, ang - .45, len * .72, d + 1, t0 + .4); grow(x2, y2, ang + .45, len * .72, d + 1, t0 + .45); }
    if (p >= 1 && d === 3) planet(ctx, x2, y2, 30, ['#ff7a59', '#7fc0ff', '#3dff88', '#ffc42e'][(Math.round(x2) >> 3) % 4], '#222', '', pop(t, tR - .1 + rnd(x2) * .4, .35)); };
  grow(W / 2, 1330, -Math.PI / 2, 260, 0, tE - .3);
  // placa de bifurcação
  const sp = pop(t, tE - .1, .35); if (sp > 0) { ctx.save(); ctx.translate(W / 2 + 190, 1180); ctx.rotate(.08); ctx.scale(sp, sp); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-10, 0, 20, 160); ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(110, -60); ctx.lineTo(150, -20); ctx.lineTo(110, 20); ctx.lineTo(-90, 20); ctx.closePath(); ctx.fillStyle = C.yel; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, 'ESCOLHA', 20, -18, { f: 'Bangers', s: 52, fill: '#111' }); ctx.restore(); }
} });
// 3) Loki · AVT · Linha do Tempo Sagrada
SC.push({ t0: T.loki, t1: T.nwh, draw(ctx, t) {
  const tA = findW('AVT'), tL = findW('Linha'), tP = findW('partiu'); const br = eo(lin(t, tP - .1, tP + 1.2));
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1f0e'); g.addColorStop(1, '#120904'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); halftone(ctx, .25, true);
  // linha do tempo dourada
  const y0 = 900; ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = '#ffc42e'; ctx.shadowBlur = 30; ctx.strokeStyle = '#ffd86b'; ctx.lineWidth = 16; const wl = eo(lin(t, tL - .3, tL + .4));
  ctx.beginPath(); ctx.moveTo(-20, y0); ctx.lineTo(-20 + (W + 40) * wl * (br > 0 ? .45 : 1), y0 + Math.sin(t * 2) * 6); ctx.stroke();
  if (br > 0) for (let i = 0; i < 26; i++) { const ang = (rnd(i) - .5) * 1.6, x0 = W * .44, L2 = (300 + rnd(i + 4) * 500) * br; ctx.strokeStyle = `hsl(${30 + rnd(i + 8) * 300},90%,65%)`; ctx.lineWidth = 6 + rnd(i) * 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + L2 * .4, y0, x0 + L2 * .6, y0 + Math.sin(ang) * L2 * .8, x0 + L2, y0 + Math.sin(ang) * L2 * 1.1); ctx.stroke(); }
  ctx.restore();
  // Loki
  shadowE(ctx, 270, 1720, 170); char(ctx, 'loki', 270, 1720, .9, { t, mouth: br > .2 ? 'shout' : 'smirk', look: 1, pose: { armL: [.3, .2], armR: br > .2 ? [2.4, .3] : [1.2, 1.3] }, energy: br > .2 ? 'rgba(60,255,130,.8)' : null, energyHand: 1, seed: 21 });
  tag(ctx, 'LOKI', W / 2, 220, pop(t, T.loki + .1, .35), G.green, -.04, 90);
  const ap = pop(t, tA - .1, .35); if (ap > 0) { ctx.save(); ctx.translate(780, 420); ctx.rotate(.06); ctx.scale(ap, ap); ctx.fillStyle = G.tva; ctx.fillRect(-180, -80, 360, 160); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeRect(-180, -80, 360, 160); txt(ctx, 'AVT', 0, -8, { f: 'Anton', s: 100, fill: '#fff2d8', stroke: '#000', sw: 8 }); txt(ctx, 'AUTORIDADE DE VARIÂNCIA TEMPORAL', 0, 54, { f: 'Bebas', s: 26, fill: '#111', max: 330 }); ctx.restore(); }
  tag(ctx, 'LINHA DO TEMPO SAGRADA', W / 2, 760, pop(t, tL - .1, .35) * (1 - br), C.yel, -.03, 54);
  sfxText(ctx, 'CRACK!', 760, 680, t, tP, { s: 150, fill: '#fff', shadow: C.red, rot: .1 });
} });
// 4) Sem Volta Para Casa — três aranhas
SC.push({ t0: T.nwh, t1: T.mom, draw(ctx, t) {
  const tT = findW('três', 20.5);
  burst(ctx, W / 2, 1000, '#7d0a12', '#9e111a', t, 28, .05); halftone(ctx, .3);
  title2(ctx, 'SEM VOLTA', 'PARA CASA (2021)', 260, pop(t, findW('Sem') - .05, .4), { c2: '#7fc0ff', sh2: '#0b2350' });
  const V = [['#d0202a', '#1d3d9e', 230], ['#a8121c', '#141a3a', 540], ['#e0262f', '#2a55c4', 850]];
  V.forEach(([m, b, x], i) => { const p = eob(lin(t, tT - .1 + i * .15, tT + .3 + i * .15)); if (p <= 0) return; const pt = Math.sin(t * 2 + i) * .05;
    shadowE(ctx, x, 1700, 120); char(ctx, 'spidey', x, 1700 + (1 - p) * 500, .72, { t, mask: m, suit: m, suit2: b, gloves: m, boots: m, skin: m, seed: i * 5, flip: i === 2, pose: i === 1 ? { armL: [.3, .2], armR: [.3, .2] } : { armL: [.3, .2], armR: [1.45 + pt, .1], tilt: .05 } }); });
  sfxText(ctx, 'THWIP!', W / 2, 620, t, tT + .2, { s: 150, fill: '#fff', shadow: '#1d3d9e' });
  tag(ctx, '3 UNIVERSOS', W / 2, 800, pop(t, findW('lado', 21.5) - .1, .35), C.yel, .04, 62);
} });
// 5) Multiverso da Loucura — Terra-838
SC.push({ t0: T.mom, t1: T.inc, draw(ctx, t) {
  const t8 = findW('Terra-838'); const lt = t - T.mom;
  ctx.fillStyle = '#100626'; ctx.fillRect(0, 0, W, H);
  // túnel psicodélico
  ctx.save(); ctx.translate(W / 2, 980); for (let i = 0; i < 18; i++) { const r = ((i / 18 + t * .4) % 1); const rr = Math.pow(r, 2) * 1600; ctx.strokeStyle = `hsla(${(i * 40 + t * 120) % 360},90%,60%,${.2 + r * .6})`; ctx.lineWidth = 4 + r * 26; ctx.beginPath(); for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283 + t * .5; k ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.stroke(); } ctx.restore();
  // Estranho caindo e girando
  ctx.save(); ctx.translate(W / 2, 1050 + Math.sin(t * 2) * 30); ctx.rotate(Math.sin(t * 1.3) * .4 + lt * .3); ctx.scale(.62, .62); drawChar(ctx, 'strange', { t, mouth: 'shout', pose: { armL: [2.0, .5], armR: [1.6, .6], spread: 90 }, energy: 'rgba(255,170,40,.9)' }); ctx.restore();
  title2(ctx, 'MULTIVERSO', 'DA LOUCURA (2022)', 250, pop(t, T.mom + .05, .4), { c2: '#ffb347' });
  const p8 = pop(t, t8 - .1, .4); if (p8 > 0) { ctx.save(); ctx.translate(W / 2, 1280); ctx.rotate(-.06); ctx.scale(p8, p8); ctx.lineWidth = 10; ctx.strokeStyle = '#fff'; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(-300, -90, 600, 180); ctx.strokeRect(-300, -90, 600, 180); txt(ctx, 'TERRA-838', 0, 4, { f: 'Anton', s: 130, fill: '#ffb347', stroke: '#000', sw: 10 }); ctx.restore(); }
} });
// 6) Incursões
SC.push({ t0: T.inc, t1: T.nums, draw(ctx, t) {
  const tI = findW('incursões:'), tC = findW('colidem…'), tD = findW('destroem.');
  ctx.fillStyle = '#05030c'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 100, .7);
  const m = eio(lin(t, T.inc, tC + .1)); const boom = lin(t, tD - .15, tD + .6);
  const sh = boom > 0 && boom < 1 ? Math.sin(t * 70) * 16 * (1 - boom) : 0;
  ctx.save(); ctx.translate(sh, 0);
  if (boom < .25) { planet(ctx, mix(-100, W / 2 - 190, m), mix(500, 900, m), 220, '#7fc0ff', '#1d3d8f', '', 1, { crack: lin(t, tC, tD) }); planet(ctx, mix(W + 100, W / 2 + 190, m), mix(1300, 900, m), 220, '#ff7a59', '#8a1f0a', '', 1, { crack: lin(t, tC, tD) }); }
  if (boom > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 200 + boom * 1100; const g = ctx.createRadialGradient(W / 2, 900, 0, W / 2, 900, r); g.addColorStop(0, `rgba(255,255,255,${1 - boom})`); g.addColorStop(.3, `rgba(255,170,60,${.9 * (1 - boom)})`); g.addColorStop(1, 'rgba(255,40,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    for (let i = 0; i < 40; i++) { const a = rnd(i) * 6.283, d = boom * (400 + rnd(i + 2) * 800); ctx.save(); ctx.translate(W / 2 + Math.cos(a) * d, 900 + Math.sin(a) * d); ctx.rotate(a + boom * 4); ctx.fillStyle = i % 2 ? '#1d3d8f' : '#8a1f0a'; ctx.globalAlpha = 1 - boom * .7; ctx.beginPath(); ctx.moveTo(-30, -14); ctx.lineTo(34, -6); ctx.lineTo(10, 24); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.restore(); } }
  ctx.restore();
  tag(ctx, 'INCURSÕES', W / 2, 250, pop(t, tI - .1, .35), C.red, -.04, 100);
  sfxText(ctx, 'KRA-KOOM!', W / 2, 520, t, tD, { s: 160, dur: 1.2 });
} });
// 7) Três números
const NUM = [['Terra-616:', '616', 'O MCU QUE VOCÊ CONHECE', '#7fc0ff', '#1d3d8f', 450], ['Terra-828:', '828', 'O MUNDO RETRÔ DO QUARTETO', '#9fe3d0', '#1d6b74', 815], ['Terra-10005:', '10005', 'X-MEN DA FOX', '#ffd23f', '#8a5a0a', 1180]];
SC.push({ t0: T.nums, t1: T.col, draw(ctx, t) {
  burst(ctx, W / 2, 900, '#0b1430', '#111c40', t, 30, .03); halftone(ctx, .3, true);
  tag(ctx, 'GUARDE 3 NÚMEROS', W / 2, 220, pop(t, findW('guarde') - .1, .35), C.yel, -.03, 72);
  NUM.forEach(([w, n, sub, c1, c2, y], i) => { const tw = findW(w, 33); const p = pop(t, tw - .15, .45); if (p <= 0) return; const act = i === NUM.length - 1 ? t >= tw - .1 : t >= tw - .1 && t < findW(NUM[i + 1][0], 33) - .1;
    ctx.save(); ctx.translate(W / 2 + (1 - p) * 800, y); const sc = act ? 1.03 : .97; ctx.scale(sc, sc);
    ctx.fillStyle = '#000'; ctx.fillRect(-470 + 10, -160 + 10, 940, 320); ctx.fillStyle = act ? '#16224a' : '#0e1530'; ctx.fillRect(-470, -160, 940, 320); ctx.lineWidth = 8; ctx.strokeStyle = act ? c1 : '#000'; ctx.strokeRect(-470, -160, 940, 320);
    planet(ctx, -340, 0, 105, c1, c2, '', 1, { ring: i === 1 ? '#ffb347' : null });
    txt(ctx, 'TERRA', -60, -78, { f: 'Bebas', s: 56, fill: '#fff', a: 'left', ls: 6 }); txt(ctx, n, -60, 6, { f: 'Anton', s: 130, fill: c1, stroke: '#000', sw: 10, a: 'left' }); txt(ctx, sub, -60, 100, { f: 'Bebas', s: 40, fill: '#ddd', a: 'left', max: 290 });
    ctx.save(); ctx.beginPath(); ctx.rect(-470, -160, 940, 320); ctx.clip();
    if (i === 0) { shield(ctx, 370, -10, 95); }
    else if (i === 1) { char(ctx, 'reed', 330, 250, .34, { t, seed: 31, mouth: 'smile', pose: { armL: [.3, .2], armR: [2.4, .2], stretchR: 1.3 } }); char(ctx, 'thing', 420, 250, .31, { t, seed: 32, mouth: 'smile' }); }
    else { char(ctx, 'deadpool', 330, 260, .34, { t, seed: 33, pose: { armL: [.3, .2], armR: [2.6, .4] } }); char(ctx, 'logan', 425, 260, .34, { t, seed: 34, claws: 1, pose: { armL: [.3, .2], armR: [1.2, 1.0] } }); }
    ctx.restore(); ctx.restore(); });
} });
// 8) Rota de colisão → Doutor Destino
SC.push({ t0: T.col, t1: T.cta, draw(ctx, t) {
  const tR = findW('colisão.'), tD = findW('Doutor', 52); const lt = t - T.col;
  ctx.fillStyle = '#05030c'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 100, .7);
  const m = eio(lin(t, T.col, tD)) * .62; const cr = lin(t, tR - .3, tD);
  [['616', '#7fc0ff', '#1d3d8f', -1, -1], ['828', '#9fe3d0', '#1d6b74', 1, -1], ['10005', '#ffd23f', '#8a5a0a', 0, 1]].forEach(([n, a, b, dx, dy], i) => { const x0 = W / 2 + dx * 330, y0 = 880 + dy * (dy > 0 ? 240 : 380), x = mix(x0, W / 2, m) + Math.sin(t * 30 + i) * 4 * cr, y = mix(y0, 900, m); planet(ctx, x, y, 170, a, b, n, 1, { crack: cr * .9, ls: n.length > 3 ? 80 : 100, ring: n === '828' ? '#ffb347' : null }); });
  // raios entre os planetas
  if (cr > 0) { ctx.save(); ctx.strokeStyle = `rgba(200,255,220,${cr})`; ctx.shadowColor = '#3dff88'; ctx.shadowBlur = 30; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { if ((t * 7 + k) % 1 > .5) continue; ctx.beginPath(); let x = W / 2 + (k - 1) * 200, y = 500; ctx.moveTo(x, y); while (y < 1300) { x += (rnd(x + y + k + Math.floor(t * 10)) - .5) * 120; y += 60; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); }
  title2(ctx, 'ROTA DE', 'COLISÃO', 240, pop(t, findW('rota') - .1, .4) * (1 - lin(t, tD - .3, tD)), { s1: 110, s2: 150, c2: C.red, sh2: '#000' });
  const dp = eo(lin(t, tD - .2, tD + .6)); if (dp > 0) { ctx.save(); ctx.globalAlpha = dp * .75; ctx.fillStyle = '#021006'; ctx.fillRect(0, 0, W, H); ctx.restore(); radial(ctx, W / 2, 1000, 900 * dp, 'rgba(40,220,110,.4)', 'rgba(0,0,0,0)'); char(ctx, 'doom', W / 2, mix(2300, 1760, dp), 1.1, { t, glow: 1, energy: 'rgba(60,255,130,.9)', pose: { armL: [1.4, .7], armR: [1.4, .7] }, seed: 40 }); title2(ctx, 'DOUTOR', 'DESTINO', 300, pop(t, tD - .05, .4), { s1: 150, s2: 170, c2: G.green, sh2: '#000' }); }
} });
// 9) CTA
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tC = findW('Comenta'), tQ = findW('qual'); const lt = t - T.cta;
  burst(ctx, W / 2, 900, '#0a0618', '#140c2c', t, 30, .05); radial(ctx, W / 2, 900, 900, 'rgba(163,91,255,.3)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  title2(ctx, 'SÓ UM SOBREVIVE.', 'QUAL VOCÊ SALVA?', 260, pop(t, T.cta, .4), { s1: 96, s2: 110, c2: C.yel });
  [['616', '#7fc0ff', '#1d3d8f', 220], ['828', '#9fe3d0', '#1d6b74', 540], ['10005', '#ffd23f', '#8a5a0a', 860]].forEach(([n, a, b, x], i) => { const p = pop(t, T.cta + .3 + i * .15, .4); const hl = Math.floor((lt * 2) % 3) === i && t > tQ; planet(ctx, x, 800 + (hl ? -20 : 0), hl ? 150 : 135, a, b, n, p, { ls: n.length > 3 ? 70 : 90, ring: n === '828' ? '#ffb347' : null }); if (p > 0) { ctx.save(); ctx.translate(x, 1010); ctx.scale(p, p); ctx.beginPath(); ctx.roundRect(-110, -38, 220, 76, 38); ctx.fillStyle = hl ? C.yel : '#fff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, 'SALVAR', 0, 3, { f: 'Bangers', s: 48, fill: '#111' }); ctx.restore(); } });
  const cp = pop(t, tC - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 1610); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-220, -75, 440, 140, 40); ctx.moveTo(-60, 65); ctx.lineTo(-100, 115); ctx.lineTo(-20, 65); ctx.fill(); ctx.stroke(); txt(ctx, 'COMENTA AQUI!', 0, -4, { f: 'Bangers', s: 74, fill: '#111' }); ctx.restore(); }
  const ep = pop(t, tC + .7, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1790); ctx.rotate(-.04); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 84, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore(); }
} });
// ───────── legendas palavra a palavra (grupos curtos)
const GROUPS = []; { let g = []; WORDS.forEach((w, i) => { if (w.text === '—') return; g.push(i); const end = /[.,!?:…”]$/.test(w.text); if (g.length >= 3 || end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
function captions(ctx, t) {
  const v = t - OFF; let gi = -1; for (let i = 0; i < GROUPS.length; i++) { const g = GROUPS[i]; if (v >= WORDS[g[0]].start - .05 && v < (GROUPS[i + 1] ? WORDS[GROUPS[i + 1][0]].start - .05 : WORDS[g[g.length - 1]].end + .4)) gi = i; }
  if (gi < 0) return; const g = GROUPS[gi]; const words = g.map(i => WORDS[i].text.replace(/[—“”]/g, '').toUpperCase());
  const y = 1440, sz = 92; ctx.save(); ctx.font = font('Anton', sz); const sp = 48; const ws = words.map(s => ctx.measureText(s).width); let tw = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let scale = Math.min(1, 980 / tw);
  const pIn = eob(lin(v, WORDS[g[0]].start - .05, WORDS[g[0]].start + .12));
  ctx.translate(W / 2, y); ctx.scale(scale * mix(.85, 1, pIn), scale * mix(.85, 1, pIn)); let x = -tw / 2;
  g.forEach((wi, k) => { const act = v >= WORDS[wi].start - .03 && v < WORDS[wi].end + .08; const said = v >= WORDS[wi].start - .03; const s = act ? 1.12 : 1; ctx.save(); ctx.translate(x + ws[k] / 2, 0); ctx.scale(s, s); ctx.rotate(act ? -.03 : 0);
    txt(ctx, words[k], 0, 0, { f: 'Anton', s: sz, fill: act ? C.yel : (said ? '#fff' : 'rgba(255,255,255,.85)'), stroke: '#000', sw: 16, shadow: 'rgba(0,0,0,.7)', sx: 6, sy: 8 }); ctx.restore(); x += ws[k] + sp; });
  ctx.restore();
}
// HUD: barra de progresso + selo do canal
function hud(ctx, t) {
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = C.red; ctx.fillRect(0, 0, W * cl(t / TOTAL), 12);
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'MULTIVERSO EM 1 MINUTO', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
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

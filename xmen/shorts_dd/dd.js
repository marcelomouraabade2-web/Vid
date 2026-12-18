// Short vertical 1080×1920 — "Final de Vingadores: Doutor Destino". window.grab(t) → JPEG.
import { drawChar, shade, emblem4 } from '../shorts/chars.js';
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.35; // voz começa em OFF
export const TOTAL = 58.6;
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
const FFC = { blue: '#3f7fd6', deep: '#0b2350', orange: '#ff8a1a', green: '#3dff88' };
function title2(ctx, a, b, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(o.rot ?? -.04); ctx.scale(p, p); txt(ctx, a, 0, -62, { f: 'Anton', s: o.s1 || 104, fill: o.c1 || '#fff', stroke: '#000', sw: 14, shadow: o.sh || '#000', sx: 8, sy: 8, max: 1000 }); txt(ctx, b, 0, 62, { f: 'Anton', s: o.s2 || 112, fill: o.c2 || C.yel, stroke: '#000', sw: 14, shadow: o.sh2 || C.red, sx: 8, sy: 8, max: 1000 }); ctx.restore(); }
function stars(ctx, t, n = 90, a = .8) { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 50) * H, tw = .5 + .5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,255,${a * tw * rnd(i + 3)})`; ctx.fillRect(x, y, 3 + rnd(i) * 3, 3 + rnd(i) * 3); } }
// ───────── cenas — Final de Vingadores: Doutor Destino (spoilers)
const T = { pronto: findW('Pronto?'), col: findW('Os', 9.5), thor: findW('Na', 15), rit: findW('Para', 22), bw: findW('Com', 29), arena: findW('E', 35.8), nave: findW('Na', 39), pos: findW('E', 44.4), cta: findW('Tudo') };
const SC = [];
const GREEN = '#3dff88';
function planet(ctx, x, y, r, c0, c1, label, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.shadowColor = c0; ctx.shadowBlur = 60; const g = ctx.createRadialGradient(-r * .3, -r * .35, 10, 0, 0, r); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke();
  if (o.crack) { ctx.save(); ctx.strokeStyle = `rgba(255,240,180,${o.crack})`; ctx.lineWidth = 8; ctx.shadowColor = '#ffb030'; ctx.shadowBlur = 30; for (let i = 0; i < 7; i++) { let a = rnd(i) * 6.283, d = 0; ctx.beginPath(); ctx.moveTo(0, 0); while (d < r * o.crack) { d += 30; a += (rnd(i * 9 + d) - .5) * .9; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); } ctx.stroke(); } ctx.restore(); }
  txt(ctx, 'TERRA', 0, -r * .2, { f: 'Bebas', s: r * .34, fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); txt(ctx, label, 0, r * .25, { f: 'Anton', s: r * .5, fill: C.yel, stroke: '#000', sw: 10 }); ctx.restore(); }
function ring(ctx, x, y, r, t, a, col = GREEN) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate(t * (k % 2 ? -.6 : .8)); ctx.lineWidth = 6 - k; ctx.setLineDash([40 + k * 20, 18]); ctx.beginPath(); ctx.ellipse(0, 0, r - k * 60, (r - k * 60) * .32, 0, 0, 7); ctx.stroke(); ctx.restore(); } ctx.restore(); }
function kid(ctx, x, y, s, t, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -120, 10, 0, -120, 260); g.addColorStop(0, `rgba(230,255,240,${.8 * glow})`); g.addColorStop(.5, `rgba(61,255,136,${.4 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -120, 260, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.globalAlpha = 1 - glow * .5; ctx.fillStyle = '#0d1a12'; ctx.beginPath(); ctx.arc(0, -210, 52, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(-50, -160, 100, 120, 30); ctx.fill(); ctx.fillRect(-40, -50, 30, 50); ctx.fillRect(10, -50, 30, 50); ctx.restore(); }
function dino(ctx, x, y, s, t, flip) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s); const step = Math.sin(t * 9) * 20; ctx.fillStyle = '#5f8f3a'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-320, -170); ctx.quadraticCurveTo(-120, -260, 40, -230); ctx.lineTo(140, -300); ctx.quadraticCurveTo(260, -330, 300, -280); ctx.lineTo(300, -240); ctx.lineTo(200, -230); ctx.quadraticCurveTo(160, -150, 60, -120); ctx.lineTo(20 + step, 0); ctx.lineTo(-30 + step, 0); ctx.lineTo(-40, -110); ctx.lineTo(-120, -110); ctx.lineTo(-150 - step, 0); ctx.lineTo(-200 - step, 0); ctx.lineTo(-200, -130); ctx.quadraticCurveTo(-300, -140, -420, -120); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffb030'; ctx.beginPath(); ctx.arc(230, -280, 10, 0, 7); ctx.fill(); ctx.restore(); }
function throne(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#f2f2f0'; ctx.strokeStyle = '#000'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-240, -560); ctx.lineTo(-120, -760); ctx.lineTo(0, -680); ctx.lineTo(120, -760); ctx.lineTo(240, -560); ctx.lineTo(260, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d4a017'; ctx.beginPath(); ctx.arc(0, -560, 50, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function bg(ctx, c0, c1) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// 1) ALERTA DE SPOILER
SC.push({ t0: 0, t1: T.pronto, draw(ctx, t) {
  burst(ctx, W / 2, 760, '#1a0000', '#2c0404', t, 30, .05); radial(ctx, W / 2, 760, 900, 'rgba(255,40,40,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  for (const [y, d] of [[150, 1], [1770, -1]]) { ctx.save(); ctx.translate(0, y); ctx.fillStyle = C.yel; ctx.fillRect(0, -50, W, 100); ctx.beginPath(); ctx.rect(0, -50, W, 100); ctx.clip(); ctx.fillStyle = '#111'; for (let i = -2; i < 20; i++) { const x = i * 110 + ((t * 120 * d) % 110); ctx.beginPath(); ctx.moveTo(x, -50); ctx.lineTo(x + 55, -50); ctx.lineTo(x + 5, 50); ctx.lineTo(x - 50, 50); ctx.fill(); } ctx.restore(); }
  const p = pop(t, .05, .45); if (p > 0) { ctx.save(); ctx.translate(W / 2, 520 + Math.sin(t * 20) * (t < 1.2 ? 6 : 0)); ctx.scale(p, p); ctx.beginPath(); ctx.moveTo(0, -230); ctx.lineTo(230, 170); ctx.lineTo(-230, 170); ctx.closePath(); ctx.fillStyle = C.yel; ctx.fill(); ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, '!', 0, 30, { f: 'Anton', s: 300, fill: '#111' }); ctx.restore(); }
  title2(ctx, 'ALERTA DE', 'SPOILER!', 960, pop(t, findW('spoiler!') - .05, .35), { s1: 100, s2: 150, c2: C.red, sh2: '#000' });
  tag(ctx, 'VINGADORES: DOUTOR DESTINO', W / 2, 1180, pop(t, findW('Vingadores:') - .05, .35), '#fff', .03, 50);
  const pz = pop(t, findW('pausa') - .1, .35); if (pz > 0) { ctx.save(); ctx.translate(W / 2, 1600); ctx.scale(pz, pz); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 95, 0, 7); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(-40, -45, 26, 90); ctx.fillRect(14, -45, 26, 90); ctx.restore(); }
} });
// 2) PRONTO? DESTINO VENCE
SC.push({ t0: T.pronto, t1: T.col, draw(ctx, t) {
  const tV = findW('vence.'); bg(ctx, '#020a05', '#04140a'); radial(ctx, W / 2, 1000, 1100, 'rgba(40,220,110,.35)', 'rgba(0,0,0,0)'); speedLines(ctx, W / 2, 900, t, .25, '120,255,170');
  title2(ctx, 'PRONTO?', 'VAMOS AO FINAL', 300, pop(t, T.pronto, .4), { s1: 110, s2: 104, c2: GREEN, sh2: '#000' });
  const up = eo(lin(t, findW('Doutor', 8) - .3, tV)); char(ctx, 'doom', W / 2, mix(2400, 1780, up), 1.2, { t, glow: .5 + .5 * Math.abs(Math.sin(t * 3)), pose: { armL: [.6 + up * 1.8, .4], armR: [.6 + up * 1.8, .4] }, energy: 'rgba(60,255,130,.85)', seed: 3 });
  const v = pop(t, tV - .05, .35); if (v > 0) { ctx.save(); ctx.globalAlpha = .5 * (1 - lin(t, tV, tV + .4)); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); tag(ctx, 'DESTINO VENCE', W / 2, 640, v, GREEN, -.05, 96); }
} });
// 3) COLISÃO DAS TERRAS
SC.push({ t0: T.col, t1: T.thor, draw(ctx, t) {
  const tC = findW('colisão'), tD = findW('desaba.'); const lt = t - T.col; bg(ctx, '#03030a', '#0a0618'); stars(ctx, t, 110);
  const k = eo(lin(t, T.col, tD + .2)); const sh = t > tD ? Math.sin(t * 70) * 14 * (1 - lin(t, tD, tD + 1)) : 0;
  const cr = lin(t, tD - .4, tD + .8);
  planet(ctx, mix(230, 430, k) + sh, mix(620, 820, k), 210, '#6fb6ff', '#123a7a', '616', pop(t, T.col, .5), { crack: cr });
  planet(ctx, mix(850, 650, k) - sh, mix(1180, 980, k), 210, '#9fe3d0', '#1d6b74', '828', pop(t, T.col + .25, .5), { crack: cr });
  if (t > tC) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 120 + 400 * cr; const g = ctx.createRadialGradient(540, 900, 0, 540, 900, r); g.addColorStop(0, `rgba(255,250,220,${.9 * Math.min(1, lt / 2)})`); g.addColorStop(.4, 'rgba(255,160,60,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  tag(ctx, 'COLISÃO!', W / 2, 260, pop(t, tC - .05, .35), C.red, -.05, 100);
  sfxText(ctx, 'KRAKOOM!', 540, 1250, t, tD - .05, { s: 170, dur: 1.2 });
  tag(ctx, 'O MULTIVERSO DESABA', W / 2, 1600, pop(t, findW('multiverso') - .05, .35), C.yel, .03, 60);
} });
// 4) THOR × DESTINO — a máscara
SC.push({ t0: T.thor, t1: T.rit, draw(ctx, t) {
  const tA = findW('arranca'), tT = findW('Tony'), tH = findW('hesita…'), tM = findW('mata.');
  bg(ctx, '#0a0f1e', '#1a0b2a'); const stormy = .5 + .5 * Math.sin(t * 13) * Math.sin(t * 7); radial(ctx, 300, 700, 900, `rgba(120,170,255,${.25 + .15 * stormy})`, 'rgba(0,0,0,0)'); radial(ctx, 800, 900, 900, 'rgba(60,255,130,.25)', 'rgba(0,0,0,0)');
  ctx.fillStyle = '#05060c'; ctx.fillRect(0, 1720, W, 200);
  const dead = lin(t, tM, tM + .8); const off = t > tA; const zoom = lin(t, tT - .3, tT + .2) * (1 - lin(t, tM - .2, tM + .3));
  ctx.save(); ctx.translate(W / 2, 1000); ctx.scale(1 + zoom * .3, 1 + zoom * .3); ctx.translate(-W / 2 - zoom * 60, -1000);
  // Thor
  ctx.save(); ctx.translate(320, 1730); ctx.rotate(-dead * 1.45); ctx.translate(-320, -1730);
  char(ctx, 'thor', 320, 1730, .95, { t, seed: 2, mouth: t > tH ? 'flat' : 'shout', angry: t > tH ? 0 : .8, pose: { armL: [.5, .3], armR: off ? [1.9, .4] : [mix(.6, 2.2, lin(t, T.thor, tA)), .2] } });
  if (!off) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(170,210,255,${.6 + .4 * stormy})`; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); let x = 330, y = 900; ctx.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd(i * 7 + k + Math.floor(t * 12)) - .5) * 140; y -= 90; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); }
  ctx.restore();
  // Destino (máscara sai em "arranca")
  char(ctx, off ? 'doomface' : 'doom', 770, 1730, .95, { t, flip: true, seed: 4, glow: .8, mouth: t > tM - .3 ? 'smirk' : 'frown', angry: .7, scars: true, pose: { armL: [.3, .2], armR: t > tM - .4 ? [1.6, .1] : [.4, .3] }, energy: t > tM - .4 ? 'rgba(60,255,130,.9)' : null, energyHand: 1 });
  ctx.restore();
  // máscara voando
  const fm = lin(t, tA, tA + 1); if (fm > 0 && fm < 1) { ctx.save(); ctx.translate(mix(700, 160, fm), mix(840, 1500, fm) - Math.sin(fm * Math.PI) * 400); ctx.rotate(fm * 9); ctx.scale(.9, .9); ctx.beginPath(); ctx.moveTo(-62, -60); ctx.quadraticCurveTo(0, -84, 62, -60); ctx.lineTo(60, 30); ctx.quadraticCurveTo(40, 80, 0, 84); ctx.quadraticCurveTo(-40, 80, -60, 30); ctx.closePath(); ctx.fillStyle = '#9aa5ae'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.restore(); }
  tag(ctx, 'THOR × DESTINO', W / 2, 260, pop(t, T.thor, .35), '#9fd0ff', -.04, 76);
  tag(ctx, 'O ROSTO DE TONY STARK?!', W / 2, 400, pop(t, tT - .1, .35) * (1 - lin(t, tM - .1, tM + .1)), C.yel, .04, 62);
  if (t > tH && t < tM) { ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); txt(ctx, 'HESITA…', W / 2, 560, { f: 'Bebas', s: 120, fill: '#ddd', ls: 12, stroke: '#000', sw: 8 }); }
  if (t > tM) { const f = 1 - lin(t, tM, tM + .5); ctx.save(); ctx.globalAlpha = .7 * f; ctx.fillStyle = GREEN; ctx.fillRect(0, 0, W, H); ctx.restore(); tag(ctx, 'THOR MORRE', W / 2, 400, pop(t, tM + .05, .35), C.red, -.04, 96); }
} });
// 5) O RITUAL — James Rogers e Scott Lang
SC.push({ t0: T.rit, t1: T.bw, draw(ctx, t) {
  const tJ = findW('James,'), tS = findW('Scott'), tC = findW('canhão.'); const lt = t - T.rit;
  bg(ctx, '#020a05', '#0b1a10'); radial(ctx, W / 2, 900, 900, 'rgba(61,255,136,.28)', 'rgba(0,0,0,0)');
  const before = t < tS - .2;
  if (before) {
    ring(ctx, W / 2, 1300, 420, t, eo(lin(t, T.rit, T.rit + .8)));
    const ab = lin(t, tJ, tJ + 2); kid(ctx, 640, 1330 - ab * 380, .9, t, ab); 
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(61,255,136,${.3 + .5 * ab})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(640, 1100 - ab * 380); ctx.lineTo(640, 300); ctx.stroke(); ctx.restore();
    char(ctx, 'cap', 260, 1760, .8, { t, seed: 6, mouth: 'shout', angry: .4, pose: { armL: [.5, .2], armR: [2.2, .1], crouch: .5, lean: .15 } });
    tag(ctx, 'O RITUAL', W / 2, 260, pop(t, T.rit, .35), GREEN, -.04, 90);
    tag(ctx, 'JAMES, FILHO DE STEVE', W / 2, 420, pop(t, tJ - .05, .35), '#fff', .03, 58);
  } else {
    bg(ctx, '#1a0a05', '#2a0a05'); burst(ctx, W / 2, 900, '#200805', '#3a1008', t, 24, .08);
    const boom = lin(t, tC - .2, tC + .6);
    ctx.save(); ctx.translate(560, 1050); ctx.rotate(-.35); ctx.fillStyle = '#4a4f58'; ctx.strokeStyle = '#000'; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-120, -90, 560, 180, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-120, 0, 160, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(430, 0, 60, 0, 7); ctx.fill(); ctx.restore();
    char(ctx, 'antman', 300, 1650 - boom * 200, .6 * (1 - boom * .7), { t, seed: 8, pose: { armL: [2.5, .2], armR: [2.5, .2] } });
    if (boom > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(560, 1050, 0, 560, 1050, 900 * boom); g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(.4, 'rgba(255,140,40,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); sparks(ctx, t, tC - .1, 560, 1050, 40); }
    sfxText(ctx, 'BOOM!', 560, 700, t, tC - .1, { s: 220, dur: 1 });
    tag(ctx, 'SCOTT LANG', W / 2, 260, pop(t, tS - .1, .35), C.red, -.04, 90);
    tag(ctx, 'DESTRÓI O CANHÃO… E MORRE', W / 2, 400, pop(t, findW('morre') - .05, .35), '#fff', .03, 50);
  }
} });
// 6) MUNDO BÉLICO + DEUS IMPERADOR
SC.push({ t0: T.bw, t1: T.arena, draw(ctx, t) {
  const tM = findW('Mundo', 31), tI = findW('Imperador,'), tR = findW('Reed'); bg(ctx, '#05030c', '#140a24'); stars(ctx, t, 90);
  const pk = eo(lin(t, T.bw, tM + .4)); const pr = 300 * pk; if (pk > 0) { ctx.save(); ctx.translate(W / 2, 640); ctx.beginPath(); ctx.arc(0, 0, pr, 0, 7); ctx.clip(); const cols = ['#3f7fd6', '#d4a017', '#1f6b34', '#b3141c', '#7a3cc0', '#e07a2e', '#9fe3d0', '#555']; for (let i = 0; i < 26; i++) { ctx.fillStyle = cols[i % 8]; ctx.beginPath(); const a = rnd(i) * 6.283, d = rnd(i + 4) * pr; ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d); for (let k = 0; k < 5; k++) { const b = a + k * 1.3; ctx.lineTo(Math.cos(a) * d + Math.cos(b) * 160, Math.sin(a) * d + Math.sin(b) * 160); } ctx.fill(); } ctx.restore(); ctx.save(); ctx.translate(W / 2, 640); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, pr, 0, 7); ctx.stroke(); ctx.restore(); }
  const th = eo(lin(t, findW('coroa') - .4, findW('coroa') + .4)); if (th > 0) { ctx.save(); ctx.globalAlpha = th; ctx.fillStyle = 'rgba(5,3,12,.75)'; ctx.fillRect(0, 0, W, H); throne(ctx, W / 2, 1760, 1.05);
    char(ctx, 'doom', W / 2, 1740, .95, { t, seed: 5, glow: 1, pose: { armL: [.9, 1.1], armR: [.9, 1.1] } });
    ctx.save(); ctx.translate(W / 2, 830); ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-80, 30); ctx.lineTo(-80, -30); ctx.lineTo(-40, 0); ctx.lineTo(0, -50); ctx.lineTo(40, 0); ctx.lineTo(80, -30); ctx.lineTo(80, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    const rp = pop(t, tR - .1, .4); if (rp > 0) char(ctx, 'reed', 190 + (1 - rp) * -300, 1780, .72, { t, seed: 9, mouth: 'smile', look: 1, pose: { armL: [.2, .1], armR: [.2, .1] } }); ctx.restore(); }
  tag(ctx, 'MUNDO BÉLICO', W / 2, 220, pop(t, tM - .05, .35), C.yel, -.04, 96);
  tag(ctx, 'DEUS IMPERADOR DESTINO', W / 2, 360, pop(t, tI - .2, .35), GREEN, .03, 64);
  tag(ctx, 'REED AO SEU LADO', 260, 1180, pop(t, tR, .35), '#7fc0ff', -.06, 44);
} });
// 7) STEVE NA ARENA
SC.push({ t0: T.arena, t1: T.nave, draw(ctx, t) {
  const tP = findW('prisioneiro,'), tA = findW('arena.'); bg(ctx, '#2a1408', '#5a2a10'); radial(ctx, W / 2, 500, 900, 'rgba(255,200,120,.35)', 'rgba(0,0,0,0)');
  for (let r = 0; r < 4; r++) { ctx.fillStyle = r % 2 ? '#3a1d0c' : '#4a2510'; ctx.fillRect(0, 300 + r * 120, W, 120); for (let i = 0; i < 22; i++) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(i * 52 + (r % 2) * 26, 340 + r * 120 + Math.sin(t * 6 + i + r) * 6, 18, 0, 7); ctx.fill(); } }
  ctx.fillStyle = '#c9965a'; ctx.fillRect(0, 780, W, H - 780);
  char(ctx, 'cap', W / 2, 1760, 1.1, { t, seed: 6, mouth: 'frown', angry: .9, pose: { armL: [.5, .9], armR: [.5, .9], spread: 50 } });
  if (t < tA) { ctx.save(); ctx.strokeStyle = '#555'; ctx.lineWidth = 14; ctx.setLineDash([26, 10]); ctx.beginPath(); ctx.moveTo(380, 1340); ctx.quadraticCurveTo(540, 1420, 700, 1340); ctx.stroke(); ctx.restore(); }
  tag(ctx, 'STEVE ROGERS', W / 2, 220, pop(t, T.arena, .35), '#fff', -.04, 90);
  tag(ctx, 'PRISIONEIRO', W / 2, 360, pop(t, tP - .05, .35), C.red, .03, 70);
  sfxText(ctx, 'ARENA!', 540, 620, t, tA - .1, { s: 150, dur: 1 });
} });
// 8) A NAVE — variante de Tony Stark
SC.push({ t0: T.nave, t1: T.pos, draw(ctx, t) {
  const tC = findW('cai'), tV = findW('variante'); const lt = t - T.nave; bg(ctx, '#1a2a4a', '#5a3a2a'); radial(ctx, W / 2, 1500, 900, 'rgba(255,150,60,.3)', 'rgba(0,0,0,0)');
  ctx.fillStyle = '#2a1a12'; ctx.beginPath(); ctx.moveTo(0, 1450); ctx.lineTo(300, 1400); ctx.lineTo(700, 1430); ctx.lineTo(W, 1390); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  const fall = eo(lin(t, T.nave, findW('Bélico.', 40) + .2)); const sx = mix(1000, 560, fall), sy = mix(200, 1380, fall); const land = t > findW('Bélico.', 40) + .2;
  if (!land) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const k = i / 14; ctx.fillStyle = `rgba(255,${150 + 80 * k},60,${.5 * (1 - k)})`; ctx.beginPath(); ctx.arc(sx + k * 300, sy - k * 650, 60 * (1 - k * .5), 0, 7); ctx.fill(); } ctx.restore(); }
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(land ? -.15 : -.5); ctx.fillStyle = '#c9ced6'; ctx.strokeStyle = '#000'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(0, 0, 180, 90, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#b3141c'; ctx.fillRect(-180, -12, 360, 24); ctx.strokeRect(-180, -12, 360, 24); txt(ctx, 'STARK', 0, 50, { f: 'Bebas', s: 44, fill: '#111', ls: 6 }); ctx.restore();
  if (land) { sparks(ctx, t, findW('Bélico.', 40) + .2, sx, sy, 40); const op = eo(lin(t, findW('Dentro') - .1, tV)); if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(sx, sy - 100, 0, sx, sy - 100, 500 * op); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); char(ctx, 'tony', sx - 260 * op, 1720, .9 * op, { t, seed: 10, mouth: 'smirk', look: 1, pose: { armL: [.3, .2], armR: [.5, .6] } }); } }
  sfxText(ctx, 'CRASH!', 560, 1100, t, findW('Bélico.', 40) + .15, { s: 170, dur: 1 });
  tag(ctx, 'ÚLTIMA CENA', W / 2, 240, pop(t, T.nave, .35), '#fff', -.04, 90);
  tag(ctx, 'VARIANTE DE TONY STARK', W / 2, 400, pop(t, tV - .05, .35), C.red, .03, 62);
} });
// 9) PÓS-CRÉDITOS — Hulks vermelhos em dinossauros
SC.push({ t0: T.pos, t1: T.cta, draw(ctx, t) {
  const tI = findW('Infinity'), tH = findW('Hulks'); const lt = t - T.pos; bg(ctx, '#2a1005', '#6a2a0a'); radial(ctx, W / 2, 700, 900, 'rgba(255,120,40,.35)', 'rgba(0,0,0,0)');
  if (t < tH - .2) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = .7; for (let i = 0; i < 10; i++) { txt(ctx, ['DIREÇÃO', 'ROTEIRO', 'ELENCO', 'MÚSICA', 'EFEITOS'][i % 5], W / 2, ((i * 220 - lt * 260) % 2200 + 2200) % 2200 - 100, { f: 'Bebas', s: 48, fill: '#888', ls: 8 }); } ctx.restore();
    tag(ctx, 'CENA PÓS-CRÉDITOS', W / 2, 760, pop(t, findW('créditos,') - .1, .35), '#fff', -.04, 80); tag(ctx, 'SÓ EM INFINITY VISION', W / 2, 920, pop(t, tI - .2, .35), C.yel, .03, 60); return; }
  ctx.fillStyle = '#3a1a0a'; ctx.fillRect(0, 1700, W, H); for (let i = 0; i < 5; i++) { const x = ((i * 300 - (t - tH) * 700) % 1500 + 1500) % 1500 - 200; ctx.fillStyle = '#4a240e'; ctx.beginPath(); ctx.moveTo(x, 1500); ctx.lineTo(x + 120, 1300); ctx.lineTo(x + 240, 1500); ctx.fill(); }
  [[900, 1700, .8, 0], [470, 1800, 1, .7], [120, 1680, .7, 1.4]].forEach(([x0, y, s, ph], i) => { const x = x0 - ((t - tH) * 120) % 200 + Math.sin(t * 2 + ph) * 20; const bob = Math.abs(Math.sin(t * 9 + ph)) * 20; dino(ctx, x, y - bob, s * .9, t + ph, true); char(ctx, 'redhulk', x - 40 * s, y - 230 * s - bob, .42 * s, { t, seed: 20 + i, pose: { armL: [2.4, .3], armR: [1.2, .8], crouch: .6 } }); });
  tag(ctx, 'HULKS VERMELHOS', W / 2, 260, pop(t, tH - .1, .35), C.red, -.04, 90); tag(ctx, '+ DINOSSAUROS', W / 2, 400, pop(t, findW('dinossauros.') - .1, .35), C.yel, .03, 70);
} });
// 10) CTA — Guerras Secretas
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tG = findW('Guerras'), tD = findW('dezembro'), tE = findW('você,'); burst(ctx, W / 2, 900, '#05030c', '#120a24', t, 30, .06); radial(ctx, W / 2, 900, 900, 'rgba(160,100,255,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .25, true);
  title2(ctx, 'CONTINUA EM', 'GUERRAS SECRETAS', 420, pop(t, tG - .2, .4), { s1: 96, s2: 118, c2: '#c9a6ff', sh2: '#000' });
  tag(ctx, 'DEZEMBRO DE 2027', W / 2, 640, pop(t, tD - .05, .35), C.yel, .03, 70);
  char(ctx, 'doom', W / 2, 1290, .55, { t, seed: 30, glow: .8 + .2 * Math.sin(t * 4), pose: { armL: [.4, .3], armR: [.4, .3] } });
  const cp = pop(t, tE - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 1610); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-300, -75, 600, 140, 40); ctx.moveTo(-60, 65); ctx.lineTo(-100, 115); ctx.lineTo(-20, 65); ctx.fill(); ctx.stroke(); txt(ctx, 'O QUE ACHOU DO FINAL?', 0, -4, { f: 'Bangers', s: 62, fill: '#111', max: 560 }); ctx.restore(); }
  const ep = pop(t, findW('final?') + .4, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1800); ctx.rotate(-.04); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 84, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore(); }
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
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'FINAL EXPLICADO · SPOILERS', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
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

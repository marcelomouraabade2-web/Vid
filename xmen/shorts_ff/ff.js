// Short vertical 1080×1920 — "Quarteto Fantástico × Doutor Destino". window.grab(t) → JPEG.
import { drawChar, shade, emblem4 } from '../shorts/chars.js';
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.35; // voz começa em OFF
export const TOTAL = 57;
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

// ───────── cenas (t = tempo do vídeo) — Quarteto Fantástico × Doutor Destino
const FFC = { blue: '#3f7fd6', deep: '#0b2350', orange: '#ff8a1a', green: '#3dff88' };
const T = {
  terra: findW('Primeiro'), retro: findW('uma', 12), galac: findW('Em', 16), fam: findW('e', 20.9), post: findW('Mas', 25),
  cast: findW('Agora'), ques: findW('E', 39), rel: findW('Vingadores', 48.5), cta: findW('O', 52.5),
};
const SC = [];
function title2(ctx, a, b, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(o.rot ?? -.04); ctx.scale(p, p); txt(ctx, a, 0, -62, { f: 'Anton', s: o.s1 || 104, fill: o.c1 || '#fff', stroke: '#000', sw: 14, shadow: o.sh || '#000', sx: 8, sy: 8, max: 1000 }); txt(ctx, b, 0, 62, { f: 'Anton', s: o.s2 || 112, fill: o.c2 || C.yel, stroke: '#000', sw: 14, shadow: o.sh2 || C.red, sx: 8, sy: 8, max: 1000 }); ctx.restore(); }
function bigEmblem(ctx, x, y, r, t, p) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.save(); ctx.rotate(t * .4); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 2.4, i / 16 * 6.283, i / 16 * 6.283 + .18); ctx.fill(); } ctx.restore(); ctx.shadowColor = '#7fb6ff'; ctx.shadowBlur = 50; ctx.beginPath(); ctx.arc(0, 0, r + 22, 0, 7); ctx.fillStyle = FFC.blue; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.shadowBlur = 0; emblem4(ctx, 0, 0, r); ctx.restore(); }
function galactus(ctx, x, y, s, t, eye = 1) { // cabeça gigante (silhueta estilizada)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // chifres do capacete
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 150, -60); ctx.lineTo(k * 250, -420); ctx.lineTo(k * 300, -400); ctx.lineTo(k * 230, -20); ctx.closePath(); ctx.fillStyle = '#4b1f7a'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-250, 320); ctx.lineTo(-270, -80); ctx.quadraticCurveTo(-230, -300, 0, -320); ctx.quadraticCurveTo(230, -300, 270, -80); ctx.lineTo(250, 320); ctx.closePath(); const g = ctx.createLinearGradient(-270, 0, 270, 0); g.addColorStop(0, '#7a3cc0'); g.addColorStop(.55, '#5a2a92'); g.addColorStop(.56, '#3d1a66'); g.addColorStop(1, '#2e134f'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.stroke();
  // rosto
  ctx.beginPath(); ctx.moveTo(-160, -120); ctx.quadraticCurveTo(0, -170, 160, -120); ctx.lineTo(150, 180); ctx.quadraticCurveTo(0, 300, -150, 180); ctx.closePath(); const f = ctx.createLinearGradient(0, -150, 0, 260); f.addColorStop(0, '#9fb0c8'); f.addColorStop(1, '#4e5d78'); ctx.fillStyle = f; ctx.fill(); ctx.lineWidth = 10; ctx.stroke();
  ctx.save(); ctx.shadowColor = '#bfe2ff'; ctx.shadowBlur = 50 * eye; ctx.fillStyle = `rgba(230,245,255,${.5 + .5 * eye})`; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 70, -30, 46, 20, k * .15, 0, 7); ctx.fill(); } ctx.restore();
  ctx.lineWidth = 12; ctx.strokeStyle = '#000'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 20, -70); ctx.lineTo(k * 130, -86); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-60, 150); ctx.quadraticCurveTo(0, 130, 60, 150); ctx.stroke();
  ctx.restore();
}
function baby(ctx, x, y, s, t, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 260); g.addColorStop(0, `rgba(255,255,255,${.6 * glow})`); g.addColorStop(.4, `rgba(120,200,255,${.4 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 260, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, 40, 110, 70, 0, 0, 7); ctx.fillStyle = FFC.blue; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke(); emblem4(ctx, 30, 50, 22);
  ctx.beginPath(); ctx.arc(-40, -20, 62, 0, 7); ctx.fillStyle = '#f3c7a6'; ctx.fill(); ctx.stroke();
  const b = ((t * .3) % 1) < .04; ctx.fillStyle = '#000'; for (const k of [-1, 1]) { if (b) ctx.fillRect(-40 + k * 22 - 8, -24, 16, 4); else { ctx.beginPath(); ctx.arc(-40 + k * 22, -22, 7, 0, 7); ctx.fill(); } }
  ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-40, 0, 12, .3, 2.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -80); ctx.quadraticCurveTo(-30, -100, -20, -78); ctx.stroke();
  ctx.restore(); }
function planet828(ctx, x, y, r, t, p) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  const g = ctx.createRadialGradient(-r * .3, -r * .3, 10, 0, 0, r); g.addColorStop(0, '#9fe3d0'); g.addColorStop(1, '#1d6b74'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke();
  ctx.save(); ctx.rotate(-.3); ctx.lineWidth = 16; ctx.strokeStyle = '#ffb347'; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.6, r * .35, 0, .1, Math.PI - .1); ctx.stroke(); ctx.restore();
  txt(ctx, 'TERRA', 0, -r * .18, { f: 'Bebas', s: r * .42, fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); txt(ctx, '828', 0, r * .3, { f: 'Anton', s: r * .62, fill: C.yel, stroke: '#000', sw: 10 });
  ctx.restore(); }
function stars(ctx, t, n = 90, a = .8) { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 50) * H, tw = .5 + .5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,255,${a * tw * rnd(i + 3)})`; ctx.fillRect(x, y, 3 + rnd(i) * 3, 3 + rnd(i) * 3); } }
function card(ctx, cx, cy, p, id, actor, role, t, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.rotate((o.rot || 0) * (1 - p)); ctx.scale(p, p);
  ctx.fillStyle = '#000'; ctx.fillRect(-212, -202, 440, 420); ctx.beginPath(); ctx.rect(-220, -210, 440, 420); ctx.fillStyle = o.bg || '#1b3f7a'; ctx.fill(); ctx.save(); ctx.clip(); halftone(ctx, .25, true);
  ctx.save(); ctx.translate(0, 330); ctx.scale(.56, .56); drawChar(ctx, id, { t, seed: cx, mouth: 'smile', flame: id === 'johnny' ? 1 : 0, pose: { armL: [.3, .2], armR: [.3, .2] } }); ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,.82)'; ctx.fillRect(-220, 112, 440, 98); txt(ctx, actor, 0, 146, { f: 'Bebas', s: 52, fill: '#fff', max: 410, ls: 2 }); txt(ctx, role, 0, 190, { f: 'Bebas', s: 34, fill: C.yel, ls: 4, max: 410 }); ctx.restore();
  ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeRect(-220, -210, 440, 420); ctx.restore(); }

// 1) GANCHO
SC.push({ t0: 0, t1: T.terra, draw(ctx, t) {
  const tQ = findW('Quarteto'), tV = findW('Vingadores'), tD = findW('Destino?');
  burst(ctx, W / 2, 620, '#0b2350', '#10306b', t, 28, .06); radial(ctx, W / 2, 620, 900, 'rgba(90,160,255,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  const out = lin(t, tV - .15, tV + .25);
  ctx.save(); ctx.globalAlpha = 1 - out * .85; bigEmblem(ctx, W / 2, 560, 190, t, pop(t, tQ - .05, .45));
  title2(ctx, 'QUARTETO', 'FANTÁSTICO', 960, pop(t, findW('Fantástico') - .05, .35), { c2: '#7fc0ff', sh2: '#0b2350' }); ctx.restore();
  const d = eo(lin(t, tV - .15, tV + .7));
  if (d > 0) { ctx.save(); ctx.globalAlpha = d * .8; ctx.fillStyle = '#021006'; ctx.fillRect(0, 0, W, H); ctx.restore(); radial(ctx, W / 2, 1000, 1000 * d, 'rgba(40,220,110,.35)', 'rgba(0,0,0,0)');
    char(ctx, 'doom', W / 2, mix(2300, 1760, d), 1.1, { t, glow: .4 + .6 * Math.abs(Math.sin(t * 3)), pose: { armL: [.5, .6], armR: [.5, .6] }, energy: 'rgba(60,255,130,.85)', seed: 3 });
    title2(ctx, 'VINGADORES:', 'DOUTOR DESTINO', 330, pop(t, tV - .05, .4), { c2: FFC.green, sh: '#0a5a2a', sh2: '#000', s1: 130, s2: 120 });
    const q = pop(t, tD - .05, .3); if (q > 0) { ctx.save(); ctx.translate(890, 660); ctx.rotate(.15); ctx.scale(q, q); txt(ctx, '?', 0, 0, { f: 'Bangers', s: 260, fill: C.yel, stroke: '#000', sw: 16, shadow: C.red, sx: 10, sy: 10 }); ctx.restore(); }
  }
} });
// 2) Terra-828: a família
const FAM = [['reed', 'Reed', 175, 'REED'], ['sue', 'Sue', 410, 'SUE'], ['johnny', 'Johnny', 650, 'JOHNNY'], ['thing', 'Ben', 905, 'BEN']];
SC.push({ t0: T.terra, t1: T.retro, draw(ctx, t) {
  const tT = findW('Terra', 11);
  ctx.fillStyle = '#060b1e'; ctx.fillRect(0, 0, W, H); stars(ctx, t); radial(ctx, W / 2, 900, 900, 'rgba(63,127,214,.35)', 'rgba(0,0,0,0)');
  // portal
  ctx.save(); ctx.translate(W / 2, 980); for (let k = 0; k < 5; k++) { ctx.rotate(t * (k % 2 ? .6 : -.5)); ctx.strokeStyle = k % 2 ? 'rgba(127,192,255,.5)' : 'rgba(255,196,46,.4)'; ctx.lineWidth = 10 - k; ctx.beginPath(); ctx.ellipse(0, 0, 470 - k * 30, 470 - k * 30, 0, 0, 5.5); ctx.stroke(); } ctx.restore();
  const pt = pop(t, T.terra, .4), sw = lin(t, tT - .2, tT + .1);
  ctx.save(); ctx.globalAlpha = 1 - sw; title2(ctx, 'ELES NEM SÃO', 'DO NOSSO MUNDO!', 300, pt); ctx.restore();
  planet828(ctx, W / 2, 330, 175, t, pop(t, tT - .1, .45));
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 1255, W, 12);
  for (const [id, w, x, nm] of FAM) {
    const tw = findW(w, 7); const p = eob(lin(t, tw - .2, tw + .25)); if (p <= 0) continue; const lt = t - tw;
    ctx.save(); ctx.globalAlpha = id === 'sue' ? cl(.45 + .55 * Math.abs(Math.sin(lt * 2.2 + .6))) : 1;
    shadowE(ctx, x, 1260, 90);
    const pose = id === 'reed' ? { armL: [.3, .2], armR: [2.5, .2], stretchR: 1 + .9 * eo(lin(lt, .1, .6)) } : id === 'thing' ? { armL: [1.2, 1.4], armR: [1.2, 1.4], crouch: .2 } : id === 'johnny' ? { armL: [2.6, .2], armR: [2.6, .2] } : { armL: [.6, 1.6], armR: [.3, .2] };
    char(ctx, id, x, 1260 + (1 - p) * 300, id === 'thing' ? .5 : .55, { t, pose, seed: x, flame: id === 'johnny' ? eo(lin(lt, .1, .4)) : 0, mouth: id === 'thing' ? 'flat' : 'smile' });
    ctx.restore();
    tag(ctx, nm, x, 1330, p, id === 'thing' ? FFC.orange : '#7fc0ff', -.04, 44);
  }
} });
// 3) Retrofuturista, anos 60
SC.push({ t0: T.retro, t1: T.galac, draw(ctx, t) {
  const tR = findW('retrofuturista'), tA = findW('anos'); const lt = t - T.retro;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f6f77'); g.addColorStop(.5, '#7fd3c4'); g.addColorStop(.72, '#ffd29a'); g.addColorStop(1, '#f28a3c'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // estrelinhas atômicas
  for (let i = 0; i < 10; i++) { const x = rnd(i) * W, y = 120 + rnd(i + 9) * 700, s = 18 + rnd(i + 4) * 26, r = t * (1 + rnd(i)); ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.stroke(); } ctx.restore(); }
  // prédios "googie"
  const B = [[90, 760, 120], [260, 600, 90], [450, 480, 140], [660, 640, 100], [860, 520, 130], [1010, 780, 90]];
  B.forEach(([x, top, w], i) => { const yb = 1500, par = lt * 10 * (i % 2 ? 1 : -1); ctx.save(); ctx.translate(par, 0); ctx.fillStyle = i % 2 ? '#e8e0c8' : '#f5efe0'; ctx.strokeStyle = '#1b2a33'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - w * .3, yb); ctx.lineTo(x - w * .2, top); ctx.lineTo(x + w * .2, top); ctx.lineTo(x + w * .3, yb); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, top - 30, w * .75, w * .22, 0, 0, 7); ctx.fillStyle = i % 2 ? '#ff7a59' : '#3f7fd6'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, top - 50); ctx.lineTo(x, top - 150); ctx.stroke(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x, top - 150, 12, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(27,42,51,.35)'; for (let k = 0; k < 6; k++) ctx.fillRect(x - w * .12, top + 60 + k * 120, w * .24, 40); ctx.restore(); });
  ctx.fillStyle = '#1b2a33'; ctx.fillRect(0, 1500, W, H - 1500);
  // carro voador
  const cx = mix(-200, W + 200, ((lt * .22) % 1)), cy = 860 + Math.sin(lt * 2) * 20; ctx.save(); ctx.translate(cx, cy); ctx.beginPath(); ctx.ellipse(0, 0, 130, 34, 0, 0, 7); ctx.fillStyle = '#ff7a59'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(10, -24, 60, 40, 0, Math.PI, 0); ctx.fillStyle = 'rgba(200,240,255,.8)'; ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,200,80,.8)'; ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-200 - Math.sin(lt * 30) * 10, -10); ctx.lineTo(-200, 10); ctx.fill(); ctx.restore();
  // Johnny voando em chamas
  const jx = mix(1200, 760, eo(lin(t, T.retro + .2, T.retro + 1.2))); ctx.save(); ctx.translate(jx, 420 + Math.sin(lt * 3) * 18); ctx.rotate(-.5); ctx.scale(.38, .38); drawChar(ctx, 'johnny', { t, flame: 1, pose: { armL: [2.9, .1], armR: [2.9, .1], spread: 10 }, mouth: 'smirk' }); ctx.restore();
  // Coisa acenando
  shadowE(ctx, 300, 1720, 150); char(ctx, 'thing', 300, 1720, .82, { t, mouth: 'smile', pose: { armL: [.4, .3], armR: [2.5 + Math.sin(t * 8) * .2, .5] }, seed: 7 });
  tag(ctx, 'RETROFUTURISTA', 700, 1150, pop(t, tR - .1, .35), '#fff6d8', .04, 62);
  const a = pop(t, tA - .1, .4); if (a > 0) { ctx.save(); ctx.translate(760, 1320); ctx.rotate(-.08); ctx.scale(a, a); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(8, 8, 150, 0, 7); ctx.fill(); ctx.fillStyle = '#ff7a59'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, 'ANOS', 0, -50, { f: 'Bebas', s: 70, fill: '#fff', ls: 6 }); txt(ctx, '60', 0, 40, { f: 'Anton', s: 140, fill: '#fff6d8', stroke: '#000', sw: 10 }); ctx.restore(); }
} });
// 4) Primeiros Passos × Galactus
SC.push({ t0: T.galac, t1: T.fam, draw(ctx, t) {
  const tG = findW('Galactus'), tDv = findW('devorador'); const lt = t - T.galac;
  ctx.fillStyle = '#12051f'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 70, .6); radial(ctx, W / 2, 620, 900, 'rgba(163,91,255,.35)', 'rgba(0,0,0,0)');
  const rise = eo(lin(t, T.galac, T.galac + 1.2)); const shake = t > tG && t < tG + .4 ? Math.sin(t * 80) * 10 * (1 - (t - tG) / .4) : 0;
  galactus(ctx, W / 2 + shake, mix(1100, 700, rise), 1.05 + lt * .02, t, .4 + .6 * lin(t, tG - .2, tG + .2));
  // planeta sendo devorado
  const dv = lin(t, tDv - .2, tDv + 1.2); if (dv > 0) { ctx.save(); ctx.translate(W / 2, 980); ctx.globalAlpha = 1 - dv * .3; const r = 90 * (1 - dv * .5); ctx.fillStyle = '#2a7fd6'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.stroke(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 18; i++) { const a = rnd(i) * 6.283, d = r + dv * 400 * rnd(i + 2); ctx.fillStyle = `rgba(190,230,255,${.8 - dv * .6})`; ctx.fillRect(Math.cos(a) * d - 6, -Math.abs(Math.sin(a)) * d * 1.6 - 6, 12, 12); } ctx.restore(); }
  // penhasco + a equipe de costas para a câmera
  ctx.fillStyle = '#0a0410'; ctx.beginPath(); ctx.moveTo(0, 1300); ctx.lineTo(380, 1270); ctx.lineTo(700, 1290); ctx.lineTo(W, 1260); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  [['reed', 230], ['sue', 430], ['johnny', 650], ['thing', 860]].forEach(([id, x], i) => { char(ctx, id, x, 1290, id === 'thing' ? .4 : .42, { t, seed: i + 40, flame: id === 'johnny' ? 1 : 0, mouth: 'frown', angry: .6, look: 0, pose: id === 'sue' ? { armL: [2.2, .1], armR: [2.2, .1] } : id === 'thing' ? { armL: [1.1, 1.4], armR: [1.1, 1.4], crouch: .3 } : { armL: [.5, .4], armR: [.5, .4] } }); });
  // campo de força da Sue
  ctx.save(); ctx.globalAlpha = .35 + .1 * Math.sin(t * 5); ctx.strokeStyle = '#9fd8ff'; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(160,220,255,.15)'; ctx.beginPath(); ctx.ellipse(540, 1170, 470, 220, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.restore();
  title2(ctx, 'PRIMEIROS', 'PASSOS (2025)', 230, pop(t, T.galac, .4), { s1: 96, s2: 96, c2: '#7fc0ff', sh2: '#000' });
  tag(ctx, 'GALACTUS', W / 2, 930, pop(t, tG - .05, .35), '#c9a6ff', -.04, 76);
  if (dv > 0) tag(ctx, 'DEVORADOR DE MUNDOS', W / 2, 1020, pop(t, tDv, .35), '#fff', .03, 44);
} });
// 5) Franklin nasce
SC.push({ t0: T.fam, t1: T.post, draw(ctx, t) {
  const tF = findW('Franklin'), tI = findW('integrante'), tR = findW('Reed', 23);
  burst(ctx, W / 2, 1000, '#ffd7a8', '#ffe6c6', t, 26, .04); halftone(ctx, .15);
  for (let i = 0; i < 9; i++) { const ph = (t * .25 + rnd(i)) % 1, x = 120 + rnd(i + 3) * 840, y = 1300 - ph * 1100; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = Math.sin(ph * Math.PI) * .8; ctx.scale(1.4, 1.4); ctx.fillStyle = '#ff5a7a'; ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-28, -8, -12, -30, 0, -14); ctx.bezierCurveTo(12, -30, 28, -8, 0, 12); ctx.fill(); ctx.restore(); }
  shadowE(ctx, 290, 1720, 170); char(ctx, 'reed', 290, 1720, .9, { t, mouth: 'smile', look: 1, pose: { armL: [.3, .2], armR: [1.3, 1.1], tilt: .08 }, seed: 11 });
  shadowE(ctx, 790, 1720, 150); char(ctx, 'sue', 790, 1720, .9, { t, mouth: 'smile', look: -1, flip: true, pose: { armL: [.3, .2], armR: [1.3, 1.2], tilt: .08 }, seed: 12 });
  const bp = pop(t, tF - .4, .5); if (bp > 0) baby(ctx, 545, 1150 - 10 * Math.sin(t * 2), .95 * bp, t, .5);
  const pl = pop(t, findW('ganhou') - .05, .35); if (pl > 0 && t < tF) { ctx.save(); ctx.translate(W / 2, 420); ctx.scale(pl, pl); txt(ctx, '+1', 0, 0, { f: 'Anton', s: 260, fill: '#fff', stroke: '#000', sw: 18, shadow: '#ff5a7a', sx: 12, sy: 12 }); ctx.restore(); }
  const fp = pop(t, tF - .05, .4); if (fp > 0) title2(ctx, 'FRANKLIN', 'RICHARDS', 330, fp, { c2: '#7fc0ff', sh2: '#0b2350', s1: 130, s2: 120 });
  tag(ctx, 'FILHO DE REED E SUE', W / 2, 560, pop(t, tR - .1, .35), '#fff', .03, 50);
} });
// 6) Cena pós-créditos
SC.push({ t0: T.post, t1: T.cast, draw(ctx, t) {
  const tC = findW('cena'), tFg = findW('figura'), tV = findW('verde'), tD = findW('Doutor', 30);
  ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, W, H);
  // janela com luar
  ctx.save(); ctx.fillStyle = 'rgba(120,160,220,.18)'; ctx.beginPath(); ctx.moveTo(140, 360); ctx.lineTo(460, 360); ctx.lineTo(760, 1700); ctx.lineTo(-200, 1700); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#2a3550'; ctx.lineWidth = 14; ctx.strokeRect(140, 360, 320, 420); ctx.beginPath(); ctx.moveTo(300, 360); ctx.lineTo(300, 780); ctx.moveTo(140, 570); ctx.lineTo(460, 570); ctx.stroke(); ctx.fillStyle = 'rgba(220,235,255,.85)'; ctx.beginPath(); ctx.arc(380, 450, 40, 0, 7); ctx.fill();
  // berço
  ctx.save(); ctx.translate(330, 1380); ctx.fillStyle = '#2b2f3a'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.fillRect(-220, -40, 440, 200); ctx.strokeRect(-220, -40, 440, 200); for (let i = -4; i <= 4; i++) { ctx.fillRect(i * 48 - 6, -200, 12, 170); } ctx.fillRect(-230, -220, 460, 26); ctx.strokeRect(-230, -220, 460, 26); ctx.restore();
  baby(ctx, 330, 1250, .7, t, .25);
  // Destino surge das sombras
  const ap = eo(lin(t, tFg - .3, tV + .6)), rv = lin(t, tD - .2, tD + .3);
  if (ap > 0) { ctx.save(); ctx.globalAlpha = ap; char(ctx, 'doom', 790, 1760, 1.0, { t, flip: true, glow: rv, pose: { armL: [.3, .15], armR: [.9 * ap, .9] }, seed: 13 }); if (rv < 1) { ctx.globalAlpha = ap * (1 - rv) * .85; ctx.fillStyle = '#05070c'; ctx.fillRect(480, 300, 600, 1500); } ctx.restore(); }
  // tarja "pós-créditos"
  const tp = pop(t, tC - .1, .35) * (1 - rv); if (tp > 0) { ctx.save(); ctx.translate(W / 2, 220); ctx.scale(tp, tp); ctx.fillStyle = '#000'; ctx.fillRect(-330, -55, 660, 110); ctx.lineWidth = 4; ctx.strokeStyle = '#ddd'; ctx.strokeRect(-330, -55, 660, 110); txt(ctx, 'CENA PÓS-CRÉDITOS', 0, 4, { f: 'Bebas', s: 72, fill: '#eee', ls: 8 }); ctx.restore(); }
  tag(ctx, 'CAPA VERDE...', 760, 480, pop(t, tV - .1, .3) * (1 - rv), '#9fffc4', .04, 58);
  if (rv > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; radial(ctx, 790, 1100, 700 * rv, 'rgba(40,220,110,.25)', 'rgba(0,0,0,0)'); ctx.restore(); title2(ctx, 'DOUTOR', 'DESTINO', 420, pop(t, tD - .05, .4), { s1: 150, s2: 170, c2: FFC.green, sh2: '#000' }); }
  vign(ctx, .55);
} });
// 7) O elenco volta + 3 universos
const CAST = [['reed', 'Pedro', 'PEDRO PASCAL', 'REED RICHARDS', 290, 640], ['sue', 'Vanessa', 'VANESSA KIRBY', 'SUE STORM', 790, 640], ['johnny', 'Joseph', 'JOSEPH QUINN', 'JOHNNY STORM', 290, 1090], ['thing', 'Ebon', 'EBON MOSS-BACHRACH', 'BEN GRIMM', 790, 1090]];
SC.push({ t0: T.cast, t1: T.ques, draw(ctx, t) {
  const tV = findW('Vingadores', 37), tX = findW('X-Men');
  burst(ctx, W / 2, 900, '#0b2350', '#0f2d66', t, 30, .03); halftone(ctx, .3, true);
  const mv = eio(lin(t, tV - .3, tV + .2));
  title2(ctx, 'O QUARTETO', 'ESTÁ DE VOLTA', 250, pop(t, T.cast, .4) * (1 - mv), { s1: 110, s2: 110, c2: '#7fc0ff', sh2: '#0b2350' });
  ctx.save(); ctx.globalAlpha = 1 - mv; CAST.forEach(([id, w, actor, role, x, y], i) => card(ctx, x, y - mv * 200, pop(t, findW(w, 31) - .15, .4) * (1 - mv * .4), id, actor, role, t, { rot: i % 2 ? .3 : -.3, bg: id === 'thing' ? '#7a3a12' : '#1b3f7a' })); ctx.restore();
  if (mv > 0) { // três universos colidem
    const U = [['QUARTETO', FFC.blue, 270, 'ff'], ['VINGADORES', '#c4161c', 810, 'av'], ['X-MEN', C.yel, 540, 'x']];
    U.forEach(([nm, col, x, k], i) => { const tw = k === 'x' ? tX : (k === 'av' ? tV : tV - .3); const p = pop(t, tw - .1, .4); if (p <= 0) return; const y = k === 'x' ? 1060 : 700; const pull = eo(lin(t, tX + .2, tX + .9)); const px = mix(x, 540, pull * .35), py = mix(y, 860, pull * .35);
      ctx.save(); ctx.translate(px, py); ctx.scale(p, p); ctx.rotate(t * (i % 2 ? .8 : -.8)); for (let r = 0; r < 3; r++) { ctx.strokeStyle = col; ctx.globalAlpha = .9 - r * .25; ctx.lineWidth = 14 - r * 4; ctx.beginPath(); ctx.arc(0, 0, 230 - r * 26, r, r + 5.2); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(px, py); ctx.scale(p, p); ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fillStyle = '#0a0f22'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.stroke();
      if (k === 'ff') emblem4(ctx, 0, -10, 90);
      else if (k === 'av') { ctx.beginPath(); ctx.arc(0, -10, 95, 0, 7); ctx.fillStyle = '#c4161c'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -10, 66, 0, 7); ctx.fillStyle = '#eee'; ctx.fill(); ctx.beginPath(); ctx.arc(0, -10, 44, 0, 7); ctx.fillStyle = '#1f4fa8'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 16 : 40, a = j / 10 * 6.283 - Math.PI / 2; ctx.lineTo(Math.cos(a) * r, -10 + Math.sin(a) * r); } ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(0, -10, 95, 0, 7); ctx.fillStyle = C.yel; ctx.fill(); ctx.stroke(); ctx.lineWidth = 34; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(50, 40); ctx.moveTo(50, -60); ctx.lineTo(-50, 40); ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = C.red; ctx.stroke(); }
      txt(ctx, nm, 0, 115, { f: 'Bangers', s: 56, fill: '#fff', stroke: '#000', sw: 10, ls: 2 }); ctx.restore(); });
    title2(ctx, 'TRÊS EQUIPES,', 'UM MULTIVERSO', 250, pop(t, tV - .1, .4), { s1: 100, s2: 110, c2: C.yel });
    const fl = lin(t, tX + .5, tX + .8) * (1 - lin(t, tX + .8, tX + 1.1)); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; ctx.fillRect(0, 0, W, H); }
  }
} });
// 8) A pergunta + teoria dos fãs
SC.push({ t0: T.ques, t1: T.rel, draw(ctx, t) {
  const tM = findW('Muitos'), tVi = findW('Victor'), tT = findW('Terra', 44), tS = findW('só', 47);
  const th = eio(lin(t, tM - .2, tM + .3));
  // fundo dividido verde × azul
  ctx.fillStyle = '#04170b'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.moveTo(W * .62, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W * .45, H); ctx.closePath(); ctx.fillStyle = mix(0, 1, th) > .5 ? '#0e3a3e' : '#0b2350'; ctx.fill(); ctx.restore(); halftone(ctx, .3, true);
  // Destino (esq.) encara Franklin (dir.)
  shadowE(ctx, 330, 1720, 190); char(ctx, 'doom', 330, 1720, .95, { t, glow: .6 + .4 * Math.sin(t * 4), look: 1, pose: { armL: [.3, .15], armR: [1.6, .5] }, energy: 'rgba(60,255,130,.8)', energyHand: 1, seed: 14 });
  if (th < 1) { ctx.save(); ctx.globalAlpha = 1 - th; baby(ctx, 800, 1050, .9, t, .6 + .3 * Math.sin(t * 3)); ctx.restore(); }
  const q = pop(t, findW('pergunta') - .1, .4) * (1 - th); if (q > 0) { ctx.save(); ctx.translate(800, 650 + Math.sin(t * 3) * 14); ctx.rotate(.12); ctx.scale(q, q); txt(ctx, '?', 0, 0, { f: 'Bangers', s: 340, fill: C.yel, stroke: '#000', sw: 18, shadow: C.red, sx: 12, sy: 12 }); ctx.restore(); }
  title2(ctx, 'O QUE DESTINO', 'QUER COM FRANKLIN?', 250, pop(t, T.ques + .2, .4) * (1 - th), { s1: 100, s2: 96, c2: FFC.green, sh2: '#000' });
  if (th > 0) {
    tag(ctx, 'TEORIA DOS FÃS', W / 2, 220, pop(t, tM - .05, .35), C.yel, -.04, 74);
    const vp = pop(t, tVi - .1, .4); if (vp > 0) { ctx.save(); ctx.translate(W / 2, 400); ctx.scale(vp, vp); txt(ctx, 'VICTOR VON DOOM', 0, 0, { f: 'Anton', s: 100, fill: FFC.green, stroke: '#000', sw: 14, shadow: '#000', sx: 8, sy: 8, max: 980 }); ctx.restore(); }
    // seta para a Terra-828
    const ap = eo(lin(t, tT - .3, tT + .2)); planet828(ctx, 790, 820, 150, t, pop(t, tT - .25, .45));
    if (ap > 0) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.setLineDash([26, 18]); ctx.beginPath(); ctx.moveTo(420, 900); ctx.quadraticCurveTo(520, 760, mix(420, 620, ap), mix(900, 820, ap)); ctx.stroke(); ctx.restore(); txt(ctx, '?', 560, 690, { f: 'Bangers', s: 130 * ap, fill: '#fff', stroke: '#000', sw: 10 }); }
    const sp = pop(t, tS - .05, .4); if (sp > 0) { ctx.save(); ctx.translate(780, 1130); ctx.rotate(-.12); ctx.scale(sp, sp); ctx.lineWidth = 10; ctx.strokeStyle = C.red; ctx.strokeRect(-240, -80, 480, 160); txt(ctx, 'SÓ O FILME', 0, -26, { f: 'Anton', s: 72, fill: C.red }); txt(ctx, 'VAI RESPONDER', 0, 42, { f: 'Anton', s: 60, fill: C.red, max: 450 }); ctx.restore(); }
  }
} });
// 9) Estreia
SC.push({ t0: T.rel, t1: T.cta, draw(ctx, t) {
  const t16 = findW('16'), tCi = findW('cinemas');
  burst(ctx, W / 2, 900, '#03140a', '#062414', t, 30, .05); radial(ctx, W / 2, 900, 1000, 'rgba(40,220,110,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  ctx.save(); ctx.globalAlpha = .55; char(ctx, 'doom', W / 2, 1900, 1.5, { t, glow: .5 + .5 * Math.abs(Math.sin(t * 3)), pose: { armL: [.6, .7], armR: [.6, .7] }, seed: 15 }); ctx.restore();
  title2(ctx, 'VINGADORES:', 'DOUTOR DESTINO', 260, pop(t, T.rel, .4), { c2: FFC.green, sh: '#0a5a2a', sh2: '#000', s1: 120, s2: 115 });
  const cp = pop(t, t16 - .1, .45); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 760); ctx.rotate(-.05); ctx.scale(cp, cp); ctx.fillStyle = '#000'; ctx.fillRect(-222, -202, 460, 440); ctx.fillStyle = '#fff'; ctx.fillRect(-230, -210, 460, 440); ctx.fillStyle = C.red; ctx.fillRect(-230, -210, 460, 120); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeRect(-230, -210, 460, 440); txt(ctx, 'DEZEMBRO', 0, -148, { f: 'Bebas', s: 80, fill: '#fff', ls: 8 }); txt(ctx, '16', 0, 80, { f: 'Anton', s: 260, fill: '#111' }); for (const k of [-1, 1]) { ctx.fillStyle = '#333'; ctx.beginPath(); ctx.roundRect(k * 120 - 14, -240, 28, 70, 14); ctx.fill(); } ctx.restore(); }
  tag(ctx, 'NOS CINEMAS DO BRASIL', W / 2, 1110, pop(t, tCi - .1, .35), C.yel, .03, 60);
} });
// 10) CTA
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tC = findW('Comenta'); const lt = t - T.cta;
  burst(ctx, W / 2, 900, '#0b2350', '#10306b', t, 30, .06); radial(ctx, W / 2, 900, 900, 'rgba(90,160,255,.35)', 'rgba(0,0,0,0)'); halftone(ctx, .3, true);
  title2(ctx, 'O QUARTETO SALVA', 'O MULTIVERSO?', 250, pop(t, T.cta, .4), { s1: 96, s2: 120, c2: C.yel });
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 1250, W, 14);
  [['reed', 180, { armL: [.3, .2], armR: [2.4, .2], stretchR: 1.5 }], ['sue', 410, { armL: [2.3, .2], armR: [2.3, .2] }], ['johnny', 650, { armL: [2.8, .1], armR: [2.8, .1] }], ['thing', 900, { armL: [1.2, 1.5], armR: [2.7, .2] }]].forEach(([id, x, pose], i) => { const p = pop(t, T.cta + .15 + i * .1, .4); if (p <= 0) return; char(ctx, id, x, 1260 + (1 - p) * 400, id === 'thing' ? .5 : .55, { t, pose, seed: i + 60, flame: id === 'johnny' ? 1 : 0, mouth: id === 'thing' ? 'shout' : 'smile' }); });
  if (lt > .2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(160,220,255,.12)'; ctx.beginPath(); ctx.ellipse(410, 1030, 150, 260, 0, 0, 7); ctx.fill(); ctx.restore(); }
  const cp = pop(t, tC - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 1610); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-220, -75, 440, 140, 40); ctx.moveTo(-60, 65); ctx.lineTo(-100, 115); ctx.lineTo(-20, 65); ctx.fill(); ctx.stroke(); txt(ctx, 'COMENTA AQUI!', 0, -4, { f: 'Bangers', s: 74, fill: '#111' }); ctx.restore(); }
  const ep = pop(t, tC + .9, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1790); ctx.rotate(-.04); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 84, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore(); }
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
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'QUARTETO × DOUTOR DESTINO', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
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

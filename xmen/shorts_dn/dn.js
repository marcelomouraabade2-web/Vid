// Short vertical 1080×1920 — "Duna Parte Três em 1 minuto". window.grab(t) → JPEG.
const W = 1080, H = 1920;
{ const P = CanvasRenderingContext2D.prototype; if (!P._safe) { P._safe = 1; const e = P.ellipse, a = P.arc; P.ellipse = function (x, y, rx, ry, ...r) { return e.call(this, x, y, Math.max(0, rx), Math.max(0, ry), ...r); }; P.arc = function (x, y, r, ...o) { return a.call(this, x, y, Math.max(0, r), ...o); }; } }
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS; const OFF = 0.3; // voz começa em OFF
export const TOTAL = 57.1;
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
function shadowE(ctx, x, y, w) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * .16, 0, 0, 7); ctx.fill(); ctx.restore(); }
const pop = (t, t0, d = .35) => eob(lin(t, t0, t0 + d));
const wave = (t, a = 1, f = 2) => Math.sin(t * f) * a;
// ───────── cenas — Duna Parte Três em 1 minuto (motion graphics, silhuetas)
const D = { spice: '#ff9a2e', blue: '#46c2ff', gold: '#f2c14e', blood: '#e01822' };
const T = {
  title: findW('Duna'), p1: findW('Na'), p2: findW('Na', 16), mes: findW('Mas'), agora: findW('Agora'), contra: findW('E', 32.5),
  rob: findW('Robert'), jas: findW('Jason'), anya: findW('E', 42.9), frank: findW('Frank'), pre: findW('Pré-estreias'), cta: findW('E', 53),
};
const SC = [];
// ── helpers visuais
function camZ(ctx, z, dx = 0, dy = 0) { ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2 + dx, -H / 2 + dy); }
function shakeAt(t, t0, a = 16, d = .5) { const k = lin(t, t0, t0 + d); if (k <= 0 || k >= 1) return [0, 0]; return [a * (1 - k) * Math.sin(t * 93), a * (1 - k) * Math.cos(t * 71)]; }
function sky(ctx, cs, y1 = H) { const g = ctx.createLinearGradient(0, 0, 0, y1); cs.forEach((c, i) => g.addColorStop(i / (cs.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function sun(ctx, x, y, r, col = '255,150,80') { const g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 3.2); g.addColorStop(0, `rgba(${col},.55)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); const d = ctx.createRadialGradient(x - r * .2, y - r * .2, 0, x, y, r); d.addColorStop(0, '#fff1d6'); d.addColorStop(1, `rgb(${col})`); ctx.fillStyle = d; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function stars(ctx, t, n = 140, a = .8) { for (let i = 0; i < n; i++) { const tw = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,240,220,${a * tw * rnd(i + 3)})`; const s = 1.5 + rnd(i) * 3; ctx.fillRect(rnd(i) * W, rnd(i + 50) * H, s, s); } }
function ridgeY(x, k, t, y0, o = {}) { const gap = o.gap || 120, A = (o.amp || 70) * (1 + k * .25), ph = k * 1.7 + t * (o.speed ?? 10) * (k + 1) * .004; return y0 + k * gap - A * (.6 * Math.sin(x * .004 + ph) + .4 * Math.sin(x * .0093 + ph * 1.7 + k)); }
function dunes(ctx, t, y0, cols, o = {}, from = 0, to = cols.length) {
  for (let k = from; k < to; k++) { ctx.beginPath(); ctx.moveTo(-30, H + 10); for (let x = -30; x <= W + 30; x += 15) ctx.lineTo(x, ridgeY(x, k, t, y0, o)); ctx.lineTo(W + 30, H + 10); ctx.closePath(); ctx.fillStyle = cols[k]; ctx.fill();
    if (o.rim) { ctx.save(); ctx.beginPath(); for (let x = -30; x <= W + 30; x += 15) { const y = ridgeY(x, k, t, y0, o); x < -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = o.rim; ctx.globalAlpha = .55 / (k + 1); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); } }
}
function sandWind(ctx, t, a = .3, col = '255,210,150', n = 110, sp = 1) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const v = (500 + rnd(i) * 900) * sp, x = ((rnd(i + 7) * (W + 400) + t * v) % (W + 400)) - 200, y = rnd(i + 3) * H, l = 30 + rnd(i + 1) * 110; ctx.strokeStyle = `rgba(${col},${a * (.3 + rnd(i + 9) * .7)})`; ctx.lineWidth = 1.5 + rnd(i + 2) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + l * .06); ctx.stroke(); } ctx.restore(); }
function spiceDust(ctx, t, a = .8, n = 60, col = '255,160,60') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ph = (t * (.05 + rnd(i) * .08) + rnd(i + 3)) % 1; const x = rnd(i + 11) * W + Math.sin(t + i) * 30, y = H - ph * (H + 100); const r = 2 + rnd(i + 5) * 5; ctx.fillStyle = `rgba(${col},${a * Math.sin(ph * Math.PI) * (.4 + rnd(i) * .6)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.restore(); }
function sandSpray(ctx, x, y, w, t, k = 1) { ctx.save(); for (let i = 0; i < 110; i++) { const ph = (t * (.6 + rnd(i) * .8) + rnd(i + 4)) % 1; const a = -Math.PI / 2 + (rnd(i + 2) - .5) * 2.6; const v = w * (.4 + rnd(i + 6) * .9); const px = x + Math.cos(a) * v * ph * 1.6, py = y + Math.sin(a) * v * ph * 1.3 + ph * ph * w * 1.1; ctx.fillStyle = `rgba(222,170,110,${(1 - ph) * .85 * k})`; const s = 3 + rnd(i + 8) * 9; ctx.fillRect(px, py, s, s); } ctx.restore(); }
function vignette(ctx, a = .65) { const g = ctx.createRadialGradient(W / 2, H * .45, 350, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function rays(ctx, x, y, t, col = '255,200,110', a = .25, n = 16) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * .08); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const an = i / n * 6.283; ctx.fillStyle = `rgba(${col},${a * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an - .07) * 1800, Math.sin(an - .07) * 1800); ctx.lineTo(Math.cos(an + .07) * 1800, Math.sin(an + .07) * 1800); ctx.fill(); } ctx.restore(); }
// silhueta (pés em x,y; altura h). o: wind, eyes, eyeA, crown, arms, knife, sword, bare, col, glow, flip
function figure(ctx, x, y, h, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(h / 100 * (o.flip ? -1 : 1), h / 100); const wd = o.wind || 0; const col = o.col || '#0b0706'; ctx.fillStyle = col;
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.gb || 40; }
  ctx.beginPath();
  if (o.bare) { ctx.moveTo(-6, -82); ctx.lineTo(-17, -76); } else { ctx.moveTo(-10, -84); ctx.quadraticCurveTo(-11, -101, 0, -102); ctx.quadraticCurveTo(11, -101, 10, -84); ctx.lineTo(16, -74); }
  if (o.bare) { ctx.lineTo(-17, -76); ctx.quadraticCurveTo(-19, -40, -14, -2); ctx.lineTo(-5, 0); ctx.lineTo(-2, -36); ctx.lineTo(2, -36); ctx.lineTo(5, 0); ctx.lineTo(14, -2); ctx.quadraticCurveTo(19, -40, 17, -76); ctx.lineTo(6, -82); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(0, -90, 9, 0, 7); ctx.fill(); }
  else { ctx.quadraticCurveTo(21, -40, 22 + wd * 10, -2 + wd * 2); ctx.lineTo(6, 0); ctx.lineTo(3, -14); ctx.lineTo(-3, -14); ctx.lineTo(-6, 0); ctx.lineTo(-19 + wd * 4, 0); ctx.quadraticCurveTo(-20, -40, -16, -74); ctx.closePath(); ctx.fill();
    if (wd) { ctx.beginPath(); ctx.moveTo(18, -30); ctx.quadraticCurveTo(26 + wd * 8, -16, 30 + wd * 14, -6 + Math.sin(x) * 2); ctx.lineTo(22 + wd * 8, -2); ctx.closePath(); ctx.fill(); } }
  ctx.shadowBlur = 0; ctx.strokeStyle = col; ctx.lineCap = 'round';
  if (o.arms) { const w = o.arms === 2 ? Math.sin(o.t * 6 + x) * 4 : 0; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-13, -70); ctx.lineTo(-24 + w, -104); ctx.moveTo(13, -70); ctx.lineTo(24 - w, -104); ctx.stroke(); }
  if (o.knife) { ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(14, -58); ctx.lineTo(24, -48); ctx.stroke(); ctx.strokeStyle = '#f4ead2'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(24, -48); ctx.quadraticCurveTo(34, -58, 36, -74); ctx.stroke(); }
  if (o.sword) { ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(14, -72); ctx.lineTo(24, -104); ctx.stroke(); ctx.strokeStyle = o.sword; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(24, -104); ctx.lineTo(34, -150); ctx.stroke(); }
  if (o.crown) { ctx.fillStyle = D.gold; ctx.beginPath(); const cy = o.bare ? -97 : -101; ctx.moveTo(-9, cy); ctx.lineTo(-9, cy - 9); ctx.lineTo(-4.5, cy - 4); ctx.lineTo(0, cy - 12); ctx.lineTo(4.5, cy - 4); ctx.lineTo(9, cy - 9); ctx.lineTo(9, cy); ctx.closePath(); ctx.fill(); }
  if (o.eyes) { ctx.save(); ctx.fillStyle = o.eyes; ctx.shadowColor = o.eyes; ctx.shadowBlur = 16; ctx.globalAlpha = o.eyeA ?? 1; ctx.beginPath(); const ey = o.bare ? -91 : -88; ctx.ellipse(-3.6, ey, 2.4, 1.3, 0, 0, 7); ctx.ellipse(3.6, ey, 2.4, 1.3, 0, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function wormRise(ctx, x, y, r, k, t) { // verme de areia surgindo, curvado, boca em flor para a câmera
  if (k <= 0) return; const hgt = r * 4.4 * k, sway = Math.sin(t * 1.1) * r * .12, tx = x + r * .55 + sway, ty = y - hgt;
  ctx.save(); const g = ctx.createLinearGradient(x - r * 1.5, 0, x + r * 1.5, 0); g.addColorStop(0, '#24160b'); g.addColorStop(.38, '#a07a55'); g.addColorStop(.6, '#6a4a30'); g.addColorStop(1, '#170d06');
  const L = (u) => [mix(x, tx, u) - Math.sin(u * Math.PI) * r * .7, mix(y + 30, ty, u)]; const wid = u => r * mix(1.45, 1.05, u);
  ctx.fillStyle = g; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, [cx, cy] = L(u); ctx.lineTo(cx - wid(u), cy); } for (let i = 30; i >= 0; i--) { const u = i / 30, [cx, cy] = L(u); ctx.lineTo(cx + wid(u), cy); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,9,3,.6)'; ctx.lineWidth = r * .055; for (let i = 1; i < 14; i++) { const u = i / 14, [cx, cy] = L(u); ctx.beginPath(); ctx.ellipse(cx, cy, wid(u), r * .2, 0, .12, Math.PI - .12); ctx.stroke(); }
  // pétalas da boca
  for (let i = 0; i < 3; i++) { const an = -Math.PI / 2 + (i - 1) * 1.05; ctx.save(); ctx.translate(tx, ty); ctx.rotate(an + Math.PI / 2); const op = .75 + .25 * Math.sin(t * 2 + i);
    const pg = ctx.createLinearGradient(0, 0, 0, -r * 1.3); pg.addColorStop(0, '#5a3d26'); pg.addColorStop(1, '#a8845e'); ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-r * .62, -r * .2); ctx.quadraticCurveTo(-r * .55, -r * 1.05 * op, 0, -r * 1.35 * op); ctx.quadraticCurveTo(r * .55, -r * 1.05 * op, r * .62, -r * .2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#efdfbd'; for (let j = 0; j < 7; j++) { const u = (j + .5) / 7; const px = mix(-r * .5, r * .5, u), py = -r * .25 - Math.sin(u * Math.PI) * r * .65 * op; ctx.beginPath(); ctx.moveTo(px - r * .04, py); ctx.lineTo(px + r * .04, py); ctx.lineTo(px, py + r * .14); ctx.fill(); } ctx.restore(); }
  ctx.fillStyle = '#7a5638'; ctx.beginPath(); ctx.ellipse(tx, ty, r * 1.08, r * .66, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#140603'; ctx.beginPath(); ctx.ellipse(tx, ty, r * .94, r * .56, 0, 0, 7); ctx.fill();
  const gg = ctx.createRadialGradient(tx, ty, 0, tx, ty, r * .7); gg.addColorStop(0, 'rgba(255,150,50,.75)'); gg.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(tx, ty, r * .8, r * .48, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#efdfbd'; for (let ring = 0; ring < 4; ring++) { const rr = .9 - ring * .18, n = 34 - ring * 7; ctx.globalAlpha = 1 - ring * .22; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + ring * .2 + t * .3 * (ring % 2 ? -1 : 1); const px = tx + Math.cos(a) * r * rr, py = ty + Math.sin(a) * r * rr * .6, ix = tx + Math.cos(a) * r * (rr - .14), iy = ty + Math.sin(a) * r * (rr - .14) * .6, nx = -Math.sin(a) * r * .03, ny = Math.cos(a) * r * .018; ctx.beginPath(); ctx.moveTo(px - nx, py - ny); ctx.lineTo(px + nx, py + ny); ctx.lineTo(ix, iy); ctx.fill(); } }
  ctx.restore(); sandSpray(ctx, x, y, r * 1.8, t, k);
}
function wormRide(ctx, cx, by, len, th, t) { // dorso do verme com Paul montado
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([cx - len / 2 + u * len, by - Math.sin(u * Math.PI) * th * (1 + .06 * Math.sin(t * 4 + u * 9))]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); };
  path(); ctx.strokeStyle = '#3e2818'; ctx.lineWidth = 150; ctx.stroke(); path(); ctx.strokeStyle = '#8a6444'; ctx.lineWidth = 80; ctx.stroke();
  ctx.strokeStyle = 'rgba(30,16,8,.6)'; ctx.lineWidth = 7; for (let i = 2; i < 40; i += 2) { const [x, y] = pts[i], [x2, y2] = pts[i + 1]; const a = Math.atan2(y2 - y, x2 - x) + Math.PI / 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 75, y + Math.sin(a) * 75); ctx.lineTo(x - Math.cos(a) * 75, y - Math.sin(a) * 75); ctx.stroke(); }
  ctx.restore();
  const [rx, ry] = pts[20]; ctx.save(); ctx.strokeStyle = '#120a06'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(rx + 10, ry - 190); ctx.lineTo(rx + 90, ry - 60); ctx.moveTo(rx - 10, ry - 190); ctx.lineTo(rx - 80, ry - 60); ctx.stroke(); ctx.restore();
  figure(ctx, rx, ry - 62, 240, { wind: .8 + .2 * Math.sin(t * 6), eyes: D.blue, arms: 1 });
  sandSpray(ctx, pts[2][0], by + 20, 160, t); sandSpray(ctx, pts[38][0], by + 20, 160, t + .3);
}
function arrakis(ctx, x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip();
  const g = ctx.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, o.c0 || '#f6c27a'); g.addColorStop(.6, o.c1 || '#c97a3a'); g.addColorStop(1, o.c2 || '#6b3518'); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < 9; i++) { const yy = -r + (i + .5) * 2 * r / 9; ctx.strokeStyle = `rgba(${i % 2 ? '110,55,22' : '250,210,150'},.25)`; ctx.lineWidth = r * .07; ctx.beginPath(); for (let xx = -r; xx <= r; xx += 8) { const yv = yy + Math.sin(xx * .02 + t * .5 + i) * r * .03; xx === -r ? ctx.moveTo(xx, yv) : ctx.lineTo(xx, yv); } ctx.stroke(); }
  if (o.red) { ctx.fillStyle = `rgba(210,20,20,${o.red * .75})`; ctx.fillRect(-r, -r, 2 * r, 2 * r); }
  const sh = ctx.createLinearGradient(-r, -r, r, r); sh.addColorStop(.45, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.78)'); ctx.fillStyle = sh; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore();
  ctx.shadowColor = o.red ? 'rgba(255,40,40,.9)' : 'rgba(255,170,90,.8)'; ctx.shadowBlur = 40; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,220,170,.6)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.restore();
}
// ── tipografia
function head(ctx, s, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(W / 2 + (o.dx || 0), y + (o.dy || 0)); const sc = mix(1.25, 1, eo(p)); ctx.scale(sc, sc); ctx.globalAlpha = cl(p * 1.6) * (o.a ?? 1);
  txt(ctx, s, 0, 0, { f: o.f || 'Anton', s: o.s || 120, fill: o.fill || '#fff', stroke: '#000', sw: o.sw ?? 14, shadow: o.sh || 'rgba(0,0,0,.6)', sx: 6, sy: 8, ls: o.ls ?? 4, max: o.max || 1000 }); ctx.restore(); }
function label(ctx, s, x, y, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); const sc = eob(p); ctx.scale(sc, sc); const sz = o.s || 58; ctx.font = font('Bebas', sz); ctx.letterSpacing = '6px'; const w = ctx.measureText(s).width + 60, h = sz * 1.25;
  ctx.fillStyle = o.bg || 'rgba(8,5,4,.88)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = o.col || D.spice; ctx.fillRect(-w / 2, -h / 2, 10, h); ctx.fillRect(w / 2 - 10, -h / 2, 10, h);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore(); }
function stamp(ctx, s, x, y, t, t0, o = {}) { const p = lin(t, t0, t0 + .2); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.08); const sc = mix(2, 1, eo(p)); ctx.scale(sc, sc); ctx.globalAlpha = p; const sz = o.s || 110; ctx.font = font('Anton', sz); const w = ctx.measureText(s).width + 70, h = sz * 1.3;
  ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.lineWidth = 12; ctx.strokeStyle = o.col || D.blood; ctx.strokeRect(-w / 2, -h / 2, w, h); txt(ctx, s, 0, 4, { f: 'Anton', s: sz, fill: o.col || D.blood, stroke: '#000', sw: 6 }); ctx.restore(); }
function nameCard(ctx, actor, role, y, p, col = D.spice) { if (p <= 0) return; const e = eo(p); ctx.save(); ctx.translate(mix(-W, 0, e), y);
  ctx.fillStyle = 'rgba(6,4,3,.9)'; ctx.fillRect(60, -95, 960, 190); ctx.fillStyle = col; ctx.fillRect(60, -95, 14, 190);
  txt(ctx, actor, 110, -36, { f: 'Anton', s: 80, a: 'left', fill: '#fff', max: 880, ls: 2 }); txt(ctx, role, 112, 50, { f: 'Bebas', s: 64, a: 'left', fill: col, ls: 8, max: 880 }); ctx.restore(); }
const elenco = (ctx, t) => label(ctx, 'ELENCO', W / 2, 235, lin(t, T.rob, T.rob + .3), { s: 52 });

// 1) GANCHO — Paul no topo da duna
SC.push({ t0: 0, t1: T.title, draw(ctx, t) {
  const tV = findW('venceu'), tP = findW('pior'), tA = findW('acontecer'); const red = lin(t, tA - .2, tA + .6); const [sx, sy] = shakeAt(t, tP - .1, 14, .5);
  ctx.save(); camZ(ctx, 1.1 - t * .018, sx, sy + t * 4);
  sky(ctx, ['#0d0710', '#3b1622', '#b2482a', '#f09a52'], 1150); stars(ctx, t, 60, .5); sun(ctx, 540, 1000, 200);
  const o = { gap: 150, amp: 60, rim: '#ffcf9a', speed: 6 }; dunes(ctx, t, 1080, ['#a35a2c', '#6e361a', '#3e1c0d', '#1b0c05'], o, 0, 2);
  figure(ctx, 540, ridgeY(540, 1, t, 1080, o) + 8, 560, { wind: .6 + .3 * Math.sin(t * 3), eyes: D.blue, eyeA: lin(t, tV, tV + .6) });
  dunes(ctx, t, 1080, ['#a35a2c', '#6e361a', '#3e1c0d', '#1b0c05'], o, 2, 4); sandWind(ctx, t, .22);
  ctx.restore(); if (red > 0) { ctx.fillStyle = `rgba(150,8,8,${red * .38})`; ctx.fillRect(0, 0, W, H); } vignette(ctx, .55);
  head(ctx, 'PAUL VENCEU...', 330, lin(t, .35, .8), { s: 116 });
  head(ctx, '...E ISSO FOI O PIOR', 470, lin(t, tP - .15, tP + .2), { s: 100, fill: D.blood, dx: sx, dy: sy });
} });
// 2) TÍTULO — o verme surge
SC.push({ t0: T.title, t1: T.p1, draw(ctx, t) {
  const tT = findW('Três'), tM = findW('minuto!'); const k = eo(lin(t, T.title + .05, T.title + 1.7)); const [sx, sy] = shakeAt(t, T.title + .05, 18, 1.8);
  ctx.save(); camZ(ctx, 1.02, sx, sy); sky(ctx, ['#07050a', '#1d0f14', '#6b2a1a', '#c9692f'], 1250); stars(ctx, t, 90, .6);
  const o = { gap: 110, amp: 50, speed: 4 }; dunes(ctx, t, 1180, ['#7a3d1c', '#4a220f'], o); wormRise(ctx, 500, 1380, 150, k, t);
  dunes(ctx, t, 1400, ['#2d1408', '#160904'], { gap: 120, amp: 40, speed: 4 }); sandWind(ctx, t, .25); ctx.restore(); vignette(ctx, .5);
  head(ctx, 'DUNA', 250, lin(t, T.title, T.title + .45), { s: 230, fill: D.gold, ls: 40, sh: '#5a2a0a' });
  head(ctx, 'PARTE TRÊS', 410, lin(t, tT - .1, tT + .25), { f: 'Bebas', s: 120, ls: 22, sw: 10 });
  label(ctx, 'EM 1 MINUTO', W / 2, 1190, lin(t, tM - .1, tM + .25), { s: 72, rot: -.04 });
} });
// 3) PARTE UM
function shieldA(ctx, x, y, r, t, crack) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-r * .8, -r); ctx.lineTo(r * .8, -r); ctx.lineTo(r * .8, -r * .1); ctx.quadraticCurveTo(r * .75, r * .7, 0, r * 1.1); ctx.quadraticCurveTo(-r * .75, r * .7, -r * .8, -r * .1); ctx.closePath();
  const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#2a6a48'); g.addColorStop(1, '#0f2f20'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = r * .07; ctx.strokeStyle = D.gold; ctx.stroke();
  ctx.fillStyle = D.gold; ctx.beginPath(); ctx.moveTo(0, -r * .5); ctx.lineTo(r * .12, -r * .25); ctx.lineTo(r * .62, -r * .45); ctx.lineTo(r * .35, -r * .05); ctx.lineTo(r * .14, 0); ctx.lineTo(r * .2, r * .5); ctx.lineTo(0, r * .35); ctx.lineTo(-r * .2, r * .5); ctx.lineTo(-r * .14, 0); ctx.lineTo(-r * .35, -r * .05); ctx.lineTo(-r * .62, -r * .45); ctx.lineTo(-r * .12, -r * .25); ctx.closePath(); ctx.fill();
  if (crack > 0) { ctx.strokeStyle = D.blood; ctx.lineWidth = r * .09; ctx.lineCap = 'round'; ctx.shadowColor = D.blood; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-r * 1.1, -r * 1.1); ctx.lineTo(mix(-r * 1.1, r * 1.1, crack), mix(-r * 1.1, r * 1.3, crack)); ctx.stroke(); }
  ctx.restore(); }
SC.push({ t0: T.p1, t1: T.p2, draw(ctx, t) {
  const tTr = findW('traída'), tAr = findW('Arrakis'), tEs = findW('especiaria.'), tPai = findW('pai'), tMo = findW('morreu'), tFu = findW('fugiu');
  if (t < tAr) { radial(ctx, W / 2, 760, 1000, '#163a28', '#050a07'); spiceDust(ctx, t, .4); const [sx, sy] = shakeAt(t, tTr, 14, .5);
    ctx.save(); ctx.translate(sx, sy); const p = eob(lin(t, T.p1, T.p1 + .4)); ctx.translate(540, 760); ctx.scale(p, p); ctx.translate(-540, -760); shieldA(ctx, 540, 760, 250, t, eo(lin(t, tTr - .05, tTr + .25))); ctx.restore();
    head(ctx, 'CASA ATREIDES', 1130, lin(t, T.p1 + .1, T.p1 + .5), { s: 96, fill: D.gold, ls: 8 }); stamp(ctx, 'TRAÍDA!', 540, 780, t, tTr, { s: 120 });
  } else if (t < tPai) { const lt = t - tAr; ctx.fillStyle = '#05030a'; ctx.fillRect(0, 0, W, H); stars(ctx, t); arrakis(ctx, 540, 760, 330 * mix(.6, 1, eo(lin(t, tAr, tAr + .6))) * (1 + lt * .02), t); spiceDust(ctx, t, .7);
    head(ctx, 'ARRAKIS', 1180, lin(t, tAr, tAr + .35), { s: 130, fill: D.gold, ls: 24 }); label(ctx, 'O PLANETA DA ESPECIARIA', W / 2, 1300, lin(t, tEs - .1, tEs + .25), { s: 54 });
  } else if (t < tFu) { radial(ctx, W / 2, 740, 900, '#2a1a12', '#050303'); const p = eo(lin(t, tPai, tPai + .35));
    ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = '#d8c3a0'; ctx.fillRect(290, 400, 500, 640); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(310, 420, 460, 600);
    ctx.save(); ctx.beginPath(); ctx.rect(310, 420, 460, 600); ctx.clip(); figure(ctx, 540, 1300, 900, { bare: 1, col: '#120c08' }); ctx.restore(); ctx.restore();
    head(ctx, 'DUQUE LETO', 1150, lin(t, tPai, tPai + .3), { s: 100, fill: D.gold, ls: 10 }); stamp(ctx, 'MORTO', 540, 720, t, tMo, { s: 130, rot: -.12 });
  } else { const lt = t - tFu; sky(ctx, ['#03050c', '#0b1630', '#26456a'], 1200); stars(ctx, t, 120, .9); ctx.fillStyle = '#dfe8f2'; ctx.beginPath(); ctx.arc(800, 430, 70, 0, 7); ctx.fill(); ctx.fillStyle = '#b8c4d4'; ctx.beginPath(); ctx.arc(940, 560, 34, 0, 7); ctx.fill();
    const o = { gap: 140, amp: 55, speed: 3 }; dunes(ctx, t, 1050, ['#33415e', '#212b44'], o); const fx = mix(760, 470, lin(lt, 0, 2.2));
    ctx.fillStyle = 'rgba(10,14,26,.6)'; for (let i = 1; i < 9; i++) { const px = fx + i * 46; ctx.beginPath(); ctx.ellipse(px, ridgeY(px, 1, t, 1050, o) + 20 + (i % 2) * 10, 10, 4, 0, 0, 7); ctx.fill(); }
    figure(ctx, fx, ridgeY(fx, 1, t, 1050, o) + 14, 360, { wind: .5, flip: 1, col: '#06080f' }); figure(ctx, fx + 140, ridgeY(fx + 140, 1, t, 1050, o) + 14, 330, { wind: .5, flip: 1, col: '#06080f' });
    dunes(ctx, t, 1380, ['#151b2e', '#0a0e1a'], { gap: 120, amp: 40, speed: 3 }); sandWind(ctx, t, .18, '200,215,235');
    head(ctx, 'FUGA PRO DESERTO', 380, lin(t, tFu, tFu + .35), { s: 100, ls: 6 }); }
  label(ctx, 'PARTE UM', W / 2, 235, lin(t, T.p1, T.p1 + .3), { s: 52 });
} });
// 4) PARTE DOIS
SC.push({ t0: T.p2, t1: T.mes, draw(ctx, t) {
  const tFr = findW('Fremen,'), tMon = findW('montou'), tDer = findW('derrotou'), tVir = findW('virou');
  if (t < tMon) { sky(ctx, ['#1a0b10', '#7a2c1c', '#e8823c', '#f6c27a'], 1100); sun(ctx, 760, 930, 120); const o = { gap: 170, amp: 50, speed: 5 };
    dunes(ctx, t, 980, ['#a3592c', '#6a3418', '#33170a'], o, 0, 1);
    for (let row = 0; row < 3; row++) { if (row) dunes(ctx, t, 980, ['#a3592c', '#6a3418', '#33170a'], o, row, row + 1); const n = 5 + row * 2, h = 170 + row * 110;
      for (let i = 0; i < n; i++) { const x = (i + .5) / n * W + (row % 2 ? 30 : -30); const p = lin(t, T.p2 + row * .15 + i * .04, T.p2 + .3 + row * .15 + i * .04); if (p <= 0) continue; figure(ctx, x, ridgeY(x, row, t, 980, o) + 12 + (1 - eo(p)) * 200, h, { wind: .4 + .3 * Math.sin(t * 3 + i), eyes: D.blue, eyeA: lin(t, tFr - .2, tFr + .4), col: ['#2a1309', '#1a0c06', '#0b0503'][row] }); } }
    sandWind(ctx, t, .22); head(ctx, 'FREMEN', 380, lin(t, tFr - .1, tFr + .25), { s: 170, fill: D.blue, ls: 30, sh: '#062a44' }); label(ctx, 'O POVO DO DESERTO', W / 2, 520, lin(t, tFr + .2, tFr + .5), { s: 52, col: D.blue });
  } else if (t < tDer) { const [sx, sy] = shakeAt(t, tMon, 12, 1.3); ctx.save(); ctx.translate(sx, sy); sky(ctx, ['#2a0f10', '#a2401f', '#f09a52'], 1100); sun(ctx, 300, 760, 110, '255,190,110');
    dunes(ctx, t, 950, ['#9a5228', '#6e361a'], { gap: 120, amp: 40, speed: 20 }); wormRide(ctx, mix(1250, 420, lin(t, tMon - .3, tDer + .4)), 1210, 1500, 190, t);
    dunes(ctx, t, 1260, ['#3a1b0c', '#1b0c05'], { gap: 140, amp: 35, speed: 20 }); sandWind(ctx, t, .35, undefined, 140, 1.6); ctx.restore();
    head(ctx, 'MONTOU O VERME', 380, lin(t, tMon - .1, tMon + .25), { s: 116, fill: D.gold });
  } else { radial(ctx, W / 2, 500, 1300, '#3a2a14', '#060403'); rays(ctx, W / 2, 0, t, '255,210,120', .12, 12);
    ctx.fillStyle = '#1a120a'; for (const x of [150, 930]) ctx.fillRect(x - 55, 0, 110, H); ctx.fillStyle = '#2c2012'; for (let i = 0; i < 4; i++) ctx.fillRect(140 + i * 40, 1180 + i * 60, 800 - i * 80, 60);
    ctx.fillStyle = '#0d0905'; ctx.beginPath(); ctx.moveTo(380, 1180); ctx.lineTo(380, 640); ctx.quadraticCurveTo(540, 520, 700, 640); ctx.lineTo(700, 1180); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(242,193,78,.6)'; ctx.lineWidth = 6; ctx.stroke();
    const fall = eo(lin(t, tDer + .45, tDer + 1.05)); if (fall < 1) { ctx.save(); ctx.translate(540, 1180); ctx.rotate(-fall * 1.45); ctx.globalAlpha = 1 - fall * .8; figure(ctx, 0, 0, 480, { bare: 1, crown: 1, col: '#3a2c1c' }); ctx.restore(); }
    const pu = eob(lin(t, tVir - .05, tVir + .4)); if (pu > 0) { ctx.save(); ctx.translate(540, 1180); ctx.scale(pu, pu); figure(ctx, 0, 0, 500, { crown: 1, eyes: D.blue, glow: 'rgba(242,193,78,.9)' }); ctx.restore(); sparks(ctx, t, tVir, 540, 700, 30); }
    head(ctx, t < tVir ? 'DERROTOU O IMPERADOR' : 'NOVO IMPERADOR', 380, t < tVir ? lin(t, tDer, tDer + .3) : lin(t, tVir, tVir + .3), { s: t < tVir ? 96 : 130, fill: t < tVir ? '#fff' : D.gold }); }
  label(ctx, 'PARTE DOIS', W / 2, 235, lin(t, T.p2, T.p2 + .3), { s: 52 });
} });
// 5) MESSIAS → GUERRA SANTA
SC.push({ t0: T.mes, t1: T.agora, draw(ctx, t) {
  const tMe = findW('Messias,'), tGu = findW('guerra'); const war = lin(t, tGu - .1, tGu + .4); const [sx, sy] = shakeAt(t, tGu, 16, .6);
  ctx.save(); ctx.translate(sx, sy); sky(ctx, ['#1c0d06', '#6e3a12', '#d9902f'], 1300); if (war > 0) { ctx.fillStyle = `rgba(120,0,0,${war * .7})`; ctx.fillRect(0, 0, W, H); }
  rays(ctx, 540, 760, t, war > .5 ? '255,60,30' : '255,210,120', .18, 18);
  ctx.fillStyle = '#120804'; ctx.beginPath(); ctx.moveTo(300, 1300); ctx.lineTo(420, 960); ctx.lineTo(660, 960); ctx.lineTo(780, 1300); ctx.closePath(); ctx.fill();
  figure(ctx, 540, 966, 420, { crown: 1, eyes: D.blue, glow: war > .5 ? 'rgba(255,40,20,.9)' : 'rgba(255,210,120,.9)', wind: .4 });
  for (let row = 0; row < 4; row++) { const n = 6 + row * 2, h = 150 + row * 60, y = 1180 + row * 130; for (let i = 0; i < n; i++) { const x = (i + .5) / n * W + (row % 2 ? 35 : 0); figure(ctx, x, y + Math.sin(t * 5 + i + row) * 6, h, { arms: t > T.mes + .2 ? 2 : 0, t, col: ['#2a1206', '#1d0c04', '#120702', '#070301'][row] }); } }
  if (war > 0) spiceDust(ctx, t, war, 80, '255,90,30'); ctx.restore(); vignette(ctx, .5);
  if (war <= 0) head(ctx, 'MESSIAS', 330, lin(t, tMe - .1, tMe + .25), { s: 170, fill: D.gold, ls: 26 });
  else { head(ctx, 'GUERRA SANTA', 330, war, { s: 150, fill: D.blood, dx: sx, dy: sy }); label(ctx, 'A JIHAD', W / 2, 470, lin(t, tGu + .2, tGu + .5), { s: 52, col: D.blood }); }
} });
// 6) ANOS DEPOIS — a guerra se espalha
SC.push({ t0: T.agora, t1: T.contra, draw(ctx, t) {
  const tEsp = findW('espalhou'), tLi = findW('livros,'), tBi = findW('bilhões.'); const R = Math.max(0, (t - tEsp + .2) * 520); const [sx, sy] = shakeAt(t, tBi, 14, .5);
  ctx.fillStyle = '#04030a'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 180); const cx = 540, cy = 760;
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, 400, 270, 0, 0, 7); ctx.stroke();
  if (R > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,40,30,${cl(1 - R / 1400) * .8})`; ctx.lineWidth = 14; ctx.shadowColor = '#ff2a1a'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * .68, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  arrakis(ctx, cx, cy, 120, t, { red: cl(R / 200) });
  const pc = [['#7fb3ff', '#1d3d8f'], ['#9fe3d0', '#1d6b74'], ['#d9a0ff', '#4b1e7a'], ['#a8e07a', '#2e6a1d'], ['#ffd8a0', '#8a5a0a'], ['#ff9fb0', '#7a1d33'], ['#c8d0e0', '#3a4558'], ['#ffe27a', '#7a6a0a']];
  pc.forEach(([a, b], i) => { const an = i / 8 * 6.283 + t * .15; const x = cx + Math.cos(an) * 400, y = cy + Math.sin(an) * 270; const d = Math.hypot(x - cx, (y - cy) / .68); const red = cl((R - d) / 120);
    arrakis(ctx, x, y, 44 + (i % 3) * 12, t + i, { c0: a, c1: b, c2: '#000', red }); });
  head(ctx, 'ANOS DEPOIS...', 330, lin(t, T.agora, T.agora + .4), { s: 120, f: 'Bebas', ls: 16, sw: 10 });
  label(ctx, 'A GUERRA SE ESPALHA', W / 2, 470, lin(t, tEsp - .1, tEsp + .25), { s: 54, col: D.blood });
  label(ctx, 'NOS LIVROS', W / 2, 1110, lin(t, tLi - .1, tLi + .2), { s: 50 }); head(ctx, 'BILHÕES DE MORTOS', 1225, lin(t, tBi - .1, tBi + .2), { s: 104, fill: D.blood, dx: sx, dy: sy });
} });
// 7) CONSPIRAÇÃO
SC.push({ t0: T.contra, t1: T.rob, draw(ctx, t) {
  const tCo = findW('conspiração.'); const lt = t - T.contra;
  radial(ctx, W / 2, 900, 1000, '#24140e', '#030202'); const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, 'rgba(255,220,160,.18)'); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(420, 0); ctx.lineTo(660, 0); ctx.lineTo(820, 1250); ctx.lineTo(260, 1250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1240, 380, 50, 0, 0, 7); ctx.fill();
  const rr = mix(720, 360, eo(lin(lt, 0, 2.2))); const ord = [];
  for (let i = 0; i < 6; i++) { const an = Math.PI + i / 5 * Math.PI; ord.push([540 + Math.cos(an) * rr, 1240 + Math.sin(an) * rr * .18, i]); }
  ord.sort((a, b) => a[1] - b[1]).forEach(([x, y, i]) => { if (y > 1230) return; figure(ctx, x, y, 420 + (y - 1150) * .8, { eyes: '#ff3322', col: '#060303', flip: x > 540 ? 1 : 0, knife: i % 2 }); });
  figure(ctx, 540, 1250, 500, { crown: 1, eyes: D.blue, col: '#1a120c' });
  ord.forEach(([x, y, i]) => { if (y <= 1230) return; figure(ctx, x, y, 560, { eyes: '#ff3322', col: '#020101', flip: x > 540 ? 1 : 0, knife: 1 }); });
  vignette(ctx, .6); head(ctx, 'CONSPIRAÇÃO', 340, lin(t, tCo - .15, tCo + .2), { s: 140, fill: D.blood, ls: 6 }); label(ctx, 'CONTRA PAUL', W / 2, 480, lin(t, T.contra + .1, T.contra + .4), { s: 52 });
} });
// 8a) SCYTALE
function faceDancer(ctx, x, y, s, t, sp) { const fx = (k, ph) => Math.sin(t * sp + ph) * k; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let gh = 2; gh >= 0; gh--) { ctx.save(); ctx.globalAlpha = gh ? .22 : 1; ctx.translate(gh ? fx(26, gh * 2) * (gh === 1 ? 1 : -1) : 0, 0);
    const tone = gh ? ['', '#c9a27e', '#8a6a52'][gh] : '#b9b4c2'; const g = ctx.createRadialGradient(-40, -60, 10, 0, 0, 230); g.addColorStop(0, gh ? tone : '#e4e0ea'); g.addColorStop(1, gh ? tone : '#6d6878'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-230, 330); ctx.quadraticCurveTo(-200, 200, -70, 170); ctx.lineTo(70, 170); ctx.quadraticCurveTo(200, 200, 230, 330); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 140 + fx(12, 1), 185 + fx(10, 2), 0, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#0c0a10'; const ey = -20 + fx(10, 3), es = 52 + fx(14, 4); ctx.beginPath(); ctx.ellipse(-es, ey, 26 + fx(6, 5), 13 + fx(4, 1), fx(.2, 2), 0, 7); ctx.ellipse(es, ey + fx(6, 2), 26 + fx(6, 6), 13 + fx(4, 3), -fx(.2, 2), 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,26,.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(fx(10, 1), 60 + fx(10, 4)); ctx.lineTo(18, 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50 - fx(20, 2), 110); ctx.quadraticCurveTo(0, 110 + fx(26, 5), 50 + fx(20, 3), 110); ctx.stroke(); ctx.restore(); }
SC.push({ t0: T.rob, t1: T.jas, draw(ctx, t) {
  const tSc = findW('Scytale,'), tDa = findW('dançarino'), tMu = findW('muda'); const sp = 2 + lin(t, tMu - .2, tMu + .3) * 9;
  radial(ctx, W / 2, 700, 1100, '#2e2840', '#07060c'); spiceDust(ctx, t, .3, 40, '180,160,255'); faceDancer(ctx, 540, 640, 1.05 * eo(lin(t, T.rob, T.rob + .4)), t, sp);
  nameCard(ctx, 'ROBERT PATTINSON', 'SCYTALE', 1160, lin(t, T.rob + .1, T.rob + .5), '#b9a2ff');
  label(ctx, 'ESTREIA NA SAGA', 790, 1035, lin(t, tSc, tSc + .3), { s: 46, col: '#111', bg: '#b9a2ff', rot: .04 });
  label(ctx, t < tMu ? 'DANÇARINO FACIAL' : 'MUDA DE ROSTO', W / 2, 340, lin(t, tDa - .1, tDa + .25), { s: 60, col: '#b9a2ff' }); elenco(ctx, t);
} });
// 8b) DUNCAN IDAHO
SC.push({ t0: T.jas, t1: T.anya, draw(ctx, t) {
  const tDu = findW('Duncan'), tMor = findW('morrido.'); const lt = t - T.jas;
  radial(ctx, W / 2, 700, 1100, '#0f3036', '#020708'); const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, 'rgba(140,255,240,0)'); g.addColorStop(1, 'rgba(140,255,240,.22)'); ctx.fillStyle = g; ctx.fillRect(360, 0, 360, 1100);
  spiceDust(ctx, t * 2, .6, 50, '120,255,230'); const p = eo(lin(lt, 0, .8));
  ctx.save(); ctx.beginPath(); ctx.rect(0, mix(1100, 0, p), W, H); ctx.clip(); figure(ctx, 540, 1060, 640, { bare: 1, sword: '#e8f6ff', col: '#050b0c', glow: 'rgba(120,255,230,.9)', gb: 50 }); ctx.restore();
  nameCard(ctx, 'JASON MOMOA', 'DUNCAN IDAHO', 1160, lin(t, T.jas + .1, T.jas + .5), '#5ff0d8');
  label(ctx, 'VOLTA', 860, 1035, lin(t, tDu, tDu + .3), { s: 48, col: '#111', bg: '#5ff0d8', rot: .04 });
  stamp(ctx, 'ELE TINHA MORRIDO!', 540, 360, t, tMor - .05, { s: 84, col: '#5ff0d8', rot: -.05 }); elenco(ctx, t);
} });
// 8c) ALIA
SC.push({ t0: T.anya, t1: T.frank, draw(ctx, t) {
  const tAl = findW('Alia,'), tIr = findW('irmã'); const lt = t - T.anya;
  sky(ctx, ['#14040a', '#4a0f1a', '#8a2a1c'], 1300); sun(ctx, 540, 640, 150, '255,120,70'); dunes(ctx, t, 1060, ['#4a1c10', '#240c06'], { gap: 150, amp: 40 });
  ctx.save(); camZ(ctx, 1 + lt * .03); figure(ctx, 540, 1080, 460, { wind: .7 + .2 * Math.sin(t * 4), eyes: D.blue, knife: 1, col: '#0a0403' }); ctx.restore(); sandWind(ctx, t, .25);
  nameCard(ctx, 'ANYA TAYLOR-JOY', 'ALIA ATREIDES', 1160, lin(t, T.anya + .1, T.anya + .5), D.blue);
  label(ctx, 'IRMÃ DE PAUL', 790, 1035, lin(t, tIr - .1, tIr + .2), { s: 48, col: '#111', bg: D.blue, rot: .04 }); elenco(ctx, t);
} });
// 9) FRANK HERBERT
SC.push({ t0: T.frank, t1: T.pre, draw(ctx, t) {
  const tNu = findW('nunca'), tHe = findW('herói.'); const k = eo(lin(t, tNu - .5, tNu)); const pin = eob(lin(t, T.frank, T.frank + .5));
  radial(ctx, W / 2, 700, 1100, '#3a2412', '#0a0604'); spiceDust(ctx, t, .5);
  ctx.save(); ctx.translate(540, mix(740, 600, k)); ctx.rotate(mix(-.15, -.04, pin) + Math.sin(t) * .01); ctx.scale(pin * mix(1, .7, k), pin * mix(1, .7, k));
  ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(-215, -300, 460, 640); const g = ctx.createLinearGradient(0, -320, 0, 320); g.addColorStop(0, '#c4641f'); g.addColorStop(1, '#5a240c'); ctx.fillStyle = g; ctx.fillRect(-230, -320, 460, 640); ctx.strokeStyle = D.gold; ctx.lineWidth = 8; ctx.strokeRect(-205, -295, 410, 590);
  txt(ctx, 'FRANK HERBERT', 0, -230, { f: 'Bebas', s: 56, fill: D.gold, ls: 6 }); txt(ctx, 'O MESSIAS', 0, -60, { f: 'Anton', s: 92, fill: '#fff', stroke: '#2a1206', sw: 8 }); txt(ctx, 'DE DUNA', 0, 40, { f: 'Anton', s: 92, fill: '#fff', stroke: '#2a1206', sw: 8 });
  figure(ctx, 0, 250, 150, { col: '#2a1206', wind: .4 }); txt(ctx, '1969', 0, 270, { f: 'Bebas', s: 44, fill: D.gold, ls: 8 }); ctx.restore();
  head(ctx, 'PAUL NUNCA FOI', 1030, lin(t, tNu - .1, tNu + .2), { s: 100 }); head(ctx, 'O HERÓI', 1170, lin(t, tHe - .3, tHe), { s: 130, fill: D.gold, ls: 10 });
  const st = eo(lin(t, tHe + .1, tHe + .35)); if (st > 0) { ctx.save(); ctx.strokeStyle = D.blood; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.shadowColor = '#000'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(310, 1200); ctx.lineTo(mix(310, 770, st), mix(1200, 1135, st)); ctx.stroke(); ctx.restore(); }
} });
// 10) DATAS
function calCard(ctx, x, y, w, h, day, band, p, glow) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = eob(p); ctx.scale(s, s); ctx.rotate((1 - cl(p)) * .2);
  if (glow) { ctx.shadowColor = band; ctx.shadowBlur = 40; } ctx.fillStyle = '#f6efe2'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = band; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h * .26, [22, 22, 0, 0]); ctx.fill(); txt(ctx, 'DEZ', 0, -h / 2 + h * .13, { f: 'Bebas', s: h * .17, fill: '#fff', ls: 6 });
  txt(ctx, day, 0, h * .14, { f: 'Anton', s: h * .5, fill: '#1a0f08' }); ctx.lineWidth = 6; ctx.strokeStyle = '#000'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.stroke(); ctx.restore(); }
SC.push({ t0: T.pre, t1: T.cta, draw(ctx, t) {
  const tDi = findW('dias'), t17 = findW('17.');
  sky(ctx, ['#2a1408', '#a2501f', '#f6b768'], 1300); sun(ctx, 540, 1080, 160, '255,200,120'); dunes(ctx, t, 1120, ['#a35a2c', '#5a2c14', '#2a1208'], { gap: 140, amp: 45 }); sandWind(ctx, t, .2);
  head(ctx, 'NOS CINEMAS', 320, lin(t, T.pre, T.pre + .35), { s: 120, fill: D.gold, ls: 14 });
  calCard(ctx, 215, 720, 230, 280, '15', D.spice, lin(t, T.pre + .05, T.pre + .35)); calCard(ctx, 470, 720, 230, 280, '16', D.spice, lin(t, tDi, tDi + .3));
  calCard(ctx, 800, 700, 300, 370, '17', D.blood, lin(t, t17 - .15, t17 + .2), true);
  label(ctx, 'PRÉ-ESTREIAS', 342, 920, lin(t, tDi + .1, tDi + .4), { s: 54 }); label(ctx, 'ESTREIA', 800, 950, lin(t, t17, t17 + .3), { s: 62, col: '#fff', bg: D.blood });
  label(ctx, 'PRÉ-ESTREIAS EM SESSÕES SELECIONADAS', W / 2, 1090, lin(t, tDi + .3, tDi + .7), { s: 38, col: '#f6efe2' });
} });
// 11) CTA
SC.push({ t0: T.cta, t1: TOTAL, draw(ctx, t) {
  const tH = findW('herói', 54), tV = findW('vilão?'), tC = findW('Comenta'); const lt = t - T.cta;
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(600, 0); ctx.lineTo(480, H); ctx.lineTo(0, H); ctx.clip(); radial(ctx, 300, 900, 1000, '#7a5a12', '#120c02'); rays(ctx, 260, 900, t, '255,210,110', .12, 10); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(600, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(480, H); ctx.clip(); radial(ctx, 800, 900, 1000, '#6a0a0a', '#120202'); spiceDust(ctx, t, .6, 50, '255,60,30'); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(600, 0); ctx.lineTo(480, H); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); figure(ctx, 540, 1300, 680, { crown: 1, eyes: D.blue, glow: 'rgba(255,210,110,.95)', wind: .3 }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); figure(ctx, 540, 1300, 680, { crown: 1, eyes: D.blue, glow: 'rgba(255,40,30,.95)', wind: .3 }); ctx.restore();
  head(ctx, 'PAUL É', 250, lin(t, T.cta, T.cta + .3), { s: 96 }); head(ctx, 'HERÓI OU VILÃO?', 380, lin(t, tH - .2, tH + .15), { s: 122, fill: D.gold });
  const hl = Math.floor(lt * 2.2) % 2; [['HERÓI', 200, D.gold, tH, 0], ['VILÃO', 880, D.blood, tV, 1]].forEach(([s, x, c, t0, i]) => { const p = pop(t, t0 - .05, .35); if (p <= 0) return; ctx.save(); ctx.translate(x, 1000); const on = t > tC - .3 && hl === i; ctx.scale(p * (on ? 1.12 : 1), p * (on ? 1.12 : 1)); ctx.beginPath(); ctx.roundRect(-140, -55, 280, 110, 55); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#000'; ctx.stroke(); txt(ctx, s, 0, 4, { f: 'Anton', s: 70, fill: i ? '#fff' : '#111' }); ctx.restore(); });
  const cp = pop(t, tC - .1, .35); if (cp > 0) { ctx.save(); ctx.translate(W / 2, 1610); ctx.scale(cp, cp); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-220, -75, 440, 140, 40); ctx.moveTo(-60, 65); ctx.lineTo(-100, 115); ctx.lineTo(-20, 65); ctx.fill(); ctx.stroke(); txt(ctx, 'COMENTA AQUI!', 0, -4, { f: 'Anton', s: 70, fill: '#111' }); ctx.restore(); }
  const ep = pop(t, tC + .6, .5); if (ep > 0) { ctx.save(); ctx.translate(W / 2, 1790); ctx.rotate(-.04); ctx.scale(ep, ep); txt(ctx, 'EU TÔ DESOCUPADO', 0, 0, { f: 'Sedgwick', s: 84, fill: C.red, stroke: '#fff', sw: 12, shadow: '#000', sx: 8, sy: 8, max: 960 }); ctx.restore(); }
} });
// ───────── legendas palavra a palavra (grupos curtos)
const GROUPS = []; { let g = []; WORDS.forEach((w, i) => { if (w.text === '—') return; g.push(i); const end = /[.,!?:…”]$/.test(w.text); const weak = /^(o|a|os|as|de|da|do|um|uma|e|em|pro|que|com|como|aos|nele)$/i.test(w.text); if ((g.length >= 3 && !weak) || g.length >= 4 || end) { GROUPS.push(g); g = []; } }); if (g.length) GROUPS.push(g); }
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
  if (IMG.perfil) { ctx.save(); ctx.globalAlpha = .95; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.clip(); ctx.drawImage(IMG.perfil, 34, 44, 92, 92); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.arc(80, 90, 46, 0, 7); ctx.stroke(); txt(ctx, 'DUNA EM 1 MINUTO', 145, 90, { f: 'Bebas', s: 44, a: 'left', fill: '#fff', stroke: '#000', sw: 8, ls: 4 }); }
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
window.cover = (q = .95) => { const t = T.title + 2.2; X.clearRect(0, 0, W, H); SC[1].draw(X, t);
  const g = X.createLinearGradient(0, 1350, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.85)'); X.fillStyle = g; X.fillRect(0, 1350, W, 570);
  figure(X, 170, 1560, 420, { eyes: D.blue, wind: .6, col: '#050302' }); figure(X, 930, 1560, 420, { eyes: D.blue, wind: .6, col: '#050302', flip: 1, crown: 1 });
  X.save(); X.translate(W / 2, 1560); X.rotate(-.04); txt(X, 'HERÓI OU', 0, -85, { f: 'Anton', s: 110, fill: '#fff', stroke: '#000', sw: 14 }); txt(X, 'VILÃO?', 0, 70, { f: 'Anton', s: 130, fill: D.blood, stroke: '#000', sw: 14, shadow: '#000', sx: 8, sy: 8 }); X.restore();
  if (IMG.perfil) { X.save(); X.beginPath(); X.arc(W / 2 - 330, 1800, 50, 0, 7); X.clip(); X.drawImage(IMG.perfil, W / 2 - 380, 1750, 100, 100); X.restore(); X.lineWidth = 6; X.strokeStyle = C.red; X.beginPath(); X.arc(W / 2 - 330, 1800, 50, 0, 7); X.stroke(); }
  txt(X, 'EU TÔ DESOCUPADO', W / 2 + 50, 1800, { f: 'Sedgwick', s: 70, fill: C.red, stroke: '#fff', sw: 10, max: 640 }); return cv.toDataURL('image/png'); };
window.SCENES = SC.map(s => [s.t0, s.t1]);
(async () => {
  prep();
  await new Promise(r => { const i = new Image(); i.onload = () => { IMG.perfil = i; r(); }; i.onerror = r; i.src = '../assets/img/perfil.jpg'; });
  await Promise.all(['Anton', 'Bangers', 'Bebas', 'Sedgwick'].map(f => document.fonts.load(`40px ${f}`, 'ÁÉÍÓÚÃÕÇ áéíóúãõç')));
  window.ready = true;
})();

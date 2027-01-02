// Reels 1080×1920 — ABCDE do paciente grave (sala vermelha). window.grab(t) → JPEG.
const W = 1080, H = 1920, OFF = .4;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS.map(w => ({ ...w, a: w.start + OFF, b: w.end + OFF }));
const SEG = Object.fromEntries(window.SEGS.map(s => [s.id, { a: s.start + OFF, b: s.end + OFF }]));
const TOTAL = SEG.f.b + 2.6; window.TOTAL = TOTAL;
const C = { bg: '#0b0f13', ln: '#24313c', tx: '#e9eef2', mu: '#8ea0ad', rd: '#ff2d3d', gr: '#38e88f', cy: '#3fd0ff', ye: '#ffd23f', or: '#ff8a3d', pu: '#b68cff', holo: '#5fd6ff' };
const OUT = '#0b1220';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3), eob = x => { x = cl(x); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mix = (a, b, x) => a + (b - a) * x;
const F = (w, s, f = 'Inter') => `${w} ${s}px ${f}`;
const M = (w, s) => `${w} ${s}px JBM`;
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^0-9a-z]/g, '');
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
function ws(seg, word, n = 1) { const k = nrm(word); let c = 0; for (const x of WORDS) if (x.seg === seg && nrm(x.text) === k && ++c === n) return x.a; console.error('palavra', seg, word, n); return SEG[seg].a; }
const S = id => SEG[id].a, SE = id => SEG[id].b;
const ap = (t, t0, d = .45) => lin(t, t0, t0 + d);
function talk(seg, t) { for (const x of WORDS) if (x.seg === seg && t >= x.a - .02 && t < x.b) return .35 + .65 * Math.abs(Math.sin((t - x.a) * 17 + x.a)); return 0; }
const talkAny = (segs, t) => Math.max(...segs.map(s => talk(s, t)));
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 60; const fam = o.mono ? 'JBM' : 'Inter'; ctx.font = F(o.w || 700, sz, fam); ctx.textAlign = o.a || 'center'; ctx.textBaseline = o.bl || 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz--; ctx.font = F(o.w || 700, sz, fam); }
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur ?? 24; } else if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3; }
  ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.c || C.tx; ctx.fillText(s, x, y); const wd = ctx.measureText(s).width; ctx.restore(); return wd; }
function glow(ctx, x, y, r, rgb, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function shakeAt(t, T, amp = 14) { let s = 0; for (const a of T) if (t >= a) s += Math.exp(-(t - a) * 7) * amp; return [s * Math.sin(t * 61), s * Math.cos(t * 47)]; }
const flashAt = (t, T) => T.reduce((m, a) => Math.max(m, t >= a ? Math.exp(-(t - a) * 10) : 0), 0);
// keyframes numéricos [[t, v], ...]
function kf(t, K) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const [a, va] = K[i], [b, vb] = K[i + 1]; if (t < b) return mix(va, vb, eio(lin(t, a, b))); } return K[K.length - 1][1]; }
// ══════════ rig chibi: cabeça grande, corpo arredondado, articulações (ombro/cotovelo, quadril/joelho) ══════════
// chibi(ctx, id, x, y, s, o) — origem no chão entre os pés.
// o = { t, seed, flip, walk, sit, lean, bounce, pose, face:{look,brow,worry,angry,lid,mouth,wide,sweat,pale}, talk, item, itemL, spots, neck }
const CH = {
  edu: { skin: '#e0ac84', hair: '#1b1512', style: 'short', glasses: true, coat: '#fbfcfe', shirt: '#22324d', pants: '#1f2a3d', shoe: '#15181f', sole: '#3a3f4a' },
  rafa: { skin: '#c88b63', hair: '#20140d', style: 'curly', hoodie: '#7c5cff', hood2: '#6246e0', pants: '#3f5f93', shoe: '#ffffff', sole: '#ff5d73' },
};
const RPOSE = { idle: { L: [.18, .15], R: [.18, .15] }, hips: { L: [.75, -1.9], R: [.75, -1.9] }, wave: { L: [.18, .15], R: [2.5, .5] }, point: { L: [.18, .15], R: [1.45, .05] },
  lookHand: { L: [.18, .15], R: [.55, -2.25] }, open: { L: [1.0, .4], R: [1.0, .4] }, cheer: { L: [2.6, .25], R: [2.6, .25] }, thumb: { L: [.18, .15], R: [.5, -2.0] },
  chin: { L: [.35, -1.9], R: [.3, -2.55] }, reach: { L: [.18, .15], R: [1.05, -.45] }, neck: { L: [.18, .15], R: [.25, -2.75] }, therm: { L: [.18, .15], R: [.3, -2.6] }, hug: { L: [.4, -1.7], R: [.4, -1.7] } };
function seg(ctx, x1, y1, x2, y2, w, col, o = 4) { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w + o * 2; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); }
function mitt(ctx, x, y, ang, P, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = P.skin; ctx.strokeStyle = OUT; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(-15, 0, 8, 13, -.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-16, -8); ctx.quadraticCurveTo(-18, 22, 0, 26); ctx.quadraticCurveTo(18, 24, 17, -4); ctx.quadraticCurveTo(14, -14, 0, -14); ctx.quadraticCurveTo(-14, -14, -16, -8); ctx.fill(); ctx.stroke(); ctx.restore(); }
function chibi(ctx, id, x, y, s, o = {}) { const P = { ...CH[id] }; const t = o.t || 0, sd = o.seed || 0; const f = o.face || {};
  if (f.pale) P.skin = '#cf9f84';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const wk = o.walk ?? null; const br = Math.sin(t * 2.3 + sd) * 3; const bob = wk !== null ? -Math.abs(Math.sin(wk)) * 10 : 0; ctx.translate(0, bob + (o.bounce || 0));
  const hip = o.sit ? -205 : -330, sh = hip - 225 + br * .4; if (o.lean) { ctx.translate(0, hip); ctx.rotate(o.lean); ctx.translate(0, -hip); }
  const cloth = P.coat || P.hoodie, sleeve = P.coat || P.hoodie;
  // sombra
  ctx.save(); ctx.globalAlpha = .22; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, -bob + 4, 120, 18, 0, 0, 7); ctx.fill(); ctx.restore();
  // pernas
  for (const k of [-1, 1]) { if (o.sit) { const kx = k * 50, ky = hip + 8; seg(ctx, k * 38, hip - 10, kx, ky, 58, P.pants); seg(ctx, kx, ky + 4, k * 48, -34, 50, P.pants); shoe(ctx, k * 54, -18, k, P); continue; }
    const lift = wk !== null ? Math.max(0, Math.sin(wk + (k > 0 ? Math.PI : 0))) : 0; const kx = k * 40 + k * lift * 12, ky = hip + 158 - lift * 34, fx = k * 44, fy = -24 - lift * 44;
    seg(ctx, k * 36, hip, kx, ky, 56, P.pants); seg(ctx, kx, ky, fx, fy, 50, P.pants); shoe(ctx, fx + k * 8, fy + 10, k, P); }
  // tronco (cápsula)
  const torso = () => { ctx.beginPath(); ctx.moveTo(-84, sh + 30); ctx.quadraticCurveTo(-90, sh - 6, -50, sh - 12); ctx.lineTo(50, sh - 12); ctx.quadraticCurveTo(90, sh - 6, 84, sh + 30); ctx.quadraticCurveTo(76, (sh + hip) / 2, 84, hip - 6); ctx.quadraticCurveTo(88, hip + 30, 56, hip + 34); ctx.lineTo(-56, hip + 34); ctx.quadraticCurveTo(-88, hip + 30, -84, hip - 6); ctx.quadraticCurveTo(-76, (sh + hip) / 2, -84, sh + 30); ctx.closePath(); };
  if (P.hoodie) { ctx.beginPath(); ctx.ellipse(0, sh - 6, 74, 30, 0, 0, 7); ctx.fillStyle = P.hood2; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  torso(); ctx.fillStyle = cloth; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.save(); torso(); ctx.clip();
  if (P.coat) { ctx.fillStyle = P.shirt; ctx.beginPath(); ctx.moveTo(-36, sh - 14); ctx.lineTo(0, sh + 95); ctx.lineTo(36, sh - 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-36, sh - 12); ctx.lineTo(-6, sh + 98); ctx.lineTo(-6, hip + 40); ctx.moveTo(36, sh - 12); ctx.lineTo(6, sh + 98); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(30,40,60,.35)'; ctx.beginPath(); ctx.moveTo(-36, sh - 12); ctx.lineTo(-58, sh + 52); ctx.lineTo(-24, sh + 60); ctx.moveTo(36, sh - 12); ctx.lineTo(58, sh + 52); ctx.lineTo(24, sh + 60); ctx.stroke();
    ctx.fillStyle = 'rgba(30,40,60,.10)'; rr(ctx, -78, hip - 70, 50, 44, 8); ctx.fill(); ctx.strokeStyle = 'rgba(30,40,60,.35)'; ctx.stroke(); ctx.fillStyle = '#3b82f6'; ctx.fillRect(34, sh + 40, 8, 26); ctx.fillStyle = '#fff'; rr(ctx, 30, sh + 70, 50, 26, 5); ctx.fill(); ctx.strokeStyle = '#8aa'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#22c55e'; ctx.fillRect(34, sh + 74, 42, 6); }
  if (P.hoodie) { ctx.fillStyle = P.hood2; rr(ctx, -58, hip - 74, 116, 62, 18); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-18, sh + 8); ctx.lineTo(-22, sh + 72); ctx.moveTo(18, sh + 8); ctx.lineTo(22, sh + 66); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-22, sh + 76, 6, 0, 7); ctx.arc(22, sh + 70, 6, 0, 7); ctx.fill(); }
  const g = ctx.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,15,40,.2)'); ctx.fillStyle = g; ctx.fillRect(-120, sh - 40, 240, 320); ctx.restore();
  // estetoscópio
  if (P.coat) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2b3140'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-40, sh - 10); ctx.quadraticCurveTo(-60, sh + 80, -30, sh + 118); ctx.moveTo(40, sh - 10); ctx.quadraticCurveTo(54, sh + 60, 26, sh + 86); ctx.stroke(); ctx.beginPath(); ctx.arc(-26, sh + 130, 15, 0, 7); ctx.fillStyle = '#d3dbe6'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
  // cabeça
  ctx.save(); ctx.translate(0, sh - 96); ctx.scale(.74, .74); head2(ctx, P, 0, 0, (o.tilt || 0) + Math.sin(t * 1.3 + sd) * .03, f, o.talk || 0, t, sd); ctx.restore();
  if (o.neck) { ctx.save(); ctx.fillStyle = 'rgba(230,80,80,.35)'; ctx.beginPath(); ctx.ellipse(-34, sh - 26, 16, 12, 0, 0, 7); ctx.fill(); ctx.restore(); }
  // braços
  const pose = typeof o.pose === 'string' ? RPOSE[o.pose] : (o.pose || RPOSE.idle); const sw = wk !== null ? Math.sin(wk) * .3 : 0; const HD = [];
  for (const k of [-1, 1]) { let [a1, a2] = k < 0 ? pose.L : pose.R; if (wk !== null && a1 < .4) a1 += k * sw; const sx = k * 80, sy = sh + 26;
    const ex = sx + k * Math.sin(a1) * 128, ey = sy + Math.cos(a1) * 128, hx = ex + k * Math.sin(a1 + a2) * 116, hy = ey + Math.cos(a1 + a2) * 116;
    seg(ctx, sx, sy, ex, ey, 42, sleeve); seg(ctx, ex, ey, hx, hy, 38, sleeve); ctx.beginPath(); ctx.arc(hx, hy, 20, 0, 7); ctx.fillStyle = P.coat ? '#eef1f6' : P.hood2; ctx.fill();
    HD.push([hx + k * Math.sin(a1 + a2) * 18, hy + Math.cos(a1 + a2) * 18, k, -(a1 + a2) * k]); }
  for (const [hx, hy, k, ang] of HD) { ctx.save(); if (k < 0) { ctx.translate(hx, hy); ctx.scale(-1, 1); ctx.translate(-hx, -hy); } mitt(ctx, hx, hy, k < 0 ? -ang : ang, P); ctx.restore(); }
  if (o.spots) { const [hx, hy] = HD[1]; for (const [dx, dy, r] of [[6, 2, 9], [-10, 14, 6], [12, 20, 5]]) { ctx.beginPath(); ctx.arc(hx + dx, hy + dy, r + 4, 0, 7); ctx.fillStyle = '#e8746a'; ctx.fill(); ctx.beginPath(); ctx.arc(hx + dx, hy + dy, r, 0, 7); ctx.fillStyle = '#fff3df'; ctx.fill(); ctx.beginPath(); ctx.arc(hx + dx, hy + dy, r * .35, 0, 7); ctx.fillStyle = '#b8734f'; ctx.fill(); } }
  if (o.item) o.item(ctx, HD[1][0], HD[1][1]); if (o.itemL) o.itemL(ctx, HD[0][0], HD[0][1]);
  ctx.restore(); }
function shoe(ctx, x, y, k, P) { ctx.save(); ctx.translate(x, y); ctx.scale(k, 1); ctx.beginPath(); ctx.moveTo(-34, 6); ctx.quadraticCurveTo(-36, -24, -6, -26); ctx.quadraticCurveTo(30, -26, 44, -2); ctx.quadraticCurveTo(48, 10, 36, 12); ctx.lineTo(-30, 12); ctx.closePath(); ctx.fillStyle = P.shoe; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = P.sole; ctx.fillRect(-32, 4, 74, 8); ctx.restore(); }
function head2(ctx, P, x, y, rot, f, tk, t, sd) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = P.skin; ctx.fillRect(-30, 90, 60, 70); // pescoço
  if (P.style === 'curly') { ctx.fillStyle = P.hair; for (let i = 0; i < 11; i++) { const a = Math.PI * .95 + i * Math.PI * 1.1 / 10; ctx.beginPath(); ctx.arc(Math.cos(a) * 112, Math.sin(a) * 104 - 14, 38, 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); } }
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 116, 18, 20, 28, 0, 0, 7); ctx.fillStyle = P.skin; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  const face = () => { ctx.beginPath(); ctx.moveTo(-118, -10); ctx.bezierCurveTo(-122, -120, 122, -120, 118, -10); ctx.bezierCurveTo(114, 90, 60, 132, 0, 134); ctx.bezierCurveTo(-60, 132, -114, 90, -118, -10); ctx.closePath(); };
  face(); ctx.fillStyle = P.skin; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.save(); face(); ctx.clip(); const gg = ctx.createRadialGradient(-30, -40, 20, 0, 0, 150); gg.addColorStop(0, 'rgba(255,255,255,.14)'); gg.addColorStop(1, 'rgba(60,20,10,.16)'); ctx.fillStyle = gg; ctx.fillRect(-130, -130, 260, 260); ctx.restore();
  ctx.fillStyle = P.hair; ctx.strokeStyle = OUT; ctx.lineWidth = 7;
  if (P.style === 'short') { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.bezierCurveTo(-130, -128, 120, -150, 122, -8); ctx.quadraticCurveTo(100, -60, 40, -66); ctx.quadraticCurveTo(-10, -40, -40, -74); ctx.quadraticCurveTo(-80, -48, -96, -40); ctx.quadraticCurveTo(-110, -20, -120, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (P.style === 'curly') { for (let i = 0; i < 7; i++) { const a = Math.PI * 1.1 + i * Math.PI * .8 / 6; ctx.beginPath(); ctx.arc(Math.cos(a) * 92, Math.sin(a) * 74 - 22, 34, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.ellipse(0, -84, 96, 44, 0, 0, 7); ctx.fill(); }
  // olhos
  const blink = ((t * .31 + sd * .37) % 1) < .035 ? 1 : 0; const lid = Math.max(f.lid || 0, blink); const [lx, ly] = f.look || [0, 0]; const wd = f.wide ? 1.15 : 1;
  for (const k of [-1, 1]) { const ex = k * 44, ey = 10;
    if (lid > .9) { ctx.beginPath(); ctx.moveTo(ex - 20, ey); ctx.quadraticCurveTo(ex, ey + 12, ex + 20, ey); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; ctx.stroke(); }
    else { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 19 * wd, 15 * wd, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip();
      ctx.beginPath(); ctx.arc(ex + lx * 7, ey + ly * 4 + 1, f.wide ? 8 : 11, 0, 7); ctx.fillStyle = '#3a2416'; ctx.fill(); ctx.beginPath(); ctx.arc(ex + lx * 7, ey + ly * 4 + 1, f.wide ? 4 : 6, 0, 7); ctx.fillStyle = '#0d0907'; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + lx * 7 + 4, ey + ly * 4 - 3, 3.5, 0, 7); ctx.fill();
      ctx.fillStyle = P.skin; ctx.fillRect(ex - 26, ey - 18, 52, 32 * lid); ctx.restore();
      ctx.beginPath(); ctx.ellipse(ex, ey, 19 * wd, 15 * wd, 0, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
      if (lid > .05) { ctx.beginPath(); ctx.moveTo(ex - 19, ey - 15 + 30 * lid); ctx.lineTo(ex + 19, ey - 15 + 30 * lid); ctx.lineWidth = 5; ctx.stroke(); } }
    const by = -24 - (f.brow || 0) * 12, inner = by - (f.worry || 0) * 12 + (f.angry || 0) * 10, outer = by + (f.worry || 0) * 5 - (f.angry || 0) * 4;
    ctx.beginPath(); ctx.moveTo(k * 22, inner); ctx.quadraticCurveTo(k * 44, Math.min(inner, outer) - 7, k * 66, outer); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = P.hair; ctx.stroke(); }
  if (P.glasses) { ctx.lineWidth = 6; ctx.strokeStyle = '#1c1f26'; for (const k of [-1, 1]) { rr(ctx, k * 44 - 32, -14, 64, 48, 16); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-12, 4); ctx.quadraticCurveTo(0, -4, 12, 4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-76, 4); ctx.lineTo(-112, 0); ctx.moveTo(76, 4); ctx.lineTo(112, 0); ctx.stroke();
    ctx.save(); ctx.globalAlpha = .25; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 44 - 22, -4); ctx.lineTo(k * 44 - 8, -10); ctx.stroke(); } ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-2, 18); ctx.lineTo(-8, 50); ctx.quadraticCurveTo(0, 56, 10, 50); ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(90,40,25,.55)'; ctx.stroke();
  ctx.fillStyle = `rgba(240,100,110,${f.blush ?? .1})`; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 74, 54, 18, 10, 0, 0, 7); ctx.fill(); }
  // boca
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; const m = f.mouth || 'smile', my = 86;
  if (tk > 0) { ctx.beginPath(); ctx.moveTo(-22, my - 4); ctx.quadraticCurveTo(0, my + 4 + 26 * tk, 22, my - 4); ctx.quadraticCurveTo(0, my - 8, -22, my - 4); ctx.fillStyle = '#6a1f2a'; ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = '#ff8a9a'; ctx.beginPath(); ctx.ellipse(0, my + 4 + 24 * tk, 12, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, my + 4, 14, 20, 0, 0, 7); ctx.fillStyle = '#6a1f2a'; ctx.fill(); ctx.stroke(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-34, my - 8); ctx.quadraticCurveTo(0, my + 36, 34, my - 8); ctx.closePath(); ctx.fillStyle = '#6a1f2a'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-34, my - 10, 68, 12); ctx.fillStyle = '#ff8a9a'; ctx.beginPath(); ctx.ellipse(0, my + 20, 14, 8, 0, 0, 7); ctx.fill(); ctx.restore(); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-22, my + 10); ctx.quadraticCurveTo(0, my - 8, 22, my + 10); ctx.stroke(); }
  else if (m === 'wavy') { ctx.beginPath(); ctx.moveTo(-24, my + 2); ctx.quadraticCurveTo(-12, my - 8, 0, my + 2); ctx.quadraticCurveTo(12, my + 12, 24, my + 2); ctx.stroke(); }
  else if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-18, my + 2); ctx.lineTo(18, my + 2); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-26, my - 4); ctx.quadraticCurveTo(0, my + 20, 26, my - 4); ctx.stroke(); }
  if (f.sweat) { const ph = (t * .7) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#9fd3ff'; ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100, -50 + ph * 50); ctx.quadraticCurveTo(88, -24 + ph * 50, 100, -18 + ph * 50); ctx.quadraticCurveTo(112, -24 + ph * 50, 100, -50 + ph * 50); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (f.pale) { ctx.save(); face(); ctx.clip(); ctx.fillStyle = 'rgba(120,180,140,.12)'; ctx.fillRect(-130, -20, 260, 60); ctx.restore(); }
  ctx.restore(); }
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

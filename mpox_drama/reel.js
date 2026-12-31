// Reels 1080×1920 — Licença-paternidade 2027 (Lei 15.371/2026), versão cinematográfica. window.grab(t) → JPEG.
const W = 1080, H = 1920, OFF = .5;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS.map(w => ({ ...w, a: w.start + OFF, b: w.end + OFF }));
const SEG = Object.fromEntries(window.SEGS.map(s => [s.id, { a: s.start + OFF, b: s.end + OFF, who: s.who }]));
const VEND = WORDS[WORDS.length - 1].b; const TOTAL = VEND + 2.4; window.TOTAL = TOTAL;
const C = { gold: '#e3b55b', gold2: '#f5d48f', text: '#f4f1ea', mute: '#9fb0c4', red: '#ef5350', green: '#4ade80', blue: '#60a5fa', pink: '#ff8fa8', ink: '#0a1628' };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lin = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - Math.pow(1 - cl(x), 3), eob = x => { x = cl(x); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const eio = x => (x = cl(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mix = (a, b, x) => a + (b - a) * x;
const F = (w, s) => `${w} ${s}px Inter`;
const nrm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^0-9a-z]/g, '');
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// tempo da n-ésima ocorrência de uma palavra dentro de uma fala
function ws(seg, word, n = 1) { const k = nrm(word); let c = 0; for (const x of WORDS) if (x.seg === seg && nrm(x.text) === k && ++c === n) return x.a; console.error('palavra', seg, word, n); return SEG[seg].a; }
const S = id => SEG[id].a, SE = id => SEG[id].b;
const ap = (t, t0, d = .45) => lin(t, t0, t0 + d);
// boca: abre enquanto a personagem fala
function talk(who, t) { for (const x of WORDS) if (x.who === who && t >= x.a - .02 && t < x.b) return .35 + .65 * Math.abs(Math.sin((t - x.a) * 17 + x.a)); return 0; }

function text(ctx, s, x, y, o = {}) { ctx.save(); let sz = o.s || 60; ctx.font = F(o.w || 700, sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle';
  if (o.ls) ctx.letterSpacing = o.ls + 'px'; if (o.max) while (ctx.measureText(s).width > o.max && sz > 10) { sz--; ctx.font = F(o.w || 700, sz); }
  if (o.shadow !== false) { ctx.shadowColor = o.glow || 'rgba(0,0,0,.55)'; ctx.shadowBlur = o.blur ?? 22; ctx.shadowOffsetY = o.glow ? 0 : 4; }
  ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.c || C.text; ctx.fillText(s, x, y); ctx.restore(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function pop(ctx, p, x, y) { const s = eob(p); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); ctx.globalAlpha *= cl(p * 2); }
function enter(ctx, p, dx = 0, dy = 50) { ctx.globalAlpha *= eo(p); ctx.translate((1 - eo(p)) * dx, (1 - eo(p)) * dy); }
// título cinematográfico: espaçamento fecha enquanto aparece
function title(ctx, s, x, y, sz, col, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= eo(p); text(ctx, s, x, y + (1 - eo(p)) * 20, { s: sz, w: 800, c: col, ls: mix(o.ls0 ?? 26, o.ls ?? 4, eo(p)), max: o.max || 980, glow: o.glow, blur: o.blur }); ctx.restore(); }
function glow(ctx, x, y, r, col, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
// câmera: lista de [tempo, zoom, foco x, foco y]
function camera(ctx, t, K, shake = 0) { let k = K[0].slice(1); for (let i = 0; i < K.length - 1; i++) { const [t0, ...a] = K[i], [t1, ...b] = K[i + 1]; if (t >= t0 && t < t1) { const q = eio(lin(t, t0, t1)); k = a.map((v, j) => mix(v, b[j], q)); break; } if (t >= t1) k = b; }
  const [z, fx, fy] = k; const sx = shake * (Math.sin(t * 13.1) + Math.sin(t * 7.3) * .6), sy = shake * (Math.cos(t * 11.7) + Math.sin(t * 5.1) * .6);
  ctx.translate(W / 2 + sx, H / 2 + sy); ctx.scale(z, z); ctx.translate(-fx, -fy); }
function rain(ctx, t, x0, y0, w, h, n = 90, a = .35) { ctx.save(); ctx.strokeStyle = `rgba(190,215,255,${a})`; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i < n; i++) { const sp = 1500 + hash(i) * 900, x = x0 + ((hash(i + 9) * w + t * 260) % w), y = y0 + ((hash(i + 3) * h + t * sp) % h); ctx.moveTo(x, y); ctx.lineTo(x - 14, y - 60); } ctx.stroke(); ctx.restore(); }
const flashAt = (t, T) => T.reduce((m, a) => Math.max(m, t >= a ? Math.exp(-(t - a) * 9) * (1 + .6 * Math.sin((t - a) * 60)) : 0, t >= a + .18 ? Math.exp(-(t - a - .18) * 6) * .8 : 0), 0);

// ══════════ personagens (rig com articulações) ══════════
const PAL = {
  mae: { skin: '#c68863', hair: '#24140c', shirt: '#e0a458', pants: '#3a4a6a', shoe: '#222', style: 'long', lash: true },
  dra: { skin: '#d9a27c', hair: '#3a2516', shirt: '#5fa89c', suit: '#f7f9fb', tie: '#5fa89c', pants: '#5fa89c', shoe: '#eee', style: 'bun', lash: true },
  lucas: { skin: '#e8b48f', hair: '#2b1a10', shirt: '#4a6fa5', suit: '#f7f9fb', tie: '#4a6fa5', pants: '#2b3245', shoe: '#1b1b1f', style: 'short', glasses: true },
  pedro: { skin: '#f1e2d4', hair: '#6b4a2b', shirt: '#7cc6f0', pants: '#3f7fd6', shoe: '#e33', style: 'curly', small: true, blush: .04 },
  pedroR: { skin: '#f2c29c', hair: '#6b4a2b', shirt: '#ffd23f', pants: '#3f7fd6', shoe: '#e33', style: 'curly', small: true, blush: .5 },
};
const OUT = '#0b1220';
function limb(ctx, x1, y1, x2, y2, w, col) { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w + 9; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); }
function shade(ctx, path, side = 1, a = .22) { ctx.save(); path(); ctx.clip(); const g = ctx.createLinearGradient(-120 * side, 0, 120 * side, 0); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(.55, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(5,10,30,${a})`); ctx.fillStyle = g; ctx.fillRect(-400, -1200, 800, 1400); ctx.restore(); }
// bebê enrolado na manta
function baby(ctx, x, y, s, t, awake = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(18, 6, 128, 64, -.08, 0, 7); ctx.fillStyle = '#dbeeff'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, -50); ctx.quadraticCurveTo(60, -10, 140, -20); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(80,120,170,.5)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 55); ctx.quadraticCurveTo(70, 20, 130, 40); ctx.stroke();
  ctx.beginPath(); ctx.arc(-78, -6, 52, 0, 7); ctx.fillStyle = '#f2c4a2'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.arc(-78, -6, 58, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 14; ctx.strokeStyle = '#9fd0ff'; ctx.stroke();
  ctx.strokeStyle = OUT; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  for (const k of [-1, 1]) { ctx.beginPath(); if (awake) { ctx.fillStyle = OUT; ctx.arc(-78 + k * 18, -4, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-80 + k * 18, -6, 2, 0, 7); ctx.fill(); } else { ctx.arc(-78 + k * 18, -6, 8, .3, Math.PI - .3); ctx.stroke(); } }
  ctx.beginPath(); if (awake) { ctx.arc(-78, 16, 9, .1, Math.PI - .1); } else { ctx.arc(-78, 18, 5, 0, Math.PI); } ctx.stroke();
  ctx.fillStyle = 'rgba(240,110,120,.35)'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-78 + k * 32, 12, 10, 6, 0, 0, 7); ctx.fill(); }
  if (!awake) { const ph = (t * .6) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * .8; ctx.font = F(800, 30 + ph * 14); ctx.fillStyle = '#9fd0ff'; ctx.fillText('z', -40 + ph * 50, -70 - ph * 70); ctx.restore(); }
  ctx.restore(); }
// o = { t, pose:{L:[a1,a2],R:[a1,a2]}, walk, sit, face:{brow,worry,angry,lid,mouth,look:[x,y]}, talk, tilt, lean, belly, hold, item, seed, side }
const POSE = { idle: { L: [.13, .1], R: [.13, .1] }, cradle: { L: [.06, -1.72], R: [.06, -1.72] }, belly: { L: [.1, -1.25], R: [.1, -1.25] }, phone: { L: [.13, .1], R: [.28, -2.45] },
  open: { L: [1.05, .35], R: [1.05, .35] }, cheer: { L: [2.55, .2], R: [2.55, .2] }, reach: { L: [.13, .1], R: [.95, -.55] }, stroller: { L: [.13, .1], R: [.75, -.9] }, hug: { L: [.55, -1.6], R: [.55, -1.6] }, head: { L: [.13, .1], R: [2.6, -4.87] } };
function fig(ctx, id, x, y, s, o = {}) { const P = PAL[id], t = o.t || 0, sd = o.seed || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s * (P.small ? .7 : 1) * (o.flip ? -1 : 1), s * (P.small ? .7 : 1)); if (o.rot) { ctx.translate(0, -360); ctx.rotate(o.rot); ctx.translate(0, 360); }
  const br = Math.sin(t * 2.1 + sd) * 3.5; const wk = o.walk ?? null; const bob = wk !== null ? -Math.abs(Math.sin(wk)) * 12 : 0; ctx.translate(wk !== null ? Math.sin(wk) * 5 : 0, bob + (o.bounce || 0)); if (o.lean) ctx.rotate(o.lean);
  const hip = -360, sh = -625 + br, side = o.side || 1;
  if (!o.sit) for (const k of [-1, 1]) { const lift = wk !== null ? Math.max(0, Math.sin(wk + (k > 0 ? Math.PI : 0))) : 0; const kx = k * 36 + k * lift * 12, ky = hip + 175 - lift * 36, fx = k * 38, fy = -lift * 46;
    limb(ctx, k * 34, hip, kx, ky, 62, P.pants); limb(ctx, kx, ky, fx, fy - 22, 56, P.pants);
    ctx.beginPath(); ctx.ellipse(fx + k * 10, fy - 8, 44, 22, 0, 0, 7); ctx.fillStyle = P.shoe; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  if (o.sit && o.legs) for (const k of [-1, 1]) { const kx = k * 46, ky = hip + 80, fx = k * 50, fy = hip + 262;
    limb(ctx, k * 34, hip, kx, ky, 66, P.pants); limb(ctx, kx, ky, fx, fy - 18, 56, P.pants);
    ctx.beginPath(); ctx.ellipse(fx + k * 8, fy - 6, 44, 22, 0, 0, 7); ctx.fillStyle = P.shoe; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  // tronco
  const torso = () => { ctx.beginPath(); ctx.moveTo(-100, sh + 16); ctx.quadraticCurveTo(0, sh - 22, 100, sh + 16); ctx.quadraticCurveTo(108, hip - 60, 82, hip + 14); ctx.quadraticCurveTo(0, hip + (o.belly ? 40 : 30), -82, hip + 14); ctx.quadraticCurveTo(-108, hip - 60, -100, sh + 16); ctx.closePath(); };
  torso(); ctx.fillStyle = P.suit || P.shirt; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  if (o.belly) { ctx.beginPath(); ctx.ellipse(0, hip - 80, 112 * o.belly, 118 * o.belly, 0, 0, 7); ctx.fillStyle = P.shirt; ctx.fill(); ctx.stroke(); }
  if (P.suit) { ctx.fillStyle = P.shirt; ctx.beginPath(); ctx.moveTo(-34, sh - 2); ctx.lineTo(0, sh + 120); ctx.lineTo(34, sh - 2); ctx.closePath(); ctx.fill(); ctx.save(); ctx.translate(0, sh + 6); ctx.rotate(Math.sin(t * 2.6 + (wk || 0)) * .06); ctx.fillStyle = P.tie; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineTo(18, 140); ctx.lineTo(0, 162); ctx.lineTo(-18, 140); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, sh); ctx.lineTo(-20, sh + 180); ctx.moveTo(34, sh); ctx.lineTo(20, sh + 180); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-30, sh - 4); ctx.quadraticCurveTo(0, sh + 26, 30, sh - 4); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.stroke(); }
  shade(ctx, torso, side);
  // pescoço + cabeça
  ctx.fillStyle = P.skin; ctx.fillRect(-22, sh - 50, 44, 50); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-22, sh - 18, 44, 18);
  head(ctx, P, 0, sh - 132 + br * .3, (o.tilt || 0) + Math.sin(t * 1.2 + sd) * .025, o.face || {}, o.talk || 0, t, sd, side);
  // braços
  const pose = typeof o.pose === 'string' ? POSE[o.pose] : (o.pose || POSE.idle); const sw = wk !== null ? Math.sin(wk) * .28 : 0; const H2 = [];
  for (const k of [-1, 1]) { let [a1, a2] = k < 0 ? pose.L : pose.R; if (wk !== null && a2 > -.5) a1 += k * sw; const sx = k * 96, sy = sh + 30; const ex = sx + k * Math.sin(a1) * 160, ey = sy + Math.cos(a1) * 160, hx = ex + k * Math.sin(a1 + a2) * 145, hy = ey + Math.cos(a1 + a2) * 145;
    limb(ctx, sx, sy, ex, ey, 50, P.suit || P.shirt); limb(ctx, ex, ey, hx, hy, 44, P.suit || P.shirt); H2.push([hx, hy]); }
  if (o.hold === 'baby') baby(ctx, 6, sh + 175, .92, t, o.awake);
  for (const [hx, hy] of H2) { ctx.beginPath(); ctx.arc(hx, hy, 25, 0, 7); ctx.fillStyle = P.skin; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  if (o.over) o.over(ctx, sh); if (o.item) o.item(ctx, H2[1][0], H2[1][1]); if (o.itemL) o.itemL(ctx, H2[0][0], H2[0][1]);
  ctx.restore(); }
function head(ctx, P, x, y, rot, f, tk, t, sd, side) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (P.style === 'long') { ctx.beginPath(); ctx.moveTo(-96, -30); ctx.quadraticCurveTo(-110, 150, -70, 170); ctx.lineTo(70, 170); ctx.quadraticCurveTo(110, 150, 96, -30); ctx.quadraticCurveTo(0, -130, -96, -30); ctx.fillStyle = P.hair; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); }
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 84, 8, 16, 24, 0, 0, 7); ctx.fillStyle = P.skin; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  const face = () => { ctx.beginPath(); ctx.ellipse(0, 0, 82, 94, 0, 0, 7); }; face(); ctx.fillStyle = P.skin; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); shade(ctx, face, side, .28);
  ctx.fillStyle = P.hair; ctx.strokeStyle = OUT; ctx.lineWidth = 7;
  if (P.style === 'short' || P.style === 'long' || P.style === 'bun') { ctx.beginPath(); ctx.moveTo(-84, -4); ctx.quadraticCurveTo(-92, -104, 0, -104); ctx.quadraticCurveTo(92, -104, 84, -4); ctx.quadraticCurveTo(62, -48, 18, -56); ctx.quadraticCurveTo(-30, -40, -60, -64); ctx.quadraticCurveTo(-76, -40, -84, -4); ctx.fill(); ctx.stroke(); }
  if (P.style === 'bun') { ctx.beginPath(); ctx.arc(0, -118, 40, 0, 7); ctx.fill(); ctx.stroke(); }
  if (P.style === 'curly') for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; ctx.beginPath(); ctx.arc(Math.cos(a) * 72, Math.sin(a) * 78 - 8, 26, 0, 7); ctx.fill(); }
  if (P.style === 'bald') { for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 74, -14, 16, 40, 0, 0, 7); ctx.fill(); } ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
  if (P.beard) { ctx.save(); ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(-76, 18); ctx.quadraticCurveTo(-64, 96, 0, 100); ctx.quadraticCurveTo(64, 96, 76, 18); ctx.quadraticCurveTo(40, 58, 0, 60); ctx.quadraticCurveTo(-40, 58, -76, 18); ctx.fillStyle = P.hair; ctx.fill(); ctx.restore(); }
  // olhos com pálpebra
  const blink = ((t * .29 + sd * .37) % 1) < .035 ? 1 : 0; const lid = Math.max(f.lid || 0, blink); const [lx, ly] = f.look || [0, 0]; const wide = f.wide ? 1.18 : 1;
  for (const k of [-1, 1]) { const ex = k * 32, ey = -4; if (lid > .9) { ctx.beginPath(); ctx.moveTo(ex - 19, ey); ctx.quadraticCurveTo(ex, ey + 12, ex + 19, ey); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; ctx.stroke(); } else { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 19 * wide, 16 * wide, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip();
    ctx.beginPath(); ctx.arc(ex + lx * 8, ey + ly * 6, f.wide ? 8 : 10, 0, 7); ctx.fillStyle = '#2a1a12'; ctx.fill(); ctx.beginPath(); ctx.arc(ex + lx * 8 + 3, ey + ly * 6 - 3, 3, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.fillStyle = P.skin; ctx.fillRect(ex - 30, ey - 20, 60, 36 * lid + (f.sad ? 6 : 0)); ctx.restore();
    ctx.beginPath(); ctx.ellipse(ex, ey, 19 * wide, 16 * wide, 0, 0, 7); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke();
    if (lid > .05) { ctx.beginPath(); ctx.moveTo(ex - 19, ey - 16 + 32 * lid); ctx.quadraticCurveTo(ex, ey - 12 + 32 * lid, ex + 19, ey - 16 + 32 * lid); ctx.lineWidth = 5; ctx.stroke(); }
    if (P.lash) { ctx.beginPath(); ctx.moveTo(ex + k * 16, ey - 10 + 26 * lid); ctx.lineTo(ex + k * 26, ey - 16 + 26 * lid); ctx.lineWidth = 4; ctx.stroke(); } }
    // sobrancelha
    const by = -42 - (f.brow || 0) * 12; const inner = by - (f.worry || 0) * 12 + (f.angry || 0) * 10, outer = by + (f.worry || 0) * 4 - (f.angry || 0) * 4;
    ctx.beginPath(); ctx.moveTo(k * 14, inner); ctx.quadraticCurveTo(k * 32, Math.min(inner, outer) - 6, k * 50, outer); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = P.style === 'bald' ? '#8a8a8a' : P.hair; ctx.stroke(); }
  if (P.glasses) { ctx.lineWidth = 5; ctx.strokeStyle = '#222'; for (const k of [-1, 1]) { rr(ctx, k * 32 - 28, -26, 56, 44, 10); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(4, -8); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-4, 14); ctx.quadraticCurveTo(-12, 34, 2, 36); ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(60,30,20,.55)'; ctx.stroke();
  // boca
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; const m = f.mouth || 'smile', my = 58;
  if (tk > 0) { ctx.beginPath(); ctx.ellipse(0, my, 20, 5 + 15 * tk, 0, 0, 7); ctx.fillStyle = '#5a1a1f'; ctx.fill(); ctx.stroke(); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, my + 2, 13, 18, 0, 0, 7); ctx.fillStyle = '#5a1a1f'; ctx.fill(); ctx.stroke(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-32, my - 8); ctx.quadraticCurveTo(0, my + 34, 32, my - 8); ctx.closePath(); ctx.fillStyle = '#5a1a1f'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-32, my - 10, 64, 12); ctx.restore(); ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-24, my + 10); ctx.quadraticCurveTo(0, my - 8, 24, my + 10); ctx.stroke(); }
  else if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-20, my + 2); ctx.lineTo(20, my + 2); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-28, my - 6); ctx.quadraticCurveTo(0, my + 20, 28, my - 6); ctx.stroke(); }
  if (P.stub) { ctx.save(); ctx.globalAlpha = P.stub; ctx.beginPath(); ctx.moveTo(-74, 30); ctx.quadraticCurveTo(-60, 100, 0, 102); ctx.quadraticCurveTo(60, 100, 74, 30); ctx.quadraticCurveTo(40, 70, 0, 72); ctx.quadraticCurveTo(-40, 70, -74, 30); ctx.fillStyle = P.hair; ctx.fill(); ctx.restore(); }
  if (P.stache) { const sy = my - 16 + (tk > 0 ? -3 * tk : 0); ctx.beginPath(); ctx.moveTo(0, sy - 8); ctx.quadraticCurveTo(-22, sy - 14, -40, sy - 2); ctx.quadraticCurveTo(-50, sy + 6, -46, sy + 14); ctx.quadraticCurveTo(-26, sy + 4, 0, sy + 6); ctx.quadraticCurveTo(26, sy + 4, 46, sy + 14); ctx.quadraticCurveTo(50, sy + 6, 40, sy - 2); ctx.quadraticCurveTo(22, sy - 14, 0, sy - 8); ctx.fillStyle = P.hair; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); }
  ctx.fillStyle = `rgba(235,100,110,${P.blush ?? .22})`; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 50, 30, 15, 8, 0, 0, 7); ctx.fill(); }
  if (f.sweat) { const ph = (t * .7) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#9fd3ff'; ctx.beginPath(); ctx.ellipse(76, -40 + ph * 60, 8, 12, 0, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.restore(); }

// ══════════ cenários ══════════
function wall(ctx, top, bot, floorY, f1, f2) { let g = ctx.createLinearGradient(0, 0, 0, floorY); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, floorY + 600); g = ctx.createLinearGradient(0, floorY, 0, H); g.addColorStop(0, f1); g.addColorStop(1, f2); ctx.fillStyle = g; ctx.fillRect(-600, floorY, W + 1200, H - floorY + 600); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-600, floorY, W + 1200, 10); }
function windowFrame(ctx, x, y, w, h, sky, t, o = {}) { ctx.save(); rr(ctx, x, y, w, h, 10); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, y + h); sky.forEach((c, i) => g.addColorStop(i / (sky.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (o.moon) { glow(ctx, x + w * .72, y + h * .25, 120, 'rgba(220,230,255,A)', .5); ctx.fillStyle = '#e8eefc'; ctx.beginPath(); ctx.arc(x + w * .72, y + h * .25, 34, 0, 7); ctx.fill(); }
  if (o.sun) { glow(ctx, x + w * .5, y + h * .82, 320, 'rgba(255,190,110,A)', .9); ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(x + w * .5, y + h * .86, 70, 0, 7); ctx.fill(); }
  if (o.city) { ctx.fillStyle = o.city; for (let i = 0; i < 9; i++) { const bw = 40 + hash(i) * 50, bh = 60 + hash(i + 4) * 160; ctx.fillRect(x + i * w / 8 - 10, y + h - bh, bw, bh); } }
  if (o.rain) rain(ctx, t, x, y, w, h, 40, .4);
  if (o.flash) { ctx.fillStyle = `rgba(230,240,255,${o.flash * .85})`; ctx.fillRect(x, y, w, h); }
  ctx.restore(); ctx.lineWidth = 16; ctx.strokeStyle = o.frame || '#2a3448'; rr(ctx, x, y, w, h, 10); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * .5); ctx.lineTo(x + w, y + h * .5); ctx.stroke(); }
function calendar(ctx, x, y, s, month, num, p, o = {}) { if (p <= 0) return; ctx.save(); pop(ctx, p, x, y); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.fillStyle = '#f7f3ea'; rr(ctx, -150, -170, 300, 340, 22); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.fillStyle = C.red; rr(ctx, -150, -170, 300, 92, [22, 22, 0, 0]); ctx.fill(); ctx.stroke(); text(ctx, month, 0, -124, { s: 36, w: 800, c: '#fff', shadow: false, max: 270, ls: 2 });
  const fl = o.flip ?? 1; ctx.save(); ctx.translate(0, -78); ctx.scale(1, Math.abs(Math.cos(fl * Math.PI)) * .999 + .001); text(ctx, fl < .5 ? (o.from || num) : num, 0, 102, { s: 170, w: 800, c: OUT, shadow: false }); ctx.restore();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#4a4a4a'; ctx.beginPath(); ctx.arc(-105 + i * 70, -170, 11, 0, 7); ctx.fill(); } ctx.restore(); }
function building(ctx, x, y, w, h, col, label, t, o = {}) { ctx.save(); ctx.translate(x, y);
  if (o.columns) { ctx.fillStyle = col; rr(ctx, -w / 2, -h, w, h, 6); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w / 2 - 34, -h); ctx.lineTo(0, -h - 120); ctx.lineTo(w / 2 + 34, -h); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fffaf0'; for (let i = 0; i < 5; i++) { const cx = -w / 2 + 44 + i * (w - 88) / 4; ctx.fillRect(cx - 15, -h + 26, 30, h - 52); ctx.strokeRect(cx - 15, -h + 26, 30, h - 52); } }
  else { ctx.fillStyle = col; rr(ctx, -w / 2, -h, w, h, 8); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); for (let r = 0; r < Math.floor((h - 60) / 86); r++) for (let c = 0; c < 3; c++) { const on = hash(r * 7 + c) > .35; ctx.fillStyle = on ? 'rgba(255,214,140,.9)' : 'rgba(30,45,70,.8)'; ctx.fillRect(-w / 2 + 28 + c * (w - 56) / 3 + 8, -h + 30 + r * 86, (w - 56) / 3 - 16, 56); } }
  rr(ctx, -w * .46, 18, w * .92, 74, 14); ctx.fillStyle = OUT; ctx.fill(); text(ctx, label, 0, 56, { s: 42, w: 800, c: '#fff', shadow: false, max: w * .85 }); ctx.restore(); }
function coin(ctx, x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(.15, Math.abs(Math.cos(rot))), 1); glow(ctx, 0, 0, r * 2, 'rgba(255,210,120,A)', .5); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#8a6a2a'; ctx.stroke(); ctx.fillStyle = '#7a5a1a'; ctx.font = F(800, r * .9); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('R$', 0, 2); ctx.restore(); }
function hearts(ctx, x, y, t, n = 6, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * .4 + i / n) % 1, hx = x + Math.sin(i * 7.3 + t) * 120 + (i - n / 2) * 34, hy = y - ph * 380; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * a; ctx.translate(hx, hy); ctx.scale(1.5, 1.5); ctx.fillStyle = '#ff6b8a'; ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-28, -8, -12, -30, 0, -14); ctx.bezierCurveTo(12, -30, 28, -8, 0, 12); ctx.fill(); ctx.restore(); } }
function rays(ctx, x, y, t, col, a = .25, n = 9, len = 1600) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ang = Math.PI / 2 + (i - (n - 1) / 2) * .16 + Math.sin(t * .4 + i) * .02; const g = ctx.createLinearGradient(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang - .05) * len, y + Math.sin(ang - .05) * len); ctx.lineTo(x + Math.cos(ang + .05) * len, y + Math.sin(ang + .05) * len); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function dust(ctx, t, col = 'rgba(255,230,180,A)', n = 30) { for (let i = 0; i < n; i++) { const x = (hash(i) * W + Math.sin(t * .3 + i) * 40), y = ((hash(i + 50) * H) - t * (10 + hash(i) * 20) + H * 4) % H; ctx.fillStyle = col.replace('A', .15 + hash(i + 9) * .3); ctx.beginPath(); ctx.arc(x, y, 2 + hash(i + 2) * 4, 0, 7); ctx.fill(); } }
function bed(ctx, x, y, w, sheet = '#dfe6f2', o = {}) { ctx.fillStyle = o.frame || '#5a3e2a'; rr(ctx, x - 30, y - 300, 50, 330, 12); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); rr(ctx, x, y - 70, w, 130, 16); ctx.fillStyle = o.frame || '#5a3e2a'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f4f4f4'; rr(ctx, x + 30, y - 170, 200, 90, 40); ctx.fill(); ctx.stroke(); }
function blanket(ctx, x1, x2, y, col, top) { ctx.beginPath(); ctx.moveTo(x1, y + 10); ctx.lineTo(x1, top + 30); ctx.quadraticCurveTo(x1, top, x1 + 40, top); ctx.bezierCurveTo((x1 + x2) / 2, top - 30, (x1 + x2) / 2 + 60, top + 30, x2, top + 10); ctx.lineTo(x2 + 20, y + 10); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(x1, y - 30, x2 - x1 + 40, 60); ctx.restore(); }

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
// ══════════ Reel mpox dramatizado ══════════
const YEL = '#ffd23f', RED = '#ff4d4d', BLU = '#3b82f6', GRN = '#22c55e', PUR = '#7c5cff', CREAM = '#fff6e3';
const LGF = s => `400 ${s}px LG`;
const IM = {}; const IMGS = ['virion.png', 'maoA.jpg', 'maoB.jpg', 'maoC.jpg', 'maoD.jpg', 'st1.jpg', 'st2.jpg', 'st3.jpg', 'st4.jpg', 'st5.jpg', 'st6.jpg', 'corpo.jpg'];
const LOAD = Promise.all(IMGS.map(n => new Promise(r => { const i = new Image(); i.onload = r; i.onerror = r; i.src = 'img/' + n; IM[n.split('.')[0]] = i; })));

// ── tempos
const T1 = SE('r1') + .3, T2 = S('m1') - .7, TR3 = S('r3') - .05, T3 = S('mi') - .3, tV = ws('mi', 'mpox') - .25, T5 = S('m9') - .45;
const sec = { A: tV, B: ws('mi', 'transmissao') - .3, C: ws('mi', 'os') - .2, D: ws('mi', 'evoluem') - .55, E: ws('mi', 'com', 2) - .2, F: ws('mi', 'sus') - .4 };
const CUTS = [T1, T2, TR3, T3, tV, sec.B, sec.C, sec.D, sec.E, sec.F, T5]; window.CUTS = CUTS;
window.CUES = { off: OFF, total: TOTAL, cuts: CUTS, stamp: T1, boom: S('r3') + .3, info: tV, cta: S('m9'), pops: [] };

// ── utilitários de edição
function big(ctx, s, x, y, sz, col, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); const k = o.noPop ? 1 : eob(p); ctx.scale(k, k); ctx.globalAlpha *= cl(p * 3);
  ctx.font = LGF(sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (o.max) { let z = sz; while (ctx.measureText(s).width > o.max && z > 20) { z -= 2; ctx.font = LGF(z); } }
  ctx.lineWidth = sz * .26; ctx.strokeStyle = OUT; ctx.strokeText(s, 6, 8); ctx.fillStyle = OUT; ctx.fillText(s, 6, 8); ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
function mk(ctx, s, x, y, sz, col, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.font = MK(400, sz); ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width; const x0 = o.a === 'left' ? 0 : -w / 2;
  ctx.beginPath(); ctx.rect(x0 - 20, -sz, (w + 40) * cl(p), sz * 2); ctx.clip(); if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(x0 - 16, -sz * .62, w + 32, sz * 1.24); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); }
function tag(ctx, s, x, y, bg, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); const k = eob(p); ctx.scale(k, k); ctx.globalAlpha *= cl(p * 3); const sz = o.s || 34; ctx.font = F(900, sz); ctx.letterSpacing = (o.ls ?? 2) + 'px'; const w = ctx.measureText(s).width + 50, h = sz * 1.75;
  rr(ctx, -w / 2 + 7, -h / 2 + 7, w, h, 16); ctx.fillStyle = OUT; ctx.fill(); rr(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = o.c || OUT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 3); ctx.restore(); }
function polaroid(ctx, img, x, y, w, h, rot, p, o = {}) { if (p <= 0 || !img) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); const k = mix(1.35, 1, eob(p)); ctx.scale(k, k); ctx.globalAlpha *= cl(p * 3);
  const b = 16, cb = o.cap ? 58 : 16; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + b + cb); ctx.shadowColor = 'transparent'; ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + b + cb);
  const ir = img.width / img.height, br = w / h; let sw = img.width, sh = img.height, sx = 0, sy = 0; if (ir > br) { sw = sh * br; sx = (img.width - sw) / 2; } else { sh = sw / br; sy = (img.height - sh) / 2; } const z = o.zoom || 1; const sw2 = sw / z, sh2 = sh / z; sx += (sw - sw2) / 2; sy += (sh - sh2) / 2;
  ctx.drawImage(img, sx, sy, sw2, sh2, -w / 2, -h / 2, w, h); ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (o.cap) { ctx.font = MK(400, 32); ctx.fillStyle = '#222'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.cap, 0, h / 2 + cb / 2 - 2); }
  if (o.tape !== false) { ctx.save(); ctx.translate(0, -h / 2 - b); ctx.rotate(-.06); ctx.fillStyle = 'rgba(255,230,140,.85)'; ctx.fillRect(-70, -18, 140, 36); ctx.restore(); }
  if (o.num) { ctx.beginPath(); ctx.arc(-w / 2 + 10, -h / 2 + 10, 30, 0, 7); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.font = LGF(36); ctx.fillStyle = OUT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.num, -w / 2 + 10, -h / 2 + 14); }
  ctx.restore(); }
function arrow(ctx, x1, y1, x2, y2, p, col = RED, bend = .3) { if (p <= 0) return; ctx.save(); const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = 11; const N = 30, n = Math.floor(N * cl(p)); ctx.beginPath(); let px, py, qx, qy;
  for (let i = 0; i <= n; i++) { const u = i / N; const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2, y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); qx = px; qy = py; px = x; py = y; } ctx.stroke();
  if (p >= 1 && qx !== undefined) { const a = Math.atan2(py - qy, px - qx); ctx.beginPath(); ctx.moveTo(px - Math.cos(a - .5) * 40, py - Math.sin(a - .5) * 40); ctx.lineTo(px, py); ctx.lineTo(px - Math.cos(a + .5) * 40, py - Math.sin(a + .5) * 40); ctx.stroke(); } ctx.restore(); }
function scrib(ctx, x, y, rx, ry, p, col = RED) { if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(60 * cl(p)); for (let i = 0; i <= n; i++) { const a = -1.2 + i / 60 * Math.PI * 2.25; const r = 1 + Math.sin(i * .7) * .03; const xx = x + Math.cos(a) * rx * r, yy = y + Math.sin(a) * ry * r; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
function grid(ctx, t, col = CREAM) { ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.strokeStyle = 'rgba(40,60,120,.07)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 6; i++) { const x = hash(i) * W + Math.sin(t * .4 + i) * 30, y = hash(i + 9) * H + Math.cos(t * .3 + i) * 30; ctx.save(); ctx.globalAlpha = .5; ctx.fillStyle = [YEL, '#ffb3c1', '#b9e3ff', '#c9f2d6'][i % 4]; ctx.beginPath(); ctx.arc(x, y, 70 + hash(i + 3) * 80, 0, 7); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 14; i++) { const x = (hash(i + 30) * W + t * 12 * (i % 2 ? 1 : -1) + W) % W, y = hash(i + 40) * H; ctx.save(); ctx.translate(x, y); ctx.rotate(t * .5 + i); ctx.globalAlpha = .35; ctx.strokeStyle = OUT; ctx.lineWidth = 4; if (i % 3 === 0) { ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.moveTo(0, -12); ctx.lineTo(0, 12); ctx.stroke(); } else if (i % 3 === 1) { ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(-14, 6); ctx.quadraticCurveTo(-5, -10, 3, 4); ctx.quadraticCurveTo(10, 14, 16, -4); ctx.stroke(); } ctx.restore(); } }
function burst(ctx, t, x, y, c1, c2, n = 18) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * .25); for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? c1 : c2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2400, i / n * Math.PI * 2, (i + 1) / n * Math.PI * 2); ctx.fill(); } ctx.restore(); }
function speed(ctx, t, x, y, col = 'rgba(255,255,255,.8)') { ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; for (let i = 0; i < 40; i++) { const a = hash(i) * 7, r0 = 380 + hash(i + 7) * 200 + ((t * 900 + hash(i + 3) * 400) % 400), L = 120 + hash(i + 5) * 200; ctx.lineWidth = 4 + hash(i + 2) * 8; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * (r0 + L), y + Math.sin(a) * (r0 + L)); ctx.stroke(); } ctx.restore(); }
function lens(ctx, img, x, y, r, p, o = {}) { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const k = eob(p); ctx.scale(k, k); ctx.globalAlpha *= cl(p * 3); ctx.beginPath(); ctx.arc(0, 0, r + 16, 0, 7); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.clip(); const s = (2 * r / Math.min(img.width, img.height)) * (o.zoom || 1.4); const cx = o.cx ?? .5, cy = o.cy ?? .5; ctx.drawImage(img, -img.width * cx * s, -img.height * cy * s, img.width * s, img.height * s); ctx.restore(); ctx.restore(); }

// ── cenários
function bedroom(ctx, t, day = false) { wall(ctx, day ? '#5b6aa8' : '#1c2347', day ? '#47528a' : '#141a36', 1500, day ? '#6b4f45' : '#3a2c36', day ? '#4f3a33' : '#2a2028');
  windowFrame(ctx, 600, 330, 340, 400, day ? ['#9cc5ff', '#ffd6a5'] : ['#0b1030', '#2a2f66'], t, { moon: !day, city: day ? '#6f7fb8' : '#151a3a', frame: '#2b2540' });
  ctx.save(); ctx.fillStyle = day ? '#d6c3ff' : '#9a86e8'; ctx.translate(150, 520); ctx.rotate(-.05); rr(ctx, -95, -130, 190, 250, 10); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.font = LGF(48); ctx.fillStyle = OUT; ctx.textAlign = 'center'; ctx.fillText('GOOD', 0, -30); ctx.fillText('VIBES', 0, 30); ctx.fillStyle = YEL; ctx.beginPath(); ctx.arc(0, 80, 18, 0, 7); ctx.fill(); ctx.restore();
  if (!day) { glow(ctx, 160, 1180, 380, 'rgba(255,190,110,A)', .55); }
  ctx.save(); ctx.fillStyle = '#6b4a3a'; rr(ctx, 50, 1280, 220, 200, 12); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#e9c46a'; ctx.beginPath(); ctx.moveTo(110, 1180); ctx.lineTo(210, 1180); ctx.lineTo(235, 1250); ctx.lineTo(85, 1250); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#333'; ctx.fillRect(152, 1250, 14, 32); ctx.restore(); }
function bedR(ctx, x, top, w) { ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.fillStyle = '#5a3e2a'; rr(ctx, x + w - 40, top - 260, 50, 360, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#eef0ff'; rr(ctx, x, top, w, 70, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8f7ae8'; rr(ctx, x - 10, top + 40, w + 10, 90, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a3e2a'; ctx.fillRect(x + 10, top + 130, 26, 60); ctx.fillRect(x + w - 40, top + 130, 26, 60); ctx.fillStyle = '#fff'; rr(ctx, x + w - 190, top - 50, 150, 70, 30); ctx.fill(); ctx.stroke(); ctx.restore(); }
function clinic(ctx, t) { wall(ctx, '#e3f3f6', '#cfe6ec', 1500, '#b7c8d0', '#9fb3bd');
  ctx.save(); ctx.fillStyle = '#fff'; rr(ctx, 90, 330, 330, 330, 12); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#bfe8ff'; rr(ctx, 110, 350, 290, 290, 6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 7; i++) ctx.fillRect(110, 360 + i * 40, 290, 14); ctx.restore();
  ctx.save(); ctx.translate(740, 470); ctx.rotate(.03); ctx.fillStyle = '#fff'; rr(ctx, -150, -150, 300, 300, 12); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#22a6b3'; ctx.font = F(900, 34); ctx.textAlign = 'center'; ctx.fillText('LAVE', 0, -90); ctx.fillText('AS MÃOS', 0, -50); ctx.fillStyle = '#22a6b3'; ctx.beginPath(); ctx.arc(0, 50, 70, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = LGF(70); ctx.fillText('+', 0, 76); ctx.restore();
  ctx.save(); ctx.fillStyle = '#f7fafc'; rr(ctx, 40, 1100, 220, 380, 10); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.moveTo(40, 1290); ctx.lineTo(260, 1290); ctx.stroke(); ctx.fillStyle = '#9fb3bd'; ctx.fillRect(130, 1180, 40, 10); ctx.fillRect(130, 1370, 40, 10); ctx.restore(); }
function maca(ctx, x, top, w) { ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.fillStyle = '#9fb3bd'; ctx.fillRect(x + 30, top + 60, 18, 190); ctx.fillRect(x + w - 50, top + 60, 18, 190); ctx.fillStyle = '#7dd3c0'; rr(ctx, x, top, w, 64, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; rr(ctx, x + 10, top - 14, w - 20, 26, 10); ctx.fill(); ctx.stroke(); ctx.restore(); }
const therm = (ctx, x, y) => { ctx.save(); ctx.translate(x, y - 30); ctx.rotate(-.6); rr(ctx, -9, -60, 18, 80, 9); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-4, -30, 8, 46); ctx.beginPath(); ctx.arc(0, 22, 12, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); };
const glove = (ctx, x, y) => { ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = '#7fb8ff'; ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.fill(); ctx.restore(); };

// ── cenas
const SC = [
  { id: 'noite', at: 0, draw(ctx, t) { const zb = ws('r1', 'bolinha');
    ctx.save(); camera(ctx, t, [[0, 1.02, 540, 1000], [1.6, 1.08, 540, 980], [zb - .2, 1.55, 600, 900], [T1, 1.6, 610, 900]]); bedroom(ctx, t); bedR(ctx, 640, 1380, 460);
    chibi(ctx, 'rafa', 470, 1700, 1.15, { t, seed: 2, pose: t < 1.4 ? 'idle' : 'lookHand', spots: true, talk: talk('rafa', t), face: t < 1.4 ? { look: [0, 0], mouth: 'flat' } : { look: [.7, .5], worry: .8, brow: .3, mouth: 'wavy', wide: t > zb } }); ctx.restore();
    ctx.fillStyle = 'rgba(10,14,40,.25)'; ctx.fillRect(0, 0, W, H);
    const ph = 1 - ap(t, zb - .25, .3); big(ctx, 'POV:', 540, 380, 110, YEL, ap(t, .15, .4) * ph, { rot: -3 }); big(ctx, '23H47, VOCÊ OLHA', 540, 500, 70, '#fff', ap(t, .35, .4) * ph, { rot: -3 }); big(ctx, 'PRA SUA MÃO...', 540, 590, 70, '#fff', ap(t, .55, .4) * ph, { rot: -3 });
    const pl = ap(t, zb - .1, .45); lens(ctx, IM.maoA, 560, 640, 300, pl, { zoom: 2.1, cx: .46, cy: .38 }); if (pl > 0) { scrib(ctx, 560, 650, 130, 110, ap(t, zb + .4, .6)); big(ctx, '???', 860, 400, 110, RED, ap(t, zb + .6, .4), { rot: 10 }); mk(ctx, 'ontem não tinha...', 540, 1030, 64, '#fff', ap(t, ws('r1', 'ontem'), .7), { rot: -2, bg: 'rgba(15,20,50,.85)' }); } } },

  { id: 'febre', at: T1, draw(ctx, t) { const st = T1, st2 = st + 1.0;
    if (t < st2) { ctx.fillStyle = '#0d0f1a'; ctx.fillRect(0, 0, W, H); big(ctx, '2 DIAS', 540, 880, 170, YEL, ap(t, st + .05, .35), { rot: -4 }); big(ctx, 'DEPOIS...', 540, 1060, 120, '#fff', ap(t, st + .25, .35), { rot: -4 }); return; }
    const ti = ws('r2', 'ingua');
    ctx.save(); camera(ctx, t, [[st2, 1.25, 540, 1150], [ws('r2', 'febre'), 1.1, 540, 1080], [ti - .2, 1.1, 540, 1080], [ti + .3, 1.4, 470, 900], [S('m1'), 1.45, 470, 890]], ap(t, ws('r2', 'real') - .1, .3) * 6); bedroom(ctx, t, true); bedR(ctx, 260, 1460, 720);
    chibi(ctx, 'rafa', 520, 1700, 1.1, { t, seed: 2, sit: true, pose: t > ti - .1 ? 'neck' : 'therm', item: t < ti - .1 ? therm : null, neck: t > ti, talk: talk('rafa', t), face: { pale: 1, sweat: 1, lid: .45, worry: .8, mouth: 'frown', look: [0, .2] } }); ctx.restore();
    tag(ctx, 'FEBRE', 270, 520, '#ff8a80', ap(t, ws('r2', 'febre') - .05), { rot: -6, s: 52 }); tag(ctx, 'CORPO TODO DOENDO', 640, 660, '#ffd6a5', ap(t, ws('r2', 'corpo') - .05), { rot: 4, s: 44 }); tag(ctx, 'ÍNGUA NO PESCOÇO', 560, 380, '#b9e3ff', ap(t, ti - .05), { rot: -3, s: 46 });
  } },

  { id: 'consulta', at: T2, draw(ctx, t) { const tl = ws('m1', 'lesoes'), tm = ws('m1', 'mpox');
    ctx.save(); camera(ctx, t, [[T2, 1.0, 540, 1080], [tl - .2, 1.15, 600, 1080], [tm - .2, 1.15, 600, 1080], [tm + .2, 1.3, 520, 1000], [TR3, 1.3, 520, 1000]], ap(t, tm, .2) * 4 * (1 - ap(t, tm + .5, .4))); clinic(ctx, t); maca(ctx, 560, 1440, 480);
    chibi(ctx, 'rafa', 790, 1700, 1.08, { t, seed: 2, sit: true, flip: true, pose: 'lookHand', spots: true, talk: talk('rafa', t), face: { pale: .6, worry: .7, lid: .25, mouth: t > tm ? 'o' : 'flat', look: [1, 0], wide: t > tm } });
    chibi(ctx, 'edu', 300, 1720, 1.12, { t, seed: 1, pose: t < ws('m1', 'pode') ? 'reach' : 'open', talk: talk('edu', t), item: t < ws('m1', 'pode') ? glove : null, itemL: glove, face: { look: [1, .25], brow: .3, mouth: 'flat' } }); ctx.restore();
    tag(ctx, 'EDUARDO · ESTUDANTE DE MEDICINA', 540, 300, '#fff', ap(t, T2 + .2) * (1 - ap(t, tl, .3)), { s: 30 });
    polaroid(ctx, IM.maoB, 290, 560, 340, 300, -6, ap(t, tl - .05), { cap: 'lesão na mão' }); tag(ctx, '+ FEBRE', 720, 470, '#ff8a80', ap(t, ws('m1', 'febre') - .05), { rot: 5 }); tag(ctx, '+ ÍNGUA', 760, 580, '#b9e3ff', ap(t, ws('m1', 'ingua') - .05), { rot: -4 });
    const pa = ap(t, ws('m1', 'alerta') - .1, .25); if (pa > 0) { ctx.save(); ctx.globalAlpha = .55 * pa * (.6 + .4 * Math.sin(t * 14)); ctx.lineWidth = 40; ctx.strokeStyle = RED; ctx.strokeRect(0, 0, W, H); ctx.restore(); }
    big(ctx, 'MPOX?', 540, 830, 150, RED, ap(t, tm - .05, .35), { rot: -5 }); tag(ctx, 'VAMOS FAZER O EXAME', 540, 970, YEL, ap(t, ws('m1', 'exame') - .2), { rot: 2, s: 40 }); } },

  { id: 'choque', at: TR3, draw(ctx, t) { const tp = ws('r3', 'mpox');
    ctx.save(); camera(ctx, t, [[TR3, 1.4, 760, 1120], [tp - .15, 1.5, 770, 1130], [tp, 2.1, 780, 1150], [T3, 2.15, 780, 1150]], ap(t, tp, .1) * 14 * (1 - ap(t, tp + .6, .6))); clinic(ctx, t); maca(ctx, 560, 1440, 480);
    chibi(ctx, 'rafa', 790, 1700, 1.08, { t, seed: 2, sit: true, flip: true, pose: t > tp ? 'chin' : 'lookHand', spots: true, talk: talk('rafa', t), face: { worry: 1, brow: .8, mouth: 'o', look: [-1, 0], wide: true, sweat: 1 } }); ctx.restore();
    if (t > tp) { ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = RED; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(0, 0, W, H); ctx.restore(); speed(ctx, t, 540, 820); }
    big(ctx, 'PERA...', 540, 360, 110, '#fff', ap(t, S('r3'), .3), { rot: -4 }); big(ctx, 'MPOX?!', 540, 1330, 230, YEL, ap(t, tp - .05, .3), { rot: -6 }); } },

  { id: 'virada', at: T3, draw(ctx, t) { ctx.save(); camera(ctx, t, [[T3, 1.25, 540, 1150], [tV, 1.12, 540, 1150]]); clinic(ctx, t); chibi(ctx, 'edu', 540, 1760, 1.15, { t, seed: 1, pose: 'open', talk: talk('edu', t), face: { look: [0, 0], brow: .2, mouth: 'smile' } }); ctx.restore();
    ctx.fillStyle = 'rgba(8,14,30,.35)'; ctx.fillRect(0, 0, W, H); } },
  { id: 'info', at: tV, draw(ctx, t) { doc(ctx, t); const S0 = Object.entries(sec).sort((a, b) => a[1] - b[1]); let cur = 'A', n = 0; S0.forEach(([k, v], i) => { if (t >= v) { cur = k; n = i; } }); const a0 = sec[cur];
    ctx.save(); const q = eo(lin(t, a0, a0 + .5)); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 40); INFO[cur](ctx, t, a0); ctx.restore();
    ctx.save(); ctx.font = F(700, 26); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.textAlign = 'left'; ctx.letterSpacing = '4px'; ctx.fillText(`${String(n + 1).padStart(2, '0')} / 06`, 60, 260); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(60, 280, 960, 3); ctx.fillStyle = TEAL; ctx.fillRect(60, 280, 960 * cl((t - tV) / (T5 - tV)), 3); } },
  { id: 'final', at: T5, draw(ctx, t) { doc(ctx, t); const a = T5;
    ctx.save(); ctx.globalAlpha = eo(ap(t, a, .5)); ctx.font = F(600, 34); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.textAlign = 'center'; ctx.letterSpacing = '6px'; ctx.fillText('INFORMAÇÃO SALVA VIDAS', 540, 760); ctx.restore();
    [['SALVE', 'salve'], ['COMPARTILHE', 'compartilhe'], ['SIGA', 'siga']].forEach(([s, w], i) => { const p = ap(t, ws('m9', w) - .15, .4); if (p <= 0) return; ctx.save(); ctx.globalAlpha = eo(p); ctx.translate((1 - eo(p)) * -40, 0); const y = 900 + i * 150; rr(ctx, 160, y, 760, 116, 58); ctx.fillStyle = i === 2 ? TEAL : 'rgba(255,255,255,.08)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = i === 2 ? TEAL : 'rgba(255,255,255,.35)'; ctx.stroke(); ctx.font = F(800, 46); ctx.fillStyle = i === 2 ? '#04222a' : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '4px'; ctx.fillText(s, 540, y + 60); ctx.restore(); });
    const tt = ws('m9', 'marceloeduardomed'); const hs = '@marceloeduardo.med'; const k = Math.floor(cl((t - tt) / 1.2) * hs.length); if (k > 0) { ctx.save(); ctx.font = F(900, 72); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(hs.slice(0, k), 540, 1450); ctx.fillStyle = TEAL; ctx.fillRect(540 - 300 * eo(ap(t, tt + 1.2, .5)), 1490, 600 * eo(ap(t, tt + 1.2, .5)), 6); ctx.restore(); } } },
];
const TEAL = '#2ec4b6', NAVY = '#0a1428';
function doc(ctx, t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1b33'); g.addColorStop(1, '#070d1a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); glow(ctx, 200 + Math.sin(t * .2) * 80, 400, 700, 'rgba(46,196,182,A)', .10); glow(ctx, 900, 1500 + Math.cos(t * .17) * 80, 700, 'rgba(59,130,246,A)', .10); }
// foto real em "cover", com zoom lento (Ken Burns)
function photo(ctx, img, x, y, w, h, t, a, o = {}) { if (!img || !img.width) return; ctx.save(); rr(ctx, x, y, w, h, 20); ctx.clip(); const z = (o.z || 1) * (1 + .05 * cl((t - a) / 8)); const ir = img.width / img.height, br = w / h; let sw = img.width, sh = img.height; if (ir > br) sw = sh * br; else sh = sw / br; sw /= z; sh /= z; const cx = o.cx ?? .5, cy = o.cy ?? .5; const sx = cl(img.width * cx - sw / 2, 0, img.width - sw), sy = cl(img.height * cy - sh / 2, 0, img.height - sh);
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h); ctx.restore(); rr(ctx, x, y, w, h, 20); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke();
  if (o.cap) { ctx.save(); ctx.font = F(600, 22); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.textAlign = 'left'; ctx.fillText(o.cap, x + 4, y + h + 32); ctx.restore(); } }
function kicker(ctx, s, x, y, p, col = TEAL) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= eo(p); ctx.font = F(800, 28); ctx.letterSpacing = '5px'; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(s, x, y); ctx.restore(); }
function heading(ctx, lines, x, y, sz, p, o = {}) { lines.forEach((s, i) => { const q = ap(p, i * .12, .6); if (q <= 0) return; ctx.save(); ctx.globalAlpha *= eo(q); ctx.font = F(900, sz); ctx.textAlign = o.a || 'left'; ctx.fillStyle = (o.hl === i) ? TEAL : '#fff'; ctx.fillText(s, x + (1 - eo(q)) * -30, y + i * sz * 1.08); ctx.restore(); }); }
function row(ctx, n, s1, s2, x, y, p, on = 1) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= eo(p) * (.45 + .55 * on); ctx.translate((1 - eo(p)) * 40, 0); ctx.beginPath(); ctx.arc(x + 40, y, 40, 0, 7); ctx.fillStyle = on > .5 ? TEAL : 'rgba(255,255,255,.12)'; ctx.fill(); ctx.font = F(900, 34); ctx.fillStyle = on > .5 ? '#04222a' : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, x + 40, y + 2);
  ctx.textAlign = 'left'; ctx.font = F(800, 44); ctx.fillStyle = '#fff'; ctx.fillText(s1, x + 110, s2 ? y - 22 : y); if (s2) { ctx.font = F(500, 34); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillText(s2, x + 110, y + 26); } ctx.restore(); }
const INFO = {
  A(ctx, t, a) { kicker(ctx, 'O QUE É', 60, 370, ap(t, a, .4)); heading(ctx, ['Mpox'], 60, 470, 110, lin(t, a, a + .8));
    photo(ctx, IM.virion, 60, 540, 960, 700, t, a, { cap: 'Vírus mpox em microscopia eletrônica (colorizada) · CDC' });
    heading(ctx, ['Vírus da mesma família', 'do vírus da varíola.'], 60, 1340, 54, lin(t, ws('mi', 'familia') - .2, ws('mi', 'familia') + .6), { hl: 1 });
    const p = ap(t, ws('mi', 'qualquer') - .1, .4); if (p > 0) { ctx.save(); ctx.globalAlpha = eo(p); rr(ctx, 60, 1490, 960, 110, 18); ctx.fillStyle = 'rgba(46,196,182,.14)'; ctx.fill(); ctx.fillStyle = TEAL; ctx.fillRect(60, 1490, 8, 110); ctx.font = F(800, 44); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Qualquer pessoa pode se infectar.', 100, 1546); ctx.restore(); } },
  B(ctx, t, a) { kicker(ctx, 'TRANSMISSÃO', 60, 370, ap(t, a, .4)); heading(ctx, ['Como acontece'], 60, 460, 84, lin(t, a, a + .8));
    photo(ctx, IM.st3, 60, 520, 470, 470, t, a, { cap: 'Lesão de pele · UKHSA' }); photo(ctx, IM.maoB, 550, 520, 470, 470, t, a + .2, { cap: 'Lesão na mão · CDC/EID' });
    row(ctx, '1', 'Contato direto com as lesões', 'pele ou mucosas de quem está infectado', 60, 1110, ap(t, ws('mi', 'contato') - .1, .4), 1);
    row(ctx, '2', 'Contato íntimo e sexual', null, 60, 1260, ap(t, ws('mi', 'intimo') - .2, .4), 1);
    row(ctx, '3', 'Objetos contaminados', 'toalhas e roupas de cama', 60, 1400, ap(t, ws('mi', 'objetos') - .1, .4), 1); },
  C(ctx, t, a) { kicker(ctx, 'SINAIS E SINTOMAS', 60, 370, ap(t, a, .4));
    [['Febre', 'febre'], ['Dor no corpo', 'dor'], ['Íngua', 'ingua'], ['Lesões na pele', 'lesoes', 2]].forEach(([s, w, k], i) => { const p = ap(t, ws('mi', w, k || 1) - .1, .35); if (p <= 0) return; const x = 60 + (i % 2) * 490, y = 410 + Math.floor(i / 2) * 120; ctx.save(); ctx.globalAlpha = eo(p); rr(ctx, x, y, 470, 96, 48); ctx.fillStyle = i === 3 ? TEAL : 'rgba(255,255,255,.08)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = i === 3 ? TEAL : 'rgba(255,255,255,.3)'; ctx.stroke(); ctx.font = F(800, 42); ctx.fillStyle = i === 3 ? '#04222a' : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x + 235, y + 50); ctx.restore(); });
    const tp = ws('mi', 'palmas'); const pl = ap(t, ws('mi', 'lesoes', 2) - .1, .5);
    if (pl > 0) { ctx.save(); ctx.globalAlpha = eo(pl); photo(ctx, IM.corpo, 60, 680, 960, 640, t, ws('mi', 'lesoes', 2), { cx: .45, cy: .45, z: 1.1, cap: 'Lesões em braço, mão e perna · CDC (foto histórica, 1997)' }); ctx.restore(); }
    const pp = ap(t, tp - .2, .5); if (pp > 0) { ctx.save(); ctx.globalAlpha = eo(pp); photo(ctx, IM.maoA, 60, 1390, 470, 300, t, tp, { cx: .55, cy: .45, z: 1.2 }); ctx.font = F(800, 40); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText('Podem surgir', 570, 1450); ctx.fillStyle = TEAL; ctx.fillText('nas palmas das mãos', 570, 1505); ctx.fillStyle = '#fff'; ctx.fillText('e plantas dos pés.', 570, 1560); ctx.restore(); } },
  D(ctx, t, a) { kicker(ctx, 'EVOLUÇÃO DAS LESÕES', 60, 370, ap(t, a, .4)); heading(ctx, ['Fases da lesão'], 60, 460, 84, lin(t, a, a + .8));
    const nm = ['Vesícula', 'Pústula', 'Pústula umbilicada', 'Úlcera', 'Crosta', 'Crosta se soltando']; const t0 = a + .3, t1 = ws('mi', 'crostas');
    for (let i = 0; i < 6; i++) { const p = ap(t, t0 + (t1 - t0) * i / 5, .4); if (p <= 0) continue; const x = 60 + (i % 3) * 325, y = 530 + Math.floor(i / 3) * 400; ctx.save(); ctx.globalAlpha = eo(p); photo(ctx, IM['st' + (i + 1)], x, y, 310, 300, t, t0); ctx.font = F(900, 26); ctx.fillStyle = TEAL; ctx.textAlign = 'left'; ctx.fillText(String(i + 1), x + 2, y + 340); ctx.font = F(700, 28); ctx.fillStyle = '#fff'; ctx.fillText(nm[i], x + 30, y + 340); ctx.restore(); }
    ctx.save(); ctx.font = F(500, 22); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillText('Fotos: UKHSA', 60, 1380); ctx.restore();
    const pq = ap(t, ws('mi', 'transmissao', 2) - .1, .5); if (pq > 0) { ctx.save(); ctx.globalAlpha = eo(pq); rr(ctx, 60, 1420, 960, 200, 20); ctx.fillStyle = 'rgba(255,77,77,.14)'; ctx.fill(); ctx.fillStyle = '#ff6b6b'; ctx.fillRect(60, 1420, 8, 200); ctx.font = F(800, 30); ctx.letterSpacing = '4px'; ctx.fillStyle = '#ff8a8a'; ctx.textAlign = 'left'; ctx.fillText('ATENÇÃO', 100, 1475); ctx.letterSpacing = '0px'; ctx.font = F(800, 42); ctx.fillStyle = '#fff'; ctx.fillText('Transmite até todas as crostas', 100, 1535); ctx.fillText('caírem e a pele cicatrizar.', 100, 1590); ctx.restore(); }
    if (t > ws('mi', 'caiam')) { const r = eo(ap(t, ws('mi', 'caiam'), .5)); ctx.save(); ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 6; rr(ctx, 60 + 2 * 325 - 8, 930 - 8, 326, 316, 26); ctx.globalAlpha = r; ctx.stroke(); ctx.restore(); } },
  E(ctx, t, a) { kicker(ctx, 'O QUE FAZER', 60, 370, ap(t, a, .4)); heading(ctx, ['Teve sintomas?'], 60, 460, 84, lin(t, a, a + .8));
    photo(ctx, IM.maoC, 60, 520, 960, 520, t, a, { cx: .5, cy: .5, cap: 'Lesão em mão · CDC/EID' });
    row(ctx, '1', 'Procure uma unidade de saúde', 'para avaliação e exame', 60, 1160, ap(t, ws('mi', 'procure') - .1, .4), 1);
    row(ctx, '2', 'Mantenha isolamento', 'até a liberação pela equipe de saúde', 60, 1320, ap(t, ws('mi', 'mantenha') - .1, .4), 1);
    row(ctx, '3', 'Não compartilhe objetos', 'copos, toalhas e roupas de cama', 60, 1480, ap(t, ws('mi', 'compartilhe') - .1, .4), 1); },
  F(ctx, t, a) { kicker(ctx, 'PREVENÇÃO', 60, 370, ap(t, a, .4)); heading(ctx, ['Vacina no SUS'], 60, 460, 84, lin(t, a, a + .8));
    const p = ap(t, ws('mi', 'grupos') - .2, .5); heading(ctx, ['Destinada a grupos', 'de maior risco.'], 60, 640, 64, p, { hl: 1 });
    const q = ap(t, ws('mi', 'risco') + .1, .5); if (q > 0) { ctx.save(); ctx.globalAlpha = eo(q); rr(ctx, 60, 860, 960, 260, 20); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke(); ctx.font = F(600, 38); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.textAlign = 'left'; ['Os critérios de indicação são definidos', 'pelo Ministério da Saúde. Informe-se', 'na sua unidade de saúde.'].forEach((s, i) => ctx.fillText(s, 100, 940 + i * 56)); ctx.restore(); }
    const pv = ap(t, a + .2, .6); if (pv > 0) { ctx.save(); ctx.globalAlpha = eo(pv) * .9; ctx.translate(540, 1420); ctx.rotate(-.6); ctx.strokeStyle = TEAL; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; rr(ctx, -60, -170, 120, 300, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, -170); ctx.lineTo(90, -170); ctx.moveTo(0, -170); ctx.lineTo(0, -250); ctx.moveTo(-50, -250); ctx.lineTo(50, -250); ctx.moveTo(0, 130); ctx.lineTo(0, 230); ctx.stroke(); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60, -100 + k * 55); ctx.lineTo(-20, -100 + k * 55); ctx.stroke(); } ctx.fillStyle = 'rgba(46,196,182,.25)'; ctx.fillRect(-55, -40 + 60 * (1 - eo(ap(t, a + .5, 1.5))), 110, 160 - 60 * (1 - eo(ap(t, a + .5, 1.5)))); ctx.restore(); } },
};

const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };
// ── legendas (estilo CapCut)
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 3 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
function captions(ctx, t) { if (t > S('m9') - .1) return; const sober = t >= tV; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .3; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const cx = W / 2, Y = sober ? 1760 : 1560, maxw = 960; const p = ap(t, g[0].a - .08, .16);
  if (sober) { soberCap(ctx, g, t, cx, Y); return; } ctx.save(); ctx.font = F(900, 74); const sp = 30; const txt = g.map(x => x.text.replace(/[.,:]+$/, '').toUpperCase()); const wds = txt.map(s => ctx.measureText(s).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, maxw / tw);
  ctx.translate(cx, Y); ctx.scale(sc * mix(.8, 1, eob(p)), sc * mix(.8, 1, eob(p))); ctx.rotate(-.02); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((w, k) => { const on = t >= w.a - .04 && t < w.b + .06; ctx.save(); ctx.translate(x + wds[k] / 2, 0); if (on) ctx.scale(1.07, 1.07); ctx.textAlign = 'center'; ctx.lineWidth = 18; ctx.strokeStyle = OUT; ctx.strokeText(txt[k], 0, 0); ctx.fillStyle = on ? (w.who === 'rafa' ? '#c7b8ff' : YEL) : '#fff'; ctx.fillText(txt[k], 0, 0); ctx.restore(); x += wds[k] + sp; }); ctx.restore(); }
function soberCap(ctx, g, t, cx, Y) { ctx.save(); ctx.font = F(700, 46); const sp = 14; const txt = g.map(x => x.text.replace(/[.,:]+$/, '')); const wds = txt.map(s => ctx.measureText(s).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1);
  rr(ctx, cx - tw / 2 - 28, Y - 44, tw + 56, 88, 16); ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fill(); let x = cx - tw / 2; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; g.forEach((w, k) => { const on = t >= w.a - .04 && t < w.b + .06; ctx.fillStyle = on ? TEAL : '#fff'; ctx.fillText(txt[k], x, Y + 2); x += wds[k] + sp; }); ctx.restore(); }
function hud(ctx, t) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(0, 0, W, 10); ctx.fillStyle = t >= tV ? TEAL : YEL; ctx.fillRect(0, 0, W * cl(t / TOTAL), 10); ctx.restore();
  ctx.save(); ctx.globalAlpha = .9; ctx.font = F(800, 28); ctx.textAlign = 'right'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.strokeText('@marceloeduardo.med', W - 40, 170); ctx.fillStyle = '#fff'; ctx.fillText('@marceloeduardo.med', W - 40, 170);
  if (t < tV) { ctx.textAlign = 'left'; const s = 'DRAMATIZAÇÃO'; ctx.strokeText(s, 40, 170); ctx.fillText(s, 40, 170); } if (t >= tV) { ctx.textAlign = 'left'; ctx.font = F(600, 22); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillText('Fontes: Ministério da Saúde · OMS · Fotos: CDC, UKHSA', 60, 1880); } ctx.restore(); }
const GR = [...Array(4)].map(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t) { const vg = ctx.createRadialGradient(W / 2, H * .45, H * .4, W / 2, H * .5, H * .85); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.28)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .06; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore();
  const fl = CUTS.reduce((m, c) => Math.max(m, t >= c && t < c + .25 ? 1 - (t - c) / .25 : 0), 0); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; ctx.fillRect(0, 0, W, H); } }
function draw(t) { const i = sceneAt(t), sc = SC[i]; X.save(); const k = ap(t, sc.at, .3); const z = 1 + (1 - eo(k)) * .08; X.translate(W / 2, H / 2); X.scale(z, z); X.translate(-W / 2, -H / 2); sc.draw(X, t); X.restore(); post(X, t); hud(X, t); captions(X, t);
  const f = Math.max(1 - lin(t, 0, .25), lin(t, TOTAL - .5, TOTAL)); if (f > 0) { X.fillStyle = `rgba(0,0,0,${f})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
LOAD.then(() => Promise.all(['400 40px LG', '400 40px Marker', '900 40px Inter', '800 40px Inter', '700 40px Inter', '600 40px Inter', '500 40px Inter'].map(f => document.fonts.load(f, 'AÁÃÇÕÉ@')))).then(() => { window.ready = true; });

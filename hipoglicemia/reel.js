// Reels 1080×1920 — Licença-paternidade 2027 (Lei 15.371/2026), versão cinematográfica. window.grab(t) → JPEG.
const W = 1080, H = 1920, OFF = .5;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS.map(w => ({ ...w, a: w.start + OFF, b: w.end + OFF }));
const SEG = Object.fromEntries(window.SEGS.map(s => [s.id, { a: s.start + OFF, b: s.end + OFF, who: s.who }]));
const VEND = WORDS[WORDS.length - 1].b; const TOTAL = VEND + 5.2; window.TOTAL = TOTAL;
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



// ══════════ elenco ══════════
Object.assign(PAL, {
  marcelo: { skin: '#d9a47c', hair: '#141110', shirt: '#161616', suit: '#f7f9fb', tie: '#161616', pants: '#141414', shoe: '#111', style: 'short', stache: true, stub: .16 },
  antonio: { skin: '#b97a56', hair: '#a7a7a7', shirt: '#c9a66b', pants: '#4a4a5a', shoe: '#3a2a1a', style: 'bald' },
  antonioP: { skin: '#c9a08a', hair: '#a7a7a7', shirt: '#c9a66b', pants: '#4a4a5a', shoe: '#3a2a1a', style: 'bald', blush: .04 },
  moca: { skin: '#f0c4a0', hair: '#5a3a22', shirt: '#e0567a', pants: '#2e3a5a', shoe: '#eee', style: 'long', lash: true },
});
const RED = '#e5484d', BLUE = '#3b82f6', GREEN = '#22a55a';
const tFr0 = SE('a1') + .45, tFr1 = S('m4') - .2, tFinal = SE('m7') + .35, tCut = S('a2') - 2.3;
const SICKF = { look: [.3, .2], worry: .8, brow: .2, lid: .45, sweat: true, mouth: 'flat' };
const anto = t => (t < tCut ? 'antonioP' : 'antonio');
const juice = (ctx, x, y) => { ctx.save(); ctx.translate(x, y - 40); ctx.rotate(-.1); rr(ctx, -26, -44, 52, 88, 6); ctx.fillStyle = '#ffb02e'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 4, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#ff7a00'; ctx.beginPath(); ctx.arc(0, 4, 9, 0, 7); ctx.fill(); ctx.strokeStyle = '#e33'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(10, -44); ctx.lineTo(18, -72); ctx.stroke(); ctx.restore(); };
const phone = (ctx, x, y) => { ctx.save(); ctx.translate(x, y - 20); rr(ctx, -16, -30, 32, 60, 6); ctx.fillStyle = '#222'; ctx.fill(); ctx.restore(); };

// ══════════ cenário: ponto de ônibus ══════════
function street(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, o.dusk ? '#f59e6b' : '#ff9f6e'); g.addColorStop(1, '#ffe0b0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1800);
  glow(ctx, 820, 520, 260, 'rgba(255,240,200,A)', .7); ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(820, 520, 70, 0, 7); ctx.fill();
  for (let L = 0; L < 2; L++) { ctx.fillStyle = L ? '#8f6f8a' : '#b98d97'; for (let i = -2; i < 10; i++) { const bw = 120 + hash(i + L * 9) * 90, bh = 300 + hash(i + 3 + L * 7) * 420 - L * 120, x = i * 130 + L * 50; ctx.fillRect(x, 1250 - bh, bw, bh + 10); if (L) { ctx.fillStyle = 'rgba(255,230,160,.55)'; for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > .5) ctx.fillRect(x + 18 + c * 34, 1250 - bh + 30 + r * 60, 18, 28); ctx.fillStyle = '#8f6f8a'; } } }
  ctx.fillStyle = '#c9c4bd'; ctx.fillRect(-400, 1250, W + 800, 450); ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let i = -4; i < 14; i++) ctx.fillRect(i * 110, 1250, 4, 450);
  ctx.fillStyle = '#8b8b8b'; ctx.fillRect(-400, 1690, W + 800, 26); ctx.fillStyle = '#4a4d55'; ctx.fillRect(-400, 1716, W + 800, 400); ctx.fillStyle = '#e8e2c8'; for (let i = -2; i < 8; i++) ctx.fillRect(i * 200 + ((t * 0) % 200), 1830, 110, 14);
  // abrigo
  ctx.save(); ctx.fillStyle = 'rgba(180,220,240,.35)'; ctx.fillRect(600, 840, 440, 470); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.strokeRect(600, 840, 440, 470); ctx.fillStyle = '#3d4b63'; for (const x of [592, 1032]) { ctx.fillRect(x, 800, 16, 520); } rr(ctx, 570, 780, 500, 50, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a5a3a'; rr(ctx, 640, 1350, 380, 26, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3d4b63'; ctx.fillRect(660, 1376, 14, 90); ctx.fillRect(986, 1376, 14, 90); ctx.restore();
  // placa
  ctx.save(); ctx.fillStyle = '#555'; ctx.fillRect(110, 760, 14, 700); rr(ctx, 40, 700, 150, 110, 14); ctx.fillStyle = BLUE; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'PONTO', 115, 738, { s: 30, w: 800, c: '#fff', shadow: false }); text(ctx, 'ÔNIBUS', 115, 776, { s: 22, w: 800, c: '#fff', shadow: false }); ctx.restore(); }
function ambulance(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -230, 520, 230, 24); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-260, -110, 520, 30); text(ctx, 'SAMU 192', -60, -170, { s: 54, w: 800, c: RED, shadow: false }); ctx.fillStyle = '#bfe3ff'; rr(ctx, 150, -205, 90, 80, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = Math.sin(t * 14) > 0 ? '#ff3b3b' : '#3b8bff'; rr(ctx, -40, -270, 80, 40, 8); ctx.fill(); ctx.stroke(); for (const k of [-160, 160]) { ctx.beginPath(); ctx.arc(k, 10, 50, 0, 7); ctx.fillStyle = '#222'; ctx.fill(); ctx.fillStyle = '#999'; ctx.beginPath(); ctx.arc(k, 10, 20, 0, 7); ctx.fill(); } ctx.restore(); }
function cast(ctx, t, o = {}) { street(ctx, t, o);
  if (o.amb) ambulance(ctx, o.ambX ?? 880, 1640, .75, t);
  const ax = o.antX ?? 790, sway = o.sit ? 0 : Math.sin(t * 2.2) * .07;
  fig(ctx, 'moca', o.mocaX ?? 1050, 1640, .78, { t, seed: 7, flip: true, side: -1, talk: talk('moca', t), face: o.moca || { look: [-1, 0], brow: -.1, mouth: 'flat' }, pose: o.mpose || 'idle', item: o.mphone ? phone : null });
  fig(ctx, anto(t), ax, o.sit ? 1575 : 1620, .8, { t, seed: 3, sit: o.sit, legs: true, lean: sway, talk: talk('antonio', t), face: o.ant || SICKF, pose: o.apose || 'idle', item: o.ajuice ? juice : null });
  if (!o.noM) fig(ctx, 'marcelo', o.mx ?? 360, 1660, .82, { t, seed: 1, walk: o.walk, lean: o.lean, talk: o.mtalk ?? talk('marcelo', t), over: steth, face: o.marc || { look: [1, 0], brow: .2, mouth: 'flat' }, pose: o.pose || 'idle', item: o.mjuice ? juice : null }); }

// ══════════ cenas ══════════
const SC = [
  { id: 'rua', at: 0, draw(ctx, t) { const wi = eo(lin(t, .2, 2.6));
    ctx.save(); camera(ctx, t, [[0, 1.0, 540, 1000], [S('x1') - .3, 1.05, 560, 1000], [S('x1'), 1.4, 900, 1080], [SE('x1') + .3, 1.42, 900, 1080]]); cast(ctx, t, { mx: mix(-150, 360, wi), walk: t < 2.6 ? t * 5 : null, marc: t > S('x1') ? { look: [1, 0], brow: .5, worry: .3, mouth: 'flat' } : { look: [1, .1], mouth: 'smile' }, moca: t > S('x1') - .2 ? { look: [-1, 0], brow: -.2, mouth: 'flat', lid: .3 } : undefined }); ctx.restore();
    title(ctx, 'PRIMEIROS SOCORROS', W / 2, 880, 84, '#fff', ap(t, .25, .6) * (1 - ap(t, 2.3, .4)), { ls: 5, glow: 'rgba(10,20,40,.9)', blur: 30 }); chip(ctx, 'Saindo da faculdade · 18h', W / 2, 990, '#ffd23f', ap(t, .6) * (1 - ap(t, 2.3, .4)), { s: 36 });
    chip(ctx, 'Cambaleando', 820, 640, '#ffe9a6', ap(t, ws('m1', 'cambaleando') - .1) * (1 - ap(t, S('x1') - .2, .3)), { s: 40, rot: -3 }); } },

  { id: 'pensa', at: S('m2') - .35, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m2') - .35, 1.45, 570, 1000], [SE('m2'), 1.55, 580, 980]]); cast(ctx, t, { mtalk: 0, marc: { look: [.8, -.4], brow: .7, worry: .4, mouth: 'flat' } }); ctx.restore();
    ctx.fillStyle = 'rgba(10,16,30,.62)'; ctx.fillRect(0, 0, W, H); text(ctx, 'Marcelo pensando…', W / 2, 300, { s: 40, w: 700, c: '#9fb0c4', ls: 4, alpha: ap(t, S('m2')) });
    [['Suado', 'suado', '#cde9ff'], ['Tremendo', 'tremendo', '#ffe9a6'], ['Confuso', 'confuso', '#e7dcff']].forEach(([s, w, c], i) => chip(ctx, s, [290, 790, 540][i], [460, 460, 600][i], c, ap(t, ws('m2', w) - .1), { s: 52, rot: [-3, 3, -2][i] }));
    const pb = ap(t, ws('m2', 'cheiro') - .2); if (pb > 0) { chip(ctx, 'Cheiro de bebida?', W / 2, 780, '#ffd0cc', pb, { s: 48 }); if (t > ws('m2', 'bebida') + .2) { const q = ap(t, ws('m2', 'bebida') + .2, .3); ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(320, 780); ctx.lineTo(760, 780); ctx.stroke(); ctx.restore(); text(ctx, 'NÃO', 860, 790, { s: 52, w: 800, c: RED, alpha: q }); } }
    const pq = ap(t, ws('m2', 'outra') - .2, .5); if (pq > 0) { ctx.save(); pop(ctx, pq, W / 2, 1060); text(ctx, '?', W / 2, 1040, { s: 260, w: 800, c: '#ffd23f', glow: 'rgba(255,210,63,.6)', blur: 40 }); ctx.restore(); text(ctx, 'E se for outra coisa?', W / 2, 1250, { s: 58, w: 800, c: '#fff', alpha: pq }); } } },

  { id: 'pergunta', at: S('m3') - .35, tr: 'fade', draw(ctx, t) { const ap1 = eo(lin(t, S('m3') - .3, S('m3') + .8));
    ctx.save(); camera(ctx, t, [[S('m3') - .35, 1.3, 640, 1060], [S('a1'), 1.45, 740, 1000], [SE('a1') + .5, 1.5, 760, 990]]); cast(ctx, t, { sit: true, mx: mix(360, 560, ap1), walk: t < S('m3') + .8 ? t * 5 : null, marc: { look: [1, .2], brow: .4, worry: .2, mouth: 'flat' }, pose: t > S('m3') + .8 ? 'reach' : 'idle', ant: { look: [-1, .3], worry: .9, lid: .55, sweat: true, mouth: 'flat' } }); ctx.restore();
    chip(ctx, 'Diabético', 760, 560, '#cde9ff', ap(t, ws('a1', 'tenho') - .1), { s: 44, rot: -3 }); chip(ctx, 'Tomou insulina', 760, 670, '#e7dcff', ap(t, ws('a1', 'insulina') - .1), { s: 44, rot: 2 }); chip(ctx, 'Não almoçou', 760, 780, '#ffd0cc', ap(t, ws('a1', 'almocei') - .1), { s: 44, rot: -2 }); } },

  { id: 'diag', at: tFr0 - .2, tr: 'fade', draw(ctx, t) { ctx.fillStyle = '#121b2b'; ctx.fillRect(0, 0, W, H); dust(ctx, t, 'rgba(160,200,255,A)', 20);
    const fr = ap(t, tFr0, .3) * (1 - ap(t, tFr1, .3)); const rv = ap(t, ws('m4', 'hipoglicemia') - .1, .4);
    text(ctx, 'Seu Antônio · suado, tremendo, confuso', W / 2, 330, { s: 36, w: 700, c: '#9fb0c4' }); text(ctx, 'diabético · insulina · sem almoço', W / 2, 390, { s: 36, w: 700, c: '#9fb0c4' });
    [['Embriaguez?', '#ffe9a6'], ['AVC?', '#e7dcff'], ['Hipoglicemia?', '#cde9ff']].forEach(([s, c], i) => { const on = i === 2; const a = ap(t, tFr0 + .2 + i * .25) * (on ? 1 : 1 - rv * .8); chip(ctx, s, W / 2, 560 + i * 130, c, a, { s: 54 }); if (!on && rv > 0) { ctx.save(); ctx.globalAlpha = rv; ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(W / 2 - 170, 560 + i * 130); ctx.lineTo(W / 2 + 170, 560 + i * 130); ctx.stroke(); ctx.restore(); } });
    if (fr > 0) { ctx.save(); ctx.globalAlpha = fr; chip(ctx, 'PAUSE', W / 2, 1000, '#ffd23f', fr, { s: 44 }); text(ctx, 'Qual é a suspeita?', W / 2, 1120, { s: 72, w: 800, c: '#fff' }); const rem = Math.max(0, tFr1 - t); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(W / 2, 1300, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem / (tFr1 - tFr0)); ctx.lineWidth = 14; ctx.strokeStyle = BLUE; ctx.stroke(); text(ctx, String(Math.max(1, Math.ceil(rem))), W / 2, 1306, { s: 90, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    if (rv > 0) { ctx.save(); ctx.translate(W / 2, 1110); ctx.rotate(-.05); const s = mix(1.7, 1, eob(rv)); ctx.scale(s, s); ctx.globalAlpha = cl(rv * 3); card(ctx, -420, -110, 840, 220); ctx.lineWidth = 7; ctx.strokeStyle = BLUE; rr(ctx, -395, -85, 790, 170, 14); ctx.stroke(); text(ctx, 'HIPOGLICEMIA', 0, -22, { s: 76, w: 800, c: '#1f4fd6', shadow: false }); text(ctx, 'açúcar baixo no sangue', 0, 48, { s: 42, w: 700, c: OUT, shadow: false }); ctx.restore();
      // medidor
      const q = ap(t, ws('m4', 'acucar') - .2, .5); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.translate(W / 2, 1420); ctx.lineWidth = 26; ctx.lineCap = 'butt'; [[RED, Math.PI, Math.PI * 1.33], ['#ffd23f', Math.PI * 1.33, Math.PI * 1.66], [GREEN, Math.PI * 1.66, Math.PI * 2]].forEach(([c, a0, a1]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 130, a0, a1); ctx.stroke(); }); const ang = Math.PI * mix(1.75, 1.12, eo(q)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 110, Math.sin(ang) * 110); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); text(ctx, 'BAIXA', -150, 40, { s: 32, w: 800, c: RED }); ctx.restore(); }
      chip(ctx, 'Pode parecer embriaguez', W / 2, 1530, '#ffe9a6', ap(t, ws('m4', 'parecer') - .1), { s: 44 }); } } },

  { id: 'acao', at: S('m5') - .35, tr: 'fade', draw(ctx, t) { const give = t > ws('m5', 'aqui') + .1;
    ctx.save(); camera(ctx, t, [[S('m5') - .35, 1.2, 640, 1080], [ws('m5', 'senhor'), 1.35, 700, 1040], [SE('m5') + .5, 1.38, 700, 1040]]); cast(ctx, t, { sit: true, mx: 560, lean: .05, marc: { look: t < ws('m5', 'senhor') ? [1, 0] : [1, .2], brow: .4, mouth: 'flat' }, pose: give ? 'idle' : 'reach', mjuice: t > ws('m5', 'toma') - .3 && !give, ajuice: give, apose: give ? 'phone' : 'idle', mpose: t > ws('m5', 'liga') + .3 ? 'phone' : 'idle', mphone: t > ws('m5', 'liga') + .3, moca: { look: [-1, 0], brow: .5, worry: .5, mouth: 'flat' }, ant: { look: [-1, .2], worry: .7, lid: .45, sweat: true, mouth: 'flat' } }); ctx.restore();
    chip(ctx, 'Ligar 192', 940, 560, '#ffd0cc', ap(t, ws('m5', '192') - .1), { s: 48 }); chip(ctx, 'Consegue engolir?', 540, 420, '#cde9ff', ap(t, ws('m5', 'engolir') - .1), { s: 46 }); } },

  { id: 'card', at: S('m6') - .35, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m6') - .35, 1.1, 640, 1100], [SE('m6'), 1.15, 650, 1100]]); cast(ctx, t, { sit: true, mx: 560, ajuice: true, apose: 'phone', mpose: 'phone', mphone: true, ant: { look: [-1, .2], worry: .5, lid: .3, mouth: 'flat' }, marc: { look: [-1, 0], mouth: 'smile', brow: .2 }, pose: 'open' }); ctx.restore();
    ov(ctx, ap(t, S('m6') - .1), () => { card(ctx, 70, 270, 940, 1150, { fill: '#fffaf0' }); text(ctx, 'O QUE FAZER', W / 2, 340, { s: 46, w: 800, c: '#1f4fd6', ls: 4, shadow: false });
      const pA = ap(t, ws('m6', 'acordada') - .2); ctx.save(); ctx.globalAlpha *= pA; rr(ctx, 110, 400, 860, 450, 26); ctx.fillStyle = '#e6f6ec'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = GREEN; ctx.stroke(); text(ctx, 'ACORDADO E ENGOLE', W / 2, 455, { s: 40, w: 800, c: '#167a3f', shadow: false }); text(ctx, 'Açúcar rápido', W / 2, 530, { s: 52, w: 800, c: OUT, shadow: false }); ctx.restore();
      [['Suco', 'suco'], ['Refrigerante comum', 'refrigerante'], ['Açúcar na água', 'agua']].forEach(([s, w], i) => chip(ctx, s, W / 2, 630 + i * 85, ['#ffe9a6', '#ffd0cc', '#cde9ff'][i], ap(t, ws('m6', w) - .1), { s: 38 }));
      const pB = ap(t, ws('m6', 'desmaiar') - .2); ctx.save(); ctx.globalAlpha *= pB; rr(ctx, 110, 880, 860, 500, 26); ctx.fillStyle = '#fdeaea'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, 'DESMAIADO', W / 2, 935, { s: 40, w: 800, c: '#b42318', shadow: false }); ctx.restore();
      [['Nada pela boca', 'boca'], ['Deite de lado', 'lado'], ['Ligue 192', '192']].forEach(([s, w], i) => { const q = ap(t, ws('m6', w, w === '192' ? 1 : 1) - .15, .4); if (q <= 0) return; const y = 1030 + i * 110; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 40, 0); ctx.beginPath(); ctx.arc(230, y, 28, 0, 7); ctx.fillStyle = i ? '#ffd23f' : RED; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, String(i + 1), 230, y + 2, { s: 34, w: 800, c: OUT, shadow: false }); text(ctx, s, 285, y + 2, { s: 48, w: 800, c: OUT, a: 'left', shadow: false }); ctx.restore(); }); }); } },

  { id: 'depois', at: tCut, tr: 'fade', draw(ctx, t) { cut(ctx, 'MINUTOS', 'DEPOIS', t, tCut); } },

  { id: 'melhora', at: S('a2') - .8, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('a2') - .8, 1.0, 540, 1000], [S('a2') + .7, 1.3, 760, 1040], [S('x2'), 1.35, 900, 1060], [S('m7') - .1, 1.35, 900, 1060], [S('m7') + .4, 1.5, 420, 1000], [TOTAL, 1.55, 420, 990]]);
    cast(ctx, t, { sit: true, amb: true, ambX: 190, mx: 560, ajuice: true, apose: 'phone', ant: { look: [-1, 0], mouth: 'smile', brow: .1 }, marc: { look: t > S('m7') ? [0, 0] : [1, 0], mouth: 'smile', brow: .1 }, mpose: t > S('x2') - .1 ? 'head' : 'idle', moca: { look: [-1, .3], brow: .4, worry: .6, mouth: 'smile', lid: .2 } }); ctx.restore();
    chip(ctx, 'Melhorou ✓', 820, 560, '#c9f2d6', ap(t, ws('a2', 'voltando') - .1) * (1 - ap(t, S('m7') - .2, .3)), { s: 46 });
    chip(ctx, 'Mesmo melhorando: avaliação médica', W / 2, 400, '#ffd0cc', ap(t, S('x2') + .2) * (1 - ap(t, tFinal - .3, .3)), { s: 38 });
    const pf = ap(t, tFinal, .6); if (pf > 0) { ctx.save(); ctx.fillStyle = `rgba(8,14,26,${.78 * eo(pf)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ov(ctx, pf, () => { card(ctx, 80, 330, 920, 1060, { fill: '#fffaf0' }); text(ctx, 'NEM TODO CONFUSO', W / 2, 420, { s: 56, w: 800, c: '#1f4fd6', shadow: false }); text(ctx, 'ESTÁ BÊBADO', W / 2, 490, { s: 56, w: 800, c: '#1f4fd6', shadow: false });
      ['Suor frio, tremor e confusão', 'Diabético? Pense em hipoglicemia', 'Acordado e engole: açúcar rápido', 'Desmaiado: nada pela boca, de lado', 'Ligue 192'].forEach((s, i) => { const q = ap(t, tFinal + .4 + i * .3, .4); if (q <= 0) return; const y = 620 + i * 125; ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = BLUE; ctx.beginPath(); ctx.arc(170, y, 16, 0, 7); ctx.fill(); text(ctx, s, 210, y + 2, { s: 42, w: 700, c: OUT, a: 'left', shadow: false, max: 760 }); ctx.restore(); });
      text(ctx, 'Siga @marceloeduardo.med', W / 2, 1320, { s: 44, w: 800, c: OUT, shadow: false, alpha: ap(t, tFinal + 2.2) }); }); } } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { marcelo: { on: '#b4ccff', lab: 'MARCELO · ESTUDANTE DE MEDICINA', col: '#1f4fd6' }, moca: { on: '#ffc2d0', lab: 'PASSAGEIRA', col: '#c2416a' }, antonio: { on: '#ffe2a8', lab: 'SEU ANTÔNIO · 58 ANOS', col: '#a8772c' } };
function captions(ctx, t) { if (t > tFinal - .1) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = { ...STY[g[0].who] }; if (g[0].seg === 'm2') st.lab = 'MARCELO · PENSAMENTO'; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (g[0].seg === 'm2') ctx.font = 'italic ' + F(800, 62);
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, tFinal, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = BLUE; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t > 2.6 && t < tFinal) text(ctx, 'DRAMATIZAÇÃO · URGÊNCIA', 40, 200, { s: 24, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 4, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, 2.6, .5) * .9 }); }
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
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), steps: [.2, 2.6], tense: [S('x1'), SE('m6')], freeze: [tFr0, tFr1], stamp: ws('m4', 'hipoglicemia') + .1, happy: tCut, final: tFinal,
  pops: [ws('m1', 'cambaleando'), ws('m2', 'suado'), ws('m2', 'tremendo'), ws('m2', 'confuso'), ws('m2', 'cheiro'), ws('a1', 'tenho'), ws('a1', 'insulina'), ws('a1', 'almocei'), ws('m5', '192'), ws('m5', 'engolir'), ws('m6', 'suco'), ws('m6', 'refrigerante'), ws('m6', 'agua')],
  checks: [ws('m6', 'boca'), ws('m6', 'lado'), ws('m6', '192')], dial: ws('m5', 'liga') + .3, siren: [tCut + .3, S('a2') + 1], cross: ws('m2', 'bebida') + .2, q: ws('m2', 'outra') };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;

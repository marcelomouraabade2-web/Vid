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
  paulo: { skin: '#d9a27c', hair: '#8a8a8a', shirt: '#4a6fa5', suit: '#f7f9fb', tie: '#a3141c', pants: '#2b3245', shoe: '#1b1b1f', style: 'short', glasses: true, beard: true },
  marta: { skin: '#e0b090', hair: '#c9c4bd', shirt: '#9a6ad9', pants: '#3a3550', shoe: '#5a3a2a', style: 'bun', lash: true },
  martaP: { skin: '#e3c4b2', hair: '#c9c4bd', shirt: '#9a6ad9', pants: '#3a3550', shoe: '#5a3a2a', style: 'bun', lash: true, blush: .05 },
  enf: { skin: '#8d5a3b', hair: '#121212', shirt: '#3fb5a5', pants: '#3fb5a5', shoe: '#eee', style: 'bun', lash: true },
});
const RED = '#e5484d';
const tFr0 = SE('e1') + .5, tFr1 = S('p4') - .25, tFinal = SE('p7') + .35;
const marta = t => (t > S('m1') && t < S('m3') - 2 ? 'martaP' : 'marta');
const SICK = { look: [1, .1], worry: .9, brow: .3, lid: .25, sweat: true, mouth: 'flat' };

// ══════════ cenários ══════════
function office(ctx, t) { wall(ctx, '#e6eef6', '#d6e2ee', 1500, '#b9a58c', '#9a8670');
  windowFrame(ctx, 60, 300, 290, 330, ['#9fd8ff', '#d9f2ff'], t, { frame: '#fff' });
  // pôster do coração
  ctx.save(); ctx.translate(420, 320); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 260, 320); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 260, 320); text(ctx, 'O CORAÇÃO', 130, 34, { s: 24, w: 800, c: '#2a3448', shadow: false }); heart(ctx, 130, 175, .9, t); ctx.restore();
  // tira de ECG emoldurada
  ctx.save(); ctx.translate(730, 360); ctx.fillStyle = '#fff3f3'; ctx.fillRect(0, 0, 300, 140); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeRect(0, 0, 300, 140); ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 300; i += 2) { const y = 70 - beat((i / 100 + t * .2) % 1, 0) * 45; i ? ctx.lineTo(i, y) : ctx.moveTo(i, y); } ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(880, 620); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineCap = 'round'; const ah = (10 + 20 / 60) / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ah) * 36, -Math.cos(ah) * 36); ctx.stroke(); ctx.lineWidth = 5; const am = (20 + t * .3) / 60 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * 54, -Math.cos(am) * 54); ctx.stroke(); ctx.restore(); }
function heart(ctx, x, y, s, t, o = {}) { const b = 1 + .05 * Math.max(0, Math.sin(t * (o.fast ? 12 : 7))); ctx.save(); ctx.translate(x, y); ctx.scale(s * b, s * b); ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-110, 0, -90, -90, -20, -80); ctx.quadraticCurveTo(0, -78, 0, -50); ctx.quadraticCurveTo(0, -78, 20, -80); ctx.bezierCurveTo(90, -90, 110, 0, 0, 70); ctx.fillStyle = o.col || '#e5484d'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -70); ctx.quadraticCurveTo(-50, -20, -30, 30); ctx.moveTo(10, -60); ctx.quadraticCurveTo(50, -10, 25, 40); ctx.stroke();
  if (o.dead) { ctx.fillStyle = 'rgba(40,20,40,.75)'; ctx.beginPath(); ctx.ellipse(0, 40, 38, 24, 0, 0, 7); ctx.fill(); } ctx.restore(); }
// batimento: u em [0,1), st = desnível do ST
function beat(u, st) { const g = (c, w) => Math.exp(-(((u - c) / w) ** 2)); const sm = (a, b) => cl((u - a) / (b - a));
  return .12 * g(.12, .03) - .1 * g(.22, .008) + 1 * g(.245, .012) - .28 * g(.27, .01) + st * sm(.28, .31) * (1 - sm(.46, .56)) + (.28 + .2 * Math.max(0, st)) * g(.45, .05); }
function ecg(ctx, x, y, w, h, lead, st, p, o = {}) { ctx.save(); ctx.fillStyle = '#fff6f6'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(229,72,77,.18)'; ctx.lineWidth = 1.5; for (let i = 0; i <= w; i += 20) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i, y + h); ctx.stroke(); } for (let j = 0; j <= h; j += 20) { ctx.beginPath(); ctx.moveTo(x, y + j); ctx.lineTo(x + w, y + j); ctx.stroke(); }
  ctx.beginPath(); ctx.rect(x, y, w * cl(p), h); ctx.clip(); ctx.strokeStyle = '#1b2233'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); const per = w / 2.2; for (let i = 0; i <= w; i += 2) { const yy = y + h * .62 - beat(((i + per * .3) / per) % 1, st) * h * .45; i ? ctx.lineTo(x + i, yy) : ctx.moveTo(x + i, yy); } ctx.stroke(); ctx.restore();
  text(ctx, lead, x + 12, y + 26, { s: 28, w: 800, c: '#1b2233', a: 'left', shadow: false });
  if (o.hl > 0) { ctx.save(); ctx.globalAlpha = o.hl; ctx.lineWidth = 8; ctx.strokeStyle = o.hc || RED; rr(ctx, x - 6, y - 6, w + 12, h + 12, 14); ctx.stroke(); ctx.restore(); } ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.strokeRect(x, y, w, h); }
function cardioDesk(ctx) { desk(ctx); }
function consult(ctx, t, o = {}) { office(ctx, t);
  fig(ctx, 'paulo', 790, 1440, .8, { t, sit: true, flip: true, seed: 1, talk: talk('paulo', t), side: -1, over: steth, face: o.paulo || { look: [1, 0], brow: .15, mouth: 'smile' }, pose: o.ppose || 'idle' });
  fig(ctx, marta(t), 300, 1440, .8, { t, sit: true, seed: 2, talk: talk('marta', t), face: o.marta || SICK, pose: o.mpose || 'belly' });
  if (o.enf) fig(ctx, 'enf', o.enfX ?? 990, 1560, .78, { t, seed: 4, flip: true, side: -1, talk: talk('enf', t), face: { look: [1, 0], brow: .3, mouth: 'flat' }, pose: o.epose || 'idle' });
  desk(ctx); }
function hospital(ctx, t) { wall(ctx, '#eaf2ef', '#dde9e5', 1500, '#cfd8d6', '#b5c0be'); windowFrame(ctx, 640, 300, 360, 380, ['#ffd59a', '#fff1d6'], t, { frame: '#fff', sun: true }); rays(ctx, 820, 500, t, 'rgba(255,220,150,A)', .12, 7, 1400);
  // monitor de sinais vitais
  ctx.save(); ctx.translate(90, 330); rr(ctx, 0, 0, 380, 260, 18); ctx.fillStyle = '#1b2233'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 340; i += 2) { const y = 110 - beat((i / 120 + t * .9) % 1, 0) * 60; i ? ctx.lineTo(20 + i, y) : ctx.moveTo(20 + i, y); } ctx.stroke(); text(ctx, 'FC 72', 40, 210, { s: 40, w: 800, c: '#4ade80', a: 'left', shadow: false }); text(ctx, 'SpO₂ 97%', 360, 210, { s: 34, w: 800, c: '#5ad1ff', a: 'right', shadow: false }); ctx.restore(); }

// ══════════ cenas ══════════
const SC = [
  { id: 'chegada', at: 0, draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[0, 1.0, 540, 980], [2.4, 1.08, 520, 1000]]); office(ctx, t);
    fig(ctx, 'paulo', 790, 1440, .8, { t, sit: true, flip: true, seed: 1, side: -1, over: steth, face: { look: [-1, .1], brow: .1, mouth: 'smile' }, pose: 'idle' });
    const x = mix(-150, 300, eo(lin(t, .2, 2.4))); fig(ctx, 'marta', x, 1640 - eo(lin(t, 2.2, 2.8)) * 200, .8, { t, walk: t < 2.3 ? t * 5 : null, sit: t > 2.6, seed: 2, face: { look: [1, .1], worry: .7, lid: .3 }, pose: 'belly' });
    desk(ctx); ctx.restore();
    title(ctx, 'CLÍNICA MÉDICA', W / 2, 860, 90, '#fff', ap(t, .25, .6) * (1 - ap(t, 2.2, .4)), { ls: 5, glow: 'rgba(10,20,40,.9)', blur: 30 }); chip(ctx, 'Ambulatório · Terça · 10h20', W / 2, 360, '#ffd23f', ap(t, .6), { s: 34 }); } },

  { id: 'consulta', at: S('p1') - .5, tr: 'fade', draw(ctx, t) {
    const K = [[S('p1') - .5, 1.05, 540, 980], [S('p1') + .2, 1.45, 780, 920], [S('m1') - .3, 1.45, 780, 920], [S('m1') + .3, 1.4, 330, 940], [SE('m1'), 1.45, 320, 950]];
    ctx.save(); camera(ctx, t, K); consult(ctx, t, { paulo: t > ws('m1', 'queixo') ? { look: [1, .2], brow: .5, worry: .3, mouth: 'flat' } : undefined, marta: t < S('m1') ? { look: [1, 0], lid: .2, mouth: 'smile', worry: .3 } : SICK }); ctx.restore();
    // corpo com a dor
    const pb = ap(t, ws('m1', 'queimacao') - .2); ov(ctx, pb, () => { card(ctx, 640, 300, 380, 520, { fill: '#fffaf0' }); ctx.save(); ctx.translate(830, 560); ctx.fillStyle = '#e0b090'; ctx.beginPath(); ctx.arc(0, -170, 55, 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); rr(ctx, -95, -105, 190, 300, 50); ctx.fillStyle = '#9a6ad9'; ctx.fill(); ctx.stroke();
      const q = Math.sin(t * 8) * .5 + .5; glow(ctx, 0, 30, 70 + q * 15, 'rgba(255,120,60,A)', .9); const pj = lin(t, ws('m1', 'sobe') - .1, ws('m1', 'queixo') + .2); ctx.strokeStyle = '#ff6b2c'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, 30 - 180 * pj); ctx.stroke(); if (pj > .95) glow(ctx, 0, -130, 50, 'rgba(255,120,60,A)', .9); ctx.restore();
      text(ctx, 'estômago → queixo', 830, 785, { s: 32, w: 800, c: OUT, shadow: false }); });
    chip(ctx, 'Cansaço', 250, 420, '#ffe9a6', ap(t, ws('m1', 'cansada') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: -4 });
    chip(ctx, 'Enjoo', 220, 540, '#cde9ff', ap(t, ws('m1', 'enjoada') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: 3 });
    chip(ctx, 'Queimação', 280, 660, '#ffd0cc', ap(t, ws('m1', 'queimacao') - .1) * (1 - ap(t, SE('m1') + .5, .3)), { s: 40, rot: -2 }); } },

  { id: 'pensa', at: S('p2') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('p2') - .4, 1.6, 780, 900], [SE('p2'), 1.8, 790, 880]]); consult(ctx, t, { paulo: { look: [-.6, -.7], brow: .7, worry: .4, mouth: 'flat' }, ppose: { L: [.13, .1], R: [2.35, -2.9] } }); ctx.restore();
    ctx.fillStyle = 'rgba(10,16,30,.62)'; ctx.fillRect(0, 0, W, H); text(ctx, 'Pensando…', W / 2, 300, { s: 40, w: 700, c: '#9fb0c4', ls: 6, alpha: ap(t, S('p2')) });
    [['62 anos', 'sessenta', '#ffe9a6'], ['Diabética', 'diabetica', '#ffd0cc'], ['Hipertensa', 'hipertensa', '#cde9ff'], ['Suor frio', 'suando', '#e7dcff']].forEach(([s, w, c], i) => chip(ctx, s, i % 2 ? 760 : 320, 450 + Math.floor(i / 2) * 150, c, ap(t, ws('p2', w) - .1), { s: 48, rot: i % 2 ? 3 : -3 }));
    const ph = ap(t, ws('p2', 'coracao') - .3, .5); if (ph > 0) { ctx.save(); pop(ctx, ph, W / 2, 1000); glow(ctx, W / 2, 1000, 300, 'rgba(229,72,77,A)', .6); heart(ctx, W / 2, 1000, 1.8, t, { fast: true }); ctx.restore(); text(ctx, 'Pode ser o CORAÇÃO', W / 2, 1230, { s: 60, w: 800, c: '#fff', alpha: ph }); } } },

  { id: 'eletro', at: S('p3') - .35, tr: 'fade', draw(ctx, t) {
    const ein = eo(lin(t, S('p3') + .6, S('p3') + 1.8));
    ctx.save(); camera(ctx, t, [[S('p3') - .35, 1.25, 620, 980], [SE('p3'), 1.1, 600, 1000]]); consult(ctx, t, { paulo: { look: [1, 0], brow: .5, mouth: 'flat' }, ppose: t < SE('p3') ? { L: [.13, .1], R: [1.2, -.4] } : 'idle', enf: true, enfX: mix(1300, 990, ein) }); ctx.restore();
    // aparelho de ECG imprimindo
    const pe = ap(t, SE('p3') + .2, .5); ov(ctx, pe, () => { card(ctx, 140, 330, 800, 520, { fill: '#2a3448' }); rr(ctx, 180, 370, 720, 110, 14); ctx.fillStyle = '#1b2233'; ctx.fill(); text(ctx, 'ELETROCARDIOGRAMA', 540, 425, { s: 38, w: 800, c: '#4ade80', ls: 4, shadow: false });
      const pr = lin(t, SE('p3') + .6, S('e1') + .6); ctx.save(); ctx.beginPath(); ctx.rect(180, 500, 720, 330); ctx.clip(); ctx.translate(0, -330 + 330 * pr); ecg(ctx, 200, 520, 680, 130, 'DII', .35, 1); ecg(ctx, 200, 670, 680, 130, 'DIII', .45, 1); ctx.restore(); });
    chip(ctx, 'ECG em até 10 min', W / 2, 960, '#ffd23f', ap(t, S('e1') - .2) * (1 - ap(t, tFr0, .3)), { s: 40 }); } },

  { id: 'ecg', at: tFr0 - .2, tr: 'fade', draw(ctx, t) { ctx.fillStyle = '#121b2b'; ctx.fillRect(0, 0, W, H);
    const fr = ap(t, tFr0, .3) * (1 - ap(t, tFr1, .3)); const pr = lin(t, tFr0 - .2, tFr0 + 1.4);
    const hlInf = ap(t, ws('p4', 'supra') - .1, .4), hlRec = ap(t, ws('p4', 'inferior') + .2, .4);
    text(ctx, 'ECG · DONA MARTA, 62', W / 2, 300, { s: 34, w: 800, c: '#9fb0c4', ls: 4 });
    const L = [['DI', -.22, 'r'], ['aVR', -.06, ''], ['DII', .55, 'i'], ['aVL', -.3, 'r'], ['DIII', .72, 'i'], ['aVF', .62, 'i']];
    L.forEach(([n, st, k], i) => { const col = i % 2, row = Math.floor(i / 2); ecg(ctx, 60 + col * 490, 370 + row * 200, 470, 170, n, st, pr, { hl: k === 'i' ? hlInf : k === 'r' ? hlRec * .9 : 0, hc: k === 'r' ? '#5ad1ff' : RED }); });
    chip(ctx, '↑ Supra de ST: DII, DIII, aVF', W / 2, 1020, '#ffd0cc', hlInf, { s: 40 }); chip(ctx, '↓ Infra recíproco: DI, aVL', W / 2, 1130, '#cde9ff', hlRec, { s: 38 });
    const ps = ap(t, ws('p4', 'infarto') - .1, .45); if (ps > 0) { ctx.save(); ctx.translate(W / 2, 1320); ctx.rotate(-.06); const s = mix(1.7, 1, eob(ps)); ctx.scale(s, s); ctx.globalAlpha = cl(ps * 3); card(ctx, -440, -110, 880, 220); ctx.lineWidth = 7; ctx.strokeStyle = RED; rr(ctx, -415, -85, 830, 170, 14); ctx.stroke(); text(ctx, 'INFARTO COM SUPRA', 0, -22, { s: 70, w: 800, c: RED, shadow: false, max: 780 }); text(ctx, 'parede inferior', 0, 48, { s: 44, w: 700, c: OUT, shadow: false }); ctx.restore(); }
    if (fr > 0) { ctx.save(); ctx.globalAlpha = fr; ctx.fillStyle = 'rgba(8,14,26,.55)'; ctx.fillRect(0, 1000, W, 600); chip(ctx, '⏸  PAUSE', W / 2, 1080, '#ffd23f', fr, { s: 44 }); text(ctx, 'Qual é o diagnóstico?', W / 2, 1200, { s: 72, w: 800, c: '#fff' });
      const rem = Math.max(0, tFr1 - t); ctx.beginPath(); ctx.arc(W / 2, 1380, 80, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(W / 2, 1380, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rem / (tFr1 - tFr0)); ctx.lineWidth = 14; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, String(Math.max(1, Math.ceil(rem))), W / 2, 1386, { s: 90, w: 800, c: OUT, shadow: false }); ctx.restore(); } } },

  { id: 'atipico', at: S('m2') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m2') - .4, 1.5, 330, 960], [SE('m2'), 1.5, 330, 960], [S('p5') + .3, 1.15, 560, 1080], [SE('p5') + .5, 1.18, 560, 1090]]); consult(ctx, t, { marta: { look: [1, 0], worry: 1, brow: .6, wide: true, sweat: true, mouth: t < SE('m2') ? 'o' : 'frown' }, paulo: { look: [1, 0], brow: .3, worry: .2, mouth: 'smile' }, ppose: t > S('p5') ? { L: [.13, .1], R: [1.05, -.9] } : 'idle' }); ctx.restore();
    const pc = ap(t, S('p5') - .1); ov(ctx, pc, () => { card(ctx, 90, 300, 900, 610, { fill: '#fffaf0' }); text(ctx, 'INFARTO "ATÍPICO"', W / 2, 370, { s: 46, w: 800, c: RED, ls: 2, shadow: false });
      [['Mulheres', 'mulheres'], ['Idosos', 'idosos'], ['Diabéticos', 'diabeticos']].forEach(([s, w], i) => chip(ctx, s, 240 + i * 300, 470, ['#ffd0cc', '#e7dcff', '#cde9ff'][i], ap(t, ws('p5', w) - .1), { s: 40 }));
      text(ctx, 'podem ter:', W / 2, 570, { s: 34, w: 700, c: '#555', shadow: false, alpha: ap(t, ws('p5', 'assim') - .2) });
      [['Cansaço', 'cansaco'], ['Enjoo', 'enjoo'], ['Dor no estômago', 'estomago'], ['Dor no queixo', 'queixo']].forEach(([s, w], i) => chip(ctx, s, i % 2 ? 760 : 320, 680 + Math.floor(i / 2) * 120, '#ffe9a6', ap(t, ws('p5', w) - .1), { s: 40 })); });
    text(ctx, 'sem dor no peito', W / 2, 980, { s: 48, w: 800, c: '#fff', alpha: ap(t, SE('p5') - .3), glow: 'rgba(229,72,77,.8)' }); } },

  { id: 'conduta', at: S('p6') - .4, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('p6') - .4, 1.1, 600, 1080], [SE('p6') + 2, 1.15, 600, 1090]]); consult(ctx, t, { paulo: { look: [-1, 0], brow: .5, mouth: 'flat' }, enf: true, epose: 'phone', ppose: { L: [.13, .1], R: [1.3, -.6] } }); ctx.restore();
    ov(ctx, ap(t, S('p6') - .1), () => { card(ctx, 90, 300, 900, 660, { fill: '#fffaf0' }); text(ctx, 'CONDUTA IMEDIATA', W / 2, 370, { s: 44, w: 800, c: '#3f6fb5', ls: 3, shadow: false });
      [['AAS mastigado', 'aas'], ['Monitor cardíaco', 'monitor'], ['Acesso venoso', 'acesso'], ['SAMU 192 → hemodinâmica', 'samu']].forEach(([s, w], i) => { const q = ap(t, ws('p6', w) - .15, .4); if (q <= 0) return; const y = 470 + i * 110; ctx.save(); ctx.globalAlpha *= eo(q); ctx.translate((1 - eo(q)) * 50, 0); ctx.beginPath(); ctx.arc(170, y, 30, 0, 7); ctx.fillStyle = '#4ade80'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '✓', 170, y + 3, { s: 38, w: 800, c: OUT, shadow: false }); text(ctx, s, 225, y + 2, { s: 46, w: 800, c: OUT, a: 'left', shadow: false, max: 720 }); ctx.restore(); });
      // artéria com coágulo
      const pa = ap(t, ws('p6', 'arteria') - .3); if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; ctx.translate(540, 900); rr(ctx, -360, -34, 720, 68, 34); ctx.fillStyle = '#ffd0cc'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); for (let i = 0; i < 9; i++) { const xx = -340 + ((t * 120 + i * 40) % 300); ctx.fillStyle = '#c62828'; ctx.beginPath(); ctx.ellipse(xx, Math.sin(i) * 12, 12, 8, 0, 0, 7); ctx.fill(); } ctx.fillStyle = '#5a1a1f'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 32, 0, 0, 7); ctx.fill(); ctx.restore(); } });
    // ambulância
    const pm = lin(t, SE('p6') - .3, SE('p6') + 2.4); if (pm > 0 && pm < 1) { const x = mix(-300, 1300, pm); ctx.save(); ctx.translate(x, 1450); rr(ctx, -150, -110, 300, 130, 16); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-150, -50, 300, 20); text(ctx, 'SAMU', -40, -80, { s: 34, w: 800, c: RED, shadow: false }); ctx.fillStyle = Math.sin(t * 20) > 0 ? '#ff3b3b' : '#3b8bff'; rr(ctx, -20, -135, 40, 25, 6); ctx.fill(); for (const k of [-90, 90]) { ctx.beginPath(); ctx.arc(k, 20, 30, 0, 7); ctx.fillStyle = '#222'; ctx.fill(); } ctx.restore(); }
    chip(ctx, 'TEMPO É MÚSCULO', W / 2, 1060, '#ffd23f', ap(t, SE('p6') + .2) * (1 - ap(t, S('m3') - 2.4, .3)), { s: 48 }); } },

  { id: 'dias', at: S('m3') - 2.3, tr: 'fade', draw(ctx, t) { cut(ctx, '2 DIAS', 'DEPOIS', t, S('m3') - 2.3); } },

  { id: 'hospital', at: S('m3') - .8, tr: 'fade', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('m3') - .8, 1.25, 500, 1100], [S('p7'), 1.15, 560, 1080], [TOTAL, 1.05, 540, 1060]]); hospital(ctx, t);
    bed(ctx, 330, 1380, 560, '#dfe6f2', { frame: '#9aa6b2' }); fig(ctx, 'marta', 380, 1440, .75, { t, sit: true, seed: 2, talk: talk('marta', t), face: { look: [1, -.1], mouth: 'smile', brow: .3, lid: .15 }, pose: 'belly' }); blanket(ctx, 160, 600, 1300, '#cfe0f5', 1250);
    fig(ctx, 'paulo', 790, 1660, .85, { t, seed: 1, flip: true, side: -1, talk: talk('paulo', t), over: steth, face: { look: [1, .1], mouth: 'smile', brow: .2 }, pose: 'idle' }); ctx.restore();
    // stent
    const ps = ap(t, S('m3') - .3) * (1 - ap(t, tFinal - .2, .3)); ov(ctx, ps, () => { card(ctx, 140, 300, 800, 300, { fill: '#fffaf0' }); text(ctx, 'Artéria aberta com stent ✓', W / 2, 360, { s: 40, w: 800, c: '#1b7a43', shadow: false }); ctx.save(); ctx.translate(540, 480); rr(ctx, -330, -40, 660, 80, 40); ctx.fillStyle = '#ffd0cc'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = '#8a95a5'; ctx.lineWidth = 5; for (let i = -100; i <= 100; i += 25) { ctx.beginPath(); ctx.moveTo(i, -38); ctx.lineTo(i + 25, 38); ctx.moveTo(i + 25, -38); ctx.lineTo(i, 38); ctx.stroke(); } for (let i = 0; i < 12; i++) { const xx = -320 + ((t * 220 + i * 55) % 640); ctx.fillStyle = '#c62828'; ctx.beginPath(); ctx.ellipse(xx, Math.sin(i * 2) * 14, 12, 8, 0, 0, 7); ctx.fill(); } ctx.restore(); });
    // resumo final
    const pf = ap(t, tFinal, .6); if (pf > 0) { ctx.save(); ctx.fillStyle = `rgba(8,14,26,${.78 * eo(pf)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ov(ctx, pf, () => { card(ctx, 80, 330, 920, 1060, { fill: '#fffaf0' }); text(ctx, 'INFARTO NEM SEMPRE', W / 2, 420, { s: 54, w: 800, c: RED, shadow: false }); text(ctx, 'DÓI NO PEITO', W / 2, 490, { s: 54, w: 800, c: RED, shadow: false });
      ['Cansaço, enjoo, suor frio', 'Dor no estômago, queixo ou braço', 'Mais comum: mulher, idoso, diabético', 'ECG em até 10 minutos', 'Supra de ST: abrir a artéria rápido'].forEach((s, i) => { const q = ap(t, tFinal + .4 + i * .3, .4); if (q <= 0) return; const y = 620 + i * 125; ctx.save(); ctx.globalAlpha *= eo(q); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(170, y, 16, 0, 7); ctx.fill(); text(ctx, s, 210, y + 2, { s: 42, w: 700, c: OUT, a: 'left', shadow: false, max: 740 }); ctx.restore(); });
      text(ctx, 'Siga @marceloeduardo.med', W / 2, 1320, { s: 44, w: 800, c: OUT, shadow: false, alpha: ap(t, tFinal + 2.2) }); }); } } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!…]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { paulo: { on: '#b4ccff', lab: 'DR. PAULO · CLÍNICO', col: '#3f6fb5' }, marta: { on: '#e2ccff', lab: 'DONA MARTA · 62 ANOS', col: '#9a6ad9' }, enf: { on: '#9ff0dd', lab: 'ENFERMEIRA', col: '#3fb5a5' } };
function captions(ctx, t) { if (t > tFinal - .1) return; let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = { ...STY[g[0].who] }; if (g[0].seg === 'p2') st.lab = 'DR. PAULO · PENSAMENTO'; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 62); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 960 / tw);
  ctx.save(); ctx.font = F(800, 28); ctx.letterSpacing = '3px'; const lw = ctx.measureText(st.lab).width + 40; rr(ctx, W / 2 - lw / 2, Y - 116, lw, 46, 23); ctx.fillStyle = st.col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#05080f'; ctx.stroke(); ctx.restore(); text(ctx, st.lab, W / 2, Y - 92, { s: 28, w: 800, c: '#fff', ls: 3, shadow: false });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (g[0].seg === 'p2') ctx.font = 'italic ' + F(800, 62);
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : '#fff'; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .9 * ap(t, .6, .8) * (1 - ap(t, tFinal, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloeduardo.med', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 200;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = RED; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8); ctx.restore();
  if (t > 2.6 && t < tFinal) text(ctx, 'DRAMATIZAÇÃO · CARDIOLOGIA', 40, 200, { s: 24, w: 800, c: 'rgba(255,255,255,.85)', a: 'left', ls: 4, glow: 'rgba(0,0,0,.7)', blur: 10, alpha: ap(t, 2.6, .5) * .9 }); }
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
window.CUES = { total: TOTAL, off: OFF, cuts: SC.map(s => s.at), door: .2, steps: [.2, 2.3], symptoms: [ws('m1', 'cansada'), ws('m1', 'enjoada'), ws('m1', 'queimacao')], think: S('p2'), risk: [ws('p2', 'sessenta'), ws('p2', 'diabetica'), ws('p2', 'hipertensa'), ws('p2', 'suando')], heart: ws('p2', 'coracao'), print: [SE('p3') + .6, S('e1') + .6],
  freeze: [tFr0, tFr1], stamp: ws('p4', 'infarto') + .25, hl: [ws('p4', 'supra'), ws('p4', 'inferior') + .2], atyp: [ws('p5', 'mulheres'), ws('p5', 'idosos'), ws('p5', 'diabeticos'), ws('p5', 'cansaco'), ws('p5', 'enjoo'), ws('p5', 'estomago'), ws('p5', 'queixo')], checks: [ws('p6', 'aas'), ws('p6', 'monitor'), ws('p6', 'acesso'), ws('p6', 'samu')], siren: [SE('p6') - .3, SE('p6') + 2.4], happy: S('m3') - .8, final: tFinal, tense: [S('p2'), SE('p6') + 2.4] };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')).concat([document.fonts.load('400 40px Marker', 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')]));
window.ready = true;

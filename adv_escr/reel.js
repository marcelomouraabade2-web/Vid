// Reels 1080×1920 — Financiar casa sem escritura (CC 1.245; Lei 9.514/97; LRP 216-A/216-B). window.grab(t) → JPEG.
const W = 1080, H = 1920, OFF = .5;
const cv = document.getElementById('c'); const X = cv.getContext('2d');
const WORDS = window.WORDS.map(w => ({ ...w, a: w.start + OFF, b: w.end + OFF }));
const SEG = Object.fromEntries(window.SEGS.map(s => [s.id, { a: s.start + OFF, b: s.end + OFF, who: s.who }]));
const VEND = WORDS[WORDS.length - 1].b; const TOTAL = VEND + 3.0; window.TOTAL = TOTAL;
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
  lucas: { skin: '#e2a982', hair: '#2b1a10', shirt: '#3f6fb5', pants: '#2b3245', shoe: '#1b1b1f', beard: true, style: 'short' },
  ana: { skin: '#c68863', hair: '#24140c', shirt: '#d9667a', pants: '#3a3550', shoe: '#222', style: 'long', lash: true },
  boss: { skin: '#efc3a0', hair: '#a5a5a5', shirt: '#f2f2f2', suit: '#262b36', tie: '#a3141c', pants: '#262b36', shoe: '#111', style: 'bald', glasses: true },
  rafa: { skin: '#8d5a3b', hair: '#121212', shirt: '#2f8f6f', pants: '#33363d', shoe: '#111', style: 'short', beard: true },
  bia: { skin: '#f0c9a8', hair: '#7a4a24', shirt: '#9a6ad9', pants: '#383450', shoe: '#222', style: 'bun', lash: true },
  julia: { skin: '#d9a07a', hair: '#3a2216', shirt: '#f28c3d', pants: '#2f3b55', shoe: '#222', style: 'bun', lash: true },
  gerente: { skin: '#b98060', hair: '#1a1a1a', shirt: '#e8eef5', suit: '#22406b', tie: '#e3b55b', pants: '#22406b', shoe: '#111', style: 'short' },
  kid: { skin: '#b07a55', hair: '#1a1a1a', shirt: '#f2c21b', pants: '#3f7fd6', shoe: '#e33', style: 'curly', small: true },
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
  if (o.item) o.item(ctx, H2[1][0], H2[1][1]);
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
  ctx.fillStyle = 'rgba(235,100,110,.22)'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 50, 30, 15, 8, 0, 0, 7); ctx.fill(); }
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
function desk(ctx, x, y, w, top = '#8a5a34', front = '#6a4226') { ctx.fillStyle = top; ctx.beginPath(); ctx.moveTo(x + 30, y - 46); ctx.lineTo(x + w - 30, y - 46); ctx.lineTo(x + w, y); ctx.lineTo(x, y); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = front; rr(ctx, x, y, w, 230, [0, 0, 10, 10]); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x, y, w, 16); }
function paper(ctx, x, y, s, rot = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 20; ctx.fillStyle = '#fbfaf6'; rr(ctx, -150, -200, 300, 400, 10); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  text(ctx, o.title || 'CONTRATO', 0, -160, { s: 26, w: 800, c: OUT, shadow: false, max: 260 }); ctx.fillStyle = '#c8c2b4'; for (let i = 0; i < 10; i++) ctx.fillRect(-120, -120 + i * 26, i % 4 === 3 ? 140 : 240, 8);
  ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-110, 170); ctx.lineTo(40, 170); ctx.stroke(); ctx.restore(); }
function house(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.lineJoin = 'round';
  ctx.fillStyle = o.wall || '#f4e3c3'; ctx.fillRect(-230, -300, 460, 300); ctx.strokeRect(-230, -300, 460, 300);
  ctx.fillStyle = o.roof || '#c8553d'; ctx.beginPath(); ctx.moveTo(-270, -290); ctx.lineTo(0, -500); ctx.lineTo(270, -290); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-50, -170, 100, 170); ctx.strokeRect(-50, -170, 100, 170); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(30, -85, 8, 0, 7); ctx.fill();
  for (const k of [-1, 1]) { ctx.fillStyle = '#bfe3ff'; ctx.fillRect(k * 150 - 55, -230, 110, 90); ctx.strokeRect(k * 150 - 55, -230, 110, 90); ctx.beginPath(); ctx.moveTo(k * 150, -230); ctx.lineTo(k * 150, -140); ctx.moveTo(k * 150 - 55, -185); ctx.lineTo(k * 150 + 55, -185); ctx.stroke(); }
  ctx.fillStyle = '#8a8a8a'; ctx.fillRect(120, -470, 50, 110); ctx.strokeRect(120, -470, 50, 110); ctx.restore(); }
function confetti(ctx, t, t0, n = 70) { if (t < t0) return; const lt = t - t0; for (let i = 0; i < n; i++) { const x = hash(i) * W + Math.sin(lt * 2 + i) * 40, y = -80 + lt * (300 + hash(i + 3) * 500) - hash(i + 7) * 400; if (y > H) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 6 + i); ctx.fillStyle = ['#f5d48f', '#4ade80', '#60a5fa', '#ff8fa8', '#fff'][i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
function stamp(ctx, s, x, y, p, col = C.red, sz = 110, rot = -.12) { if (p <= 0) return; ctx.save(); const k = mix(2.4, 1, eo(lin(p, 0, .5))); ctx.globalAlpha = cl(p * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.font = F(800, sz); const tw = ctx.measureText(s).width; ctx.lineWidth = 12; ctx.strokeStyle = col; rr(ctx, -tw / 2 - 40, -sz * .75, tw + 80, sz * 1.5, 20); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 6); ctx.restore(); }
function bigNum(ctx, from, to, t, t0, d, x, y, sz, col, suf = '%', dec = 2) { const v = t < t0 ? from : mix(from, to, eo(lin(t, t0, t0 + d))); const s = v.toFixed(dec).replace('.', ',').replace(/,?0+$/, m => (dec && v % 1 ? m.replace(/0+$/, '') : '')) + suf; text(ctx, s, x, y, { s: sz, w: 800, c: col, glow: 'rgba(0,0,0,.4)' }); }
function pen(c, hx, hy) { c.save(); c.translate(hx, hy); c.rotate(-.7); c.fillStyle = '#1d3b6b'; rr(c, -8, -90, 16, 100, 6); c.fill(); c.lineWidth = 4; c.strokeStyle = OUT; c.stroke(); c.fillStyle = C.gold; c.fillRect(-8, -90, 16, 14); c.restore(); }
function keys(c, hx, hy) { c.save(); c.translate(hx, hy - 30); c.rotate(.3); c.strokeStyle = C.gold; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.stroke(); c.fillStyle = C.gold; c.fillRect(-5, 20, 10, 70); c.fillRect(5, 60, 18, 9); c.fillRect(5, 78, 14, 9); c.restore(); }
const DESK = { L: [.25, -1.5], R: [.25, -1.5] }, SIGN = { L: [.25, -1.5], R: [1.0, -1.6] };

// ══════════ cenas ══════════
const Tvir = -10, tNeg = ws('gerente', 'financia'), tQ = ws('matric', 'quem', 2);
function bank(ctx, t, o = {}) { wall(ctx, '#d6e2ee', '#bccbdb', 1500, '#7c8aa0', '#5a687e');
  ctx.fillStyle = '#eef3f8'; rr(ctx, 600, 330, 380, 470, 10); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#9aa8ba'; ctx.stroke(); ctx.fillStyle = 'rgba(150,165,185,.6)'; for (let i = 0; i < 9; i++) ctx.fillRect(606, 350 + i * 50, 368, 14);
  ctx.fillStyle = '#1f4e8c'; rr(ctx, 90, 380, 400, 120, 16); ctx.fill(); text(ctx, 'BANCO', 290, 442, { s: 54, w: 800, c: '#fff', shadow: false, ls: 10 });
  ctx.fillStyle = '#3d7a4a'; ctx.beginPath(); ctx.ellipse(110, 1310, 70, 150, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8a5a34'; ctx.fillRect(70, 1420, 80, 90);
  fig(ctx, 'gerente', 780, 1790, .9, { t, sit: true, pose: DESK, face: o.gf || { mouth: 'flat', brow: -.3, look: [-1, .2] }, talk: talk('chefe', t), seed: 4 });
  fig(ctx, 'julia', 320, 1790, .92, { t, sit: true, pose: DESK, face: o.jf || { mouth: 'flat', look: [1, .3] }, talk: talk('julia', t), seed: 2 });
  desk(ctx, 40, 1440, 1000); paper(ctx, 560, 1400, .42, -.04, { title: 'FINANCIAMENTO' }); }
function sky(ctx, a = '#7cc4ff', b = '#e3f3ff') { const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = '#7fb85a'; ctx.fillRect(-300, 1500, W + 600, 800); ctx.fillStyle = '#c9b49a'; ctx.fillRect(-300, 1600, W + 600, 800); }
function dark(ctx, a, b, gl) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); if (gl) glow(ctx, 540, 800, 700, gl, .2); }
function heart(ctx, x, y, s, a) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#ff5a7a'; ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-30, -10, -14, -34, 0, -18); ctx.bezierCurveTo(14, -34, 30, -10, 0, 12); ctx.fill(); ctx.restore(); }
function bill(ctx, x, y, r, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); rr(ctx, -70, -36, 140, 72, 8); ctx.fillStyle = '#7fc47a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2f6b2a'; ctx.stroke(); text(ctx, 'R$', 0, 2, { s: 34, w: 800, c: '#2f6b2a', shadow: false }); ctx.restore(); }
function doc(ctx, x, y, s, title, lines, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fbfaf6'; rr(ctx, -260, -330, 520, 660, 14); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.fillStyle = '#1f4e8c'; ctx.fillRect(-260, -330, 520, 90); text(ctx, title, 0, -284, { s: 34, w: 800, c: '#fff', shadow: false, max: 480 });
  lines.forEach((l, i) => { const y = -190 + i * 70; if (l.hl) { ctx.fillStyle = `rgba(255,214,80,${.8 * l.hl})`; rr(ctx, -230, y - 30, 460 * eo(l.hl), 56, 8); ctx.fill(); } if (l.s) text(ctx, l.s, -220, y, { s: 30, w: l.b ? 800 : 600, c: OUT, a: 'left', shadow: false, max: 440 }); else { ctx.fillStyle = '#cbc5b8'; ctx.fillRect(-220, y - 6, l.w || 380, 12); } });
  ctx.restore(); }
const SC = [
  { id: 'casa', at: 0, tr: 'cut', grade: 'rgba(255,200,120,.06)', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[0, 1.25, 540, 1150], [S('gerente'), 1.1, 540, 1150]]); sky(ctx);
    house(ctx, 600, 1560, .95, t, { wall: '#fff3dd', roof: '#c8553d' });
    ctx.save(); ctx.translate(830, 1530); ctx.rotate(Math.sin(t * 2) * .04); ctx.fillStyle = '#6a4226'; ctx.fillRect(-8, -160, 16, 170); rr(ctx, -110, -260, 220, 110, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.stroke(); text(ctx, 'VENDE-SE', 0, -205, { s: 40, w: 800, c: C.red, shadow: false }); ctx.restore();
    fig(ctx, 'julia', 260, 1800, .85, { t, pose: 'cheer', face: { mouth: 'grin', look: [.6, -.3], brow: .6 }, talk: talk('julia', t), seed: 2, bounce: -Math.abs(Math.sin(t * 6)) * 14 });
    for (let i = 0; i < 6; i++) { const q = (t * .5 + i / 6) % 1; heart(ctx, 200 + i * 30 + Math.sin(t * 3 + i) * 40, 1150 - q * 400, 1.4, Math.sin(q * Math.PI)); }
    ctx.restore();
    ctx.save(); rr(ctx, 70, 230, 940, 200, 30); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.fill(); text(ctx, 'CASA SEM ESCRITURA', W / 2, 298, { s: 64, w: 800, c: OUT, shadow: false, max: 880 }); text(ctx, 'DÁ PRA FINANCIAR? 🏠', W / 2, 375, { s: 58, w: 800, c: C.red, shadow: false, max: 880 }); ctx.restore();
  } },
  { id: 'banco', at: S('gerente') - .3, tr: 'punch', grade: 'rgba(120,160,220,.06)', draw(ctx, t) { const neg = t > tNeg;
    ctx.save(); camera(ctx, t, [[S('gerente') - .3, 1.0, 540, 1150], [tNeg, 1.18, 700, 1150]], neg ? 8 * Math.exp(-(t - tNeg) * 5) : 0);
    bank(ctx, t, { jf: { mouth: neg ? 'o' : 'flat', wide: neg, worry: neg, look: [1, .2], brow: neg ? 1 : .2 }, gf: { mouth: 'flat', brow: -.4, look: [-1, 0] } });
    const dq = ap(t, ws('gerente', 'matricula') - .1, .4); if (dq > 0 && !neg) { ctx.save(); ctx.globalAlpha = dq; rr(ctx, 560, 820, 420, 90, 45); ctx.fillStyle = 'rgba(10,22,40,.85)'; ctx.fill(); text(ctx, 'MATRÍCULA? 📄', 770, 866, { s: 42, w: 800 }); ctx.restore(); }
    ctx.restore();
    if (neg) { ctx.fillStyle = `rgba(60,0,0,${.3 * ap(t, tNeg, .3)})`; ctx.fillRect(0, 0, W, H); }
    stamp(ctx, 'NEGADO', W / 2, 760, ap(t, tNeg - .02, .35), C.red, 150);
  } },
  { id: 'sinal', at: S('julia2') - .2, tr: 'punch', grade: 'rgba(80,120,200,.12)', draw(ctx, t) { dark(ctx, '#1a2440', '#0a0f1c', 'rgba(120,150,255,A)'); rain(ctx, t, 0, 0, W, H, 90, .25);
    ctx.save(); camera(ctx, t, [[S('julia2') - .2, 1.0, 540, 1000], [SE('julia2') + .3, 1.12, 540, 900]]);
    fig(ctx, 'julia', 540, 1900, 1.3, { t, pose: 'head', face: { mouth: 'frown', worry: true, sweat: true, look: [0, .3], brow: 1 }, talk: talk('julia', t), seed: 2 });
    ctx.restore();
    for (let i = 0; i < 7; i++) { const q = lin(t, ws('julia2', 'sinal') - .3 + i * .1, ws('julia2', 'sinal') + 1.4 + i * .1); if (q > 0 && q < 1) bill(ctx, 540 + Math.sin(i * 2.1) * 120 + q * (i % 2 ? 420 : -420), 1100 - q * 900, q * 6 * (i % 2 ? 1 : -1), 1.1); }
    title(ctx, 'E O SINAL? 😰', W / 2, 360, 84, '#fff', ap(t, ws('julia2', 'sinal') - .2, .4), { glow: 'rgba(255,80,80,.6)', blur: 20 });
  } },
  { id: 'hook', at: S('hook') - .2, tr: 'flash', grade: 'rgba(255,80,60,.06)', draw(ctx, t) { dark(ctx, '#3a0d10', '#120406', 'rgba(255,80,60,A)'); dust(ctx, t, 'rgba(255,160,140,A)', 24);
    const p = ap(t, S('hook'), .5); ctx.save(); pop(ctx, p, W / 2, 760); ctx.translate(W / 2, 740); const k = 1 + .05 * Math.sin(t * 8); ctx.scale(k, k); ctx.fillStyle = '#ffcc33'; ctx.beginPath(); ctx.moveTo(0, -190); ctx.lineTo(200, 150); ctx.lineTo(-200, 150); ctx.closePath(); ctx.fill(); ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, '!', 0, 40, { s: 210, w: 800, c: OUT, shadow: false }); ctx.restore();
    title(ctx, 'SEM ESCRITURA?', W / 2, 1060, 104, '#fff', ap(t, ws('hook', 'escritura') - .2, .4), { glow: 'rgba(255,80,60,.8)', blur: 30 });
    stamp(ctx, 'CUIDADO', W / 2, 1260, ap(t, ws('hook', 'cuidado') - .05, .35), '#ffcc33', 100, -.05);
  } },
  { id: 'matric', at: S('matric') - .2, tr: 'punch', grade: 'rgba(120,160,220,.05)', draw(ctx, t) { dark(ctx, '#0f2440', '#060c18', 'rgba(96,165,250,A)');
    const q = t > tQ - .3; ctx.save(); camera(ctx, t, [[S('matric'), 1.0, 540, 960], [tQ - .3, 1.06, 540, 900]]);
    if (!q) { const p = ap(t, S('matric'), .5); ctx.save(); enter(ctx, p, 0, 120);
      doc(ctx, W / 2, 820, 1.05, 'CERTIDÃO DE MATRÍCULA', [{ s: 'Matrícula nº 00.000', b: 1 }, {}, { w: 300 }, { s: 'Proprietário: VENDEDOR', b: 1, hl: ap(t, ws('matric', 'nome') - .1, .5) }, {}, { w: 260 }, { s: 'Registro de Imóveis', hl: ap(t, ws('matric', 'registro') - .1, .4) }]); ctx.restore();
      const g = ap(t, ws('matric', 'garante') - .2, .45); if (g > 0) { ctx.save(); pop(ctx, g, 820, 1330); ctx.translate(820, 1330); ctx.fillStyle = '#1f4e8c'; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(100, -80); ctx.quadraticCurveTo(100, 60, 0, 120); ctx.quadraticCurveTo(-100, 60, -100, -80); ctx.closePath(); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.gold; ctx.stroke(); text(ctx, '🏦', 0, -5, { s: 90, shadow: false }); ctx.restore(); text(ctx, 'garantia do banco', 820, 1490, { s: 36, w: 700, c: C.gold2, alpha: g }); } }
    ctx.restore();
    if (q) { const p = ap(t, tQ - .3, .5); ctx.save(); pop(ctx, p, W / 2, 840); glow(ctx, W / 2, 840, 500, 'rgba(227,181,91,A)', .25); rr(ctx, 90, 600, 900, 460, 40); ctx.fillStyle = 'rgba(255,255,255,.97)'; ctx.fill();
      text(ctx, '“', 170, 700, { s: 200, w: 800, c: C.gold, shadow: false }); text(ctx, 'Quem não registra', W / 2, 780, { s: 76, w: 800, c: OUT, shadow: false, max: 820 }); text(ctx, 'não é dono.', W / 2, 870, { s: 76, w: 800, c: C.red, shadow: false });
      text(ctx, 'Código Civil, art. 1.245', W / 2, 980, { s: 34, w: 700, c: '#567', shadow: false }); ctx.restore(); }
    title(ctx, 'O QUE O BANCO EXIGE', W / 2, 340, 64, C.gold2, ap(t, S('matric'), .4) * (q ? 0 : 1), { glow: 'rgba(227,181,91,.6)', blur: 18 });
  } },
  { id: 'boa', at: S('boa') - .2, tr: 'punch', grade: 'rgba(60,200,140,.05)', draw(ctx, t) { dark(ctx, '#0f3b34', '#061a17', 'rgba(74,222,128,A)'); dust(ctx, t, 'rgba(160,255,200,A)', 20);
    const tP = ws('boa', 'problema'), tS = ws('boa', 'solucao');
    title(ctx, 'A BOA NOTÍCIA', W / 2, 340, 80, '#fff', ap(t, S('boa'), .4), { glow: 'rgba(74,222,128,.7)', blur: 24 });
    const a = ap(t, ws('boa', 'contrato') - .2, .4), b = ap(t, ws('boa', 'escritura') - .2, .4);
    ctx.save(); ctx.globalAlpha = t > tP - .2 ? 1 - .7 * ap(t, tP - .2, .3) : 1;
    if (a > 0) { ctx.save(); enter(ctx, a, -100, 0); paper(ctx, 280, 720, .95, -.05, { title: 'CONTRATO DO BANCO' }); ctx.restore(); }
    if (b > 0) { ctx.save(); pop(ctx, b, 540, 720); text(ctx, '=', 540, 720, { s: 140, w: 800, c: C.green }); ctx.restore(); ctx.save(); enter(ctx, b, 100, 0); paper(ctx, 800, 720, .95, .05, { title: 'ESCRITURA PÚBLICA' }); ctx.restore(); text(ctx, 'Lei 9.514/1997, art. 38', W / 2, 1010, { s: 34, w: 700, c: C.mute, alpha: b }); }
    ctx.restore();
    const pq = ap(t, tP - .1, .4); if (pq > 0) { ctx.save(); pop(ctx, pq, W / 2, 1180); rr(ctx, 160, 1110, 760, 140, 24); ctx.fillStyle = '#7a1418'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#ff6b6b'; ctx.stroke(); text(ctx, '⚠ IMÓVEL IRREGULAR', W / 2, 1182, { s: 54, w: 800, max: 700 }); ctx.restore(); }
    stamp(ctx, 'TEM SOLUÇÃO ✓', W / 2, 1400, ap(t, tS - .1, .35), C.green, 80, -.05);
  } },
  { id: 'caminhos', at: S('gaveta') - .2, tr: 'punch', grade: 'rgba(227,181,91,.04)', draw(ctx, t) { dark(ctx, '#13233d', '#070d18', 'rgba(227,181,91,A)');
    title(ctx, '3 CAMINHOS', W / 2, 330, 80, C.gold2, ap(t, S('gaveta'), .4), { glow: 'rgba(227,181,91,.6)', blur: 20 });
    const CARDS = [['🗄️', 'Contrato de gaveta, vendedor não passa a escritura', 'ADJUDICAÇÃO COMPULSÓRIA', 'pode ser no cartório · art. 216-B, Lei 6.015/73', S('gaveta'), ws('gaveta', 'adjudicacao'), SE('gaveta')],
      ['⏳', 'Mora há anos, sem documento da compra', 'USUCAPIÃO', 'pode ser no cartório · art. 216-A, Lei 6.015/73', S('usu'), ws('usu', 'usucapiao'), SE('usu')],
      ['🏠', 'A casa construída não está na matrícula', 'AVERBAR A CONSTRUÇÃO', 'no Registro de Imóveis', S('averb'), ws('averb', 'averbar'), TOTAL]];
    CARDS.forEach(([ic, pr, so, nt, t0, tSo, t1], i) => { const p = ap(t, t0 - .15, .4); if (p <= 0) return; const y = 560 + i * 330, act = t < t1 + .2; ctx.save(); enter(ctx, p, 120, 0); ctx.globalAlpha *= act ? 1 : .55;
      const k = act ? 1 : .96; ctx.translate(W / 2, y); ctx.scale(k, k); ctx.translate(-W / 2, -y);
      rr(ctx, 60, y - 140, 960, 280, 30); ctx.fillStyle = 'rgba(255,255,255,.97)'; ctx.fill(); if (act) { ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(150, y - 40, 58, 0, 7); ctx.fillStyle = '#eef2f7'; ctx.fill(); text(ctx, ic, 150, y - 36, { s: 62, shadow: false });
      text(ctx, pr, 240, y - 70, { s: 32, w: 600, c: '#556', a: 'left', shadow: false, max: 740 });
      const sq = ap(t, tSo - .15, .35); if (sq > 0) { ctx.save(); ctx.globalAlpha *= sq; text(ctx, '→ ' + so, 240, y + 5, { s: 50, w: 800, c: '#15803d', a: 'left', shadow: false, max: 740 }); text(ctx, nt, 240, y + 75, { s: 28, w: 600, c: '#1f4e8c', a: 'left', shadow: false, max: 740 }); ctx.restore(); }
      ctx.restore(); });
  } },
  { id: 'regra', at: S('regra') - .2, tr: 'punch', grade: 'rgba(227,181,91,.06)', draw(ctx, t) { dark(ctx, '#2a1d06', '#0c0802', 'rgba(255,200,90,A)'); rays(ctx, 540, 0, t, 'rgba(255,210,140,A)', .06, 9, 1500);
    title(ctx, 'REGRA DE OURO', W / 2, 340, 90, C.gold2, ap(t, S('regra'), .4), { glow: 'rgba(255,200,90,.8)', blur: 30 });
    const tA = ws('regra', 'sinal'), tC = ws('regra', 'certidao'), tU = ws('regra', 'atualizada');
    const h = ap(t, tA - .3, .4); if (h > 0 && t < tC) { ctx.save(); pop(ctx, h, W / 2, 800); bill(ctx, W / 2 - 60, 760, -.2, 2.2); text(ctx, '✋', W / 2 + 140, 820, { s: 220, shadow: false }); ctx.restore(); text(ctx, 'ANTES DO SINAL', W / 2, 1080, { s: 60, w: 800, c: '#fff', alpha: h }); }
    const c = ap(t, tC, .45); if (c > 0) { ctx.save(); enter(ctx, c, 0, 150); doc(ctx, W / 2, 860, 1.0, 'CERTIDÃO DE MATRÍCULA', [{ s: 'Proprietário: vendedor', b: 1 }, {}, { s: 'Ônus: verificar', b: 1 }, {}, { w: 300 }, { s: 'Emitida: data recente', b: 1, hl: ap(t, tU - .1, .4) }]); ctx.restore();
      stamp(ctx, 'ATUALIZADA ✓', W / 2, 1290, ap(t, tU - .05, .35), C.green, 80, -.06); }
  } },
  { id: 'feliz', at: S('julia3') - .25, tr: 'punch', grade: 'rgba(255,200,100,.06)', draw(ctx, t) {
    ctx.save(); camera(ctx, t, [[S('julia3') - .25, 1.15, 540, 1150], [S('siga'), 1.0, 540, 1050]]); sky(ctx, '#ffcf8a', '#fff1d6'); glow(ctx, 860, 500, 400, 'rgba(255,220,140,A)', .6);
    house(ctx, 540, 1510, 1.0, t, { wall: '#fff3dd', roof: '#2f6fb5' });
    fig(ctx, 'julia', 540, 1760, .82, { t, pose: { L: [.3, .1], R: [2.5, .25] }, item: keys, face: { mouth: 'grin', look: [0, 0], brow: .5 }, talk: talk('julia', t), seed: 3, bounce: -Math.abs(Math.sin(t * 5)) * 10 });
    ctx.restore(); confetti(ctx, t, S('julia3') - .2, 80);
    title(ctx, 'CASA NO MEU NOME 🔑', W / 2, 340, 68, OUT, ap(t, S('julia3'), .4), { blur: 0 });
  } },
  { id: 'siga', at: S('siga') - .2, tr: 'fade', grade: 'rgba(255,170,80,.05)', draw(ctx, t) { const tH = ws('siga', 'marceloabadeadv'), tap = tH + .9, tS = ws('siga', 'salve');
    ctx.save(); camera(ctx, t, [[S('siga') - .2, 1.06, 540, 960], [TOTAL, 1.0, 540, 960]]);
    let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2138'); g.addColorStop(1, '#05090f'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
    glow(ctx, 540, 640, 620, 'rgba(227,181,91,A)', .28); rays(ctx, 540, 0, t, 'rgba(255,210,140,A)', .05, 9, 1500); dust(ctx, t, 'rgba(245,212,143,A)', 36);
    fig(ctx, 'julia', 540, 1680, .78, { t, pose: { L: [.3, .1], R: [2.5, .25] }, item: keys, face: { mouth: 'grin', look: [0, .2] }, seed: 9 });
    ctx.restore();
    const p = ap(t, S('siga') - .1, .55); if (p > 0) { ctx.save(); pop(ctx, p, 540, 640);
      ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40; rr(ctx, 110, 360, 860, 640, 44); ctx.fillStyle = 'rgba(14,26,44,.94)'; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(227,181,91,.6)'; ctx.stroke();
      const ag = ctx.createLinearGradient(430, 400, 650, 620); ag.addColorStop(0, '#f5d48f'); ag.addColorStop(1, '#b8862f'); ctx.beginPath(); ctx.arc(540, 510, 112, 0, 7); ctx.fillStyle = ag; ctx.fill(); ctx.beginPath(); ctx.arc(540, 510, 98, 0, 7); ctx.fillStyle = '#0e2138'; ctx.fill();
      ctx.strokeStyle = C.gold2; ctx.fillStyle = C.gold2; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 455); ctx.lineTo(540, 570); ctx.moveTo(480, 475); ctx.lineTo(600, 475); ctx.moveTo(505, 575); ctx.lineTo(575, 575); ctx.stroke();
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + k * 60, 478); ctx.lineTo(540 + k * 82, 528); ctx.lineTo(540 + k * 38, 528); ctx.closePath(); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.arc(540 + k * 60, 528, 22, 0, Math.PI); ctx.fill(); }
      text(ctx, '@marceloabade.adv', 540, 685, { s: 58, w: 800, c: '#fff', max: 800 }); text(ctx, 'Direito Imobiliário · Trabalho · Cível', 540, 748, { s: 32, w: 600, c: C.mute, max: 800 });
      const on = t > tap; const bp = on ? eob(lin(t, tap, tap + .3)) : 1 - .06 * ap(t, tap - .25, .2); ctx.save(); ctx.translate(540, 872); ctx.scale(bp, bp); rr(ctx, -200, -48, 400, 96, 24); ctx.fillStyle = on ? '#2a3445' : '#3b82f6'; ctx.fill(); text(ctx, on ? 'Seguindo ✓' : 'Seguir', 0, 2, { s: 42, w: 800, c: '#fff', shadow: false }); ctx.restore();
      if (t > tap - .6 && t < tap + .9) { const hq = lin(t, tap - .6, tap); ctx.save(); ctx.globalAlpha = 1 - lin(t, tap + .5, tap + .9); const hx = mix(760, 590, eo(hq)), hy = mix(1060, 900, eo(hq)); if (t > tap) { const rq = lin(t, tap, tap + .5); ctx.strokeStyle = `rgba(255,255,255,${1 - rq})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(590, 890, 20 + rq * 80, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.arc(hx, hy, 34, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
      ctx.restore(); }
    title(ctx, 'SALVE  ·  ENVIE  ·  SIGA', W / 2, 300, 50, C.gold2, ap(t, tS - .2, .5), { glow: 'rgba(227,181,91,.7)', blur: 20 });
    const f = ap(t, VEND + .2, .6); if (f > 0) { ctx.save(); ctx.globalAlpha = eo(f); rr(ctx, 70, 1560, 940, 120, 22); ctx.fillStyle = 'rgba(10,16,30,.85)'; ctx.fill(); text(ctx, 'Conteúdo informativo. Dramatização.', W / 2, 1600, { s: 30, w: 600, max: 860 }); text(ctx, 'Base: CC art. 1.245 · Lei 9.514/97 art. 38 · Lei 6.015/73 arts. 216-A e 216-B', W / 2, 1645, { s: 24, w: 500, c: C.mute, max: 880 }); ctx.restore(); }
  } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas por fala (narrador, esposa, áudio do chefe)
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { julia: { on: '#ffd2a8', off: '#ffb070', lab: 'JÚLIA' }, narr: { on: C.gold2, off: '#fff', lab: null }, esposa: { on: '#ffc2d0', off: '#ff8fa8', lab: 'ANA' }, chefe: { on: '#bcd4ff', off: '#7fa8ff', lab: 'GERENTE DO BANCO' } };
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = STY[g[0].who]; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 64); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 940 / tw);
  if (st.lab) text(ctx, st.lab, W / 2, Y - 76, { s: 30, w: 800, c: st.off, ls: 4 });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : st.off; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .62 * ap(t, .6, .8) * (1 - ap(t, S('siga') - .35, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloabade.adv', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 252;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); const a = ap(t, Tvir + .6, .6); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = C.gold; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8);
  if (a > 0) { ctx.globalAlpha = a; rr(ctx, W / 2 - 230, 120, 460, 64, 32); ctx.fillStyle = 'rgba(8,14,26,.75)'; ctx.fill(); text(ctx, 'DIREITO IMOBILIÁRIO', W / 2, 153, { s: 28, w: 800, c: C.gold, ls: 6, shadow: false }); } ctx.restore(); }
// pós-produção: correção de cor, vinheta, barras de cinema, granulação
const GR = [...Array(4)].map((_, k) => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t, sc) { if (sc.grade) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = sc.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const vg = ctx.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${t < Tvir ? .7 : .45})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .07; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore();
  const bar = 150 * (1 - eio(lin(t, Tvir + .1, Tvir + 1.1))); if (bar > .5) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar); if (t < Tvir) text(ctx, 'DRAMATIZAÇÃO', W - 60, bar / 2 + 6, { s: 24, w: 700, c: 'rgba(255,255,255,.45)', a: 'right', ls: 5, shadow: false }); } }

const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .4;
function scene(ctx, i, t) { ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const lt = t - SC[i].at; if (SC[i].tr === 'punch' && lt < .35) { const k = mix(1.14, 1, eo(lt / .35)); ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2); } SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), sc = SC[i], lt = t - sc.at; X.clearRect(0, 0, W, H);
  if (i > 0 && sc.tr === 'fade' && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else scene(X, i, t);
  post(X, t, sc); if (sc.tr === 'punch' && lt < .18) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - lt / .18)})`; X.fillRect(0, 0, W, H); } if (sc.tr === 'flash' && lt < .9) { X.fillStyle = `rgba(255,248,235,${1 - eo(lt / .9)})`; X.fillRect(0, 0, W, H); }
  hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .25), lin(t, TOTAL - .8, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
window.CUES = { total: TOTAL, cuts: SC.map(s => ({ id: s.id, at: s.at, tr: s.tr })), tense: S('gerente') - .3, freeze: tNeg, restart: S('hook') - .2, regras: ws('hook', 'cuidado'), cal: ws('matric', 'nome'), t3: ws('boa', 'vale'), t4: ws('boa', 'problema'), e40: ws('boa', 'solucao'), t290: tQ, checks: [ws('gaveta', 'adjudicacao'), ws('usu', 'usucapiao'), ws('averb', 'averbar'), ws('regra', 'atualizada')], happy: S('julia3'), tap: ws('siga', 'marceloabadeadv') + .9 };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')));
window.ready = true;

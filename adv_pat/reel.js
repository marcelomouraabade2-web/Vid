// Reels 1080×1920 — Licença-paternidade 2027 (Lei 15.371/2026), versão cinematográfica. window.grab(t) → JPEG.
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

// ══════════ cenas ══════════
const Tcar = S('caminho') - .35, Tphone = S('chefe') - .95, Tdil = S('dilema') - .3, Tvir = S('virada') - .2;
const LIGHT = [.35, S('tres') + .3, Tcar + 1.6];
const SC = [
  { id: 'quarto', at: 0, tr: 'cut', grade: 'rgba(20,40,90,.18)', draw(ctx, t) {
    const fl = flashAt(t, LIGHT), tAc = ws('esposa', 'acorda'), tEs = ws('esposa', 'estourou');
    ctx.save(); camera(ctx, t, [[0, 2.5, 230, 1180], [1.5, 2.5, 230, 1180], [3.3, 1.02, 560, 1100], [S('tres') + .6, 1.02, 560, 1100], [Tcar, 1.55, 570, 960]]);
    wall(ctx, '#15233b', '#0c1628', 1480, '#101a2a', '#070d18');
    windowFrame(ctx, 330, 360, 300, 430, ['#0a1530', '#1d2f55'], t, { moon: true, rain: true, flash: fl });
    ctx.save(); ctx.globalAlpha = .12 + fl * .4; ctx.fillStyle = '#bcd0ff'; ctx.beginPath(); ctx.moveTo(330, 790); ctx.lineTo(630, 790); ctx.lineTo(780, 1480); ctx.lineTo(260, 1480); ctx.closePath(); ctx.fill(); ctx.restore();
    // porta com luz do corredor
    const dl = ap(t, .9, .6); ctx.fillStyle = '#0a1120'; ctx.fillRect(790, 820, 230, 660); ctx.save(); ctx.globalAlpha = dl; ctx.fillStyle = '#ffcf87'; ctx.fillRect(800, 830, 210, 650); ctx.globalAlpha = dl * .35; ctx.beginPath(); ctx.moveTo(800, 1480); ctx.lineTo(1010, 1480); ctx.lineTo(1150, 1900); ctx.lineTo(620, 1900); ctx.closePath(); ctx.fill(); ctx.restore();
    // criado-mudo + relógio
    ctx.fillStyle = '#3a2a1e'; rr(ctx, 40, 1230, 170, 250, 10); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#111'; rr(ctx, 60, 1150, 130, 74, 12); ctx.fill(); ctx.stroke(); glow(ctx, 125, 1188, 90, 'rgba(255,60,60,A)', .35); text(ctx, (t % 1 < .5 || t > 2) ? '03:07' : '03 07', 125, 1190, { s: 42, w: 800, c: '#ff4b4b', glow: 'rgba(255,40,40,.9)', blur: 16 });
    // cama + Lucas deitado → sentado
    bed(ctx, 250, 1440, 790, '#dfe6f2', { frame: '#4a3222' });
    const up = eio(lin(t, tAc + .1, tAc + .9)); const lid = t < tAc + .1 ? 1 : t < tEs ? .45 : 0;
    fig(ctx, 'lucas', 570, 1572, .52, { t, sit: true, rot: mix(-1.42, 0, up), pose: up > .5 ? POSE.idle : { L: [.1, .1], R: [.1, .1] }, face: { lid, wide: t > tEs, mouth: t > tEs ? 'o' : 'flat', brow: t > tEs ? 1 : 0, worry: t > S('tres') ? .6 : 0, look: t > tEs ? [.6, 0] : [0, 0], sweat: t > S('tres') + 1 }, seed: 1, side: -1 });
    blanket(ctx, 400, 1030, 1440, '#5c7db8', mix(1330, 1395, up));
    // Ana grávida na porta, contra a luz
    const an = ap(t, 1.0, .7); if (an > 0) { ctx.save(); ctx.globalAlpha = an; fig(ctx, 'ana', 910, 1760, .62, { t, pose: 'belly', belly: 1, face: { worry: 1, brow: .3, look: [-.8, .2] }, talk: talk('esposa', t), seed: 3, side: 1 }); ctx.restore(); glow(ctx, 910, 1250, 260, 'rgba(255,200,120,A)', .12 * an); }
    ctx.restore();
    if (fl > 0) { ctx.fillStyle = `rgba(210,225,255,${fl * .35})`; ctx.fillRect(0, 0, W, H); }
    title(ctx, 'JANEIRO DE 2027', W / 2, 320, 40, C.mute, ap(t, .4, 1.2) * (1 - ap(t, 3.2, .5)), { ls: 10 });
  } },
  { id: 'estrada', at: Tcar, tr: 'cut', grade: 'rgba(10,30,80,.2)', draw(ctx, t) { const lt = t - Tcar, fl = flashAt(t, LIGHT);
    ctx.save(); camera(ctx, t, [[Tcar, 1.12, 540, 1150], [Tphone, 1.0, 540, 1100]], 3);
    let g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#050a18'); g.addColorStop(1, '#1b2a4a'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, 1700);
    ctx.fillStyle = '#0e1830'; for (let i = 0; i < 14; i++) { const bw = 90 + hash(i) * 80, bh = 200 + hash(i + 3) * 380, x = ((i * 120 - lt * 60) % 1700 + 1700) % 1700 - 300; ctx.fillRect(x, 1300 - bh, bw, bh); ctx.fillStyle = 'rgba(255,210,130,.5)'; for (let k = 0; k < 6; k++) if (hash(i * 9 + k) > .55) ctx.fillRect(x + 14 + (k % 2) * 40, 1300 - bh + 30 + Math.floor(k / 2) * 60, 18, 26); ctx.fillStyle = '#0e1830'; }
    ctx.fillStyle = '#121a26'; ctx.fillRect(-200, 1300, W + 400, 700); ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 8; i++) { const x = ((i * 260 - lt * 1400) % 2080 + 2080) % 2080 - 300; ctx.fillRect(x, 1560, 140, 14); }
    for (let i = 0; i < 4; i++) { const x = ((i * 520 - lt * 900) % 2080 + 2080) % 2080 - 300; ctx.fillStyle = '#2a3346'; ctx.fillRect(x, 820, 16, 500); ctx.fillRect(x, 820, 90, 14); glow(ctx, x + 90, 840, 220, 'rgba(255,200,120,A)', .55); ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = '#ffd08a'; ctx.beginPath(); ctx.moveTo(x + 70, 850); ctx.lineTo(x + 110, 850); ctx.lineTo(x + 220, 1320); ctx.lineTo(x - 40, 1320); ctx.closePath(); ctx.fill(); ctx.restore(); }
    // carro
    const cx = 520, cy = 1450 + Math.sin(lt * 18) * 2.5; ctx.save(); ctx.translate(cx, cy);
    ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#fff2c4'; ctx.beginPath(); ctx.moveTo(330, -40); ctx.lineTo(900, -160); ctx.lineTo(900, 120); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#7b1e2b'; ctx.beginPath(); ctx.moveTo(-360, 40); ctx.lineTo(-350, -60); ctx.quadraticCurveTo(-300, -90, -200, -96); ctx.lineTo(-120, -200); ctx.quadraticCurveTo(-40, -230, 120, -220); ctx.lineTo(220, -110); ctx.quadraticCurveTo(330, -100, 350, -60); ctx.lineTo(360, 40); ctx.closePath(); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke();
    ctx.fillStyle = 'rgba(120,160,210,.55)'; ctx.beginPath(); ctx.moveTo(-180, -104); ctx.lineTo(-115, -190); ctx.lineTo(10, -200); ctx.lineTo(10, -104); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(30, -104); ctx.lineTo(30, -202); ctx.lineTo(115, -198); ctx.lineTo(195, -104); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(-180, -205, 375, 101); ctx.clip(); for (const [px, id, f] of [[-70, 'ana', { worry: 1, lid: .3, look: [1, 0] }], [110, 'lucas', { worry: .8, look: [1, 0], brow: .3 }]]) { ctx.save(); ctx.translate(px, -90); ctx.scale(.42, .42); head(ctx, PAL[id], 0, -60, 0, f, id === 'ana' ? 0 : 0, t, 1, 1); ctx.restore(); } ctx.restore();
    ctx.fillStyle = '#ffe9a8'; rr(ctx, 320, -50, 40, 26, 8); ctx.fill(); ctx.fillStyle = '#ff3b3b'; rr(ctx, -362, -50, 24, 30, 6); ctx.fill(); glow(ctx, -360, -35, 90, 'rgba(255,40,40,A)', .5);
    for (const k of [-220, 220]) { ctx.save(); ctx.translate(k, 40); ctx.rotate(lt * 14); ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fillStyle = '#16161a'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = '#8a8f99'; ctx.fill(); for (let i = 0; i < 5; i++) { ctx.rotate(1.2566); ctx.fillStyle = '#5a5f69'; ctx.fillRect(-4, 4, 8, 22); } ctx.restore(); }
    ctx.restore();
    rain(ctx, t, -100, -100, W + 200, 1900, 140, .3);
    // notificação
    const tA = ws('caminho', 'audio') - .2, q = ap(t, tA, .35); if (q > 0) { ctx.save(); pop(ctx, q, 540, 760); rr(ctx, 160, 690, 760, 140, 32); ctx.fillStyle = 'rgba(245,247,250,.96)'; ctx.fill(); ctx.beginPath(); ctx.arc(240, 760, 44, 0, 7); ctx.fillStyle = '#6b7280'; ctx.fill(); text(ctx, 'C', 240, 762, { s: 46, w: 800, c: '#fff', shadow: false }); text(ctx, 'Chefe', 310, 735, { s: 40, w: 800, c: '#111', a: 'left', shadow: false }); text(ctx, '🎤 Mensagem de voz (0:04)', 310, 790, { s: 32, w: 600, c: '#555', a: 'left', shadow: false }); ctx.restore(); }
    ctx.restore(); if (fl > 0) { ctx.fillStyle = `rgba(210,225,255,${fl * .3})`; ctx.fillRect(0, 0, W, H); }
  } },
  { id: 'celular', at: Tphone, tr: 'cut', grade: 'rgba(20,30,80,.25)', draw(ctx, t) { const lt = t - Tphone, a0 = S('chefe'), a1 = SE('chefe'), pr = lin(t, a0, a1), tV = ws('chefe', 'voltar');
    ctx.save(); camera(ctx, t, [[Tphone, 1.0, 540, 960], [Tdil, 1.14, 620, 900]], 2.5 + ap(t, tV, .2) * 6 * (1 - ap(t, tV + .3, .8)));
    ctx.fillStyle = '#05080f'; ctx.fillRect(-300, -300, W + 600, H + 600);
    for (let i = 0; i < 2; i++) { const x = ((lt * 700 + i * 1100) % 2200) - 600; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .12; ctx.fillStyle = '#ffb860'; ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x + 260, -200); ctx.lineTo(x - 300, 2100); ctx.lineTo(x - 560, 2100); ctx.closePath(); ctx.fill(); ctx.restore(); }
    // Lucas em close, iluminado pela tela
    const worry = .6 + ap(t, ws('chefe', 'faltar'), .4) * .4; fig(ctx, 'lucas', 300, 2400, 1.55, { t, pose: 'idle', face: { worry, brow: t > tV ? .8 : .2, wide: t > tV, mouth: t > tV + .2 ? 'frown' : 'flat', look: [1, -.4], sweat: t > tV }, seed: 2, side: -1 });
    glow(ctx, 640, 900, 700, 'rgba(120,170,255,A)', .22);
    // celular em primeiro plano
    ctx.save(); ctx.translate(700, 880); ctx.rotate(-.06 + Math.sin(lt * 1.3) * .01); const pw = 470, ph = 900;
    ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 50; rr(ctx, -pw / 2 - 18, -ph / 2 - 18, pw + 36, ph + 36, 60); ctx.fillStyle = '#15171c'; ctx.fill(); ctx.shadowBlur = 0;
    rr(ctx, -pw / 2, -ph / 2, pw, ph, 44); ctx.fillStyle = '#0f1a1c'; ctx.fill(); ctx.save(); ctx.clip();
    ctx.fillStyle = '#1d2b33'; ctx.fillRect(-pw / 2, -ph / 2, pw, 140); ctx.beginPath(); ctx.arc(-pw / 2 + 80, -ph / 2 + 80, 36, 0, 7); ctx.fillStyle = '#6b7280'; ctx.fill(); text(ctx, 'C', -pw / 2 + 80, -ph / 2 + 82, { s: 38, w: 800, shadow: false }); text(ctx, 'Chefe', -pw / 2 + 136, -ph / 2 + 64, { s: 36, w: 800, a: 'left', shadow: false }); text(ctx, t < a1 ? 'gravando áudio…' : 'online', -pw / 2 + 136, -ph / 2 + 104, { s: 24, w: 500, c: '#9fb0c4', a: 'left', shadow: false });
    rr(ctx, -pw / 2 + 30, -120, 300, 80, 22); ctx.fillStyle = '#26343c'; ctx.fill(); text(ctx, 'Amanhã você vem?', -pw / 2 + 50, -80, { s: 26, w: 500, a: 'left', shadow: false, c: '#dfe6ea' });
    const bq = ap(t, a0 - .7, .35); if (bq > 0) { ctx.save(); pop(ctx, bq, 0, 60); rr(ctx, -pw / 2 + 30, 10, pw - 60, 110, 26); ctx.fillStyle = '#26343c'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-pw / 2 + 80, 44); ctx.lineTo(-pw / 2 + 80, 86); ctx.lineTo(-pw / 2 + 114, 65); ctx.closePath(); ctx.fillStyle = '#dfe6ea'; ctx.fill();
      for (let i = 0; i < 26; i++) { const x = -pw / 2 + 140 + i * 9.5, h = 10 + hash(i) * 46 * (pr > 0 && pr < 1 ? .6 + .4 * Math.abs(Math.sin(t * 14 + i)) : .7); ctx.fillStyle = i / 26 < pr ? C.red : '#6b7f8a'; ctx.fillRect(x, 65 - h / 2, 5, h); }
      ctx.beginPath(); ctx.arc(-pw / 2 + 140 + pr * 247, 65, 10, 0, 7); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
    if (t > tV) { ctx.fillStyle = `rgba(239,83,80,${.25 * Math.exp(-(t - tV) * 2)})`; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); }
    ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = '#2b2f36'; rr(ctx, -pw / 2 - 18, -ph / 2 - 18, pw + 36, ph + 36, 60); ctx.stroke(); ctx.restore();
    ctx.restore();
  } },
  { id: 'dilema', at: Tdil, tr: 'cut', grade: 'rgba(0,0,0,.1)', draw(ctx, t) { const tF = ws('dilema', 'filho'), tE = ws('dilema', 'emprego'), dark = lin(t, SE('dilema') + .1, Tvir - .1); const beat = Math.pow(Math.max(0, Math.sin((t - Tdil) * 7.6)), 16);
    ctx.save(); camera(ctx, t, [[Tdil, 1.0, 540, 1000], [SE('dilema'), 1.12, 540, 980], [Tvir, 1.6, 540, 820]]); const k = 1 + beat * .012; ctx.translate(540, 960); ctx.scale(k, k); ctx.translate(-540, -960);
    ctx.fillStyle = '#04060b'; ctx.fillRect(-400, -400, W + 800, H + 800);
    const l = ap(t, tF - .15, .5) * (1 - dark), r = ap(t, tE - .15, .5) * (1 - dark);
    if (l > 0) { ctx.save(); ctx.globalAlpha = l; glow(ctx, 260, 700, 380, 'rgba(255,190,110,A)', .45); ctx.fillStyle = '#6a4a2a'; rr(ctx, 120, 760, 280, 150, 18); ctx.fill(); for (let i = 0; i < 7; i++) ctx.fillRect(130 + i * 42, 640, 12, 130); ctx.fillRect(120, 630, 280, 14); baby(ctx, 270, 735, .62, t); text(ctx, 'O FILHO', 260, 1060, { s: 60, w: 800, c: C.gold2, glow: 'rgba(255,190,110,.8)' }); ctx.restore(); }
    if (r > 0) { ctx.save(); ctx.globalAlpha = r; glow(ctx, 820, 700, 380, 'rgba(110,160,255,A)', .4); building(ctx, 820, 860, 230, 380, '#3a4a66', 'CHEFE', t); text(ctx, 'OU O EMPREGO?', 790, 1060, { s: 50, max: 440, w: 800, c: '#bcd2ff', glow: 'rgba(110,160,255,.8)' }); ctx.restore(); }
    // holofote
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sg = ctx.createLinearGradient(0, 0, 0, 1650); sg.addColorStop(0, `rgba(200,215,255,${.22 * (1 - dark * .7)})`); sg.addColorStop(1, 'rgba(200,215,255,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(470, 0); ctx.lineTo(610, 0); ctx.lineTo(760, 1660); ctx.lineTo(320, 1660); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = `rgba(200,215,255,${.12 * (1 - dark)})`; ctx.beginPath(); ctx.ellipse(540, 1640, 230, 34, 0, 0, 7); ctx.fill();
    const lk = t < tF ? 0 : t < tE ? -1 : t < SE('dilema') ? 1 : 0;
    fig(ctx, 'lucas', 540, 1640, .98, { t, pose: t > tE + .3 ? 'head' : 'idle', face: { worry: 1, brow: .5, look: [lk, 0], mouth: 'frown', sweat: true }, seed: 4 });
    ctx.restore();
    if (dark > 0) { const g = ctx.createRadialGradient(540, 820, 80, 540, 820, 700); g.addColorStop(0, `rgba(0,0,0,${dark * .3})`); g.addColorStop(1, `rgba(0,0,0,${dark * .95})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  } },
  { id: 'virada', at: Tvir, tr: 'flash', grade: 'rgba(255,170,80,.06)', draw(ctx, t) { const lt = t - Tvir;
    ctx.save(); camera(ctx, t, [[Tvir, 1.25, 600, 1120], [S('dias') - .3, 1.0, 540, 1000]]);
    wall(ctx, '#f6e6cf', '#ead2b2', 1500, '#c9a27a', '#a8825c');
    windowFrame(ctx, 90, 330, 380, 520, ['#ffd7a0', '#ffb070', '#ff9a6a'], t, { sun: true, frame: '#f4f1ea' }); rays(ctx, 280, 560, t, 'rgba(255,200,120,A)', .08, 9, 1500);
    bed(ctx, 60, 1500, 520, '#fff', { frame: '#c9ced8' }); fig(ctx, 'ana', 300, 1640, .55, { t, sit: true, pose: 'idle', face: { mouth: 'smile', lid: .35, look: [1, .3] }, seed: 5 }); blanket(ctx, 160, 560, 1500, '#e9eef7', 1425);
    fig(ctx, 'lucas', 760, 1680, .92, { t, hold: 'baby', pose: 'cradle', tilt: .1 + Math.sin(t * 1.6) * .03, face: { mouth: 'smile', lid: .3, look: [-.4, 1], brow: .3 }, seed: 6, side: -1 });
    dust(ctx, t);
    ctx.restore();
    { const q = ap(t, ws('virada', 'ele') - .1, .5); if (q > 0) { ctx.save(); ctx.globalAlpha = eo(q) * .8; const g = ctx.createLinearGradient(0, 240, 0, 520); g.addColorStop(0, 'rgba(20,10,5,0)'); g.addColorStop(.5, 'rgba(20,10,5,.75)'); g.addColorStop(1, 'rgba(20,10,5,0)'); ctx.fillStyle = g; ctx.fillRect(0, 240, W, 280); ctx.restore(); } }
    title(ctx, 'ELE NÃO PRECISA', W / 2, 330, 74, '#fff', ap(t, ws('virada', 'ele') - .05, .6), { glow: 'rgba(255,170,80,.9)', blur: 30 });
    title(ctx, 'ESCOLHER.', W / 2, 430, 110, C.gold2, ap(t, ws('virada', 'escolher') - .1, .5), { glow: 'rgba(255,170,80,.9)', blur: 30 });
  } },
  { id: 'dias', at: S('dias') - .3, tr: 'fade', grade: 'rgba(255,170,80,.05)', draw(ctx, t) { const t5 = ws('dias', '5'), t10 = ws('dias', '10'), tS = ws('dias', 'salario');
    ctx.save(); camera(ctx, t, [[S('dias') - .3, 1.0, 540, 960], [SE('dias'), 1.06, 540, 1060]]);
    wall(ctx, '#f3e3d0', '#e7cfb3', 1500, '#b98d66', '#8f6a4a'); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(i * 200, 0, 6, 1500);
    glow(ctx, 900, 900, 380, 'rgba(255,190,110,A)', .35); ctx.fillStyle = '#4a3a2a'; ctx.fillRect(895, 900, 10, 600); ctx.beginPath(); ctx.moveTo(840, 900); ctx.lineTo(960, 900); ctx.lineTo(930, 820); ctx.lineTo(870, 820); ctx.closePath(); ctx.fillStyle = '#ffe0a8'; ctx.fill();
    fig(ctx, 'lucas', 560, 1700, .82, { t, hold: 'baby', pose: 'cradle', lean: Math.sin(t * 1.8) * .035, tilt: .12, face: { mouth: 'smile', lid: .3, look: [-.3, 1] }, seed: 2, side: -1 });
    ctx.restore();
    calendar(ctx, W / 2, 400, .78, 'JANEIRO 2027', '1', ap(t, ws('dias', 'partir') - .2, .5));
    let n = t < t5 - .15 ? 0 : t < t10 - .15 ? 5 : Math.round(mix(5, 10, eo(lin(t, t10 - .15, t10 + .35))));
    if (n) { const q = ap(t, t5 - .15, .4); ctx.save(); pop(ctx, q, 540, 690); text(ctx, String(n), 450, 690, { s: 190, w: 800, c: n === 10 ? C.gold : '#6a5a4a', shadow: false }); text(ctx, 'DIAS', 640, 720, { s: 70, w: 800, c: '#6a5a4a', shadow: false }); ctx.restore();
      if (t > t10 + .4) { ctx.save(); ctx.globalAlpha = ap(t, t10 + .4, .4); text(ctx, 'antes: 5 dias', 540, 810, { s: 38, w: 700, c: '#8a7a6a', shadow: false }); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(430, 812); ctx.lineTo(650, 812); ctx.stroke(); ctx.restore(); } }
    for (let i = 0; i < 10; i++) { const at = i < 5 ? t5 - .15 + i * .07 : t10 - .15 + (i - 5) * .08, q = ap(t, at, .3); const x = 108 + i * 96, y = 900; ctx.save(); if (q > 0) pop(ctx, q, x, y); else ctx.globalAlpha = .3; rr(ctx, x - 40, y - 40, 80, 80, 14); ctx.fillStyle = q > 0 ? (i < 5 ? '#fff' : C.gold) : 'rgba(255,255,255,.4)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, String(i + 1), x, y + 2, { s: 38, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    const sp = ap(t, tS - .3, .4); if (sp > 0) { ctx.save(); pop(ctx, sp, 250, 1330); ctx.translate(250, 1330); ctx.rotate(-.07); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 20; ctx.fillStyle = '#fff'; rr(ctx, -190, -110, 380, 220, 14); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'HOLERITE', 0, -64, { s: 36, w: 800, c: OUT, shadow: false }); text(ctx, 'salário integral', 0, -14, { s: 30, w: 600, c: '#444', shadow: false });
      const st = ap(t, tS + .1, .25); if (st > 0) { ctx.save(); ctx.globalAlpha = st; ctx.translate(0, 52); ctx.scale(mix(1.6, 1, eo(st)), mix(1.6, 1, eo(st))); ctx.rotate(-.16); ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 6; rr(ctx, -150, -32, 300, 64, 10); ctx.stroke(); text(ctx, 'SEM DESCONTO', 0, 2, { s: 34, w: 800, c: '#16a34a', shadow: false }); ctx.restore(); } ctx.restore(); }
  } },
  { id: 'estab', at: S('estab') - .3, tr: 'fade', grade: 'rgba(30,60,120,.06)', draw(ctx, t) { const tI = ws('estab', 'inicio'), tM = ws('estab', 'mes'), tVo = ws('estab', 'volta'), tEl = ws('estab', 'ele'), tD = ws('estab', 'demitido'), tJ = ws('estab', 'justa');
    const hit = ap(t, tD, .12), push = eo(lin(t, tD, tD + .6));
    ctx.save(); camera(ctx, t, [[S('estab') - .3, 1.0, 540, 1000], [tEl, 1.0, 540, 1000], [tD, 1.12, 600, 1150], [SE('estab'), 1.04, 560, 1080]], hit > 0 ? 9 * Math.exp(-(t - tD) * 5) : 0);
    wall(ctx, '#dfe5ee', '#c9d2de', 1500, '#7d8898', '#5f6a7a'); windowFrame(ctx, 640, 420, 360, 440, ['#9fd3ff', '#d9efff'], t, { city: '#8aa2c0', frame: '#eef2f6' });
    ctx.fillStyle = '#6a4a2e'; rr(ctx, 60, 1250, 480, 36, 8); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillRect(90, 1286, 24, 214); ctx.fillRect(490, 1286, 24, 214); ctx.fillStyle = '#20242c'; rr(ctx, 200, 1090, 220, 150, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#60a5fa'; ctx.fillRect(214, 1104, 192, 110);
    const inn = eo(lin(t, S('estab') - .3, tVo + .2)); fig(ctx, 'lucas', mix(-200, 330, inn), 1700, .9, { t, walk: inn < 1 ? t * 9 : null, face: { mouth: t > tD ? 'grin' : t > tEl ? 'flat' : 'smile', worry: t > tEl && t < tD ? .7 : 0, look: t > tEl ? [1, 0] : [0, 0] }, seed: 3 });
    const bIn = eo(lin(t, tVo, tEl + .5)); const bx = mix(1300, 820, bIn) + push * 110;
    fig(ctx, 'boss', bx, 1700, .95, { t, flip: true, walk: bIn < 1 ? t * 8 : null, lean: -push * .16 * (1 - lin(t, tD + .7, tD + 1.4)), face: { angry: t < tD ? 1 : 0, wide: t > tD, mouth: t > tD ? 'o' : 'frown', look: [-1, 0], brow: t > tD ? 1 : 0 }, side: 1, seed: 8, pose: { L: [.13, .1], R: [t < tD ? .95 : 1.6, t < tD ? -.55 : .3] },
      item: (c, hx, hy) => { if (t > tD) return; c.save(); c.translate(hx + 30, hy - 40); c.rotate(-.12); c.fillStyle = '#fff'; rr(c, -70, -90, 140, 170, 6); c.fill(); c.lineWidth = 5; c.strokeStyle = OUT; c.stroke(); c.restore(); } });
    // carta voando após o impacto
    if (t > tD) { const q = lin(t, tD, tD + 1.2); ctx.save(); ctx.translate(mix(720, 1150, q), mix(1180, 700, eo(q)) + q * q * 300); ctx.rotate(q * 9); ctx.globalAlpha = 1 - q; ctx.fillStyle = '#fff'; rr(ctx, -70, -90, 140, 170, 6); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); text(ctx, 'DEMISSÃO', 0, -40, { s: 22, w: 800, c: C.red, shadow: false }); ctx.restore(); }
    // escudo dourado
    if (t > tD - .05) { const q = ap(t, tD - .05, .45); ctx.save(); ctx.globalAlpha = q * (.55 + .1 * Math.sin(t * 6)); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(330, 1280, 60, 330, 1280, 470 * eob(q)); g.addColorStop(0, 'rgba(255,200,90,0)'); g.addColorStop(.8, 'rgba(255,200,90,.25)'); g.addColorStop(1, 'rgba(255,220,130,.75)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(330, 1280, 470 * eob(q), 0, 7); ctx.fill(); ctx.restore();
      const rq = lin(t, tD, tD + .7); if (rq < 1) { ctx.save(); ctx.globalAlpha = 1 - rq; ctx.strokeStyle = C.gold2; ctx.lineWidth = 14 * (1 - rq); ctx.beginPath(); ctx.arc(330, 1280, 470 + rq * 400, 0, 7); ctx.stroke(); ctx.restore(); } }
    ctx.restore();
    // linha do tempo
    const bx0 = 100, bw = 880, by = 330; const f1 = eo(lin(t, tI - .1, tM - .2)), f2 = eo(lin(t, tM - .2, tVo + .3)); ctx.save(); ctx.globalAlpha = ap(t, tI - .3, .4); rr(ctx, bx0, by, bw, 76, 38); ctx.fillStyle = 'rgba(10,22,40,.55)'; ctx.fill(); rr(ctx, bx0, by, bw * .55 * f1, 76, 38); ctx.fillStyle = C.blue; ctx.fill(); if (f2 > 0) { rr(ctx, bx0 + bw * .55, by, bw * .45 * f2, 76, 38); ctx.fillStyle = C.gold; ctx.fill(); }
    text(ctx, 'LICENÇA', bx0 + bw * .275, by + 40, { s: 34, w: 800, c: '#fff', shadow: false }); if (f2 > .4) text(ctx, '+ 1 MÊS', bx0 + bw * .775, by + 40, { s: 34, w: 800, c: OUT, shadow: false }); text(ctx, 'ESTABILIDADE', W / 2, by - 50, { s: 40, w: 800, c: OUT, shadow: false, ls: 6 }); ctx.restore();
    const pj = ap(t, tJ - .2, .4); if (pj > 0) { ctx.save(); pop(ctx, pj, 540, 520); rr(ctx, 110, 470, 860, 100, 50); ctx.fillStyle = C.red; ctx.fill(); text(ctx, 'DEMISSÃO SEM JUSTA CAUSA: PROIBIDA', 540, 522, { s: 38, w: 800, c: '#fff', shadow: false, max: 800 }); ctx.restore(); }
  } },
  { id: 'inss', at: S('inss') - .3, tr: 'fade', grade: 'rgba(255,120,60,.06)', draw(ctx, t) { const tP = ws('inss', 'paga'), tR = ws('inss', 'reembolsada'), tI = ws('inss', 'inss');
    ctx.save(); camera(ctx, t, [[S('inss') - .3, 1.08, 540, 1100], [SE('inss') + .4, 1.0, 540, 1050]]);
    let g = ctx.createLinearGradient(0, 0, 0, 1560); g.addColorStop(0, '#2a2f6a'); g.addColorStop(.6, '#d9677a'); g.addColorStop(1, '#ffb27a'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, 1800); glow(ctx, 540, 1480, 600, 'rgba(255,200,120,A)', .5);
    ctx.fillStyle = 'rgba(40,30,70,.5)'; for (let i = 0; i < 12; i++) { const bh = 200 + hash(i) * 300; ctx.fillRect(i * 95 - 20, 1560 - bh, 80, bh); }
    ctx.fillStyle = '#3b3a4a'; ctx.fillRect(-200, 1560, W + 400, 600);
    building(ctx, 230, 1560, 310, 800, '#4a5f86', 'EMPRESA', t); building(ctx, 850, 1560, 330, 430, '#eae3d2', 'INSS', t, { columns: true });
    fig(ctx, 'lucas', 540, 1760, .55, { t, hold: 'baby', pose: 'cradle', face: { mouth: 'smile', look: [0, .4] }, seed: 2 });
    for (let i = 0; i < 6; i++) { const q = lin(t, tP + i * .13, tP + i * .13 + .8); if (q > 0 && q < 1) coin(ctx, mix(330, 540, q), mix(1100, 1330, q) - Math.sin(q * Math.PI) * 240, 32, t * 8 + i); }
    for (let i = 0; i < 7; i++) { const q = lin(t, tR + i * .13, tR + i * .13 + 1); if (q > 0 && q < 1) coin(ctx, mix(850, 330, q), mix(1080, 950, q) - Math.sin(q * Math.PI) * 330, 32, t * 8 + i); }
    ctx.restore();
    title(ctx, 'QUEM PAGA?', W / 2, 330, 80, '#fff', ap(t, S('inss') - .2, .5));
    const a = ap(t, tP - .1, .4); if (a > 0) { ctx.save(); pop(ctx, a, 290, 520); rr(ctx, 60, 470, 460, 100, 24); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); text(ctx, '1. A empresa paga', 290, 522, { s: 38, w: 800, c: OUT, shadow: false }); ctx.restore(); }
    const b = ap(t, tR - .1, .4); if (b > 0) { ctx.save(); pop(ctx, b, 790, 640); rr(ctx, 560, 590, 470, 100, 24); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill(); text(ctx, '2. O INSS reembolsa', 795, 642, { s: 36, w: 800, c: '#15803d', shadow: false, max: 440 }); ctx.restore(); }
  } },
  { id: 'adocao', at: S('adocao') - .3, tr: 'fade', grade: 'rgba(80,160,90,.04)', draw(ctx, t) { const t0 = ws('adocao', 'vale'), tA = ws('adocao', 'adocao', 1), tG = ws('adocao', 'guarda'), op = eo(lin(t, t0 - .2, t0 + .5)), run = eo(lin(t, tA - .3, tA + .7)), hug = t > tA + .7;
    ctx.save(); camera(ctx, t, [[S('adocao') - .3, 1.0, 540, 1000], [SE('adocao') + .3, 1.08, 600, 1150]]);
    wall(ctx, '#e8efe2', '#d5e0cc', 1500, '#a7b88f', '#8a9c72');
    ctx.fillStyle = '#5a3a1e'; rr(ctx, 90, 850, 320, 650, 10); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke(); ctx.save(); ctx.globalAlpha = op; ctx.fillStyle = '#fff1c8'; ctx.fillRect(98, 858, 304, 642); ctx.globalAlpha = op * .3; ctx.beginPath(); ctx.moveTo(98, 1500); ctx.lineTo(402, 1500); ctx.lineTo(700, 1920); ctx.lineTo(-100, 1920); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = '#8a5a30'; ctx.fillRect(90, 850, 320 * (1 - op * .85), 650); ctx.strokeRect(90, 850, 320 * (1 - op * .85), 650);
    const kx = mix(250, 700, run);
    fig(ctx, 'bia', 920, 1700, .82, { t, pose: hug ? 'hug' : 'idle', face: { mouth: hug ? 'grin' : 'smile', look: [-1, .3] }, seed: 5 });
    fig(ctx, 'rafa', 740, 1700, .88, { t, pose: hug ? 'hug' : t > t0 ? 'open' : 'idle', face: { mouth: 'grin', look: [-1, .3], brow: .4 }, seed: 3, bounce: hug ? -Math.abs(Math.sin(t * 6)) * 8 : 0 });
    if (op > .3) fig(ctx, 'kid', kx, 1720, 1.0, { t, walk: run < 1 ? t * 11 : null, pose: hug ? 'cheer' : 'idle', face: { mouth: 'grin', look: [1, 0] }, seed: 7, bounce: hug ? -Math.abs(Math.sin(t * 6)) * 14 : 0 });
    if (hug) hearts(ctx, 760, 1000, t, 6); dust(ctx, t, 'rgba(255,240,200,A)', 18);
    ctx.restore();
    title(ctx, 'VALE TAMBÉM PARA', W / 2, 330, 64, OUT, ap(t, t0 - .2, .5), { blur: 0 });
    [['Adoção', tA], ['Guarda para adoção', tG]].forEach(([s, at], i) => { const q = ap(t, at - .15, .35); if (q <= 0) return; ctx.save(); pop(ctx, q, W / 2, 470 + i * 120); rr(ctx, 190, 420 + i * 120, 700, 100, 50); ctx.fillStyle = '#16a34a'; ctx.fill(); text(ctx, '✓  ' + s, W / 2, 472 + i * 120, { s: 44, w: 800, c: '#fff', shadow: false }); ctx.restore(); });
  } },
  { id: 'futuro', at: S('futuro') - .3, tr: 'fade', grade: 'rgba(255,140,60,.06)', draw(ctx, t) { const lt = t - (S('futuro') - .3), tY = ws('futuro', '2028'), t15 = ws('futuro', '15');
    ctx.save(); camera(ctx, t, [[S('futuro') - .3, 1.0, 540, 1000], [S('final'), 1.05, 540, 1000]]);
    let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffcf9a'); g.addColorStop(1, '#ffefdc'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200); glow(ctx, 860, 1250, 400, 'rgba(255,180,100,A)', .6);
    for (let i = 0; i < 6; i++) { const x = ((i * 260 - lt * 140) % 1560 + 1560) % 1560 - 240; ctx.fillStyle = '#6f9e52'; ctx.beginPath(); ctx.arc(x, 1360, 115, 0, 7); ctx.fill(); ctx.fillStyle = '#5b3c22'; ctx.fillRect(x - 14, 1380, 28, 180); }
    ctx.fillStyle = '#c9b49a'; ctx.fillRect(-100, 1560, W + 200, 600); ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 10; i++) ctx.fillRect(((i * 160 - lt * 140) % 1600 + 1600) % 1600 - 200, 1600, 80, 8);
    const px = 430; ctx.save(); ctx.translate(px + 250, 1590 + Math.sin(lt * 9) * 3); ctx.fillStyle = '#3b6fb5'; ctx.beginPath(); ctx.arc(0, -40, 120, Math.PI, 0); ctx.lineTo(120, -10); ctx.lineTo(-120, -10); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-120, -50); ctx.lineTo(-200, -190); ctx.stroke();
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 75, 30); ctx.rotate(lt * 6); ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.fillStyle = '#333'; ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#aaa'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke(); ctx.restore(); } ctx.restore();
    fig(ctx, 'lucas', px, 1700, .82, { t, walk: lt * 8, pose: 'stroller', face: { mouth: 'grin', look: [1, .2] }, seed: 6 });
    ctx.restore();
    calendar(ctx, W / 2, 480, .95, lin(t, tY - .2, tY + .25) < .5 ? 'JANEIRO 2027' : 'JANEIRO 2028', '1', ap(t, S('futuro') - .3, .45), { flip: lin(t, tY - .2, tY + .25) || 1 });
    const q = ap(t, t15 - .2, .45); if (q > 0) { ctx.save(); pop(ctx, q, 540, 860); text(ctx, '15 DIAS', 540, 860, { s: 140, w: 800, c: '#15803d', glow: 'rgba(255,255,255,.9)', blur: 26 }); ctx.restore(); }
    title(ctx, 'E VAI AUMENTAR', W / 2, 230 + 30, 48, OUT, ap(t, S('futuro') - .2, .5), { blur: 0 });
  } },
  { id: 'final', at: S('final') - .4, tr: 'fade', grade: 'rgba(255,140,60,.08)', draw(ctx, t) { const tM = ws('final', 'mande');
    ctx.save(); camera(ctx, t, [[S('final') - .4, 1.0, 540, 1000], [TOTAL, 1.18, 560, 1080]]);
    wall(ctx, '#3a2a2a', '#2a1c1e', 1560, '#20161a', '#120c0e');
    windowFrame(ctx, 140, 280, 800, 1000, ['#ffcf8a', '#ff9a5a', '#e0605a'], t, { sun: true, city: 'rgba(80,40,50,.75)', frame: '#2a1c1e' }); rays(ctx, 540, 1100, t, 'rgba(255,190,110,A)', .16, 11, 1700);
    fig(ctx, 'lucas', 560, 1760, 1.08, { t, hold: 'baby', awake: t > S('final') + 1.2, pose: 'cradle', tilt: .14, face: { mouth: 'smile', lid: .25, look: [-.3, 1], brow: .2 }, seed: 9, side: -1 });
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(120,70,70,.45)'; ctx.fillRect(-200, 1100, W + 400, 1000); ctx.restore(); dust(ctx, t);
    ctx.restore();
    title(ctx, 'O LUCAS VAI ESTAR LÁ.', W / 2, 330, 62, '#fff', ap(t, S('final') + .1, .6) * (1 - ap(t, tM - .5, .4)), { glow: 'rgba(255,150,80,.9)', blur: 26 });
    const m = ap(t, tM - .2, .5); if (m > 0) { title(ctx, 'MANDE PARA QUEM', W / 2, 300, 58, '#fff', m, { glow: 'rgba(255,150,80,.9)', blur: 26 }); title(ctx, 'VAI SER PAI', W / 2, 390, 96, C.gold2, ap(t, tM + .2, .5), { glow: 'rgba(255,150,80,.9)', blur: 26 }); }
  } },
  { id: 'siga', at: S('siga') - .35, tr: 'fade', grade: 'rgba(255,170,80,.05)', draw(ctx, t) { const tH = ws('siga', '@marceloabade.adv'), tap = tH + 1.0, tC = ws('siga', 'conhecer');
    ctx.save(); camera(ctx, t, [[S('siga') - .35, 1.06, 540, 960], [TOTAL, 1.0, 540, 960]]);
    let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2138'); g.addColorStop(1, '#05090f'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
    glow(ctx, 540, 640, 620, 'rgba(227,181,91,A)', .28); rays(ctx, 540, 0, t, 'rgba(255,210,140,A)', .05, 9, 1500); dust(ctx, t, 'rgba(245,212,143,A)', 36);
    fig(ctx, 'lucas', 540, 1660, .78, { t, hold: 'baby', awake: true, pose: 'cradle', tilt: Math.sin(t * 1.5) * .05, face: { mouth: 'grin', look: [0, .2] }, seed: 9 }); hearts(ctx, 540, 1080, t, 5, .6);
    ctx.restore();
    const p = ap(t, S('siga') - .2, .55); if (p > 0) { ctx.save(); pop(ctx, p, 540, 640);
      ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40; rr(ctx, 110, 360, 860, 640, 44); ctx.fillStyle = 'rgba(14,26,44,.94)'; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(227,181,91,.6)'; ctx.stroke();
      const ag = ctx.createLinearGradient(430, 400, 650, 620); ag.addColorStop(0, '#f5d48f'); ag.addColorStop(1, '#b8862f'); ctx.beginPath(); ctx.arc(540, 510, 112, 0, 7); ctx.fillStyle = ag; ctx.fill(); ctx.beginPath(); ctx.arc(540, 510, 98, 0, 7); ctx.fillStyle = '#0e2138'; ctx.fill();
      ctx.strokeStyle = C.gold2; ctx.fillStyle = C.gold2; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, 455); ctx.lineTo(540, 570); ctx.moveTo(480, 475); ctx.lineTo(600, 475); ctx.moveTo(505, 575); ctx.lineTo(575, 575); ctx.stroke();
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + k * 60, 478); ctx.lineTo(540 + k * 82, 528); ctx.lineTo(540 + k * 38, 528); ctx.closePath(); ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.arc(540 + k * 60, 528, 22, 0, Math.PI); ctx.fill(); }
      text(ctx, '@marceloabade.adv', 540, 685, { s: 58, w: 800, c: '#fff', max: 800 }); text(ctx, 'Direito do Trabalho · Direito Civil', 540, 748, { s: 32, w: 600, c: C.mute });
      const on = t > tap; const bp = on ? eob(lin(t, tap, tap + .3)) : 1 - .06 * ap(t, tap - .25, .2); ctx.save(); ctx.translate(540, 872); ctx.scale(bp, bp); rr(ctx, -200, -48, 400, 96, 24); ctx.fillStyle = on ? '#2a3445' : '#3b82f6'; ctx.fill(); text(ctx, on ? 'Seguindo ✓' : 'Seguir', 0, 2, { s: 42, w: 800, c: '#fff', shadow: false }); ctx.restore();
      if (t > tap - .6 && t < tap + .9) { const hq = lin(t, tap - .6, tap); ctx.save(); ctx.globalAlpha = 1 - lin(t, tap + .5, tap + .9); const hx = mix(760, 590, eo(hq)), hy = mix(1060, 900, eo(hq)); if (t > tap) { const rq = lin(t, tap, tap + .5); ctx.strokeStyle = `rgba(255,255,255,${1 - rq})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(590, 890, 20 + rq * 80, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.arc(hx, hy, 34, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
      ctx.restore(); }
    title(ctx, 'CONHEÇA SEUS DIREITOS', W / 2, 270, 54, C.gold2, ap(t, tC - .2, .5), { glow: 'rgba(227,181,91,.7)', blur: 20 });
    const f = ap(t, VEND + .2, .6); if (f > 0) { ctx.save(); ctx.globalAlpha = eo(f); rr(ctx, 110, 1560, 860, 120, 22); ctx.fillStyle = 'rgba(10,16,30,.85)'; ctx.fill(); text(ctx, 'Conteúdo informativo. Dramatização.', W / 2, 1600, { s: 30, w: 600, max: 800 }); text(ctx, 'Base: Lei 15.371/2026 · vigência 1º/1/2027', W / 2, 1645, { s: 28, w: 500, c: C.mute, max: 800 }); ctx.restore(); }
  } },
];
const sceneAt = t => { let k = 0; SC.forEach((s, i) => { if (t >= s.at) k = i; }); return k; };

// ── legendas por fala (narrador, esposa, áudio do chefe)
const GROUPS = []; { let g = []; WORDS.forEach((x, i) => { g.push(x); const nx = WORDS[i + 1]; if (/[.,:?!]$/.test(x.text) || g.length >= 4 || !nx || nx.seg !== x.seg) { GROUPS.push(g); g = []; } }); }
const STY = { narr: { on: C.gold2, off: '#fff', lab: null }, esposa: { on: '#ffc2d0', off: '#ff8fa8', lab: 'ANA' }, chefe: { on: '#ff8a80', off: '#ff5a52', lab: '🔊 ÁUDIO DO CHEFE' } };
function captions(ctx, t) { let g = null; for (let i = 0; i < GROUPS.length; i++) { const a = GROUPS[i][0].a - .08, nx = GROUPS[i + 1], b = nx && nx[0].a - GROUPS[i].at(-1).b < .6 ? nx[0].a - .08 : GROUPS[i].at(-1).b + .35; if (t >= a && t < b) { g = GROUPS[i]; break; } } if (!g) return;
  const st = STY[g[0].who]; const p = ap(t, g[0].a - .08, .18); const Y = 1690; ctx.save(); ctx.font = F(800, 64); const sp = 18; const wds = g.map(x => ctx.measureText(x.text.toUpperCase()).width); const tw = wds.reduce((a, b) => a + b, 0) + sp * (wds.length - 1); const sc = Math.min(1, 940 / tw);
  if (st.lab) text(ctx, st.lab, W / 2, Y - 76, { s: 30, w: 800, c: st.off, ls: 4 });
  ctx.translate(W / 2, Y); ctx.scale(sc * mix(.88, 1, eob(p)), sc * mix(.88, 1, eob(p))); let x = -tw / 2; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  g.forEach((x2, k) => { const on = t >= x2.a - .04 && t < x2.b + .06; const s = x2.text.toUpperCase(); ctx.lineWidth = 15; ctx.strokeStyle = '#05080f'; ctx.strokeText(s, x, 0); ctx.fillStyle = on ? st.on : st.off; ctx.fillText(s, x, 0); x += wds[k] + sp; }); ctx.restore(); }
function mark(ctx, t) { const a = .62 * ap(t, .6, .8) * (1 - ap(t, S('siga') - .35, .4)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = F(800, 30); const s = '@marceloabade.adv', tw = ctx.measureText(s).width, x = W - 40 - tw, y = 252;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; rr(ctx, x - 52, y - 19, 38, 38, 11); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 33, y, 9, 0, 7); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 23, y - 10, 2.6, 0, 7); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 1); ctx.restore(); }
function hud(ctx, t) { mark(ctx, t); const a = ap(t, Tvir + .6, .6); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(0, 0, W, 8); ctx.fillStyle = C.gold; ctx.fillRect(0, 0, W * cl(t / TOTAL), 8);
  if (a > 0) { ctx.globalAlpha = a; rr(ctx, W / 2 - 230, 120, 460, 64, 32); ctx.fillStyle = 'rgba(8,14,26,.75)'; ctx.fill(); text(ctx, 'DIREITO DO TRABALHO', W / 2, 153, { s: 28, w: 800, c: C.gold, ls: 6, shadow: false }); } ctx.restore(); }
// pós-produção: correção de cor, vinheta, barras de cinema, granulação
const GR = [...Array(4)].map((_, k) => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return c; });
function post(ctx, t, sc) { if (sc.grade) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = sc.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const vg = ctx.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .5, H * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${t < Tvir ? .7 : .45})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .07; const p = ctx.createPattern(GR[Math.floor(t * 24) % 4], 'repeat'); ctx.translate(hash(Math.floor(t * 24)) * 256, hash(Math.floor(t * 24) + 7) * 256); ctx.fillStyle = p; ctx.fillRect(-256, -256, W + 512, H + 512); ctx.restore();
  const bar = 150 * (1 - eio(lin(t, Tvir + .1, Tvir + 1.1))); if (bar > .5) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar); if (t < Tvir) text(ctx, 'DRAMATIZAÇÃO', W - 60, bar / 2 + 6, { s: 24, w: 700, c: 'rgba(255,255,255,.45)', a: 'right', ls: 5, shadow: false }); } }

const A = document.createElement('canvas'); A.width = W; A.height = H; const a = A.getContext('2d'); const TR = .4;
function scene(ctx, i, t) { ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); SC[i].draw(ctx, t); ctx.restore(); }
function draw(t) { const i = sceneAt(t), sc = SC[i], lt = t - sc.at; X.clearRect(0, 0, W, H);
  if (i > 0 && sc.tr === 'fade' && lt < TR) { scene(X, i - 1, t); a.clearRect(0, 0, W, H); scene(a, i, t); X.save(); X.globalAlpha = eio(lt / TR); X.drawImage(A, 0, 0); X.restore(); } else scene(X, i, t);
  post(X, t, sc); if (sc.tr === 'flash' && lt < .9) { X.fillStyle = `rgba(255,248,235,${1 - eo(lt / .9)})`; X.fillRect(0, 0, W, H); }
  hud(X, t); captions(X, t); const k = Math.max(1 - lin(t, 0, .25), lin(t, TOTAL - .8, TOTAL)); if (k > 0) { X.fillStyle = `rgba(0,0,0,${k})`; X.fillRect(0, 0, W, H); } }
window.grab = (t, q = .9) => { draw(t); return cv.toDataURL('image/jpeg', q); };
window.CUTS = SC.map(s => [s.id, +s.at.toFixed(2)]);
window.CUES = { total: TOTAL, cuts: SC.map(s => ({ id: s.id, at: s.at, tr: s.tr })), lightning: LIGHT, ping: ws('caminho', 'audio') - .2, chefe: [S('chefe'), SE('chefe')], voltar: ws('chefe', 'voltar'), dilema: [Tdil, Tvir], virada: Tvir,
  hit: ws('estab', 'demitido'), stamp: ws('dias', 'salario') + .1, coins: [ws('inss', 'paga'), ws('inss', 'reembolsada')], door: ws('adocao', 'vale') - .2, flip: ws('futuro', '2028'), ticks: [ws('dias', '5'), ws('dias', '10')], car: [Tcar, Tphone], final: S('final') - .4, tap: ws('siga', '@marceloabade.adv') + 1.0 };
await Promise.all(['500', '600', '700', '800'].map(x => document.fonts.load(`${x} 40px Inter`, 'ÁÉÍÓÚÃÕÇáéíóúãõç✓')));
window.ready = true;

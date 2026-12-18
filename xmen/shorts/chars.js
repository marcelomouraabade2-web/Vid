// Personagens 2D (estilo cartum, contorno grosso, sombra em blocos) — rig simples com braços/pernas articulados.
// Espaço do personagem: pés em y=0, cabeça em y≈-610. Desenhe com ctx já transladado/escalado.
export const INK = '#111';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export function shade(hex, f) { // f<0 escurece, f>0 clareia
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = f < 0 ? 0 : 255, k = Math.abs(f); r = Math.round(r + (m - r) * k); g = Math.round(g + (m - g) * k); b = Math.round(b + (m - b) * k);
  return `rgb(${r},${g},${b})`;
}
function cel(ctx, col, x0, x1) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, shade(col, .18)); g.addColorStop(.58, col); g.addColorStop(.59, shade(col, -.28)); g.addColorStop(1, shade(col, -.32)); return g; }
function blob(ctx, fill, lw = 7) { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); }
function limb(ctx, pts, w, col) { // membro: traço grosso com contorno
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p);
  ctx.lineWidth = w + 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  ctx.save(); ctx.translate(w * .16, 0); ctx.lineWidth = w * .32; ctx.strokeStyle = shade(col, -.25); ctx.globalAlpha = .55; ctx.stroke(); ctx.restore();
}
function ell(ctx, x, y, rx, ry, fill, lw = 7, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 7); blob(ctx, fill, lw); }
function emblem4(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); blob(ctx, '#f5f7fb', 6); ctx.fillStyle = INK; ctx.font = `${r * 1.6}px Anton, Impact, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('4', 0, r * .08); ctx.restore(); }
export { emblem4 };
function flames(ctx, t, a, w, cy, h, sc) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const r1 = Math.sin(i * 12.9898) * 43758.5453, r = r1 - Math.floor(r1); const ph = (t * (1.6 + r) + r * 7) % 1; const x = (r - .5) * w * 2.2 + Math.sin(t * 6 + i) * 14, y = cy + h * .5 - ph * h * 1.3; const rr = (60 + r * 70) * (1 - ph * .7) * sc; const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, `rgba(255,240,170,${.7 * a})`); g.addColorStop(.4, `rgba(255,140,20,${.55 * a})`); g.addColorStop(1, 'rgba(255,40,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill(); } ctx.restore(); }
const blink = (t, seed) => ((t * .31 + seed * .37) % 1) < .035;

// ───────── cabeças (origem = centro da cabeça)
function eyes(ctx, t, o, { y = -6, dx = 28, col = '#fff', pupil = INK, w = 15, h = 19, angry = 0, look = 0 } = {}) {
  const b = blink(t, o.seed || 0);
  for (const s of [-1, 1]) {
    const x = s * dx;
    if (b) { ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + 6, x + w, y); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
    else { ell(ctx, x, y, w, h, col, 5); if (pupil) { ctx.fillStyle = pupil; ctx.beginPath(); ctx.arc(x + look * 5 + s * 1, y + 4, w * .58, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + look * 5 - 3, y - 1, 3.5, 0, 7); ctx.fill(); }
      if (o.lid !== 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, 7); ctx.clip(); ctx.fillStyle = o.lidCol || o.skin || '#e8b48c'; ctx.beginPath(); ctx.moveTo(x - w - 2, y - h * (.25 + angry * .1) + (s > 0 ? angry * 6 : -angry * 2)); ctx.lineTo(x + w + 2, y - h * (.25 + angry * .1) + (s > 0 ? -angry * 2 : angry * 6)); ctx.lineTo(x + w + 2, y - h - 4); ctx.lineTo(x - w - 2, y - h - 4); ctx.fill(); ctx.restore();
        ctx.beginPath(); ctx.moveTo(x - w - 2, y - h * (.25 + angry * .1) + (s > 0 ? angry * 6 : -angry * 2)); ctx.lineTo(x + w + 2, y - h * (.25 + angry * .1) + (s > 0 ? -angry * 2 : angry * 6)); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } }
    // sobrancelha
    ctx.beginPath(); ctx.moveTo(x - s * 22, y - h - 10 + angry * 2); ctx.lineTo(x + s * 18, y - h - 10 - angry * 10 + (angry ? 12 : 0)); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = o.brow || INK; ctx.stroke();
  }
}
function mouth(ctx, type = 'flat', y = 38, w = 22) {
  ctx.beginPath(); ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = INK;
  if (type === 'smile') { ctx.moveTo(-w, y - 4); ctx.quadraticCurveTo(0, y + 14, w, y - 4); ctx.stroke(); }
  else if (type === 'smirk') { ctx.moveTo(-w * .8, y + 2); ctx.quadraticCurveTo(w * .2, y + 8, w, y - 8); ctx.stroke(); }
  else if (type === 'frown') { ctx.moveTo(-w, y + 6); ctx.quadraticCurveTo(0, y - 6, w, y + 6); ctx.stroke(); }
  else if (type === 'shout') { ctx.ellipse(0, y + 4, w * .8, 18, 0, 0, 7); ctx.fillStyle = '#3a0b0b'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-w * .6, y - 10, w * 1.2, 7); }
  else if (type === 'grin') { ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.stroke(); ctx.beginPath(); ctx.rect(-w, y - 9, w * 2, 18); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * w / 3, y - 9); ctx.lineTo(i * w / 3, y + 9); ctx.lineWidth = 3; ctx.stroke(); } }
  else { ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.stroke(); }
}
function face(ctx, skin) { ctx.beginPath(); ctx.ellipse(0, 0, 70, 82, 0, 0, 7); blob(ctx, cel(ctx, skin, -70, 70)); }
function ears(ctx, skin, pointed) {
  for (const s of [-1, 1]) { ctx.beginPath(); if (pointed) { ctx.moveTo(s * 62, -10); ctx.lineTo(s * 112, -42); ctx.lineTo(s * 66, 22); } else ctx.ellipse(s * 70, 4, 14, 22, 0, 0, 7); blob(ctx, skin, 6); }
}
const HEADS = {
  loki(ctx, t, o) {
    // cabelo preto longo atrás
    ctx.beginPath(); ctx.moveTo(-80, 80); ctx.quadraticCurveTo(-96, -40, -40, -90); ctx.lineTo(40, -90); ctx.quadraticCurveTo(96, -40, 80, 80); ctx.quadraticCurveTo(60, 60, 50, 30); ctx.lineTo(-50, 30); ctx.quadraticCurveTo(-60, 60, -80, 80); ctx.closePath(); blob(ctx, '#111');
    face(ctx, o.skin);
    eyes(ctx, t, o, { angry: o.angry ?? .4, look: o.look || 0, pupil: '#2f7a3a' }); mouth(ctx, o.mouth || 'smirk', 42, 20);
    // capacete dourado com chifres
    ctx.beginPath(); ctx.moveTo(-74, -20); ctx.quadraticCurveTo(-74, -96, 0, -98); ctx.quadraticCurveTo(74, -96, 74, -20); ctx.lineTo(56, -26); ctx.quadraticCurveTo(0, -60, -56, -26); ctx.closePath(); blob(ctx, cel(ctx, '#d4a017', -74, 74));
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 30, -90); ctx.bezierCurveTo(s * 50, -180, s * 110, -230, s * 150, -250); ctx.bezierCurveTo(s * 100, -200, s * 70, -150, s * 64, -70); ctx.closePath(); blob(ctx, cel(ctx, '#e0b02a', -150, 150), 6); }
  },
  spidey(ctx, t, o) {
    ctx.beginPath(); ctx.ellipse(0, -4, 72, 86, 0, 0, 7); blob(ctx, cel(ctx, o.mask || '#d0202a', -72, 72));
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, -4, 72, 86, 0, 0, 7); ctx.clip(); ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(Math.cos(a) * 140, 6 + Math.sin(a) * 140); ctx.stroke(); }
    for (let r = 26; r < 140; r += 26) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283; const rr = r * (i % 1 ? 1 : .92); i ? ctx.lineTo(Math.cos(a) * rr, 6 + Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, 6 + Math.sin(a) * rr); } ctx.stroke(); } ctx.restore();
    const b = blink(t, o.seed || 0);
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 34, -12); ctx.scale(s, 1); ctx.beginPath(); if (b) { ctx.moveTo(-20, 0); ctx.lineTo(24, -4); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } else { ctx.moveTo(-22, 14); ctx.quadraticCurveTo(-24, -20, 10, -30); ctx.quadraticCurveTo(30, -26, 30, 0); ctx.quadraticCurveTo(14, 26, -22, 14); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore(); }
  },
  strange(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-72, -10); ctx.quadraticCurveTo(-76, -104, 0, -102); ctx.quadraticCurveTo(76, -104, 72, -10); ctx.quadraticCurveTo(50, -70, 0, -66); ctx.quadraticCurveTo(-50, -70, -72, -10); blob(ctx, '#2a1d16', 5);
    ctx.fillStyle = '#e8e8e8'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 72, -10); ctx.quadraticCurveTo(s * 76, -46, s * 64, -60); ctx.lineTo(s * 58, -16); ctx.closePath(); ctx.fill(); }
    // cavanhaque
    ctx.fillStyle = '#2a1d16'; ctx.beginPath(); ctx.moveTo(-22, 50); ctx.quadraticCurveTo(0, 96, 22, 50); ctx.quadraticCurveTo(0, 62, -22, 50); ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, 30); ctx.quadraticCurveTo(0, 20, 30, 30); ctx.quadraticCurveTo(0, 26, -30, 30); ctx.lineWidth = 6; ctx.strokeStyle = '#2a1d16'; ctx.stroke();
    eyes(ctx, t, o, { angry: o.angry ?? .3, look: o.look || 0, brow: '#2a1d16' }); mouth(ctx, o.mouth || 'flat', 42, 16);
  },
  reed(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    // cabelo castanho penteado com têmporas grisalhas
    ctx.beginPath(); ctx.moveTo(-72, -14); ctx.quadraticCurveTo(-78, -100, 0, -100); ctx.quadraticCurveTo(74, -102, 72, -14); ctx.quadraticCurveTo(54, -66, 10, -64); ctx.quadraticCurveTo(-20, -82, -48, -60); ctx.quadraticCurveTo(-64, -46, -72, -14); blob(ctx, '#4a3324', 5);
    ctx.fillStyle = '#d9d9d9'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 72, -14); ctx.quadraticCurveTo(s * 74, -44, s * 66, -52); ctx.lineTo(s * 60, -18); ctx.closePath(); ctx.fill(); }
    // barba curta
    ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = '#4a3324'; ctx.beginPath(); ctx.moveTo(-58, 18); ctx.quadraticCurveTo(-50, 74, 0, 82); ctx.quadraticCurveTo(50, 74, 58, 18); ctx.quadraticCurveTo(30, 52, 0, 54); ctx.quadraticCurveTo(-30, 52, -58, 18); ctx.fill(); ctx.restore();
    eyes(ctx, t, o, { angry: o.angry || 0, look: o.look || 0, brow: '#4a3324' }); mouth(ctx, o.mouth || 'smile', 42, 20);
  },
  sue(ctx, t, o) {
    // cabelo loiro (atrás)
    ctx.beginPath(); ctx.moveTo(-84, 70); ctx.quadraticCurveTo(-104, -60, -30, -100); ctx.quadraticCurveTo(0, -110, 30, -100); ctx.quadraticCurveTo(104, -60, 84, 70); ctx.quadraticCurveTo(60, 96, 40, 60); ctx.lineTo(-40, 60); ctx.quadraticCurveTo(-60, 96, -84, 70); ctx.closePath(); blob(ctx, cel(ctx, '#f0cf6a', -100, 100));
    face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-74, -6); ctx.quadraticCurveTo(-70, -92, 0, -94); ctx.quadraticCurveTo(70, -92, 74, -6); ctx.quadraticCurveTo(50, -70, -6, -60); ctx.quadraticCurveTo(-40, -58, -74, -6); blob(ctx, '#f0cf6a', 5);
    eyes(ctx, t, o, { angry: o.angry || 0, look: o.look || 0, pupil: '#2a4f8f', brow: '#b8922e' });
    ctx.fillStyle = 'rgba(230,90,90,.28)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 42, 22, 14, 8, 0, 0, 7); ctx.fill(); }
    mouth(ctx, o.mouth || 'smile', 42, 18);
  },
  johnny(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-72, -20); ctx.lineTo(-60, -84); ctx.lineTo(-30, -96); ctx.lineTo(-20, -118); ctx.lineTo(10, -98); ctx.lineTo(34, -120); ctx.lineTo(48, -92); ctx.lineTo(76, -80); ctx.lineTo(72, -20); ctx.quadraticCurveTo(40, -66, 0, -58); ctx.quadraticCurveTo(-40, -66, -72, -20); blob(ctx, o.flame ? '#ffd23f' : '#e6b84a', 5);
    eyes(ctx, t, o, { angry: o.angry || 0, look: o.look || 0, brow: '#a5781d' }); mouth(ctx, o.mouth || 'smirk', 42, 20);
  },
  thing(ctx, t, o) {
    const rock = '#e07a2e';
    ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r = 84 + (i % 3) * 6; ctx.lineTo(Math.cos(a) * r * 1.05, Math.sin(a) * r - 4); } ctx.closePath(); blob(ctx, cel(ctx, rock, -90, 90));
    // placas de pedra
    ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = shade(rock, -.45); ctx.beginPath();
    [[-60, -60, -20, -76, 10, -50], [20, -76, 56, -56, 40, -24], [-70, 10, -40, -10, -50, 40], [50, 10, 74, 30, 40, 50], [-20, 60, 20, 66, 30, 84]].forEach(([a, b, c, d, e, f]) => { ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineTo(e, f); }); ctx.stroke(); ctx.restore();
    // sobrancelha pesada
    ctx.beginPath(); ctx.moveTo(-78, -30); ctx.quadraticCurveTo(0, -64, 78, -30); ctx.lineTo(70, -10); ctx.quadraticCurveTo(0, -34, -70, -10); ctx.closePath(); blob(ctx, shade(rock, -.15), 6);
    eyes(ctx, t, o, { y: 4, dx: 30, w: 14, h: 14, pupil: '#1f5fbf', lid: 0, lidCol: rock });
    ctx.beginPath(); ctx.moveTo(-50, 44); ctx.quadraticCurveTo(0, o.mouth === 'shout' ? 90 : 60, 50, 44); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    if (o.mouth === 'shout') { ctx.fillStyle = '#3a0b0b'; ctx.beginPath(); ctx.moveTo(-46, 46); ctx.quadraticCurveTo(0, 88, 46, 46); ctx.closePath(); ctx.fill(); }
  },
  xavier(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-22, -50, 26, 14, -.4, 0, 7); ctx.fill(); ctx.restore(); // brilho da careca
    eyes(ctx, t, o, { angry: o.angry || 0, look: o.look || 0 }); mouth(ctx, o.mouth || 'smile', 40, 20);
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(-8, 18, 2, 22); ctx.lineWidth = 4; ctx.strokeStyle = shade(o.skin, -.4); ctx.stroke();
  },
  magneto(ctx, t, o) {
    face(ctx, o.skin); eyes(ctx, t, o, { y: 2, angry: 1, look: o.look || 0, brow: '#ddd' }); mouth(ctx, o.mouth || 'frown', 46, 20);
    // capacete
    ctx.beginPath(); ctx.moveTo(-86, 40); ctx.lineTo(-90, -30); ctx.quadraticCurveTo(-80, -112, 0, -116); ctx.quadraticCurveTo(80, -112, 90, -30); ctx.lineTo(86, 40); ctx.lineTo(60, 40); ctx.lineTo(58, -24); ctx.quadraticCurveTo(0, -44, -58, -24); ctx.lineTo(-60, 40); ctx.closePath();
    blob(ctx, cel(ctx, '#c4161c', -90, 90));
    ctx.beginPath(); ctx.moveTo(-14, -114); ctx.lineTo(0, -128); ctx.lineTo(14, -114); ctx.lineTo(10, -40); ctx.lineTo(-10, -40); ctx.closePath(); blob(ctx, '#7a2a8f', 5);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 70, -60); ctx.lineTo(s * 92, -58); ctx.lineTo(s * 84, -10); ctx.closePath(); blob(ctx, '#7a2a8f', 5); }
  },
  logan(ctx, t, o) {
    const old = o.old;
    // cabelo de trás + "chifres"
    ctx.beginPath(); ctx.moveTo(-74, -10); ctx.quadraticCurveTo(-86, -70, -112, -128); ctx.quadraticCurveTo(-60, -96, -30, -98); ctx.quadraticCurveTo(0, -122, 30, -98); ctx.quadraticCurveTo(60, -96, 112, -128); ctx.quadraticCurveTo(86, -70, 74, -10); ctx.closePath(); blob(ctx, old ? '#5b5b5b' : '#1d1a18');
    ears(ctx, o.skin); face(ctx, o.skin);
    // costeletas / barba
    ctx.fillStyle = old ? '#8b8b8b' : '#1d1a18';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 66, -26); ctx.quadraticCurveTo(s * 74, 30, s * 36, 58); ctx.lineTo(s * 30, 30); ctx.quadraticCurveTo(s * 52, 10, s * 54, -26); ctx.closePath(); ctx.fill(); }
    if (old) { ctx.beginPath(); ctx.moveTo(-40, 44); ctx.quadraticCurveTo(0, 96, 40, 44); ctx.quadraticCurveTo(0, 62, -40, 44); ctx.fill(); }
    // franja
    ctx.beginPath(); ctx.moveTo(-70, -30); ctx.quadraticCurveTo(-40, -90, 0, -82); ctx.quadraticCurveTo(40, -90, 70, -30); ctx.quadraticCurveTo(30, -62, 0, -52); ctx.quadraticCurveTo(-30, -62, -70, -30); blob(ctx, old ? '#6a6a6a' : '#1d1a18', 5);
    eyes(ctx, t, o, { angry: 1, look: o.look || 0, h: 15 }); mouth(ctx, o.mouth || 'frown', 42, 18);
  },
  deadpool(ctx, t, o) {
    ctx.beginPath(); ctx.ellipse(0, -4, 74, 86, 0, 0, 7); blob(ctx, cel(ctx, '#c8102e', -74, 74));
    ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(0, 80); ctx.lineWidth = 3; ctx.strokeStyle = shade('#c8102e', -.45); ctx.stroke();
    const b = blink(t, o.seed || 0), sq = o.squint || 0;
    for (const s of [-1, 1]) {
      ctx.save(); ctx.translate(s * 32, -6); ctx.scale(s, 1);
      ctx.beginPath(); ctx.moveTo(-34, -30); ctx.quadraticCurveTo(10, -50, 40, -24); ctx.quadraticCurveTo(46, 20, 10, 34); ctx.quadraticCurveTo(-30, 30, -34, -30); blob(ctx, '#111', 4);
      ctx.beginPath(); if (b) { ctx.moveTo(-14, 2); ctx.lineTo(22, 2); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); }
      else { ctx.moveTo(-16, -8 + sq * 8); ctx.quadraticCurveTo(8, -18 + sq * 10, 24, -6 + sq * 6); ctx.quadraticCurveTo(14, 16 - sq * 6, -6, 12 - sq * 4); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); }
      ctx.restore();
    }
  },
  cyclops(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-72, -20); ctx.quadraticCurveTo(-70, -96, 0, -96); ctx.quadraticCurveTo(70, -96, 72, -20); ctx.quadraticCurveTo(40, -70, -10, -58); ctx.quadraticCurveTo(-50, -60, -72, -20); blob(ctx, '#6b3b1e', 5);
    // visor
    const glow = o.glow ?? .5;
    ctx.save(); ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 30 * glow + 10; ctx.beginPath(); ctx.roundRect(-80, -26, 160, 36, 16); blob(ctx, '#2a2f3a', 6); ctx.restore();
    const g = ctx.createLinearGradient(0, -20, 0, 6); g.addColorStop(0, '#ff8a8a'); g.addColorStop(1, '#d10f0f'); ctx.beginPath(); ctx.roundRect(-64, -20, 128, 22, 10); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${.4 + .4 * glow})`; ctx.fillRect(-50, -16, 60, 5);
    mouth(ctx, o.mouth || 'flat', 42, 20);
  },
  doom(ctx, t, o) {
    // capuz
    ctx.beginPath(); ctx.moveTo(-104, 70); ctx.quadraticCurveTo(-118, -60, -40, -118); ctx.quadraticCurveTo(0, -134, 40, -118); ctx.quadraticCurveTo(118, -60, 104, 70); ctx.lineTo(70, 90); ctx.lineTo(-70, 90); ctx.closePath(); blob(ctx, cel(ctx, '#1f6b34', -110, 110));
    // máscara de metal
    ctx.beginPath(); ctx.moveTo(-62, -60); ctx.quadraticCurveTo(0, -84, 62, -60); ctx.lineTo(60, 30); ctx.quadraticCurveTo(40, 80, 0, 84); ctx.quadraticCurveTo(-40, 80, -60, 30); ctx.closePath();
    const m = ctx.createLinearGradient(-62, 0, 62, 0); m.addColorStop(0, '#e9eef2'); m.addColorStop(.5, '#9aa5ae'); m.addColorStop(.51, '#6d7780'); m.addColorStop(1, '#8c97a0'); blob(ctx, m);
    // rebites e fendas
    ctx.fillStyle = INK; for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(s * 30 - 22, -20, 44, 12, 4); ctx.fill(); for (const yy of [-48, 14, 50]) { ctx.beginPath(); ctx.arc(s * 50, yy, 4, 0, 7); ctx.fill(); } }
    const eg = o.glow ?? .6; ctx.save(); ctx.shadowColor = '#33ff77'; ctx.shadowBlur = 24 * eg; ctx.fillStyle = `rgba(80,255,130,${.5 + .5 * eg})`; for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(s * 30 - 16, -18, 32, 7, 3); ctx.fill(); } ctx.restore();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-30, 40, 60, 10, 3); ctx.fill(); for (let i = -2; i <= 2; i++) ctx.fillRect(i * 11 - 2, 32, 4, 26);
  },
  fera(ctx, t, o) {
    ctx.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, r = 92 + (i % 2) * 12; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * .95 - 6); } ctx.closePath(); blob(ctx, cel(ctx, '#2b4fb5', -100, 100));
    ears(ctx, '#2b4fb5', true);
    ctx.beginPath(); ctx.ellipse(0, 10, 66, 70, 0, 0, 7); blob(ctx, cel(ctx, '#3d63cf', -66, 66), 5);
    eyes(ctx, t, o, { y: -8, dx: 30, look: o.look || 0 });
    ctx.lineWidth = 5; ctx.strokeStyle = INK; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 30, -8, 24, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(6, -10); ctx.stroke();
    mouth(ctx, 'grin', 44, 26);
  },
  noturno(ctx, t, o) {
    ears(ctx, o.skin, true); face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-72, -16); ctx.quadraticCurveTo(-74, -100, 0, -98); ctx.quadraticCurveTo(74, -100, 72, -16); ctx.quadraticCurveTo(30, -76, 0, -54); ctx.quadraticCurveTo(-30, -76, -72, -16); blob(ctx, '#101830', 5);
    eyes(ctx, t, o, { col: '#ffe14a', pupil: null, w: 17, h: 14 }); mouth(ctx, 'smile', 40, 20);
  },
  mistica(ctx, t, o) {
    ctx.beginPath(); ctx.moveTo(-74, 40); ctx.quadraticCurveTo(-96, -70, 0, -100); ctx.quadraticCurveTo(96, -70, 74, 40); ctx.quadraticCurveTo(80, -40, 0, -64); ctx.quadraticCurveTo(-80, -40, -74, 40); blob(ctx, '#d1261f');
    face(ctx, o.skin);
    ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = shade(o.skin, -.4); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-40 + (i * 37) % 80, -40 + (i * 23) % 90, 5, 0, 7); ctx.fill(); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-70, -20); ctx.quadraticCurveTo(-60, -84, 0, -86); ctx.quadraticCurveTo(60, -84, 70, -20); ctx.quadraticCurveTo(20, -66, -70, -20); blob(ctx, '#e0362e', 5);
    eyes(ctx, t, o, { col: '#ffd21a', pupil: INK, w: 16, h: 13, angry: .5 }); mouth(ctx, 'smirk', 42, 18);
  },
  thor(ctx, t, o) {
    ctx.beginPath(); ctx.moveTo(-90, 110); ctx.quadraticCurveTo(-110, -60, -30, -100); ctx.quadraticCurveTo(0, -112, 30, -100); ctx.quadraticCurveTo(110, -60, 90, 110); ctx.quadraticCurveTo(60, 70, 50, 20); ctx.lineTo(-50, 20); ctx.quadraticCurveTo(-60, 70, -90, 110); ctx.closePath(); blob(ctx, cel(ctx, '#e3b04b', -100, 100));
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.fillStyle = '#c48f2c'; ctx.beginPath(); ctx.moveTo(-64, 0); ctx.quadraticCurveTo(-60, 88, 0, 96); ctx.quadraticCurveTo(60, 88, 64, 0); ctx.quadraticCurveTo(50, 50, 30, 30); ctx.quadraticCurveTo(0, 22, -30, 30); ctx.quadraticCurveTo(-50, 50, -64, 0); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-70, -24); ctx.quadraticCurveTo(-64, -94, 0, -96); ctx.quadraticCurveTo(64, -94, 70, -24); ctx.quadraticCurveTo(30, -64, 0, -60); ctx.quadraticCurveTo(-30, -64, -70, -24); blob(ctx, '#e3b04b', 5);
    eyes(ctx, t, o, { angry: o.angry ?? .3, look: o.look || 0, pupil: '#2a6fd1', brow: '#a8781e' }); if (o.mouth === 'shout') mouth(ctx, 'shout', 52, 20); else { ctx.beginPath(); ctx.moveTo(-18, 52); ctx.lineTo(18, 52); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  },
  cap(ctx, t, o) {
    face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-74, 20); ctx.quadraticCurveTo(-80, -100, 0, -104); ctx.quadraticCurveTo(80, -100, 74, 20); ctx.lineTo(56, 18); ctx.lineTo(54, -16); ctx.quadraticCurveTo(0, -30, -54, -16); ctx.lineTo(-56, 18); ctx.closePath(); blob(ctx, cel(ctx, '#2a4b9a', -80, 80));
    ctx.fillStyle = '#fff'; ctx.font = '62px Anton, Impact'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', 0, -60); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeText('A', 0, -60);
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 78, -40); ctx.scale(s, 1); ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(34, -34); ctx.lineTo(30, -4); ctx.lineTo(0, 14); ctx.closePath(); blob(ctx, '#f2f2f2', 5); ctx.restore(); }
    eyes(ctx, t, o, { y: 8, angry: o.angry ?? .2, look: o.look || 0, pupil: '#2a6fd1', brow: '#8a6a3a' }); mouth(ctx, o.mouth || 'flat', 50, 20);
  },
  antman(ctx, t, o) {
    ctx.beginPath(); ctx.ellipse(0, -6, 84, 94, 0, 0, 7); blob(ctx, cel(ctx, '#b81d24', -84, 84));
    ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(0, -64, 60, -40); ctx.lineTo(56, 50); ctx.quadraticCurveTo(0, 74, -56, 50); ctx.closePath(); blob(ctx, cel(ctx, '#3a3f47', -60, 60), 5);
    ctx.save(); ctx.shadowColor = '#ff4040'; ctx.shadowBlur = 18; ctx.fillStyle = '#ff5a5a'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 28, -10, 22, 16, 0, 0, 7); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore();
    ctx.fillStyle = '#9aa5ae'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.rect(s * 28 - 6, 26, 12, 30); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 40, -92); ctx.quadraticCurveTo(s * 60, -150, s * 90, -160); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  },
  tony(ctx, t, o) {
    ears(ctx, o.skin); face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-72, -14); ctx.quadraticCurveTo(-80, -104, 0, -104); ctx.quadraticCurveTo(80, -104, 72, -14); ctx.quadraticCurveTo(50, -60, 20, -62); ctx.quadraticCurveTo(-10, -80, -40, -62); ctx.quadraticCurveTo(-60, -50, -72, -14); blob(ctx, '#2a1d16', 5);
    ctx.fillStyle = '#2a1d16'; ctx.beginPath(); ctx.moveTo(-18, 52); ctx.quadraticCurveTo(0, 92, 18, 52); ctx.quadraticCurveTo(0, 60, -18, 52); ctx.fill(); ctx.fillRect(-26, 30, 52, 6);
    if (o.scars) { ctx.save(); ctx.strokeStyle = '#9b2c2c'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-56, -40); ctx.lineTo(-20, 20); ctx.moveTo(40, -50); ctx.lineTo(54, 10); ctx.moveTo(10, 60); ctx.lineTo(44, 40); ctx.stroke(); ctx.fillStyle = 'rgba(150,40,40,.25)'; ctx.beginPath(); ctx.ellipse(-36, -6, 26, 40, .4, 0, 7); ctx.fill(); ctx.restore(); }
    eyes(ctx, t, o, { angry: o.angry ?? .2, look: o.look || 0, pupil: '#4a2a14', brow: '#2a1d16' }); mouth(ctx, o.mouth || 'smirk', 44, 16);
  },
  redhulk(ctx, t, o) {
    ears(ctx, o.skin); ctx.beginPath(); ctx.ellipse(0, 6, 82, 88, 0, 0, 7); blob(ctx, cel(ctx, o.skin, -82, 82));
    ctx.beginPath(); ctx.moveTo(-74, -20); ctx.quadraticCurveTo(-70, -104, 0, -100); ctx.quadraticCurveTo(70, -104, 74, -20); ctx.quadraticCurveTo(30, -70, 0, -60); ctx.quadraticCurveTo(-30, -70, -74, -20); blob(ctx, '#1a1a1a', 5);
    eyes(ctx, t, o, { col: '#ffe14a', pupil: null, angry: 1, w: 16, h: 12, lidCol: o.skin }); mouth(ctx, 'grin', 52, 30);
  },
  gambit(ctx, t, o) {
    ctx.beginPath(); ctx.moveTo(-96, 60); ctx.quadraticCurveTo(-110, -90, 0, -110); ctx.quadraticCurveTo(110, -90, 96, 60); ctx.lineTo(64, 40); ctx.lineTo(64, -30); ctx.quadraticCurveTo(0, -70, -64, -30); ctx.lineTo(-64, 40); ctx.closePath(); blob(ctx, cel(ctx, '#b0277a', -100, 100));
    face(ctx, o.skin);
    ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(0, -80, 60, -40); ctx.quadraticCurveTo(20, -50, -60, -40); blob(ctx, '#6b3b1e', 4);
    eyes(ctx, t, o, { col: '#111', pupil: '#ff3030', w: 15, h: 13 }); mouth(ctx, 'smirk', 42, 18);
  },
};

// ───────── corpo
const LOOK = {
  loki: { skin: '#f0d0b8', suit: '#1f5a2c', suit2: '#111', gloves: '#111', boots: '#111', belt: '#d4a017', cape: '#1a4a24' },
  spidey: { skin: '#d0202a', suit: '#d0202a', suit2: '#1d3d9e', gloves: '#d0202a', boots: '#d0202a', belt: null },
  strange: { skin: '#eab48e', suit: '#1d3a6e', suit2: '#11264a', gloves: '#c9a227', boots: '#3a2a20', belt: '#8a5a2a', cape: '#b3141c', amulet: true },
  reed: { skin: '#e9b993', suit: '#3f7fd6', suit2: '#e8eef6', gloves: '#e8eef6', boots: '#e8eef6', belt: '#1b2230', ff: true },
  sue: { skin: '#f3c7a6', suit: '#3f7fd6', suit2: '#e8eef6', gloves: '#e8eef6', boots: '#e8eef6', belt: '#1b2230', ff: true, slim: .86 },
  johnny: { skin: '#eab48e', suit: '#3f7fd6', suit2: '#e8eef6', gloves: '#e8eef6', boots: '#e8eef6', belt: '#1b2230', ff: true },
  thing: { skin: '#e07a2e', suit: '#e07a2e', suit2: null, gloves: '#e07a2e', boots: '#e07a2e', belt: '#2b5fb8', bulk: 1.45, rock: true },
  xavier: { skin: '#f0c4a0', suit: '#2b3245', suit2: '#1c2130', gloves: '#f0c4a0', boots: '#151515', belt: null, seated: true },
  magneto: { skin: '#efc6a3', suit: '#c4161c', suit2: '#7a2a8f', gloves: '#7a2a8f', boots: '#7a2a8f', belt: '#7a2a8f', cape: '#6d2484' },
  logan: { skin: '#e8b48c', suit: '#f2c21b', suit2: '#1f4fa8', gloves: '#1f4fa8', boots: '#1f4fa8', belt: '#c4161c', stripes: true },
  oldlogan: { skin: '#e0a885', suit: '#5a4a3a', suit2: '#3a3029', gloves: '#e0a885', boots: '#2a2420', belt: '#2a2420', head: 'logan', old: true },
  deadpool: { skin: '#c8102e', suit: '#c8102e', suit2: '#1a1a1a', gloves: '#1a1a1a', boots: '#1a1a1a', belt: '#3a3a3a', katanas: true },
  cyclops: { skin: '#efc6a3', suit: '#1d3d8f', suit2: '#13285e', gloves: '#f2c21b', boots: '#f2c21b', belt: '#f2c21b', straps: true },
  doom: { skin: '#9aa5ae', suit: '#8c97a0', suit2: '#5c666e', gloves: '#8c97a0', boots: '#8c97a0', belt: '#d4a017', cape: '#1f6b34', tunic: '#1f6b34' },
  fera: { skin: '#2b4fb5', suit: '#2b4fb5', suit2: '#1e3a8c', gloves: '#2b4fb5', boots: '#2b4fb5', belt: '#111', bulk: 1.3 },
  noturno: { skin: '#26336b', suit: '#3a1420', suit2: '#121212', gloves: '#26336b', boots: '#121212', belt: '#121212', tail: true },
  mistica: { skin: '#2f6fd1', suit: '#2f6fd1', suit2: '#24539e', gloves: '#2f6fd1', boots: '#2f6fd1', belt: '#f5f5f5' },
  gambit: { skin: '#efc6a3', suit: '#b0277a', suit2: '#3a2a20', gloves: '#3a2a20', boots: '#3a2a20', belt: '#3a2a20', coat: '#7a4a24' },
  thor: { skin: '#f0c4a0', suit: '#3a3f4a', suit2: '#1f232b', gloves: '#3a3f4a', boots: '#2a2e36', belt: '#9aa5ae', cape: '#b3141c' },
  cap: { skin: '#f0c4a0', suit: '#2a4b9a', suit2: '#c4161c', gloves: '#8a3a1e', boots: '#8a3a1e', belt: '#5a3a1e' },
  antman: { skin: '#b81d24', suit: '#b81d24', suit2: '#1a1a1a', gloves: '#1a1a1a', boots: '#1a1a1a', belt: '#9aa5ae' },
  tony: { skin: '#e9b993', suit: '#2a2f3a', suit2: '#1a1d24', gloves: '#e9b993', boots: '#151515', belt: '#151515' },
  doomface: { skin: '#d9a888', suit: '#8c97a0', suit2: '#5c666e', gloves: '#8c97a0', boots: '#8c97a0', belt: '#d4a017', cape: '#1f6b34', tunic: '#1f6b34', head: 'tony', scars: true, hood: true },
  redhulk: { skin: '#d23a2a', suit: '#d23a2a', suit2: null, gloves: '#d23a2a', boots: '#2a2a2a', belt: '#2a2a2a', bulk: 1.5 },
};
export const NAMES = Object.keys(LOOK);

// o: { t, pose:{armL:[a1,a2], armR:[a1,a2], spread, lean, crouch}, claws, beam, energy, mouth, angry, look, glow, seed, headScale }
export function drawChar(ctx, id, o = {}) {
  const L = { ...LOOK[id], ...o }; const t = o.t || 0; const P = o.pose || {};
  if (L.flame) { const f = L.flame; const m = (a, b) => f > .5 ? b : a; L.skin = m(L.skin, '#ff9a2e'); L.suit = m(L.suit, '#ff6a00'); L.suit2 = m(L.suit2, '#ffb02e'); L.gloves = m(L.gloves, '#ffb02e'); L.boots = m(L.boots, '#ffb02e'); L.belt = m(L.belt, '#c43a00'); }
  const bulk = L.bulk || 1, sw = 104 * bulk * (L.slim || 1), ww = 64 * bulk * (L.slim || 1);
  const breathe = Math.sin(t * 2.4 + (L.seed || 0)) * 4;
  const crouch = P.crouch || 0; const hipY = -300 + crouch * 60;
  ctx.save(); if (P.lean) ctx.rotate(P.lean);
  const shY = -525 + breathe + crouch * 70, headY = -650 + breathe * 1.3 + crouch * 72;
  if (L.flame) flames(ctx, t, L.flame, sw, -340, 420, 1.0);
  // capa
  if (L.cape) { const wv = Math.sin(t * 2.2) * 18; ctx.beginPath(); ctx.moveTo(-sw + 10, shY + 10); ctx.quadraticCurveTo(-sw - 70 + wv, -260, -sw - 90 - wv, -10); ctx.quadraticCurveTo(-60, 20 + wv * .5, 0, -6); ctx.quadraticCurveTo(60, 20 - wv * .5, sw + 90 + wv, -10); ctx.quadraticCurveTo(sw + 70 - wv, -260, sw - 10, shY + 10); ctx.closePath(); blob(ctx, cel(ctx, L.cape, -sw - 90, sw + 90)); }
  if (L.coat) { ctx.beginPath(); ctx.moveTo(-sw + 6, shY); ctx.lineTo(-sw - 40, -30); ctx.quadraticCurveTo(0, -10, sw + 40, -30); ctx.lineTo(sw - 6, shY); ctx.closePath(); blob(ctx, cel(ctx, L.coat, -sw - 40, sw + 40)); }
  if (L.tail) { const w = Math.sin(t * 3) * 40; ctx.beginPath(); ctx.moveTo(20, hipY + 20); ctx.bezierCurveTo(160, hipY + 60, 120 + w, -60, 210 + w, -140); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = L.skin; ctx.stroke(); ctx.save(); ctx.translate(210 + w, -140); ctx.rotate(-.8); ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(18, 8); ctx.lineTo(0, 0); ctx.lineTo(-18, 8); ctx.closePath(); blob(ctx, L.skin, 5); ctx.restore(); }
  if (L.katanas) { for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 40, shY + 30); ctx.rotate(s * .5); ctx.fillStyle = INK; ctx.fillRect(-9, -170, 18, 130); ctx.fillStyle = '#c9a227'; ctx.fillRect(-16, -46, 32, 10); ctx.restore(); } }
  if (L.seated) { // cadeira de rodas
    ctx.save(); for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 150, -150, 150, 0, 7); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#8f99a3'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#555'; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + t * .2; ctx.beginPath(); ctx.moveTo(s * 150, -150); ctx.lineTo(s * 150 + Math.cos(a) * 140, -150 + Math.sin(a) * 140); ctx.stroke(); } ell(ctx, s * 150, -150, 16, 16, '#8f99a3', 5); }
    ctx.beginPath(); ctx.roundRect(-120, -560, 240, 300, 20); blob(ctx, '#2a2a2a'); ctx.restore();
  }
  // pernas
  const sp = P.spread ?? 30;
  if (L.seated) { for (const s of [-1, 1]) { limb(ctx, [[s * 42, -260], [s * 52, -210], [s * 50, -40]], 58, L.suit); ell(ctx, s * 52, -26, 40, 20, L.boots, 6); } }
  else for (const s of [-1, 1]) { const kx = s * (40 + sp * .4 + crouch * 30), fx = s * (44 + sp); limb(ctx, [[s * 40, hipY], [kx, hipY + 150 - crouch * 40]], 70 * bulk, L.suit); limb(ctx, [[kx, hipY + 150 - crouch * 40], [fx, -30]], 64 * bulk, L.boots); ell(ctx, fx + s * 12, -20, 52 * bulk, 26, L.boots, 6); }
  // tronco
  const tY0 = L.seated ? shY + 40 : shY, tY1 = L.seated ? -250 : hipY + 4;
  ctx.beginPath(); ctx.moveTo(-sw, tY0 + 10); ctx.quadraticCurveTo(0, tY0 - 22, sw, tY0 + 10); ctx.lineTo(ww, tY1); ctx.quadraticCurveTo(0, tY1 + 14, -ww, tY1); ctx.closePath();
  blob(ctx, cel(ctx, L.suit, -sw, sw));
  if (!L.seated && !L.coat && !L.tunic) { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 8, tY0 + 40); ctx.quadraticCurveTo(s * (sw * .55), tY0 + 30, s * (sw * .7), tY0 + 100); ctx.quadraticCurveTo(s * 40, tY0 + 120, s * 8, tY0 + 104); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, tY0 + 120); ctx.lineTo(0, tY1 - 30); ctx.stroke(); for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(-26, tY0 + 150 + k * 40); ctx.lineTo(26, tY0 + 150 + k * 40); ctx.stroke(); } ctx.restore(); }
  if (L.suit2 && !L.seated) { ctx.save(); ctx.clip(); ctx.fillStyle = L.suit2; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * sw, tY0); ctx.lineTo(s * (sw - 50), tY0); ctx.lineTo(s * (ww - 18), tY1); ctx.lineTo(s * ww * 1.3, tY1); ctx.fill(); } if (L.stripes) { ctx.fillStyle = INK; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(s * (ww + 6), tY1 - 40 - k * 46); ctx.lineTo(s * (ww - 30), tY1 - 56 - k * 46); ctx.lineTo(s * (ww + 10), tY1 - 66 - k * 46); ctx.fill(); } } ctx.restore(); ctx.beginPath(); ctx.moveTo(-sw, tY0 + 10); ctx.quadraticCurveTo(0, tY0 - 22, sw, tY0 + 10); ctx.lineTo(ww, tY1); ctx.quadraticCurveTo(0, tY1 + 14, -ww, tY1); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  if (L.ff) emblem4(ctx, 0, shY + 112, 40);
  if (L.amulet) { ctx.save(); ctx.translate(0, shY + 70); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); blob(ctx, '#c9a227', 6); ctx.fillStyle = '#3dff88'; ctx.shadowColor = '#3dff88'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.ellipse(0, 0, 14, 9, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if (id === 'spidey') { ctx.save(); ctx.translate(0, shY + 120); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, 0, 14, 24, 0, 0, 7); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; for (const s2 of [-1, 1]) for (const k of [-1, -.3, .3, 1]) { ctx.beginPath(); ctx.moveTo(0, k * 10); ctx.lineTo(s2 * 44, k * 34 - 8); ctx.lineTo(s2 * 54, k * 44 + 6); ctx.stroke(); } ctx.restore(); }
  if (L.rock) { ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = shade(L.suit, -.45); ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = -sw * .7 + (i % 3) * sw * .55 + (i * 17 % 20), y = shY + 40 + Math.floor(i / 3) * 80; ctx.moveTo(x, y); ctx.lineTo(x + 50, y - 18); ctx.lineTo(x + 70, y + 30); } ctx.stroke(); ctx.restore(); }
  if (L.tunic) { ctx.beginPath(); ctx.moveTo(-ww - 6, shY + 60); ctx.lineTo(ww + 6, shY + 60); ctx.lineTo(ww + 30, hipY + 120); ctx.lineTo(-ww - 30, hipY + 120); ctx.closePath(); blob(ctx, cel(ctx, L.tunic, -ww - 30, ww + 30)); }
  if (L.coat) { for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * sw, shY + 6); ctx.lineTo(s * (sw - 34), shY + 6); ctx.lineTo(s * (ww - 14), hipY); ctx.lineTo(s * (ww + 40), -40); ctx.lineTo(s * (sw + 30), -40); ctx.closePath(); blob(ctx, cel(ctx, L.coat, s < 0 ? -sw - 30 : ww - 14, s < 0 ? -ww + 14 : sw + 30)); } }
  if (L.straps) { ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = L.belt; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * (sw - 20), shY + 6); ctx.lineTo(-s * 20, hipY - 40); ctx.stroke(); } ctx.restore(); }
  if (L.belt && !L.seated) { ctx.beginPath(); ctx.roundRect(-ww - 4, hipY - 18, ww * 2 + 8, 30, 6); blob(ctx, L.belt, 6); if (id === 'logan' || id === 'cyclops') { ctx.save(); ctx.translate(0, hipY - 3); ell(ctx, 0, 0, 24, 24, id === 'logan' ? '#f2c21b' : '#1d3d8f', 5); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, 11); ctx.moveTo(11, -11); ctx.lineTo(-11, 11); ctx.stroke(); ctx.restore(); } if (L.katanas) for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(s * 40 - 16, hipY - 22, 32, 38, 6); blob(ctx, '#2a2a2a', 5); } }
  // pescoço + cabeça
  ctx.beginPath(); ctx.roundRect(-28, headY + 60, 56, shY - headY - 40, 10); blob(ctx, L.seated || id === 'xavier' ? L.skin : (id === 'doom' ? '#5c666e' : (['deadpool', 'mistica', 'fera', 'noturno', 'thing', 'reed', 'sue', 'johnny', 'spidey', 'loki', 'strange', 'thor', 'tony', 'redhulk', 'doomface'].includes(id) ? L.skin : L.suit)), 6);
  if (id === 'xavier') { ctx.beginPath(); ctx.moveTo(-34, shY - 6); ctx.lineTo(0, shY + 70); ctx.lineTo(34, shY - 6); ctx.closePath(); blob(ctx, '#f5f5f5', 5); ctx.beginPath(); ctx.moveTo(-8, shY + 4); ctx.lineTo(8, shY + 4); ctx.lineTo(4, shY + 60); ctx.lineTo(-4, shY + 60); ctx.closePath(); blob(ctx, '#8c1c22', 4); }
  ctx.save(); ctx.translate(0, headY); const hs = L.headScale || 1.32; ctx.scale(hs, hs); if (P.tilt) ctx.rotate(P.tilt);
  (HEADS[L.head || id] || HEADS.xavier)(ctx, t, L); ctx.restore();
  // braços (frente)
  for (const s of [-1, 1]) {
    const [a1, a2] = (s < 0 ? P.armL : P.armR) || [.18, .08];
    const sx = s * (sw - 14), sy = shY + 22; const st = (s < 0 ? P.stretchL : P.stretchR) || 1; const L1 = 140 * Math.sqrt(bulk) * st, L2 = 128 * Math.sqrt(bulk) * st;
    const ex = sx + s * Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1, hx = ex + s * Math.sin(a1 + a2) * L2, hy = ey + Math.cos(a1 + a2) * L2;
    const sleeve = L.coat || L.suit;
    limb(ctx, [[sx, sy], [ex, ey]], 58 * bulk, sleeve); limb(ctx, [[ex, ey], [hx, hy]], 52 * bulk, L.seated ? L.suit : (L.coat ? L.coat : (L.ff ? L.suit : L.gloves)));
    if (id === 'logan' && L.claws) { const ang = Math.atan2(hy - ey, hx - ex); ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang - Math.PI / 2); const len = 150 * cl(L.claws); for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(k * 22 - 9, 10); ctx.lineTo(k * 22 + 3, 10 + len); ctx.lineTo(k * 22 + 9, 10); ctx.closePath(); const g = ctx.createLinearGradient(k * 22 - 9, 0, k * 22 + 9, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#c5ced6'); g.addColorStop(1, '#7c8791'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore(); }
    ell(ctx, hx, hy, 36 * bulk, 36 * bulk, L.gloves, 6);
    if (L.energy && (L.energyHand ?? s) === s) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 70 + Math.sin(t * 9) * 10; const g = ctx.createRadialGradient(hx, hy, 4, hx, hy, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.3, L.energy); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, r, 0, 7); ctx.fill(); ctx.restore(); }
    if (s < 0) L._hl = [hx, hy]; else L._hr = [hx, hy];
  }
  if (L.flame) flames(ctx, t, L.flame * .6, sw * .8, -380, 360, .55);
  ctx.restore();
  return { hl: L._hl, hr: L._hr, head: [0, headY], eye: [0, headY - 6] };
}

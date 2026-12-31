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

// Cenários 3D low-poly (geometria simples, sombreamento chapado, cores suaves) — estilo de animação explicativa.
import * as THREE from 'three';
import { CAST, drawChar, defaultState, CW, CH } from './chars.js';

const M = {};
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!M[k]) M[k] = new THREE.MeshStandardMaterial({ color, roughness: .88, metalness: 0, flatShading: true, ...o });
  return M[k];
}
export function box(g, w, h, d, color, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), o.mat || mat(color, o.m)); m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; g.add(m); return m; }
export function cyl(g, rt, rb, h, color, x, y, z, seg = 10, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open), o.mat || mat(color, o.m)); m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; if (o.ry) m.rotation.y = o.ry; g.add(m); return m; }
function sph(g, r, color, x, y, z, det = 1, o = {}) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, det), o.mat || mat(color, o.m)); m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true; if (o.sy) m.scale.y = o.sy; g.add(m); return m; }
function cone(g, r, h, color, x, y, z, seg = 7, o = {}) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), o.mat || mat(color, o.m)); m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; g.add(m); return m; }
function plane(g, w, h, matl, x, y, z, ry = 0, rx = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matl); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; g.add(m); return m; }

export function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t._canvas = c; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// glow aditivo (falso bloom)
const glowTex = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
export function glow(g, color, size, x, y, z, op = .8) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); g.add(s); return s; }
function flame(g, x, y, z, s = 1) {
  const grp = new THREE.Group(); grp.position.set(x, y, z);
  const outer = new THREE.Mesh(new THREE.ConeGeometry(.13 * s, .42 * s, 6), new THREE.MeshBasicMaterial({ color: 0xff8a2a })); outer.position.y = .21 * s;
  const inner = new THREE.Mesh(new THREE.ConeGeometry(.07 * s, .26 * s, 6), new THREE.MeshBasicMaterial({ color: 0xffe07a })); inner.position.y = .14 * s;
  grp.add(outer, inner); const gl = glow(grp, 0xff9a3a, 1.4 * s, 0, .22 * s, 0, .55); g.add(grp);
  return { grp, outer, inner, gl, upd(t, k = 1) { const f = 1 + Math.sin(t * 17 + x * 3) * .12 + Math.sin(t * 29 + z) * .08; outer.scale.set(1, f * k, 1); inner.scale.set(1, (2 - f) * k, 1); gl.material.opacity = .45 * k + .1 * Math.sin(t * 13); } };
}

// ---------- texturas procedurais ----------
const T = {};
function texWood(c1 = '#8a5a36', c2 = '#6e4528') { return canvasTex(512, 512, (x, w, h) => { const r = rnd(4); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? c1 : c2; x.fillRect(0, i * 64, w, 64); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, i * 64, w, 3); for (let k = 0; k < 6; k++) { x.fillStyle = 'rgba(0,0,0,.06)'; x.fillRect(r() * w, i * 64 + r() * 60, 60 + r() * 120, 2); } x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(r() * w, i * 64, 3, 64); } }); }
function texStone(base = '#6f7472', seed = 2) { return canvasTex(512, 512, (x, w, h) => { const r = rnd(seed); x.fillStyle = base; x.fillRect(0, 0, w, h); for (let row = 0; row < 8; row++) { let cx = -(row % 2) * 40; while (cx < w) { const bw = 70 + r() * 50; const v = (r() - .5) * 30; x.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v) / 255 * 2})`; x.fillRect(cx + 3, row * 64 + 3, bw - 6, 58); x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = 4; x.strokeRect(cx + 2, row * 64 + 2, bw - 4, 60); cx += bw; } } }); }
function texBrick() { return canvasTex(512, 512, (x, w, h) => { const r = rnd(7); x.fillStyle = '#d8c8b0'; x.fillRect(0, 0, w, h); for (let row = 0; row < 16; row++) for (let i = -1; i < 9; i++) { const bx = i * 64 + (row % 2) * 32; const v = r() * 30; x.fillStyle = `rgb(${150 + v},${72 + v * .4},${52 + v * .3})`; x.fillRect(bx + 2, row * 32 + 2, 60, 28); } }); }
function texBooks(seed = 3) { return canvasTex(512, 256, (x, w, h) => { const r = rnd(seed); x.fillStyle = '#3b2616'; x.fillRect(0, 0, w, h); const cols = ['#7a2e2a', '#2e4a6a', '#3e6a3a', '#a88a3a', '#5a3a6a', '#8a6a4a', '#d8c8a8', '#2a2a2a']; let bx = 6; while (bx < w - 10) { const bw = 10 + r() * 16, bh = h * (.62 + r() * .3); x.fillStyle = cols[Math.floor(r() * cols.length)]; x.fillRect(bx, h - bh - 6, bw, bh); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(bx + 2, h - bh + 10, bw - 4, 3); x.fillRect(bx + 2, h - 26, bw - 4, 3); bx += bw + 1 + (r() < .1 ? 14 : 0); } }); }
function texFlag(bg, fg) { return canvasTex(256, 512, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.fillRect(16, 0, 10, h); x.fillRect(w - 26, 0, 10, h); x.beginPath(); x.moveTo(0, h); x.lineTo(w / 2, h - 60); x.lineTo(w, h); x.fill(); x.lineWidth = 12; x.strokeStyle = fg; x.beginPath(); x.arc(w / 2, 200, 70, 0, Math.PI * 2); x.stroke(); x.font = 'bold 110px serif'; x.textAlign = 'center'; x.fillText('D', w / 2, 238); }); }
function texSnow() { return canvasTex(256, 256, (x, w, h) => { const r = rnd(9); x.fillStyle = '#e9f0f6'; x.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(150,170,200,${r() * .12})`; x.fillRect(r() * w, r() * h, 6 + r() * 14, 3); } }); }

// sprite com desenho de personagem (para capas de revista, quadros etc.)
export function charPortrait(name, opts = {}) {
  const c = document.createElement('canvas'); c.width = CW; c.height = CH; const x = c.getContext('2d');
  const st = Object.assign(defaultState(), opts); drawChar(x, CAST[name], st); return c;
}
export function coverTex(kind) {
  return canvasTex(512, 720, (x, w, h) => {
    x.fillStyle = '#f2e6c8'; x.fillRect(0, 0, w, h);
    x.fillStyle = kind === 'annual' ? '#2a4f8a' : '#c8302a'; x.fillRect(16, 16, w - 32, 120);
    x.fillStyle = '#fff'; x.font = '62px Bangers'; x.textAlign = 'center'; x.fillText(kind === 'annual' ? 'QUARTETO FANTÁSTICO' : 'QUARTETO FANTÁSTICO', w / 2, 92);
    x.font = '30px Bangers'; x.fillText(kind === 'annual' ? 'ANUAL #2 · 1964' : '#5 · JULHO DE 1962', w / 2, 126);
    const bg = x.createLinearGradient(0, 150, 0, h); bg.addColorStop(0, kind === 'annual' ? '#e8a040' : '#f0d060'); bg.addColorStop(1, kind === 'annual' ? '#7a2a2a' : '#d87a30'); x.fillStyle = bg; x.fillRect(16, 150, w - 32, h - 166);
    for (let i = 0; i < 18; i++) { x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 10; x.beginPath(); x.moveTo(w / 2, 420); x.lineTo(w / 2 + Math.cos(i / 18 * Math.PI * 2) * 600, 420 + Math.sin(i / 18 * Math.PI * 2) * 600); x.stroke(); }
    const p = charPortrait('doom', { armR: 1.9, elbR: .3, armL: .5, elbL: .6, fistL: true, expr: 'angry' });
    x.drawImage(p, w / 2 - 230, 175, 460, 920 * .58);
    x.fillStyle = '#fff'; x.strokeStyle = '#1a1a1a'; x.lineWidth = 6; x.font = '58px Bangers'; x.strokeText(kind === 'annual' ? 'A ORIGEM DE DESTINO!' : 'DOUTOR DESTINO!', w / 2, h - 40); x.fillText(kind === 'annual' ? 'A ORIGEM DE DESTINO!' : 'DOUTOR DESTINO!', w / 2, h - 40);
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 8; x.strokeRect(12, 12, w - 24, h - 24);
  });
}

// ---------- telas / infográficos ----------
export function screenTex(kind) {
  return canvasTex(1024, 576, (x, w, h) => {
    x.fillStyle = '#10233a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(120,180,230,.18)'; x.lineWidth = 2; for (let i = 0; i < w; i += 48) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let i = 0; i < h; i += 48) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
    x.textAlign = 'center'; x.fillStyle = '#fff';
    const T2 = (s, y, sz = 54, c = '#fff') => { x.font = `${sz}px Bangers`; x.fillStyle = c; x.fillText(s, w / 2, y); };
    if (kind === 'map') {
      // mapa estilizado (não geográfico) com a Latvéria destacada
      const blob = (cx, cy, r, col, lab, seed) => { const R = rnd(seed); x.beginPath(); for (let i = 0; i <= 9; i++) { const a = i / 9 * Math.PI * 2, rr = r * (.75 + R() * .4); i ? x.lineTo(cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = col; x.fill(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; x.stroke(); x.font = '34px Bangers'; x.fillStyle = '#fff'; x.fillText(lab, cx, cy + 12); };
      blob(260, 300, 120, '#4a6a8a', 'EUROPA', 3); blob(760, 250, 140, '#4a6a8a', '', 5);
      blob(520, 330, 62, '#2f8a45', 'LATVÉRIA', 8);
      x.font = '30px Bangers'; x.fillStyle = '#ffd86a'; x.fillText('país fictício · Leste Europeu', 520, 430);
      x.strokeStyle = '#ffd86a'; x.setLineDash([12, 10]); x.lineWidth = 4; x.beginPath(); x.arc(520, 330, 110, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
      T2('IMUNIDADE DIPLOMÁTICA', 80, 60, '#ffd86a');
    } else if (kind === 'ff') {
      T2('ALVO: REED RICHARDS', 80, 60, '#ff7a6a');
      x.beginPath(); x.arc(w / 2, 320, 150, 0, Math.PI * 2); x.fillStyle = '#2a5ab0'; x.fill(); x.lineWidth = 14; x.strokeStyle = '#fff'; x.stroke();
      x.font = '230px Bangers'; x.fillStyle = '#fff'; x.fillText('4', w / 2, 400);
      x.strokeStyle = '#e03a2a'; x.lineWidth = 12; x.beginPath(); x.arc(w / 2, 320, 190, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.moveTo(w / 2 - 230, 320); x.lineTo(w / 2 + 230, 320); x.moveTo(w / 2, 90); x.lineTo(w / 2, 550); x.stroke();
    } else if (kind === 'diploma') {
      T2('CURIOSIDADE 1', 70, 50, '#ffd86a');
      x.fillStyle = '#f2ead6'; x.fillRect(262, 120, 500, 340); x.strokeStyle = '#a8883a'; x.lineWidth = 10; x.strokeRect(272, 130, 480, 320);
      x.fillStyle = '#5a4a2a'; x.font = '44px serif'; x.fillText('DIPLOMA', w / 2, 210); x.font = '26px serif'; x.fillText('Doutor em Ciências', w / 2, 270); x.fillText('Victor von Doom', w / 2, 320);
      x.strokeStyle = '#e03a2a'; x.lineWidth = 22; x.beginPath(); x.moveTo(250, 110); x.lineTo(774, 470); x.moveTo(774, 110); x.lineTo(250, 470); x.stroke();
      T2('EXPULSO ANTES DE SE FORMAR', 535, 46);
    } else if (kind === 'scar') {
      T2('CURIOSIDADE 2', 70, 50, '#ffd86a');
      const p = charPortrait('victorScar', { expr: 'sad' }); x.drawImage(p, 120, 100, 260, 520);
      x.strokeStyle = '#ffd86a'; x.lineWidth = 12; x.beginPath(); x.arc(250, 190, 70, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.moveTo(300, 240); x.lineTo(380, 320); x.lineWidth = 20; x.stroke();
      x.textAlign = 'left'; x.font = '48px Bangers'; x.fillStyle = '#fff'; x.fillText('Para Jack Kirby,', 470, 230); x.fillText('a cicatriz era pequena...', 470, 300); x.fillStyle = '#ff9a7a'; x.fillText('a vaidade, enorme.', 470, 380);
    } else if (kind === 'torment') {
      T2('CURIOSIDADE 3', 64, 50, '#ffd86a');
      const g = x.createLinearGradient(0, 100, 0, h); g.addColorStop(0, '#3a0a0a'); g.addColorStop(1, '#c83a10'); x.fillStyle = g; x.fillRect(312, 96, 400, 430);
      for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(255,${120 + i * 8},40,.5)`; x.beginPath(); const bx = 312 + i * 30; x.moveTo(bx, 526); x.quadraticCurveTo(bx + 15, 380 - (i % 3) * 40, bx + 30, 526); x.fill(); }
      // silhueta de Mephisto (chifres) ao fundo
      x.fillStyle = 'rgba(20,0,0,.85)'; x.beginPath(); x.moveTo(600, 380); x.lineTo(590, 200); x.lineTo(560, 140); x.lineTo(610, 190); x.lineTo(660, 190); x.lineTo(710, 140); x.lineTo(680, 200); x.lineTo(670, 380); x.closePath(); x.fill();
      const p = charPortrait('doom', { armR: 1.4, elbR: .2, expr: 'angry' }); x.drawImage(p, 330, 150, 230, 460);
      x.fillStyle = '#fff'; x.font = '50px Bangers'; x.fillText('TRIUNFO E TORMENTO', w / 2, 150 + 0); x.font = '30px Bangers'; x.fillStyle = '#ffd86a'; x.fillText('1989 · Roger Stern & Mike Mignola', w / 2, 560);
    } else if (kind === 'plot') {
      T2('A ESTREIA · QUARTETO FANTÁSTICO #5', 64, 44, '#ffd86a');
      const pan = (px, title, fn) => { x.fillStyle = '#1c3550'; x.fillRect(px, 100, 300, 400); x.strokeStyle = '#ffd86a'; x.lineWidth = 4; x.strokeRect(px, 100, 300, 400); fn(px + 150); x.font = '30px Bangers'; x.fillStyle = '#fff'; title.split('|').forEach((l, i) => x.fillText(l, px + 150, 440 + i * 34)); };
      pan(30, 'MULHER INVISÍVEL|FEITA DE REFÉM', cx => { const p = charPortrait('cynthia', { expr: 'scared', armL: .8, armR: .8 }); x.globalAlpha = .55; x.drawImage(p, cx - 80, 120, 160, 300); x.globalAlpha = 1; x.strokeStyle = '#9ad8ff'; x.lineWidth = 5; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(cx - 90 + i * 36, 130); x.lineTo(cx - 90 + i * 36, 400); x.stroke(); } });
      pan(362, 'VIAGEM NO|TEMPO', cx => { x.beginPath(); x.arc(cx, 260, 110, 0, Math.PI * 2); x.fillStyle = '#e8e0c8'; x.fill(); x.lineWidth = 10; x.strokeStyle = '#c9a646'; x.stroke(); x.lineWidth = 8; x.strokeStyle = '#222'; x.beginPath(); x.moveTo(cx, 260); x.lineTo(cx, 180); x.moveTo(cx, 260); x.lineTo(cx + 60, 290); x.stroke(); x.strokeStyle = '#6ad8ff'; x.lineWidth = 5; x.beginPath(); x.arc(cx, 260, 135, -.6, 1.6); x.stroke(); });
      pan(694, 'TESOURO DO|BARBA NEGRA', cx => { x.fillStyle = '#5a3a22'; x.beginPath(); x.moveTo(cx - 110, 300); x.lineTo(cx + 110, 300); x.lineTo(cx + 80, 360); x.lineTo(cx - 80, 360); x.fill(); x.fillStyle = '#3a2416'; x.fillRect(cx - 5, 150, 10, 150); x.fillStyle = '#f0ead8'; x.beginPath(); x.moveTo(cx + 8, 160); x.lineTo(cx + 90, 230); x.lineTo(cx + 8, 290); x.fill(); x.fillStyle = '#1a1a1a'; x.fillRect(cx - 70, 160, 62, 40); x.fillStyle = '#fff'; x.font = '26px sans-serif'; x.fillText('☠', cx - 40, 190); x.fillStyle = '#2a5a8a'; x.fillRect(cx - 140, 360, 280, 30); });
    } else if (kind === 'eq') {
      x.fillStyle = '#20402a'; x.fillRect(0, 0, w, h); x.font = '44px "Comic Neue", serif'; x.fillStyle = '#e8f0e0'; x.textAlign = 'left';
      const L = ['Ψ(x,t) = Σ aₙ e^{iωₙt}', 'E = ħω · Δφ / 2π', '∮ B·dl = μ₀(I + ε₀ dΦ/dt)', 'λ_portal = c / f₀ ≈ 3,7 m', 'k = √(2mE)/ħ  →  ∞ ?'];
      L.forEach((s, i) => x.fillText(s, 60, 90 + i * 96));
    }
  });
}

// ---------- personagens no 3D ----------
export class Actor {
  constructor(name, scale = 1) {
    this.name = name; this.spec = CAST[name];
    this.canvas = document.createElement('canvas'); this.canvas.width = CW; this.canvas.height = CH; this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    const k = this.spec.kid ? .72 : 1; this.h = 2.05 * scale * k; this.w = this.h * CW / CH;
    const geo = new THREE.PlaneGeometry(this.w, this.h); geo.translate(0, this.h / 2 - this.h * (24 / CH), 0);
    this.mat = new THREE.MeshStandardMaterial({ map: this.tex, emissive: 0xffffff, emissiveMap: this.tex, emissiveIntensity: .32, transparent: true, alphaTest: .5, roughness: 1, metalness: 0, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: .5 });
    this.group = new THREE.Group(); this.group.add(this.mesh);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(this.w * .32, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .28, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = .012; sh.scale.y = .45; this.group.add(sh); this.shadow = sh;
    this.state = defaultState();
  }
  draw() { drawChar(this.ctx, this.spec, this.state); this.tex.needsUpdate = true; }
}

// ---------- os cenários ----------
function lights(g, { hemi = [0xdfe8ff, 0x5a4a3a, 1.2], sun = [0xfff2dc, 2.2], dir = [6, 12, 8], target = [0, 0, 0], amb = 0, area = 14 } = {}) {
  const h = new THREE.HemisphereLight(hemi[0], hemi[1], hemi[2]); g.add(h);
  const d = new THREE.DirectionalLight(sun[0], sun[1]); d.position.set(...dir); d.target.position.set(...target); d.castShadow = true;
  d.shadow.mapSize.set(2048, 2048); const c = d.shadow.camera; c.left = -area; c.right = area; c.top = area; c.bottom = -area; c.near = .5; c.far = 60; d.shadow.bias = -.0006; d.shadow.normalBias = .03; d.shadow.radius = 4;
  g.add(d, d.target); if (amb) g.add(new THREE.AmbientLight(0xffffff, amb));
  return { h, d };
}
function room(g, W, D, H, wallMat, floorMat, { ceil = null, back = true, sides = true } = {}) {
  plane(g, W, D, floorMat, 0, 0, 0, 0, -Math.PI / 2);
  if (back) plane(g, W, H, wallMat, 0, H / 2, -D / 2);
  if (sides) { plane(g, D, H, wallMat, -W / 2, H / 2, 0, Math.PI / 2); plane(g, D, H, wallMat, W / 2, H / 2, 0, -Math.PI / 2); }
  if (ceil) plane(g, W, D, mat(ceil), 0, H, 0, 0, Math.PI / 2);
}
function repTex(t, rx, ry) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }

export const SETS = {
  // Sala do trono da Latvéria
  throne() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0x9fb4d8, 0x2a2420, .9], sun: [0xbfd4ff, 1.1], dir: [-6, 14, 10], area: 12 });
    const stone = new THREE.MeshStandardMaterial({ map: repTex(texStone('#5f6a64', 3), 3, 1.4), roughness: .95, flatShading: true });
    const floor = new THREE.MeshStandardMaterial({ map: repTex(texStone('#4a4f4c', 5), 5, 5), roughness: .9 });
    room(g, 18, 16, 8, stone, floor, { ceil: '#2a2e2c' });
    // tapete verde e degraus
    box(g, 2.6, .02, 11, '#2f6b3a', 0, .01, 1.2, { cast: false });
    box(g, 6, .3, 2.4, '#6a716d', 0, .15, -5.6); box(g, 4.6, .3, 1.8, '#7a817d', 0, .45, -5.9);
    // trono
    const T0 = new THREE.Group(); T0.position.set(0, .6, -6.1); g.add(T0);
    box(T0, 1.9, .55, 1.2, '#4a3a2a', 0, .28, 0); box(T0, 1.7, .14, 1.05, '#2f6b3a', 0, .62, .05);
    box(T0, 2.1, 3.4, .3, '#3a2c20', 0, 1.9, -.5); box(T0, 1.6, 2.8, .1, '#2f6b3a', 0, 1.9, -.33);
    for (const s of [-1, 1]) { box(T0, .28, .9, 1.2, '#3a2c20', s * 1, .7, 0); sph(T0, .2, '#c9a646', s * 1.0, 3.7, -.5, 0); }
    cone(T0, .3, .6, '#c9a646', 0, 3.85, -.5, 4);
    // colunas e estandartes
    const flag = new THREE.MeshStandardMaterial({ map: texFlag('#2f6b3a', '#d8b24a'), roughness: 1, side: THREE.DoubleSide });
    for (const s of [-1, 1]) for (const z of [-4, 0, 4]) {
      cyl(g, .45, .5, 8, '#6d7570', s * 5.2, 4, z, 8); box(g, 1.2, .35, 1.2, '#5a625e', s * 5.2, .18, z);
      plane(g, 1.3, 2.6, flag, s * 8.95, 4.4, z, s > 0 ? -Math.PI / 2 : Math.PI / 2);
      // tochas
      box(g, .14, .6, .14, '#3a2c20', s * 4.65, 3.1, z);
      const f = flame(g, s * 4.65, 3.4, z, 1); const pl = new THREE.PointLight(0xff9a4a, 6, 9, 1.6); pl.position.set(s * 4.6, 3.8, z + .3); g.add(pl); fx.push(t => { f.upd(t); pl.intensity = 6 + Math.sin(t * 11 + z) * 1.2; });
    }
    plane(g, 2.2, 4.2, flag, 0, 5.6, -7.95);
    // janelas com luar
    for (const x of [-3.2, 3.2]) { box(g, 1.3, 2.6, .1, '#9ac0ff', x, 4.4, -7.95, { m: { emissive: 0x6a8ac0, emissiveIntensity: 1.2 } }); glow(g, 0x9ac0ff, 3.6, x, 4.4, -7.7, .35); }
    return { g, fx, bg: 0x1b1f22, fog: [0x1b1f22, 14, 40], spots: { throne: [0, 1.22, -5.95], left: [-2.6, 0, -1], right: [2.6, 0, -1], center: [0, 0, 0] } };
  },

  // Escritório de 1962 (inspirado na sala da referência)
  office() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0xfff4e0, 0x6a5040, 1.5], sun: [0xfff0d0, 1.6], dir: [5, 9, 7], area: 9 });
    const wall = new THREE.MeshStandardMaterial({ color: '#8a9a78', roughness: 1, flatShading: true });
    const floor = new THREE.MeshStandardMaterial({ map: repTex(texWood('#9a6a40', '#86582f'), 3, 3), roughness: .8 });
    room(g, 12, 10, 4.6, wall, floor, { ceil: '#e8e0cc' });
    box(g, 12, 1.4, .08, '#5a3a22', 0, .7, -4.96); for (const s of [-1, 1]) box(g, .08, 1.4, 10, '#5a3a22', s * 5.96, .7, 0);
    box(g, 12, .12, .2, '#e8e0cc', 0, 4.5, -4.9);
    // estantes
    const bk = new THREE.MeshStandardMaterial({ map: texBooks(3), roughness: 1 });
    for (const x of [-3.8, 3.8]) {
      box(g, 2.1, 3.3, .6, '#6a4228', x, 1.65, -4.65);
      for (let i = 0; i < 4; i++) { const m = plane(g, 1.9, .7, bk, x, .5 + i * .78, -4.34); m.material = new THREE.MeshStandardMaterial({ map: texBooks(3 + i + (x > 0 ? 9 : 0)), roughness: 1 }); box(g, 2.0, .06, .6, '#5a3820', x, .14 + i * .78, -4.6); }
    }
    // quadros: capas das revistas
    const cov = new THREE.MeshStandardMaterial({ map: coverTex('ff5'), roughness: 1 });
    const cov2 = new THREE.MeshStandardMaterial({ map: coverTex('annual'), roughness: 1 });
    box(g, 1.25, 1.7, .06, '#b08a3a', -1.1, 3.05, -4.93); plane(g, 1.1, 1.55, cov, -1.1, 3.05, -4.89);
    box(g, 1.25, 1.7, .06, '#b08a3a', 1.1, 3.05, -4.93); plane(g, 1.1, 1.55, cov2, 1.1, 3.05, -4.89);
    // mesa, cadeira, luminária
    box(g, 3.2, .12, 1.4, '#7a4a2a', 0, 1.05, -2.6); for (const s of [-1, 1]) box(g, .9, 1.0, 1.3, '#6a3e22', s * 1.1, .5, -2.6);
    box(g, 1, .03, .7, '#3a6a4a', 0, 1.12, -2.5);
    for (let i = 0; i < 5; i++) box(g, .5, .01, .7, '#f4efe2', -.9 + i * .12, 1.13 + i * .004, -2.4, { ry: (i - 2) * .12 });
    box(g, .85, 1.1, .8, '#8a3a2a', 0, .55, -3.7); box(g, .85, 1.2, .2, '#8a3a2a', 0, 1.6, -4.05);
    cyl(g, .12, .16, .06, '#2a5a3a', 1.2, 1.14, -2.8); cyl(g, .02, .02, .55, '#c9a646', 1.2, 1.4, -2.8, 6, { rz: .4 });
    const shade_ = cone(g, .22, .26, '#2a6a3a', 1.05, 1.72, -2.8, 8); shade_.rotation.z = -.9;
    const lp = new THREE.PointLight(0xffe0a0, 3, 5, 1.5); lp.position.set(1.0, 1.55, -2.6); g.add(lp);
    // poltrona e arquivo
    box(g, 1.2, .55, 1.1, '#8a3a2a', -4.5, .45, -1.2); box(g, 1.2, 1, .3, '#8a3a2a', -4.5, 1, -1.7); for (const s of [-1, 1]) box(g, .25, .75, 1.1, '#7a3222', -4.5 + s * .6, .6, -1.2);
    box(g, .8, 1.5, .7, '#5a7a5a', 4.7, .75, -1.4); for (let i = 0; i < 3; i++) box(g, .5, .05, .02, '#c8c8c0', 4.7, .4 + i * .45, -1.04);
    // prancheta de desenho (Jack)
    const pr = new THREE.Group(); pr.position.set(2.7, 0, -1.3); g.add(pr);
    box(pr, .08, 1.3, .08, '#5a3a22', 0, .65, 0); const board = box(pr, 1.5, 1.05, .05, '#f4efe2', 0, 1.55, .1, { rx: -.5 });
    const sk = new THREE.MeshStandardMaterial({ map: canvasTex(512, 360, (x, w, h) => { x.fillStyle = '#f4efe2'; x.fillRect(0, 0, w, h); x.globalAlpha = .9; const p = charPortrait('doom', { armR: .6, elbR: .4, expr: 'angry' }); x.filter = 'grayscale(1) contrast(1.4)'; x.drawImage(p, 140, 10, 170, 340); x.filter = 'none'; x.strokeStyle = '#555'; x.lineWidth = 2; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(330 + i * 18, 40); x.lineTo(320 + i * 20, 330); x.stroke(); } x.font = '34px Bangers'; x.fillStyle = '#333'; x.fillText('DR. DESTINO?', 300, 60); }), roughness: 1 });
    const skm = plane(pr, 1.4, .98, sk, 0, 1.57, .14, 0, -.5);
    // luminária de teto
    cyl(g, .01, .01, .8, '#333', 0, 4.2, -1, 4); cone(g, .5, .3, '#5a6a52', 0, 3.75, -1, 10, { open: true });
    const cl = new THREE.PointLight(0xfff0d0, 5, 9, 1.4); cl.position.set(0, 3.5, -1); g.add(cl);
    // janela
    box(g, .08, 1.8, 1.4, '#cfe4f4', 5.95, 2.6, 1.5, { m: { emissive: 0xaecbe4, emissiveIntensity: .8 } });
    return { g, fx, bg: 0x2a2a28, fog: null, spots: { desk: [0, 0, -1.6], left: [-1.6, 0, -.6], right: [1.6, 0, -.6], board: [2.7, 1.55, -1.2] } };
  },

  // Acampamento romani na Latvéria (noite) — variant 'dusk' para o dia a dia
  village(variant = 'night') {
    const g = new THREE.Group(); const fx = []; const dusk = variant === 'dusk';
    lights(g, dusk ? { hemi: [0xffd0a8, 0x4a3a40, 1.3], sun: [0xffb070, 1.9], dir: [-10, 6, 6], area: 16 } : { hemi: [0x7a90c8, 0x2a2a34, 1.0], sun: [0x9ab4ff, 1.1], dir: [-8, 12, 4], area: 16 });
    const ground = new THREE.MeshStandardMaterial({ color: dusk ? '#6a7a4a' : '#3a4a3a', roughness: 1, flatShading: true });
    const gg = new THREE.PlaneGeometry(80, 60, 30, 20); const pa = gg.attributes.position; const R = rnd(5); for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); const far = Math.max(0, (-y - 8) / 20); pa.setZ(i, (R() - .5) * .3 + far * far * 6 * R()); } gg.computeVertexNormals();
    const gm = new THREE.Mesh(gg, ground); gm.rotation.x = -Math.PI / 2; gm.receiveShadow = true; g.add(gm);
    // montanhas
    const R2 = rnd(11);
    for (let i = 0; i < 14; i++) { const x = -40 + i * 6 + R2() * 3, h = 8 + R2() * 10; cone(g, 5 + R2() * 4, h, dusk ? '#6a6a8a' : '#2a3450', x, h / 2 - .5, -26 - R2() * 6, 5, { ry: R2() * 3, cast: false }); cone(g, 1.6, 2.4, '#e8eef6', x, h - 1.1, -26 - R2() * 0, 5, { cast: false }).position.z = -26.5; }
    // pinheiros
    for (let i = 0; i < 26; i++) { const x = (R2() - .5) * 50, z = -10 - R2() * 12; if (Math.abs(x) < 4 && z > -12) continue; cyl(g, .12, .15, .8, '#4a3020', x, .4, z, 5); cone(g, 1.0, 2.2, dusk ? '#3a5a3a' : '#22382a', x, 1.7, z, 6); cone(g, .75, 1.6, dusk ? '#4a6a42' : '#2a4430', x, 2.7, z, 6); }
    // carroças
    const wag = (x, z, ry, col) => { const w = new THREE.Group(); w.position.set(x, 0, z); w.rotation.y = ry; g.add(w);
      box(w, 3, 1.6, 1.8, col, 0, 1.35, 0); const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 3.2, 8, 1, false, 0, Math.PI), mat('#8a3a2a')); roof.rotation.z = Math.PI / 2; roof.rotation.y = 0; roof.rotation.x = 0; roof.position.y = 2.1; roof.castShadow = true; w.add(roof);
      box(w, .5, .7, .05, '#f0c060', 0, 1.5, .93, { m: { emissive: dusk ? 0x000000 : 0xffa040, emissiveIntensity: .9 } });
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(w, .5, .5, .12, '#5a3a22', sx * 1.0, .5, sz * .95, 10, { rx: Math.PI / 2 });
      box(w, 1, .1, .5, '#5a3a22', 1.9, .9, 0); return w; };
    wag(-5.5, -4, .4, '#b8743a'); wag(5.8, -5, -.5, '#3a7a8a'); wag(-1, -8.5, .05, '#a8963a');
    // fogueira
    for (let i = 0; i < 5; i++) cyl(g, .07, .07, .8, '#4a3020', 1.4 + Math.cos(i) * .1, .08, .4 + Math.sin(i) * .1, 5, { rz: Math.PI / 2, ry: i * 1.2 });
    for (let i = 0; i < 9; i++) sph(g, .15, '#6a6a6a', 1.4 + Math.cos(i / 9 * 6.28) * .55, .08, .4 + Math.sin(i / 9 * 6.28) * .55, 0);
    const f = flame(g, 1.4, .1, .4, 2.2); const fl = new THREE.PointLight(0xff8a3a, dusk ? 4 : 14, 14, 1.4); fl.position.set(1.4, 1.1, .4); fl.castShadow = !dusk; g.add(fl);
    fx.push(t => { f.upd(t); fl.intensity = (dusk ? 4 : 14) + Math.sin(t * 13) * 2 + Math.sin(t * 31) * 1; });
    // lua e estrelas
    if (!dusk) { const moon = new THREE.Mesh(new THREE.CircleGeometry(2, 24), new THREE.MeshBasicMaterial({ color: 0xf4f0d8 })); moon.position.set(12, 15, -30); g.add(moon); glow(g, 0xb8c8ff, 14, 12, 15, -30.2, .4); }
    const sv = []; for (let i = 0; i < 300; i++) sv.push((R2() - .5) * 120, 8 + R2() * 40, -34 - R2() * 5);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3)); g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .25, transparent: true, opacity: dusk ? .0 : .9 })));
    return { g, fx, bg: dusk ? 0xe8a070 : 0x101a33, sky: dusk ? ['#f0a060', '#5a6a9a'] : ['#0b1530', '#2a3a6a'], fog: dusk ? [0xd8a080, 25, 70] : [0x101a33, 18, 60], spots: { fire: [1.4, 0, .4], c: [0, 0, 1.5] } };
  },

  // Quarto do castelo do Barão
  castle() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0x8a90b0, 0x2a1a1a, .8], sun: [0xa8b8ff, .9], dir: [6, 10, 6], area: 10 });
    const stone = new THREE.MeshStandardMaterial({ map: repTex(texStone('#6a6058', 6), 3, 1.2), roughness: .95, flatShading: true });
    const floor = new THREE.MeshStandardMaterial({ map: repTex(texWood('#5a3a26', '#4a2e1c'), 3, 3), roughness: .9 });
    room(g, 13, 10, 6, stone, floor, { ceil: '#2a2420' });
    box(g, 5, .02, 3.4, '#8a2630', 0, .01, -.4, { cast: false });
    // cama com dossel
    const B = new THREE.Group(); B.position.set(-2.4, 0, -3.2); g.add(B);
    box(B, 2.6, .6, 3.2, '#5a3a22', 0, .3, 0); box(B, 2.4, .3, 3, '#e8e0d0', 0, .75, 0); box(B, 2.45, .25, 2.0, '#8a2630', 0, .86, .5);
    box(B, .9, .22, .55, '#f4f0e8', 0, 1.0, -1.15);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(B, .07, .07, 3.4, '#4a2e1c', sx * 1.25, 1.7, sz * 1.55, 6);
    box(B, 2.7, .12, 3.3, '#7a1e28', 0, 3.4, 0); box(B, 2.7, 2.4, .05, '#7a1e28', 0, 2.2, -1.6);
    // tapeçaria, janela, porta
    box(g, 2.2, 2.8, .05, '#7a2a3a', 3, 3.2, -4.95); box(g, 1.8, 2.4, .02, '#c9a646', 3, 3.2, -4.92);
    box(g, 1.2, 2.2, .1, '#8ab0e8', -5.5, 3.4, -4.95, { m: { emissive: 0x5070b0, emissiveIntensity: 1 } }); glow(g, 0x8ab0e8, 3, -5.5, 3.4, -4.8, .3);
    box(g, .1, 3, 1.6, '#4a2e1c', 6.45, 1.5, 1.5);
    // velas
    const cand = (x, y, z) => { cyl(g, .06, .06, .35, '#f0e8d0', x, y + .17, z, 6); const f = flame(g, x, y + .35, z, .5); const pl = new THREE.PointLight(0xffa050, 3, 6, 1.5); pl.position.set(x, y + .6, z); g.add(pl); fx.push((t, sh) => { const k = sh && sh.candleDim ? Math.max(.25, 1 - Math.max(0, (t - sh.candleDim))) : 1; f.upd(t, k); pl.intensity = (3 + Math.sin(t * 9 + x) * .5) * k; }); };
    box(g, .7, 1, .7, '#5a3a22', -.4, .5, -4.2); cand(-.4, 1, -4.2);
    box(g, .7, 1, .7, '#5a3a22', -4.6, .5, -4.2); cand(-4.6, 1, -4.2);
    return { g, fx, bg: 0x15110f, fog: null, spots: { bedside: [-.6, 0, -2.6], door: [5.5, 0, 1.4], c: [1.6, 0, -1] } };
  },

  // Montanhas nevadas — nevasca (noite) ou manhã
  snow(variant = 'storm') {
    const g = new THREE.Group(); const fx = []; const morn = variant === 'morning';
    lights(g, morn ? { hemi: [0xffe8f0, 0x8a9ab8, 1.5], sun: [0xffd8b8, 2.2], dir: [10, 6, 8], area: 14 } : { hemi: [0x7a8ab8, 0x3a4058, 1.1], sun: [0xa8b8e8, 1.1], dir: [-6, 12, 6], area: 14 });
    const sm = new THREE.MeshStandardMaterial({ map: repTex(texSnow(), 8, 8), roughness: 1, flatShading: true });
    const gg = new THREE.PlaneGeometry(90, 70, 40, 30); const pa = gg.attributes.position; const R = rnd(21); for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, Math.sin(x * .3) * .25 + Math.cos(y * .4) * .2 + Math.max(0, -y - 6) * .5 * R() + R() * .15); } gg.computeVertexNormals();
    const gm = new THREE.Mesh(gg, sm); gm.rotation.x = -Math.PI / 2; gm.receiveShadow = true; g.add(gm);
    const R2 = rnd(31);
    for (let i = 0; i < 12; i++) { const x = -45 + i * 8 + R2() * 4, h = 14 + R2() * 12; cone(g, 7 + R2() * 4, h, morn ? '#b8c0d8' : '#55607a', x, h / 2 - 1, -32 - R2() * 6, 5, { ry: R2() * 3, cast: false }); }
    for (let i = 0; i < 40; i++) { const x = (R2() - .5) * 46, z = -2 - R2() * 22; if (Math.abs(x) < 3.5 && z > -9) continue; const s = .8 + R2() * .7; cyl(g, .12 * s, .15 * s, .8 * s, '#4a3020', x, .4 * s, z, 5); cone(g, 1.1 * s, 2.2 * s, '#2e4a3e', x, 1.6 * s, z, 6); cone(g, 1.12 * s, .7 * s, '#eef4fa', x, 2.35 * s, z, 6); cone(g, .8 * s, 1.6 * s, '#36584a', x, 2.9 * s, z, 6); cone(g, .5 * s, .6 * s, '#eef4fa', x, 3.6 * s, z, 6); }
    for (let i = 0; i < 14; i++) sph(g, .4 + R2() * .7, '#8a909a', (R2() - .5) * 20, .1, -1 - R2() * 10, 0, { sy: .6 });
    // flocos
    const N = 2200, pos = new Float32Array(N * 3), seed = []; for (let i = 0; i < N; i++) { seed.push([R2() * 30 - 15, R2() * 12, R2() * 22 - 16, R2()]); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: morn ? .06 : .09, transparent: true, opacity: morn ? .6 : .95, depthWrite: false })); pts.frustumCulled = false; g.add(pts);
    const wind = morn ? .3 : 4.5, fall = morn ? .4 : 2.2;
    fx.push(t => { for (let i = 0; i < N; i++) { const s = seed[i]; pos[i * 3] = ((s[0] + t * wind + Math.sin(t * 2 + s[3] * 9) * .4) % 30 + 30) % 30 - 15; pos[i * 3 + 1] = ((s[1] - t * fall * (0.7 + s[3] * .6)) % 12 + 12) % 12; pos[i * 3 + 2] = s[2]; } pg.attributes.position.needsUpdate = true; });
    return { g, fx, bg: morn ? 0xf0d8d8 : 0x4a5674, sky: morn ? ['#f4c8b8', '#a8c0e8'] : ['#2a3450', '#6a7a9a'], yBase: .28, fog: morn ? [0xf0dcdc, 14, 60] : [0x6a7898, 6, 34], spots: { c: [0, 0, 0] } };
  },

  // Interior da carroça (baú da mãe)
  caravan() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0xffd8b0, 0x3a2418, .7], sun: [0xffc890, .8], dir: [3, 6, 6], area: 6 });
    const wood = new THREE.MeshStandardMaterial({ map: repTex(texWood('#8a5530', '#74472a'), 2, 2), roughness: .9 });
    room(g, 7, 6, 3.4, wood, wood, { ceil: '#5a3a22' });
    for (let i = -3; i <= 3; i++) box(g, .12, .12, 6, '#4a2e1c', i, 3.3, 0);
    // prateleiras com potes e ervas
    box(g, 3, .08, .4, '#5a3820', -1.5, 2.1, -2.8); for (let i = 0; i < 6; i++) cyl(g, .12, .14, .3, ['#6a8a5a', '#a86a3a', '#5a5a8a'][i % 3], -2.7 + i * .45, 2.3, -2.8, 7);
    for (let i = 0; i < 5; i++) { cyl(g, .01, .01, .5, '#3a2a1a', 1 + i * .4, 3.0, -2.6, 4); cone(g, .1, .3, '#6a8a4a', 1 + i * .4, 2.65, -2.6, 5); }
    // cama/colchão
    box(g, 2.4, .5, 1.6, '#7a4a2a', 2.1, .25, -1.9); box(g, 2.3, .2, 1.5, '#a8563a', 2.1, .6, -1.9);
    // lamparina
    cyl(g, .12, .15, .25, '#c9a646', -2.6, 2.45, -1.6, 8); const lf = flame(g, -2.6, 2.55, -1.6, .5); const ll = new THREE.PointLight(0xffb060, 4, 7, 1.4); ll.position.set(-2.6, 2.9, -1.4); g.add(ll); fx.push(t => lf.upd(t));
    // baú
    const C = new THREE.Group(); C.position.set(0, 0, -1.4); g.add(C);
    box(C, 1.6, .75, .95, '#5a3a22', 0, .38, 0); box(C, 1.65, .08, 1.0, '#c9a646', 0, .74, 0); box(C, .2, .78, 1.0, '#c9a646', -.5, .38, 0); box(C, .2, .78, 1.0, '#c9a646', .5, .38, 0);
    const lidPivot = new THREE.Group(); lidPivot.position.set(0, .78, -.48); C.add(lidPivot);
    box(lidPivot, 1.6, .15, .95, '#6a4428', 0, .07, .47);
    // conteúdo mágico
    const book = box(C, .5, .1, .38, '#5a2e6a', -.2, .72, .05, { ry: .3 }); const orb = sph(C, .14, '#b07aff', .3, .82, .05, 1, { m: { emissive: 0x9a5aff, emissiveIntensity: 1.5 } });
    const gl = glow(C, 0xb070ff, 3.5, 0, 1.2, 0, 0); const pl = new THREE.PointLight(0xb070ff, 0, 7, 1.3); pl.position.set(0, 1.4, 0); C.add(pl);
    // faíscas
    const sp = []; for (let i = 0; i < 26; i++) { const s = glow(C, 0xd8b0ff, .18, 0, 0, 0, 0); sp.push([s, Math.random() * 6.28, Math.random()]); }
    fx.push((t, sh) => { const o = sh && sh.chestOpen !== undefined ? Math.max(0, Math.min(1, (t - sh.chestOpen) / 1.2)) : 0; lidPivot.rotation.x = -o * 1.7; gl.material.opacity = o * (.6 + .15 * Math.sin(t * 5)); pl.intensity = o * (9 + Math.sin(t * 6) * 2); orb.position.y = .82 + o * (.3 + .05 * Math.sin(t * 3)); sp.forEach(([s, a, r]) => { const u = (t * .4 + r) % 1; s.position.set(Math.cos(a + t) * (.3 + u * .5), .8 + u * 1.6, Math.sin(a + t) * (.3 + u * .4)); s.material.opacity = o * (1 - u); }); });
    // janela redonda
    return { g, fx, bg: 0x20140c, fog: null, spots: { chest: [0, 0, -1.4], c: [0, 0, .2] } };
  },

  // Campus universitário nos EUA
  campus() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0xd8ecff, 0x6a7a4a, 1.5], sun: [0xfff2d8, 2.6], dir: [8, 14, 10], area: 16 });
    const grass = new THREE.MeshStandardMaterial({ color: '#7aa85a', roughness: 1 }); plane(g, 80, 60, grass, 0, 0, 0, 0, -Math.PI / 2);
    box(g, 3.2, .03, 30, '#d8ccb0', 0, .015, 4, { cast: false }); box(g, 40, .03, 2.6, '#d8ccb0', 0, .016, -2, { cast: false });
    // prédio de tijolo
    const brick = new THREE.MeshStandardMaterial({ map: repTex(texBrick(), 6, 2), roughness: .95 });
    const bld = new THREE.Mesh(new THREE.BoxGeometry(26, 9, 6), brick); bld.position.set(0, 4.5, -8); bld.castShadow = bld.receiveShadow = true; g.add(bld);
    box(g, 27, .5, 6.6, '#e8e0cc', 0, 9.2, -8); cone(g, 6, 3, '#e8e0cc', 0, 10.9, -5.2, 3, { ry: Math.PI / 6 }).scale.set(1, 1, .35);
    for (let i = 0; i < 6; i++) cyl(g, .35, .38, 6, '#f2ece0', -3.75 + i * 1.5, 3, -4.6, 10);
    box(g, 9.6, .6, 1.2, '#efe8d8', 0, 6.3, -4.6); box(g, 10, .3, 2.6, '#cfc6b4', 0, .15, -4.4);
    box(g, 1.8, 3, .1, '#5a3a22', 0, 1.5, -4.95);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let r = 0; r < 2; r++) { const x = s * (6.5 + i * 2), y = 2.6 + r * 3.5; box(g, 1.2, 1.9, .1, '#a8c8e0', x, y, -4.95, { m: { emissive: 0x2a3a4a, emissiveIntensity: .3 } }); box(g, 1.4, .15, .2, '#e8e0cc', x, y - 1.05, -4.9); }
    // árvores e postes
    const R = rnd(41); for (const [x, z] of [[-6, 2], [6.5, 1.5], [-9, 6], [9, 7], [-13, 0], [13, 0]]) { cyl(g, .25, .32, 2.4, '#6a4a2e', x, 1.2, z, 6); sph(g, 1.6, '#5a9a4a', x, 3.4, z, 1); sph(g, 1.1, '#6aaa52', x + .7, 4.1, z + .3, 1); }
    for (const x of [-2.6, 2.6]) { cyl(g, .07, .09, 3.4, '#2a2e34', x, 1.7, 1.8, 6); sph(g, .22, '#fff4d0', x, 3.5, 1.8, 1, { m: { emissive: 0xfff0c0, emissiveIntensity: .6 } }); }
    // bancos
    for (const x of [-4.5, 4.5]) { box(g, 2, .1, .6, '#8a5a36', x, .55, -1.2); box(g, 2, .5, .08, '#8a5a36', x, .85, -1.45); }
    return { g, fx, bg: 0x9ccaf0, sky: ['#7ab4e8', '#d8ecf8'], fog: [0xc8e0f4, 30, 90], spots: { door: [0, 0, -3.6], c: [0, 0, 0] } };
  },

  // Laboratório circular com a máquina (homenagem à referência)
  lab(variant = 'ok') {
    const g = new THREE.Group(); const fx = []; const broken = variant === 'broken';
    lights(g, { hemi: [0x9ab8d0, 0x1a2a34, broken ? .5 : 1.0], sun: [0xc8e0ff, broken ? .4 : 1.0], dir: [4, 10, 8], area: 9 });
    const panel = new THREE.MeshStandardMaterial({ color: broken ? '#2e3a40' : '#3e5a68', roughness: .9, flatShading: true, side: THREE.BackSide });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 6, 16, 1, true), panel); wall.position.y = 3; wall.receiveShadow = true; g.add(wall);
    plane(g, 18, 18, mat(broken ? '#2a3238' : '#3a4a52'), 0, 0, 0, 0, -Math.PI / 2);
    const ceil = new THREE.Mesh(new THREE.CircleGeometry(8, 16), mat('#2a3a42')); ceil.rotation.x = Math.PI / 2; ceil.position.y = 6; g.add(ceil);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; box(g, .35, 6, .35, '#4e6a78', Math.cos(a) * 7.8, 3, Math.sin(a) * 7.8, { ry: -a }); }
    for (const y of [1.2, 4.6]) { const r = new THREE.Mesh(new THREE.TorusGeometry(7.6, .12, 6, 32), mat('#5a7a88')); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); }
    // canos
    for (const [x, z, rz] of [[-3, -6, .3], [4, -5.5, -.25]]) cyl(g, .18, .18, 9, '#5a7a88', x, 4.8, z, 8, { rz: Math.PI / 2 + rz });
    // máquina cilíndrica
    const Mg = new THREE.Group(); Mg.position.set(-2.4, 0, -3.4); g.add(Mg);
    cyl(Mg, 1.7, 1.9, .5, '#3a4e5a', 0, .25, 0, 16); cyl(Mg, 1.6, 1.6, .4, '#2e3e48', 0, 5.6, 0, 16);
    const core = cyl(Mg, 1.25, 1.25, 4.8, '#7ae8ff', 0, 3, 0, 20, { m: { emissive: 0x4ad8ff, emissiveIntensity: broken ? .05 : 1.6 }, cast: false });
    for (const y of [1.1, 2.4, 3.7, 5.0]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.35, .12, 8, 24), mat('#2e3e48')); r.rotation.x = Math.PI / 2; r.position.y = y; Mg.add(r); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(Mg, .14, 4.8, .14, '#2e3e48', Math.cos(a) * 1.33, 3, Math.sin(a) * 1.33); }
    const cg = glow(Mg, 0x6ae0ff, 7, 0, 3, 1.2, broken ? 0 : .45); const cl = new THREE.PointLight(0x5ad8ff, broken ? 0 : 14, 12, 1.4); cl.position.set(0, 3, 1.6); Mg.add(cl);
    // console com alavanca e telas
    const Cn = new THREE.Group(); Cn.position.set(2.4, 0, -2.6); Cn.rotation.y = -.4; g.add(Cn);
    box(Cn, 2.4, 1.1, 1, '#4a5a64', 0, .55, 0); box(Cn, 2.4, .1, 1.1, '#5a6a74', 0, 1.12, 0, { rx: -.2 });
    for (let i = 0; i < 6; i++) sph(Cn, .07, ['#e04a3a', '#4ae07a', '#e0c03a'][i % 3], -.9 + i * .35, 1.2, .1, 0, { m: { emissive: [0xe04a3a, 0x4ae07a, 0xe0c03a][i % 3], emissiveIntensity: 1 } });
    const lev = new THREE.Group(); lev.position.set(.8, 1.15, .2); Cn.add(lev); cyl(lev, .04, .04, .6, '#aab', 0, .3, 0, 6); sph(lev, .1, '#e04a3a', 0, .62, 0, 1);
    const eq = new THREE.MeshStandardMaterial({ map: screenTex('eq'), roughness: 1, emissive: 0xffffff, emissiveMap: screenTex('eq'), emissiveIntensity: .25 });
    box(g, 4.4, 2.6, .12, '#2a3a2a', 3.6, 2.9, -6.0, { ry: -.45 }); plane(g, 4.1, 2.35, eq, 3.62, 2.9, -5.9, -.45);
    // tela tipo radar (como na referência)
    const sc = new THREE.MeshBasicMaterial({ map: screenTex('grid') }); box(g, 2.2, 1.4, .1, '#2a3a42', -5.6, 2.8, -4.6, { ry: .9 }); plane(g, 2, 1.25, sc, -5.54, 2.8, -4.52, .9);
    // alarme
    const alarm = new THREE.PointLight(0xff2a2a, 0, 16, 1.2); alarm.position.set(0, 5, 0); g.add(alarm);
    // fumaça/faíscas (versão destruída)
    const smoke = []; if (broken) { for (let i = 0; i < 18; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x555a60, transparent: true, opacity: .35, depthWrite: false })); s.position.set(-2.4 + (Math.random() - .5) * 3, Math.random() * 5, -3 + (Math.random() - .5) * 3); s.scale.setScalar(2 + Math.random() * 3); g.add(s); smoke.push([s, Math.random()]); } core.material = mat('#2a3a40'); box(g, .9, .3, .7, '#3a4a54', -.4, .15, -1.8, { ry: .6, rz: .3 }); box(g, .5, .2, .9, '#3a4a54', 1, .1, -.6, { ry: -.3 }); box(g, 1.6, .1, .8, '#5a6a74', -1, .05, .3, { ry: .2 }); }
    const sparks = []; for (let i = 0; i < 20; i++) { const s = glow(g, 0xffd070, .25, 0, 0, 0, 0); sparks.push([s, Math.random() * 6.28, Math.random()]); }
    fx.push((t, sh) => {
      const on = sh && sh.machineOn !== undefined ? Math.max(0, t - sh.machineOn) : -1;
      const flick = on > 0 ? 1 + Math.sin(t * 40) * .3 * Math.min(1, on) : 1;
      if (!broken) { core.material.emissiveIntensity = 1.6 * flick + (on > 0 ? on * .8 : 0); cl.intensity = 14 * flick + (on > 0 ? on * 10 : 0); cg.material.opacity = .45 + (on > 0 ? Math.min(.5, on * .2) : 0); core.material.color.setHex(on > 0 && Math.sin(t * 20) > 0 ? 0xd0a0ff : 0x7ae8ff); }
      alarm.intensity = on > 0 ? (Math.sin(t * 10) > 0 ? 20 : 0) : 0;
      lev.rotation.x = sh && sh.lever !== undefined ? -Math.min(1, Math.max(0, (t - sh.lever) * 3)) * 1.2 : 0;
      smoke.forEach(([s, r]) => { s.position.y = ((r * 6 + t * .5) % 6); s.material.opacity = .35 * (1 - s.position.y / 6); });
      sparks.forEach(([s, a, r]) => { const u = (t * 1.5 + r) % 1; const act = broken ? 1 : (on > 1.2 ? 1 : 0); s.position.set(-2.4 + Math.cos(a) * u * 1.8, 2 + Math.sin(a * 3) * 1.5 - u * u * 2, -3.4 + 1.3 + Math.sin(a) * u); s.material.opacity = act * (1 - u) * (broken ? (Math.sin(t * 7 + a) > .6 ? 1 : 0) : 1); });
    });
    return { g, fx, bg: 0x1a2a34, fog: broken ? [0x2a3036, 6, 22] : null, spots: { machine: [-2.4, 0, -3.4], console: [2.2, 0, -1.8], c: [0, 0, 0] } };
  },

  // Tibete: mosteiro nas montanhas
  tibet() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0xe0ecff, 0x7a8098, 1.4], sun: [0xfff0dc, 2.4], dir: [-10, 12, 8], area: 18 });
    const sm = new THREE.MeshStandardMaterial({ map: repTex(texSnow(), 8, 8), roughness: 1, flatShading: true });
    const gg = new THREE.PlaneGeometry(90, 70, 30, 24); const pa = gg.attributes.position; const R = rnd(51); for (let i = 0; i < pa.count; i++) pa.setZ(i, R() * .3); gg.computeVertexNormals(); const gm = new THREE.Mesh(gg, sm); gm.rotation.x = -Math.PI / 2; gm.receiveShadow = true; g.add(gm);
    const R2 = rnd(61); for (let i = 0; i < 10; i++) { const x = -45 + i * 10 + R2() * 4, h = 20 + R2() * 14; cone(g, 9, h, '#8a94b0', x, h / 2 - 1, -40, 5, { ry: R2() * 3, cast: false }); cone(g, 3.5, h * .35, '#f4f8fc', x, h * .83 - 1, -39.6, 5, { cast: false }); }
    // mosteiro
    const Mo = new THREE.Group(); Mo.position.set(0, 0, -12); g.add(Mo);
    box(Mo, 14, 4, 5, '#f0ece2', 0, 2, 0); box(Mo, 14.4, .5, 5.4, '#8a2a22', 0, 4.1, 0); box(Mo, 9, 3, 4, '#f0ece2', 0, 5.8, -.4); box(Mo, 9.4, .5, 4.4, '#8a2a22', 0, 7.4, -.4);
    cone(Mo, 3.6, 2.2, '#d8a83a', 0, 8.7, -.4, 4, { ry: Math.PI / 4 }); cyl(Mo, .1, .1, 1.2, '#d8a83a', 0, 10.2, -.4, 6);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) box(Mo, .8, 1.2, .1, '#3a2a22', s * (2 + i * 1.8), 2.2, 2.52);
    box(Mo, 1.8, 2.6, .1, '#8a2a22', 0, 1.3, 2.52); for (let i = 0; i < 4; i++) box(Mo, 4, .25, 1, '#d8d0c0', 0, .12 + i * .1, 3 + i * .6);
    // bandeiras de oração
    const cols = ['#3a6ad8', '#f0f0f0', '#d83a2a', '#3aa84a', '#e8c83a'];
    for (const [x0, x1] of [[-8, -1], [1, 8]]) for (let i = 0; i < 10; i++) { const u = i / 10, x = x0 + (x1 - x0) * u, y = 5.2 - Math.sin(u * Math.PI) * 1.0; const f = box(g, .45, .55, .02, cols[i % 5], x, y - .3, -9, { cast: false }); fx.push(t => { f.rotation.x = Math.sin(t * 3 + i) * .3; }); }
    for (const x of [-8, 8]) cyl(g, .08, .08, 6, '#6a4a2e', x, 3, -9, 6);
    return { g, fx, yBase: .15, bg: 0xb8cce8, sky: ['#6a9ad8', '#e8f0f8'], fog: [0xdce6f4, 30, 90], spots: { c: [0, 0, 0] } };
  },

  // Forja do mosteiro (máscara em brasa)
  forge() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0x8a7a90, 0x2a1a10, .6], sun: [0xffc8a0, .7], dir: [5, 9, 6], area: 8 });
    const stone = new THREE.MeshStandardMaterial({ map: repTex(texStone('#6a5a4e', 8), 3, 1.2), roughness: .95, flatShading: true });
    room(g, 12, 10, 5, stone, mat('#4a4038'), { ceil: '#2a2018' });
    // fornalha
    box(g, 3, 2.4, 1.6, '#5a4a40', -3.5, 1.2, -4.1); box(g, 1.8, 1.1, .1, '#ff8a2a', -3.5, .9, -3.28, { m: { emissive: 0xff6a1a, emissiveIntensity: 2.2 } });
    cyl(g, .6, .9, 3, '#4a3a30', -3.5, 3.9, -4.3, 6);
    const fg = glow(g, 0xff7a2a, 4.5, -3.5, 1, -3, .6); const fl = new THREE.PointLight(0xff7a2a, 20, 14, 1.3); fl.position.set(-3.2, 1.4, -2.4); fl.castShadow = true; g.add(fl);
    // bigorna + máscara
    box(g, .7, .7, .5, '#2a2a2e', 0, .35, -1.6); box(g, 1.3, .35, .55, '#3a3a40', 0, .85, -1.6); cone(g, .17, .5, '#3a3a40', .85, .87, -1.6, 6).rotation.z = -Math.PI / 2;
    const mtex = canvasTex(256, 320, (x) => { const g2 = x.createRadialGradient(128, 150, 10, 128, 150, 150); g2.addColorStop(0, '#fff2a0'); g2.addColorStop(.5, '#ff9a2a'); g2.addColorStop(1, '#c83a0a'); x.beginPath(); x.ellipse(128, 160, 110, 145, 0, 0, Math.PI * 2); x.fillStyle = g2; x.fill(); x.lineWidth = 8; x.strokeStyle = '#8a2a08'; x.stroke(); x.fillStyle = '#3a0e04'; x.beginPath(); x.roundRect(52, 110, 62, 36, 12); x.roundRect(142, 110, 62, 36, 12); x.fill(); x.beginPath(); x.roundRect(80, 230, 96, 26, 6); x.fill(); x.fillStyle = '#ffb860'; x.beginPath(); x.moveTo(128, 120); x.lineTo(112, 200); x.lineTo(144, 200); x.fill(); });
    const mask = new THREE.Mesh(new THREE.PlaneGeometry(.5, .62), new THREE.MeshBasicMaterial({ map: mtex, transparent: true, alphaTest: .4, side: THREE.DoubleSide })); mask.position.set(0, 1.32, -1.5); mask.rotation.x = -.35; g.add(mask);
    const mg = glow(g, 0xff7a2a, 2.2, 0, 1.32, -1.35, .55);
    // armadura no suporte
    const A = new THREE.Group(); A.position.set(3.3, 0, -3.6); g.add(A);
    cyl(A, .06, .06, 2.4, '#4a3a30', 0, 1.2, 0, 6); box(A, 1.1, .1, .1, '#4a3a30', 0, 2.1, 0);
    box(A, .9, 1.1, .45, '#8d969e', 0, 1.6, 0, { m: { metalness: .5, roughness: .4 } }); box(A, .95, .2, .5, '#c9a646', 0, 1.0, 0); box(A, .5, .4, .3, '#8d969e', -.55, 1.95, 0, { m: { metalness: .5, roughness: .4 } }); box(A, .5, .4, .3, '#8d969e', .55, 1.95, 0, { m: { metalness: .5, roughness: .4 } });
    const cape = box(A, 1.4, 2.2, .06, '#2a5e33', 0, 1.2, -.3);
    // martelo, ferramentas
    box(g, .9, .06, .2, '#5a3a22', .4, .95, -1.95, { ry: .5 }); box(g, .3, .2, .2, '#2a2a2e', .75, .97, -2.15, { ry: .5 });
    fx.push((t, sh) => { fl.intensity = 20 + Math.sin(t * 7) * 3 + Math.sin(t * 19) * 2; fg.material.opacity = .55 + .1 * Math.sin(t * 9); const taken = sh && sh.maskTaken !== undefined && t > sh.maskTaken; mask.visible = mg.visible = !taken; });
    // brasas
    const em = []; for (let i = 0; i < 24; i++) { const s = glow(g, 0xffa040, .14, 0, 0, 0, 0); em.push([s, Math.random(), Math.random() - .5]); }
    fx.push(t => em.forEach(([s, r, d]) => { const u = (t * .35 + r) % 1; s.position.set(-3.5 + d * 2 + Math.sin(t + r * 9) * .3, .8 + u * 4, -3 + d); s.material.opacity = (1 - u) * .9; }));
    return { g, fx, bg: 0x1a120c, fog: [0x1a120c, 8, 24], spots: { anvil: [0, 0, -1.2], c: [0, 0, 0] } };
  },

  // Estúdio com telão (como a sala com mapa da referência)
  studio() {
    const g = new THREE.Group(); const fx = [];
    lights(g, { hemi: [0xb8d4f0, 0x2a3a48, 1.2], sun: [0xe0ecff, 1.4], dir: [4, 10, 8], area: 10 });
    const panel = new THREE.MeshStandardMaterial({ color: '#4a6a80', roughness: .9, flatShading: true, side: THREE.BackSide });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 6, 18, 1, true, Math.PI * .5, Math.PI), panel); wall.position.set(0, 3, 0); wall.rotation.y = Math.PI; wall.receiveShadow = true; g.add(wall);
    plane(g, 22, 18, mat('#3e5664'), 0, 0, 0, 0, -Math.PI / 2);
    for (let i = 0; i < 10; i++) { const a = Math.PI * (.5 + i / 9); box(g, .3, 6, .3, '#5a7a90', Math.cos(a) * 8.8 * -1, 3, -Math.abs(Math.sin(a)) * 8.8, { ry: a }); }
    for (const y of [1.0, 4.8]) cyl(g, .12, .12, 18, '#6a8aa0', 0, y, -8.2, 8, { rz: Math.PI / 2 });
    // tubo de luz (homenagem à referência)
    cyl(g, 1.2, 1.2, 5, '#9ae8ff', -5.5, 2.9, -4.5, 16, { m: { emissive: 0x6ad8ff, emissiveIntensity: 1.3 }, cast: false }); for (const y of [.8, 2.2, 3.6, 5.0]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.28, .1, 6, 20), mat('#2e3e48')); r.rotation.x = Math.PI / 2; r.position.set(-5.5, y, -4.5); g.add(r); }
    cyl(g, 1.8, 2, .5, '#2e3e48', -5.5, .25, -4.5, 16); glow(g, 0x6ae0ff, 6, -5.5, 3, -3.4, .35); const tl = new THREE.PointLight(0x6ad8ff, 10, 10, 1.4); tl.position.set(-5, 3, -3); g.add(tl);
    // telão
    box(g, 6.6, 3.9, .25, '#1a2a38', 1.4, 3.1, -7.4);
    const scr = new THREE.MeshBasicMaterial({ map: screenTex('map') }); const sm = plane(g, 6.2, 3.5, scr, 1.4, 3.1, -7.26);
    box(g, 1.6, 1, .6, '#2a3a48', 1.4, .5, -7);
    const cache = {};
    fx.push((t, sh) => { const k = (sh && sh.screen) || 'map'; if (sm._k !== k) { sm._k = k; sm.material.map = cache[k] ||= screenTex(k); sm.material.needsUpdate = true; } });
    return { g, fx, bg: 0x1e2e3a, fog: null, spots: { c: [0, 0, 0] } };
  },
};

// tela "radar" usada no laboratório
const _st = screenTex; export { _st };

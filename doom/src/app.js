// Motor: monta cada quadro (cena 3D + recortes dos personagens + letreiros/legendas) a partir da linha do tempo.
import * as THREE from 'three';
import { SETS, Actor } from './sets.js';
import { SHOTS, CARDS } from './shots.js';

const TL = window.TL; const W = 1920, H = 1080;
const SCALE = window.RENDER_SCALE || 1; const RW = Math.round(W * SCALE), RH = Math.round(H * SCALE);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(45, W / H, .05, 300);

const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const SPK_ACTOR = { D: ['doom'], V: ['victorKid', 'victor', 'victorLab', 'victorTeen'], W: ['werner'], R: ['reed'], B: ['baron'] };
const SPK_NAME = { D: 'Doutor Destino', V: 'Victor', W: 'Werner', R: 'Reed Richards', B: 'O Barão' };

// ---------- cenários (construídos sob demanda) ----------
const built = {};
function getSet(key) {
  if (built[key]) return built[key];
  const [name, variant] = key.split(':'); const s = SETS[name](variant); s.g.visible = false; scene.add(s.g);
  if (s.sky) { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, s.sky[0]); g.addColorStop(1, s.sky[1]); x.fillStyle = g; x.fillRect(0, 0, 4, 256); s.skyTex = new THREE.CanvasTexture(c); s.skyTex.colorSpace = THREE.SRGBColorSpace; }
  return (built[key] = s);
}
// ---------- atores ----------
const pool = {};
function actor(name, idx) { const k = name + '#' + idx; if (!pool[k]) { pool[k] = new Actor(name); scene.add(pool[k].group); } return pool[k]; }

function resolveT(v, dur) { return v < 0 ? dur + v : v; }
function applyKeys(st, keys, u, dur) { if (!keys) return; for (const [kt, ch] of keys) if (u >= resolveT(kt, dur)) Object.assign(st, ch); }
function rng(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }

function itemAt(t) { const its = TL.items; let lo = 0, hi = its.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (its[m].start <= t) lo = m; else hi = m - 1; } return lo; }
function speakingMouth(it, t) {
  if (it.kind !== 'seg') return 0; const u = t - it.a0; if (u < 0 || u > it.adur) return 0;
  const i = Math.floor(u * TL.fps); const e = it.env[i] || 0; const e2 = it.env[i + 1] || 0; return Math.min(1, (e * .6 + e2 * .4) * 1.15);
}

let lastSetKey = null;
function frame(t) {
  const idx = itemAt(t); const it = TL.items[idx];
  // cartões de capítulo usam o cenário do plano seguinte como fundo
  let shotId = it.id; let S = SHOTS[shotId];
  if (!S && it.kind === 'card') { const nx = TL.items[idx + 1]; S = SHOTS[nx.id]; }
  const dur = it.end - it.start, u = t - it.start;
  const setKey = S.set; const set = getSet(setKey);
  for (const k in built) built[k].g.visible = k === setKey;
  scene.background = set.skyTex || new THREE.Color(set.bg);
  scene.fog = set.fog ? new THREE.Fog(set.fog[0], set.fog[1], set.fog[2]) : null;
  const fxs = Object.assign({}, S.fx || {}); for (const k in fxs) if (typeof fxs[k] === 'number') fxs[k] = resolveT(fxs[k], dur) ;
  set.fx.forEach(f => f(t, Object.fromEntries(Object.entries(fxs).map(([k, v]) => [k, typeof v === 'number' ? v + it.start : v]))));

  // câmera
  const k = ease(u / dur); const c0 = S.cam, c1 = S.cam2 || S.cam;
  const p = new THREE.Vector3(c0[0] + (c1[0] - c0[0]) * k, c0[1] + (c1[1] - c0[1]) * k, c0[2] + (c1[2] - c0[2]) * k);
  const l = new THREE.Vector3(c0[3] + (c1[3] - c0[3]) * k, c0[4] + (c1[4] - c0[4]) * k, c0[5] + (c1[5] - c0[5]) * k);
  if (S.shake) { const [a, b, amp, grow] = S.shake; if (u >= a && u <= b) { const g = grow ? Math.min(3, 1 + (u - a) * grow) : 1; p.x += (Math.sin(t * 61) + Math.sin(t * 37)) * amp * g; p.y += Math.sin(t * 53) * amp * g; } }
  if (S.flashIn && u < .6) { p.x += Math.sin(t * 70) * .04 * (1 - u / .6); }
  camera.position.copy(p); camera.lookAt(l); camera.fov = S.fov || 45; camera.updateProjectionMatrix();

  // elenco
  for (const a in pool) pool[a].group.visible = false;
  const counts = {};
  (window.NO_CAST ? [] : (S.cast || [])).forEach((cd, ci) => {
    counts[cd.a] = (counts[cd.a] || 0) + 1; const A = actor(cd.a, counts[cd.a]); A.group.visible = true;
    const st = A.state; Object.assign(st, { mouth: 0, blink: 0, armL: .12, armR: .12, elbL: .15, elbR: .15, expr: 'neutral', look: 0, lookY: 0, walk: 0, walking: false, sit: !!cd.sit, eyesClosed: false, prop: null, propL: null, glowEyes: 0, lids: .32, fistL: false, fistR: false, maskHot: false, fall: 0, flip: !!cd.flip, t });
    Object.assign(st, cd.st || {}); applyKeys(st, cd.keys, u, dur);
    if (S.keysAll) for (const [kt, ch] of S.keysAll) if (ch.a === cd.a && u >= resolveT(kt, dur)) { const { a, ...rest } = ch; Object.assign(st, rest); }
    // piscar
    const bp = (t + ci * 1.7 + rng(ci) * 3) % 3.6; if (bp < .13) st.blink = 1;
    // fala
    if (cd.talk && it.kind === 'seg') st.mouth = speakingMouth(it, t);
    let x = 0, z = 0, y = (cd.y || 0) + (set.yBase || 0);
    if (cd.at) { x = cd.at[0]; z = cd.at[1]; }
    if (cd.move) { const [[x0, z0], [x1, z1], m0, m1r] = cd.move; const m1 = m1r === 0 && Object.is(m1r, -0) ? dur : resolveT(m1r, dur); const kk = Math.max(0, Math.min(1, (u - m0) / (m1 - m0))); x = x0 + (x1 - x0) * kk; z = z0 + (z1 - z0) * kk; if (kk > 0 && kk < 1) { st.walking = true; st.walk = u * 9; y += Math.abs(Math.sin(u * 9)) * .04; } }
    // respiração
    const breathe = Math.sin(t * 2.2 + ci) * .006;
    A.group.position.set(x, y, z); A.mesh.scale.set(st.flip ? -1 : 1, 1 + breathe, 1); A.mesh.rotation.set(0, 0, 0); A.mesh.position.set(0, 0, 0);
    if (cd.shiver) { A.mesh.position.x += Math.sin(t * 47 + ci) * cd.shiver; }
    // olhar para a câmera (só giro em Y)
    A.group.rotation.set(0, Math.atan2(camera.position.x - x, camera.position.z - z), 0);
    A.shadow.visible = true; A.mat.opacity = 1; A.mat.transparent = true;
    if (cd.lying) { A.group.position.set(cd.lying[0], cd.lying[1], cd.lying[2]); A.group.rotation.set(-1.05, 0, 0); A.shadow.visible = false; }
    if (cd.lying2) { A.group.position.set(cd.lying2[0], cd.lying2[1] + (set.yBase || 0), cd.lying2[2]); A.group.rotation.set(0, 0, 0); A.mesh.rotation.set(0, 0, Math.PI / 2 * .97); A.mesh.position.set(1.0, 0, 0); A.shadow.visible = false; }
    if (st.fall) { const fk = ease((u - resolveT(cd.keys.find(k => k[1].fall)[0], dur)) / .7); A.mesh.rotation.z = -fk * Math.PI / 2 * .95; A.mesh.position.y = fk * .1; st.eyesClosed = fk > .6; }
    if (cd.ghost) { let o = 0; const g = cd.ghost; for (let i = 0; i < g.length - 1; i++) { const a0 = resolveT(g[i][0], dur), a1 = resolveT(g[i + 1][0], dur); if (u >= a0 && u <= a1) o = g[i][1] + (g[i + 1][1] - g[i][1]) * (u - a0) / Math.max(.001, a1 - a0); } if (u > resolveT(g[g.length - 1][0], dur)) o = g[g.length - 1][1]; A.mat.opacity = o; A.mat.alphaTest = .02; A.mat.depthWrite = o > .9; A.mesh.visible = o > .01; A.shadow.visible = false; } else { A.mat.alphaTest = .5; A.mat.depthWrite = true; A.mesh.visible = true; }
    A.draw();
  });
  renderer.render(scene, camera);
  return { it, S, u, dur, idx };
}

// ---------- composição 2D ----------
const out = document.createElement('canvas'); out.width = W; out.height = H; const X = out.getContext('2d');
if (window.SHOW) document.body.appendChild(out);
function stroked(txt, x, y, fill, stroke, lw) { X.lineJoin = 'round'; X.strokeStyle = stroke; X.lineWidth = lw; X.strokeText(txt, x, y); X.fillStyle = fill; X.fillText(txt, x, y); }
function wrap(text, maxW) { const ws = text.split(' '); const L = []; let cur = ''; for (const w of ws) { const tt = cur ? cur + ' ' + w : w; if (X.measureText(tt).width > maxW && cur) { L.push(cur); cur = w; } else cur = tt; } if (cur) L.push(cur); return L; }

function overlays(t, info) {
  const { it, S, u, dur, idx } = info;
  // vinheta suave
  const vg = X.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * .95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.38)'); X.fillStyle = vg; X.fillRect(0, 0, W, H);
  // círculo vermelho nas equações (s26)
  if (S.circle && u > 1.0) { const k = ease((u - 1.0) / .8); X.save(); X.strokeStyle = '#ff3a2a'; X.lineWidth = 9; X.beginPath(); X.ellipse(W * .34, H * .615, 390, 64, -.03, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); X.stroke(); X.restore(); }
  // selos (CIÊNCIA + MAGIA)
  if (S.badge && u > .8) { const k = ease((u - .8) / .5); X.save(); X.globalAlpha = k; X.font = '76px Bangers'; X.textAlign = 'center'; stroked(S.badge[0], W * .22, 220 + (1 - k) * 40, '#7ae8ff', '#10202a', 12); X.font = '120px Bangers'; stroked('+', W / 2, 235, '#ffffff', '#10202a', 14); X.font = '76px Bangers'; stroked(S.badge[1], W * .78, 220 + (1 - k) * 40, '#d8a0ff', '#20102a', 12); X.restore(); }
  // legenda de local/tempo (terço inferior esquerdo)
  if (S.cap && it.kind === 'seg' && u > .5 && u < Math.min(dur - .3, 6.5)) {
    const a = ease((u - .5) / .45) * ease((Math.min(dur - .3, 6.5) - u) / .45);
    X.save(); X.globalAlpha = a; const x0 = 70 - (1 - a) * 40, y0 = 70;
    X.font = '54px Bangers'; const w1 = X.measureText(S.cap).width; X.font = '30px "Liberation Sans"'; const w2 = S.cap2 ? X.measureText(S.cap2).width : 0;
    const bw = Math.max(w1, w2) + 60, bh = S.cap2 ? 122 : 82;
    X.fillStyle = 'rgba(16,22,26,.78)'; X.beginPath(); X.roundRect(x0, y0, bw, bh, 10); X.fill(); X.fillStyle = '#3aa04a'; X.fillRect(x0, y0, 10, bh);
    X.textAlign = 'left'; X.font = '54px Bangers'; X.fillStyle = '#ffd86a'; X.fillText(S.cap, x0 + 32, y0 + 62);
    if (S.cap2) { X.font = '30px "Liberation Sans"'; X.fillStyle = '#e8eef2'; X.fillText(S.cap2, x0 + 32, y0 + 104); }
    X.restore();
  }
  // legendas
  if (it.kind === 'seg') {
    const sb = it.subs.find(s => t >= s.t0 && t <= s.t1);
    if (sb) {
      X.save(); X.textAlign = 'center'; X.font = 'bold 50px "Liberation Sans"';
      const isChar = it.spk !== 'N'; const lines = wrap(sb.s, 1400); let y = H - 80 - (lines.length - 1) * 60;
      if (isChar) { X.font = 'bold 34px "Liberation Sans"'; stroked(SPK_NAME[it.spk].toUpperCase(), W / 2, y - 62, '#ffd86a', '#000', 8); X.font = 'bold 50px "Liberation Sans"'; }
      for (const ln of lines) { stroked(ln, W / 2, y, isChar ? '#fff4c8' : '#ffffff', 'rgba(0,0,0,.92)', 10); y += 60; }
      X.restore();
    }
  }
  // flash (explosão / transformação)
  let fl = 0;
  if (S.flash !== undefined) { const ft = resolveT(S.flash, dur); if (u > ft) fl = Math.min(1, (u - ft) / .3); }
  if (S.flashIn) fl = Math.max(fl, 1 - u / S.flashIn);
  if (fl > 0) { X.fillStyle = `rgba(255,250,235,${fl})`; X.fillRect(0, 0, W, H); }
  // fades
  let black = 0;
  if (S.fade && u < S.fade && it.kind === 'seg') black = 1 - u / S.fade;
  const nx = TL.items[idx + 1]; if (nx && nx.kind === 'card' && it.end - t < .35) black = Math.max(black, 1 - (it.end - t) / .35);
  if (S.fadeOut && dur - u < S.fadeOut) black = Math.max(black, 1 - (dur - u) / S.fadeOut);
  if (black > 0) { X.fillStyle = `rgba(0,0,0,${Math.min(1, black)})`; X.fillRect(0, 0, W, H); }
  // cartões
  if (it.kind === 'card') {
    if (it.id === 'TITLE') {
      X.fillStyle = 'rgba(8,14,10,.55)'; X.fillRect(0, 0, W, H);
      const k = ease(u / .5), k2 = ease((u - .5) / .5); X.save(); X.textAlign = 'center';
      X.translate(W / 2, H / 2 - 40); X.scale(1.6 - .6 * k, 1.6 - .6 * k); X.globalAlpha = k;
      X.font = '70px Bangers'; stroked('A ORIGEM DO', 0, -80, '#e8eef2', '#0a1a10', 14);
      X.font = '190px Bangers'; stroked('DOUTOR DESTINO', 0, 90, '#5ad06a', '#0a1a10', 22);
      X.restore(); X.save(); X.globalAlpha = k2; X.textAlign = 'center'; X.font = '44px Bangers'; stroked('NAS HISTÓRIAS EM QUADRINHOS', W / 2, H / 2 + 150, '#ffd86a', '#0a1a10', 10); X.restore();
      if (dur - u < .4) { X.fillStyle = `rgba(0,0,0,${1 - (dur - u) / .4})`; X.fillRect(0, 0, W, H); }
    } else {
      const C = CARDS[it.id]; X.fillStyle = '#0c1210'; X.fillRect(0, 0, W, H);
      const k = ease(u / .45), ko = ease((dur - u) / .4);
      X.save(); X.globalAlpha = Math.min(k, ko); X.textAlign = 'center';
      X.strokeStyle = '#3aa04a'; X.lineWidth = 6; X.beginPath(); X.moveTo(W / 2 - 300 * k, H / 2 + 30); X.lineTo(W / 2 + 300 * k, H / 2 + 30); X.stroke();
      X.font = '46px Bangers'; X.fillStyle = '#7ad08a'; X.fillText('CAPÍTULO ' + C.n, W / 2, H / 2 - 70);
      X.font = '120px Bangers'; X.fillStyle = '#f2f4f0'; X.fillText(C.t, W / 2, H / 2 + 4 - (1 - k) * 20);
      X.restore();
    }
  }
  // cartela final
  const ec = it.kind === 'seg' ? it.a0 + it.adur - it.start + .3 : 3.2;
  if (S.endcard && u > ec) {
    const k = ease((u - ec) / .6); X.save(); X.globalAlpha = k; X.textAlign = 'center';
    X.fillStyle = 'rgba(8,14,10,.55)'; X.fillRect(0, 0, W, H);
    X.font = '110px Bangers'; stroked('OBRIGADO POR ASSISTIR!', W / 2, H / 2 - 40, '#5ad06a', '#0a1a10', 16);
    X.font = '44px Bangers'; stroked('Qual vilão você quer ver no próximo vídeo?', W / 2, H / 2 + 50, '#ffd86a', '#0a1a10', 10);
    X.font = '28px "Liberation Sans"'; X.fillStyle = '#d8e0e4'; X.fillText('Fontes: Fantastic Four nº 5 (1962) · Fantastic Four Annual nº 2 (1964) · Triumph and Torment (1989)', W / 2, H - 70);
    X.fillText('Doutor Destino e personagens relacionados © Marvel. Vídeo informativo feito por fã, sem afiliação.', W / 2, H - 32);
    X.restore();
  }
}

window.grab = (t, q = .92) => {
  const info = frame(t);
  X.drawImage(renderer.domElement, 0, 0, W, H);
  if (!window.NO_OVERLAY) overlays(t, info);
  return out.toDataURL('image/jpeg', q);
};
window.TOTAL = TL.total;
document.fonts.load('50px Bangers').then(() => document.fonts.load('bold 50px "Liberation Sans"')).then(() => { window.ready = true; window.done = true; });

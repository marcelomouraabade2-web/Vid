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

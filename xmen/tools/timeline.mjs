// Monta build/timeline.json: blocos visuais, legendas, cues de efeitos e a lista de áudio
import { readFileSync, writeFileSync } from 'node:fs';
import { SEGMENTS, FILMS, CREDITS } from '../script.mjs';
const DJ = JSON.parse(readFileSync('build/durations.json', 'utf8')); const D = DJ.dur;
const SEGS = JSON.parse(readFileSync('build/segments.json', 'utf8'));
const GAP_S = 0.26, GAP_P = 0.42;
const LEAD = { part: 1.5, film: 1.0, intro: 0, title: 0.4, outro: 0.4, map: 0.5, clock: 0.6, roster: 0.3 };
const TAIL = { part: 0.5, film: 0.7 };
let t = 0, film = 0; const blocks = [], subs = [], voice = [], sfx = [], hud = [];
let cur = null;
for (const s of SEGMENTS.map((x, i) => ({ ...x, i }))) {
  if (s.film !== undefined) { film = s.film; }
  if (s.v !== undefined) {
    const lead = s.v ? (LEAD[s.v.k] || 0) : 0;
    const start = t; t += lead;
    if (cur) cur.end = start;
    cur = s.v ? { ...s.v, start, end: null, adds: [], film, vstart: t } : null;
    if (cur) blocks.push(cur);
  }
  if (s.film !== undefined) hud.push({ t: cur ? cur.start : t, film });
  if (s.add && cur) cur.adds.push(t);
  if (s.hold) { t += s.hold; continue; }
  const sents = SEGS[s.i].sents;
  sents.forEach((x, j) => {
    const d = D[s.i][j]; const f = `${DJ.dir || 'build/audio'}/s_${String(s.i).padStart(3, '0')}_${String(j).padStart(2, '0')}.wav`;
    voice.push({ f, t, d });
    // legendas: blocos de até ~78 caracteres, tempo proporcional ao número de caracteres
    const words = x.txt.split(' '); const chunks = []; let c = '';
    for (const w of words) { if ((c + ' ' + w).trim().length > 78 && c) { chunks.push(c); c = w; } else c = (c + ' ' + w).trim(); }
    if (c) chunks.push(c);
    // evita sobra minúscula no fim
    if (chunks.length > 1 && chunks.at(-1).length < 18) { const l = chunks.pop(); chunks[chunks.length - 1] += ' ' + l; }
    const tot = chunks.reduce((a, b) => a + b.length + 6, 0); let u = t;
    for (const ch of chunks) { const dd = d * (ch.length + 6) / tot; subs.push({ a: u, b: u + dd, txt: ch }); u += dd; }
    t += d + (j < sents.length - 1 ? GAP_S : 0);
  });
  t += GAP_P;
  if (cur && s.v && TAIL[s.v.k]) t += TAIL[s.v.k];
}
if (cur) cur.end = t;
const total = Math.ceil(t * 10) / 10;
// cues de efeitos sonoros
const K = { part: 'part', film: 'film', cards: 'whoosh', img: 'swoosh', words: 'hit', clock: 'clock', map: 'swell', list: 'whoosh', status: 'whoosh', split: 'whoosh', chain: 'whoosh', roster: 'swell', ask: 'pop', outro: 'pop', montage: 'swoosh', title: 'title', intro: 'intro' };
const FXS = { glitch: 'glitch', phoenix: 'fire', doom: 'boom', timetravel: 'warp', tunnel: 'warp', shot: 'shot', claws: 'snikt', sentinel: 'scan', fourth: 'glitch', clocks: 'clock', void: 'swell', collide: 'boom', heal: 'swell', fire: 'fire', missiles: 'swell', water: 'swell' };
blocks.forEach((b, i) => {
  b.i = i;
  const k = b.k === 'fx' ? (FXS[b.fx] || 'swoosh') : K[b.k]; if (k) sfx.push({ t: b.start, k });
  if (b.k === 'status') { const n = b.items.length; b.rev = b.adds.length ? [b.vstart + .5, ...b.adds].slice(0, n) : b.items.map((_, j) => b.vstart + .55 + j * .5); while (b.rev.length < n) b.rev.push(b.rev.at(-1) + .4); b.rev.forEach(x => sfx.push({ t: x + .18, k: 'stamp' })); }
  if (['list', 'roster', 'ask', 'chain', 'words', 'cards', 'split'].includes(b.k)) {
    const n = (b.items || b.lines || []).length || 2; const dur = b.end - b.vstart; const A = b.adds;
    if (b.k === 'split') b.rev = A.length >= 2 ? [A[0], A[1]] : [b.vstart + .1, b.vstart + .5];
    else if (b.k === 'cards' && b.from) b.rev = [b.start, A.length ? A[0] : b.vstart + .8];
    else if (b.from && A.length) b.rev = Array.from({ length: n }, (_, j) => A[0] + j * .45);
    else if (A.length === 1 && n > 2 && !b.auto) b.rev = Array.from({ length: n }, (_, j) => (b.k === 'list' ? A[0] : b.vstart + .3) + j * .35);
    else if (A.length >= n) b.rev = A.slice(0, n);
    else if (A.length) { b.rev = [b.vstart + .3, ...A]; while (b.rev.length < n) b.rev.push(b.rev.at(-1) + .4); }
    else if (b.auto || b.k === 'chain') b.rev = Array.from({ length: n }, (_, j) => b.vstart + .3 + j * Math.min(1.4, (dur - 1) / n));
    else if (b.stagger) b.rev = Array.from({ length: n }, (_, j) => b.vstart + .15 + j * Math.min(.9, (dur - .5) / n));
    else b.rev = Array.from({ length: n }, (_, j) => b.vstart + .2 + j * .35);
    if (['list', 'roster', 'ask', 'chain'].includes(b.k) || (b.k === 'words' && b.stagger)) b.rev.forEach((x, j) => (j || b.k === 'roster' || b.k === 'ask') && sfx.push({ t: x, k: b.k === 'words' ? 'hit' : 'tick' }));
  }
  if (b.k === 'clock') sfx.push({ t: b.vstart + 1.7, k: 'ding' });
  b.credit = b.src ? CREDITS[b.src] : null;
});
writeFileSync('build/timeline.json', JSON.stringify({ total, blocks, subs, voice, sfx, hud, films: FILMS }, null, 0));
console.log('total', (total / 60).toFixed(2), 'min ·', blocks.length, 'blocos ·', subs.length, 'legendas ·', sfx.length, 'efeitos');

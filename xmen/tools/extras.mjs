// Gera out/legendas_pt-BR.srt e atualiza os tempos de out/capitulos.txt a partir de build/timeline.json
// (os rótulos dos capítulos são mantidos; só os tempos são recalculados)
import fs from 'fs';
const TL = JSON.parse(fs.readFileSync('build/timeline.json', 'utf8'));
const ts = s => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, x = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
fs.writeFileSync('out/legendas_pt-BR.srt', TL.subs.map((s, i) => `${i + 1}\n${ts(s.a)} --> ${ts(s.b)}\n${s.txt}\n`).join('\n'));

// capítulos: título/parte seguidos de filme (≤ 12 s) viram um capítulo só
const ev = TL.blocks.filter(b => ['title', 'part', 'film'].includes(b.k));
const times = [0]; let open = null;
for (let i = 0; i < ev.length; i++) {
  const b = ev[i], nx = ev[i + 1];
  if (b.k === 'title' || b.k === 'part') { if (open === null) open = b.start; if (nx && nx.k !== 'title' && nx.start - b.start <= 12) continue; times.push(open); open = null; }
  else { times.push(open ?? b.start); open = null; }
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const old = fs.readFileSync('out/capitulos.txt', 'utf8').trim().split('\n').map(l => l.replace(/^\d+:\d\d\s+/, ''));
if (old.length !== times.length) { console.error('capítulos: esperado', old.length, 'obtido', times.length); process.exit(1); }
fs.writeFileSync('out/capitulos.txt', old.map((l, i) => `${mmss(times[i])} ${l}`).join('\n') + '\n');
console.log(fs.readFileSync('out/capitulos.txt', 'utf8'));

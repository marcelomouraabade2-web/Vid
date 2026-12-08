// Exporta os segmentos (texto da legenda + texto falado) para o sintetizador
import { writeFileSync } from 'node:fs';
import { SEGMENTS, PRON } from '../script.mjs';
const speak = s => { for (const [re, r] of PRON) s = s.replace(re, r); return s.replace(/&/g, ' e ').replace(/[“”]/g, '').replace(/\s+/g, ' ').trim(); };
// divide em frases sem quebrar abreviações (Jr., Sr., Dra.)
const sentences = t => t.replace(/(Jr|Sr|Dra|Dr)\./g, '$1§').match(/[^.!?]+[.!?]*["”]?/g).map(s => s.replace(/§/g, '.').trim()).filter(Boolean);
const out = SEGMENTS.map((s, i) => ({ i, hold: s.hold || 0, sents: s.txt ? sentences(s.txt).map(x => ({ txt: x, say: speak(x) })) : [] }));
writeFileSync('build/segments.json', JSON.stringify(out, null, 1));
console.log(out.length, 'segmentos,', out.reduce((a, s) => a + s.sents.length, 0), 'frases,', out.reduce((a, s) => a + s.sents.reduce((b, x) => b + x.say.length, 0), 0), 'caracteres');

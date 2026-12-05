// Narração (ElevenLabs, voz "Brian", build/eleven/v*.mp3). Tempos por palavra em narr.json, já no relógio do vídeo.
// Para trocar a voz: gere os clipes de novo, atualize build/eleven/words.py (tempos) e rode python3 build/eleven/words.py.
import data from "./narr.json";

export type Word = [string, number, number];
export type Line = { id: number; start: number; file: string; words: Word[] };
export const LINES = data as unknown as Line[];

// palavras realçadas em amarelo nas legendas
const HI = /^(13º|demissão|perdido|proporcional|1\/12|R\$|bicicleta|Natal|acreditou|8|melhor)/;
export const isHi = (w: string) => HI.test(w);

export type Cap = { a: number; b: number; words: Word[] };
/** blocos curtos de legenda (até ~18 letras), quebrando na pontuação; cada palavra acende no seu tempo */
export const CAPS: Cap[] = (() => {
  const out: Cap[] = [];
  for (const L of LINES) {
    if (L.id === 9) continue; // o cartão final já mostra o texto
    let cur: Word[] = [];
    const push = () => { if (cur.length) out.push({ a: cur[0][1] - 0.08, b: cur[cur.length - 1][2] + 0.12, words: cur }); cur = []; };
    for (const w of L.words) {
      const len = [...cur.map((c) => c[0]), w[0]].join(" ").length;
      if (cur.length && len > 18) push();
      cur.push(w);
      if (/[.,:?]$/.test(w[0])) push();
    }
    push();
  }
  // o bloco seguinte começa: o anterior sai; buracos curtos (< 0,35 s) ficam cobertos pelo bloco anterior
  for (let i = 0; i < out.length - 1; i++) {
    const gap = out[i + 1].a - out[i].b;
    if (gap < 0.35) out[i].b = out[i + 1].a;
  }
  return out;
})();

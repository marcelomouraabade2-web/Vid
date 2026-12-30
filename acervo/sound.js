// Sons do site, sintetizados na hora (sem arquivos de áudio de terceiros).
// Assinatura sonora: "tum" de batimento + bip-bip de monitor + brilho subindo.
{
let ctx = null, master = null;
const KEY = 'mpgz_som';
let on = localStorage.getItem(KEY) !== '0';
const ready = () => {
  if (!on) return false;
  try {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  } catch { return false; }
};
const tone = (freq, t0, dur, { type = 'sine', vol = 0.08, to = null, attack = 0.005 } = {}) => {
  const t = ctx.currentTime + t0, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
};
const SFX = {
  click: () => ready() && (tone(900, 0, 0.07, { type: 'triangle', vol: 0.05, to: 520 }), tone(1800, 0, 0.03, { vol: 0.015 })),
  tab: () => ready() && (tone(660, 0, 0.06, { type: 'triangle', vol: 0.05 }), tone(990, 0.05, 0.09, { type: 'triangle', vol: 0.05 })),
  flip: () => ready() && (tone(380, 0, 0.12, { vol: 0.035, to: 760 }), tone(1200, 0.05, 0.05, { vol: 0.012 })),
  pop: () => ready() && tone(520, 0, 0.12, { vol: 0.06, to: 1040 }),
  error: () => ready() && (tone(300, 0, 0.12, { type: 'triangle', vol: 0.06, to: 220 }), tone(220, 0.12, 0.16, { type: 'triangle', vol: 0.05, to: 170 })),
  success: () => ready() && [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.22, { type: 'triangle', vol: 0.06 })),
  // assinatura do Med por Gen Z
  brand: () => {
    if (!ready()) return;
    tone(90, 0, 0.18, { vol: 0.22, to: 50, attack: 0.004 });           // tum (batimento)
    tone(1046.5, 0.16, 0.09, { type: 'square', vol: 0.025 });          // bip
    tone(1046.5, 0.32, 0.09, { type: 'square', vol: 0.025 });          // bip
    [1318.5, 1568, 2093].forEach((f, i) => tone(f, 0.48 + i * 0.07, 0.35, { vol: 0.045 })); // brilho
  }
};
window.SFX = SFX;
window.somLigado = () => on;
window.alternarSom = () => { on = !on; localStorage.setItem(KEY, on ? '1' : '0'); if (on) SFX.pop(); return on; };
// clique em qualquer botão/link
document.addEventListener('click', e => {
  const el = e.target.closest('a, button, .chip, label.check, select');
  if (!el || el.dataset.snd === 'none' || el.classList.contains('atab')) return;
  if (el.type === 'submit') return; // formulários tocam sucesso/erro
  SFX.click();
}, true);
}

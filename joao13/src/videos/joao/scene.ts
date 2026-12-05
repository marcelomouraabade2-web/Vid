// "O 13º do João" — Reels de 48 s em 3D (bonecos 3D, mesma cadeia de acabamento do Santos Dumont).
// Oito lugares num mundo só, um ao lado do outro em x: rua (0), cozinha (200), escritório (400), ônibus (600),
// calculadora (800) e sala de Natal (1000). Os tempos (s) vêm das palavras da narração (narr.json).
import * as THREE from "three";
import { Char, toon } from "../dumont3d/chars";
import { NOINK } from "../pisa/ink";

export const FPS = 30;
export const DUR = 48.0;
export const TOTAL = Math.round(DUR * FPS);

// ------------------------------------------------------------------ tempos (s)
export const T = {
  perdido: 2.1, decimo: 2.7,
  filha: 7.58, pediu: 7.82, inteiro: 8.66,
  entra: 9.8, melhor: 12.8, carta: 13.0, demissao: 14.0,
  shrug: 15.35, balao: 15.6, tum: 15.6,
  acreditou: 22.44,
  descobrir: 24.02, sumula: 25.3, quem: 25.93, check: 26.4, proporcional: 28.46, doze: 29.46,
  s2400: 33.52, oito: 35.12, s1600: 36.24,
  bici: 38.74, natal: 40.02, card: 41.6,
};
export type Light = "night" | "golden" | "day" | "rain" | "phone" | "studio" | "morning";
export type Shot = { id: number; a: number; b: number; light: Light };
const S = (id: number, a: number, b: number, light: Light): Shot => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS), light });
export const SHOTS: Shot[] = [
  S(1, 0, 4.9, "night"),
  S(2, 4.9, 9.8, "golden"),
  S(3, 9.8, 15.0, "day"),
  S(4, 15.0, 20.5, "day"),
  S(5, 20.5, 23.5, "rain"),
  S(6, 23.5, 32.6, "phone"),
  S(7, 32.6, 38.2, "studio"),
  S(8, 38.2, 99, "morning"),
];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** flash branco de 4 quadros: entrada e saída do flashback, Natal */
export const FLASHES = [4.9, 9.8, 38.2].map((t) => Math.round(t * FPS));
/** o grade (cor) de cada luz: os presets medidos só têm "day" e "golden" */
export const gradeOf = (l: Light): "day" | "golden" => (l === "golden" || l === "morning" ? "golden" : "day");

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = clamp01(x); return u * u * u * (u * (6 * u - 15) + 10); };
const eo = (x: number) => 1 - (1 - clamp01(x)) ** 3;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const back = (x: number) => { const u = clamp01(x), c1 = 1.9, c3 = c1 + 1; return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2; };

// ------------------------------------------------------------------ texturas pintadas
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep?: [number, number]) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); }
  return t;
};
const FONT = (s: number, w = 800) => `${w} ${s}px Montserrat, Helvetica, Arial, sans-serif`;
const sign = (text: string, w: number, h: number, bg: string, fg: string, size: number) =>
  canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(size, 900);
    g.fillText(text, w / 2, h / 2 + size * 0.04);
  });
const unlit = (map: THREE.Texture, extra: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, ...extra });
const glow = (c: string, k = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, pos: THREE.Vector3, opts: { cast?: boolean; recv?: boolean; noink?: boolean } = {}) => {
  const x = new THREE.Mesh(g, m);
  x.position.copy(pos);
  x.castShadow = opts.cast ?? false; x.receiveShadow = opts.recv ?? true;
  if (opts.noink) x.layers.set(NOINK);
  return x;
};
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const toonTex = (map: THREE.Texture) => new THREE.MeshToonMaterial({ map, gradientMap: (toon("#fff") as THREE.MeshToonMaterial).gradientMap });
const stick = (a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material) => {
  const d = b.clone().sub(a), L = d.length();
  const x = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), m);
  x.position.copy(a).addScaledVector(d, 0.5);
  x.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  x.castShadow = true;
  return x;
};

// ------------------------------------------------------------------ objetos
/** bicicleta vermelha com laço amarelo (o gancho visual que abre e fecha o vídeo). Comprimento ao longo de z. */
const bike = (s = 1) => {
  const g = new THREE.Group();
  const red = toon("#d8262e"), dark = toon("#25202a"), bow = toon("#ffd23f");
  for (const z of [-0.55, 0.55]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.045, 10, 36), dark); w.position.set(0, 0.38, z); w.rotation.y = Math.PI / 2; w.castShadow = true; g.add(w);
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), toon("#c9ccd2")); hub.position.set(0, 0.38, z); g.add(hub);
    for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(box(0.012, 0.62, 0.012), toon("#c9ccd2")); sp.position.set(0, 0.38, z); sp.rotation.x = (i * Math.PI) / 4; g.add(sp); }
  }
  const P = { rh: V(0, 0.38, -0.55), fh: V(0, 0.38, 0.55), bb: V(0, 0.36, -0.02), seat: V(0, 0.86, -0.24), top: V(0, 0.9, 0.36) };
  for (const [a, b] of [[P.rh, P.seat], [P.seat, P.top], [P.top, P.fh], [P.seat, P.bb], [P.bb, P.rh], [P.bb, P.top]] as const) g.add(stick(a, b, 0.032, red));
  g.add(stick(P.top, V(0, 1.06, 0.42), 0.028, dark));
  g.add(stick(V(-0.26, 1.06, 0.42), V(0.26, 1.06, 0.42), 0.026, dark));
  for (const x of [-0.27, 0.27]) { const gr = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.08, 4, 8), toon("#f2f2f2")); gr.rotation.z = Math.PI / 2; gr.position.set(x, 1.06, 0.42); g.add(gr); }
  const seat = new THREE.Mesh(box(0.14, 0.05, 0.26), dark); seat.position.set(0, 0.9, -0.26); seat.castShadow = true; g.add(seat);
  // laço grande no guidão
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), bow); knot.position.set(0, 1.12, 0.42); g.add(knot);
  for (const sx of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 8, 20), bow); loop.position.set(sx * 0.12, 1.16, 0.42); loop.rotation.set(0, 0, sx * 0.5); loop.scale.set(1.25, 0.8, 1); loop.castShadow = true; g.add(loop);
    const tail = new THREE.Mesh(box(0.05, 0.2, 0.012), bow); tail.position.set(sx * 0.06, 1.0, 0.44); tail.rotation.z = sx * 0.35; g.add(tail);
  }
  g.scale.setScalar(s);
  return g;
};
const drawingTex = () => canvasTex(512, 384, (g) => {
  g.fillStyle = "#fffdf6"; g.fillRect(0, 0, 512, 384);
  g.lineCap = "round"; g.lineJoin = "round";
  // sol no canto e chão
  g.fillStyle = "#ffcf3a"; g.beginPath(); g.arc(440, 64, 38, 0, 7); g.fill();
  g.strokeStyle = "#5bb04a"; g.lineWidth = 10; g.beginPath(); g.moveTo(20, 330); g.lineTo(492, 336); g.stroke();
  // bicicleta de criança (giz de cera vermelho)
  g.strokeStyle = "#e0262e"; g.lineWidth = 12;
  g.beginPath(); g.arc(150, 270, 58, 0, 7); g.stroke(); g.beginPath(); g.arc(360, 270, 58, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(150, 270); g.lineTo(230, 170); g.lineTo(330, 175); g.lineTo(360, 270); g.moveTo(230, 170); g.lineTo(250, 270); g.lineTo(150, 270); g.moveTo(250, 270); g.lineTo(330, 175); g.stroke();
  g.strokeStyle = "#2a2a2a"; g.lineWidth = 10; g.beginPath(); g.moveTo(210, 158); g.lineTo(250, 158); g.moveTo(330, 175); g.lineTo(320, 130); g.lineTo(345, 120); g.stroke();
  // coração e "EU QUERO"
  g.fillStyle = "#ff6fa0"; g.beginPath(); g.moveTo(80, 90); g.bezierCurveTo(40, 50, 20, 110, 80, 140); g.bezierCurveTo(140, 110, 120, 50, 80, 90); g.fill();
  g.fillStyle = "#3a63c8"; g.font = "700 46px Comic Sans MS, Comic Neue, sans-serif"; g.fillText("EU QUERO!", 150, 90);
});
const calendarTex = () => canvasTex(360, 460, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 360, 460);
  g.fillStyle = "#d8262e"; g.fillRect(0, 0, 360, 92);
  g.fillStyle = "#fff"; g.font = FONT(46, 900); g.textAlign = "center"; g.fillText("DEZEMBRO", 180, 64);
  g.font = FONT(26, 700);
  for (let i = 0; i < 31; i++) {
    const c = (i + 1) % 7, r = Math.floor((i + 1) / 7);
    const x = 30 + c * 50, y = 140 + r * 62;
    g.fillStyle = i === 24 ? "#d8262e" : "#333"; g.fillText(String(i + 1), x + 8, y);
    if (i === 24) { g.strokeStyle = "#d8262e"; g.lineWidth = 5; g.beginPath(); g.arc(x + 8, y - 9, 24, 0, 7); g.stroke(); }
  }
});
const letterTex = () => canvasTex(600, 800, (g) => {
  g.fillStyle = "#fffef9"; g.fillRect(0, 0, 600, 800);
  g.fillStyle = "#1f2430"; g.textAlign = "center"; g.font = FONT(56, 900);
  g.fillText("PEDIDO DE", 300, 130); g.fillText("DEMISSÃO", 300, 200);
  g.fillStyle = "#c9ccd6"; for (let i = 0; i < 9; i++) g.fillRect(70, 290 + i * 46, i === 8 ? 260 : 460, 14);
  g.strokeStyle = "#2a4ea8"; g.lineWidth = 5; g.beginPath(); g.moveTo(340, 720); g.bezierCurveTo(380, 670, 420, 760, 470, 700); g.bezierCurveTo(490, 680, 510, 720, 540, 705); g.stroke();
});
const phoneBikeTex = () => canvasTex(256, 512, (g) => {
  g.fillStyle = "#eaf2ff"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#ffffff"; g.fillRect(14, 110, 228, 228);
  g.strokeStyle = "#d8262e"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.arc(78, 270, 40, 0, 7); g.stroke(); g.beginPath(); g.arc(180, 270, 40, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(78, 270); g.lineTo(115, 200); g.lineTo(165, 202); g.lineTo(180, 270); g.moveTo(115, 200); g.lineTo(125, 270); g.lineTo(78, 270); g.stroke();
  g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(165, 186, 16, 0, 7); g.fill();
  g.fillStyle = "#2a2f3a"; g.font = FONT(26, 800); g.fillText("Bicicleta", 24, 380); g.fillStyle = "#d8262e"; g.font = FONT(30, 900); g.fillText("R$ 899", 24, 420);
  g.fillStyle = "#2a2f3a"; g.fillRect(0, 0, 256, 60);
});
const phoneSearchTex = () => canvasTex(256, 512, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#f1f3f6"; g.beginPath(); g.roundRect(14, 30, 228, 46, 23); g.fill();
  g.fillStyle = "#555"; g.font = FONT(17, 700); g.fillText("pedi demissão 13º?", 32, 60);
  g.fillStyle = "#1a5fd0"; g.font = FONT(22, 900); g.fillText("Súmula 157 TST", 18, 130);
  g.fillStyle = "#333"; g.font = FONT(15, 600);
  ["A gratificação ... é", "devida na resilição", "contratual de iniciativa", "do empregado."].forEach((l, i) => g.fillText(l, 18, 162 + i * 22));
  g.fillStyle = "#cfd5df"; for (let i = 0; i < 6; i++) g.fillRect(18, 280 + i * 30, i % 2 ? 160 : 210, 10);
});
/** texto dourado flutuante (canvas), com uma placa escura atrás para dar espessura */
const floatWord = (text: string, h: number) => {
  const W = Math.round(240 * text.length * 0.62 + 120);
  const tex = canvasTex(W, 240, (g) => {
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(170, 900);
    g.lineJoin = "round"; g.lineWidth = 26; g.strokeStyle = "#3a2208"; g.strokeText(text, W / 2, 128);
    const gr = g.createLinearGradient(0, 40, 0, 210); gr.addColorStop(0, "#fff6c2"); gr.addColorStop(0.5, "#ffd23f"); gr.addColorStop(1, "#f29a1a");
    g.fillStyle = gr; g.fillText(text, W / 2, 128);
  });
  const w = (h * W) / 240;
  const grp = new THREE.Group();
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, color: new THREE.Color(1.5, 1.4, 1.2), depthWrite: false, side: THREE.DoubleSide }));
  front.layers.set(NOINK); front.renderOrder = 5;
  const backs: THREE.Mesh[] = [];
  for (let k = 1; k <= 4; k++) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, color: "#7a4a10", depthWrite: false, side: THREE.DoubleSide }));
    b.position.z = -0.008 * k; b.layers.set(NOINK); b.renderOrder = 4; backs.push(b); grp.add(b);
  }
  grp.add(front);
  return grp;
};
const tree = (s = 1) => {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.13 * s, 0.4 * s, 10), toon("#6b4a32")); trunk.position.y = 0.2 * s; g.add(trunk);
  [[0.95, 0.9, 0.55], [0.75, 0.8, 1.05], [0.52, 0.7, 1.5]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r * s, h * s, 18), toon("#2f8a45")); c.position.y = y * s; c.castShadow = true; g.add(c); });
  const cols = ["#e2453c", "#ffd23f", "#3f6fb5", "#e27aa0", "#ffffff"];
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4, y = 0.45 + (i / 22) * 1.3, r = (1 - (y - 0.3) / 1.6) * 0.82;
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.06 * s, 10, 8), i % 3 === 0 ? glow(cols[i % 5], 1.3) : toon(cols[i % 5]));
    o.position.set(Math.cos(a) * r * s, y * s, Math.sin(a) * r * s); g.add(o);
  }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.16 * s), glow("#ffd23f", 2.2)); star.position.y = 2.02 * s; star.layers.set(NOINK); g.add(star);
  return g;
};
const present = (w: number, h: number, d: number, col: string, rib: string) => {
  const g = new THREE.Group();
  const b = new THREE.Mesh(box(w, h, d), toon(col)); b.position.y = h / 2; b.castShadow = true; g.add(b);
  g.add(mesh(box(w + 0.01, h + 0.01, 0.06), toon(rib), V(0, h / 2, 0)));
  g.add(mesh(box(0.06, h + 0.01, d + 0.01), toon(rib), V(0, h / 2, 0)));
  return g;
};
const coin = () => {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 24), toon("#f2b632")); c.castShadow = true; g.add(c);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.045, 24), toon("#ffd85a")); g.add(face);
  return g;
};

// ------------------------------------------------------------------ céu e luzes por lugar
type LightSet = { top: string; hor: string; hemi: [string, string, number]; sun: [string, number]; dir: [number, number, number]; fog: [number, number] };
const LIGHTS: Record<Light, LightSet> = {
  night: { top: "#0a1434", hor: "#283c70", hemi: ["#93a8e6", "#2c2436", 0.6], sun: ["#a8bcff", 0.55], dir: [-0.4, 0.8, 0.45], fog: [30, 140] },
  golden: { top: "#f4a85a", hor: "#ffe2b0", hemi: ["#ffe3c0", "#8a6a6a", 1.0], sun: ["#ffc37a", 2.5], dir: [0.7, 0.55, 0.45], fog: [40, 200] },
  day: { top: "#3e7fd2", hor: "#b8d0ec", hemi: ["#e6efff", "#b49a78", 1.05], sun: ["#fff3e0", 2.2], dir: [0.45, 0.8, 0.4], fog: [50, 300] },
  rain: { top: "#4a5666", hor: "#8e9aaa", hemi: ["#c6d0de", "#4a4a58", 0.85], sun: ["#d8e0ec", 0.7], dir: [-0.3, 0.9, 0.3], fog: [12, 60] },
  phone: { top: "#1a2232", hor: "#3c4658", hemi: ["#8a98b4", "#302c3a", 0.5], sun: ["#b0c0e0", 0.35], dir: [-0.3, 0.9, 0.3], fog: [12, 60] },
  studio: { top: "#2fa39a", hor: "#c8f2e8", hemi: ["#f2fffb", "#7a8a88", 1.1], sun: ["#fff6e6", 2.2], dir: [0.5, 0.85, 0.6], fog: [60, 300] },
  morning: { top: "#7fb6ea", hor: "#ffe6c4", hemi: ["#fff0dc", "#a08a70", 1.1], sun: ["#ffd9a6", 2.6], dir: [0.8, 0.6, 0.55], fog: [60, 300] },
};
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",
  fragmentShader: "uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float u = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(hor, top, pow(u,0.7)),1.0);} ",
});

const LOOK_JOAO = { shirt: "#3f6fb5", skin: "#e9b98e", hat: "hair" as const, hair: "#2a1d18", collar: true };
const LOOK_GIRL = { shirt: "#f27aa6", skin: "#f1c7a0", hat: "curly" as const, hair: "#3a2418", skirt: true, scale: 0.6 };

// ------------------------------------------------------------------ o mundo
export class JoaoWorld {
  root = new THREE.Group();
  sky: THREE.Mesh;
  hemi = new THREE.HemisphereLight("#dcecff", "#b49a78", 1.0);
  sun = new THREE.DirectionalLight("#fff3e0", 2.4);
  fog = new THREE.Fog("#bcd6f0", 40, 260);
  sets: THREE.Group[] = [];
  // rua
  jA: Char; shopLight: THREE.PointLight; faceLight: THREE.PointLight;
  // cozinha
  girlB: Char; drawing: THREE.Mesh;
  // escritório
  jC: Char; boss: Char; mates: Char[] = []; letter: THREE.Mesh;
  // ônibus
  jD: Char; phone: THREE.Group; phoneScreen: THREE.Mesh; phoneLight: THREE.PointLight; rain: THREE.Mesh[] = []; city: THREE.Group[] = []; words: THREE.Group[] = [];
  phoneTex = { bike: phoneBikeTex(), search: phoneSearchTex() };
  // calculadora
  jF: Char; display: THREE.Mesh; coins: THREE.Group[] = []; dispCache = new Map<string, THREE.Texture>();
  // natal
  jG: Char; girlG: Char;

  constructor() {
    const R = this.root;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat);
    this.sky.layers.set(NOINK); this.sky.frustumCulled = false;
    R.add(this.sky, this.hemi, this.sun, this.sun.target);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0003; this.sun.shadow.normalBias = 0.02;
    const set = (x: number) => { const g = new THREE.Group(); g.position.x = x; R.add(g); this.sets.push(g); return g; };

    // ================= 1. RUA À NOITE, VITRINE DA LOJA DE BRINQUEDOS (x=0)
    {
      const A = set(0);
      const walk = canvasTex(256, 256, (g) => { g.fillStyle = "#6f6a72"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "rgba(20,20,30,.45)"; g.lineWidth = 4; for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } }, [16, 8]);
      A.add(mesh(new THREE.PlaneGeometry(40, 10).rotateX(-Math.PI / 2), toonTex(walk), V(0, 0, 3)));
      A.add(mesh(new THREE.PlaneGeometry(60, 30).rotateX(-Math.PI / 2), toon("#2c2a34"), V(0, -0.02, 22)));
      A.add(mesh(box(40, 0.16, 0.3), toon("#8a8590"), V(0, 0.08, 7.9)));
      // fachada com o vão da vitrine (x -2.4..2.4, y 0.5..3.0)
      const wall = toon("#b8553a"), trim = toon("#f1e6d0");
      A.add(mesh(box(8, 0.5, 0.35), wall, V(-6.4, 0.25, -2.15)), mesh(box(8, 0.5, 0.35), wall, V(6.4, 0.25, -2.15)));
      A.add(mesh(box(4.8, 0.5, 0.35), wall, V(0, 0.25, -2.15)));
      A.add(mesh(box(4.8, 3.0, 0.35), wall, V(0, 4.5, -2.15)));
      A.add(mesh(box(8, 6, 0.35), wall, V(-6.4, 3, -2.15)), mesh(box(8, 6, 0.35), wall, V(6.4, 3, -2.15)));
      for (const [w, h, x, y] of [[5.0, 0.14, 0, 0.5], [5.0, 0.14, 0, 3.0], [0.14, 2.6, -2.45, 1.75], [0.14, 2.6, 2.45, 1.75]]) A.add(mesh(box(w, h, 0.45), trim, V(x, y, -2.1)));
      const glass = mesh(new THREE.PlaneGeometry(4.8, 2.5), new THREE.MeshBasicMaterial({ color: "#bfe0ff", transparent: true, opacity: 0.1, depthWrite: false }), V(0, 1.75, -2.0), { noink: true });
      A.add(glass);
      // letreiro aceso
      A.add(mesh(new THREE.PlaneGeometry(4.2, 0.8), unlit(sign("BRINQUEDOS", 1050, 200, "#2a1838", "#ffd23f", 140), { color: new THREE.Color(1.4, 1.4, 1.4) }), V(0, 3.55, -1.95), { noink: true }));
      // dentro da loja: chão, fundo, prateleiras, brinquedos, a bicicleta no pedestal
      A.add(mesh(new THREE.PlaneGeometry(9, 6).rotateX(-Math.PI / 2), toon("#e9c98a"), V(0, 0.01, -5)));
      A.add(mesh(box(9, 5, 0.2), toon("#f4dfb0"), V(0, 2.5, -7.4)));
      for (const x of [-4.2, 4.2]) A.add(mesh(box(0.2, 5, 6), toon("#f4dfb0"), V(x, 2.5, -5)));
      for (const y of [1.2, 2.2, 3.2]) A.add(mesh(box(7, 0.08, 0.6), toon("#9a6a40"), V(0, y, -7.0)));
      const tc = ["#e2453c", "#3f6fb5", "#ffd23f", "#2f9a5f", "#8a5ad8", "#f08a2c"];
      for (let i = 0; i < 18; i++) {
        const y = [1.2, 2.2, 3.2][i % 3] + 0.2, x = -3.1 + (i % 6) * 1.25;
        A.add(mesh(i % 2 ? box(0.36, 0.36, 0.36) : new THREE.SphereGeometry(0.2, 14, 10), toon(tc[(i * 5) % 6]), V(x, y, -6.9), { cast: true }));
      }
      const ped = mesh(new THREE.CylinderGeometry(1.0, 1.05, 0.4, 32), toon("#ffffff"), V(0, 0.2, -4.2), { cast: true });
      A.add(ped);
      const bk = bike(1.0); bk.position.set(0, 0.4, -4.2); bk.rotation.y = Math.PI / 2 - 0.5; A.add(bk);
      this.shopLight = new THREE.PointLight("#ffd9a0", 18, 14, 1.6); this.shopLight.position.set(0, 3.2, -4.0); A.add(this.shopLight);
      // a luz da vitrine que bate no rosto do João
      this.faceLight = new THREE.PointLight("#ffd29a", 6, 6, 1.5); this.faceLight.position.set(0, 1.7, -1.6); A.add(this.faceLight);
      // poste
      A.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.4, 10), toon("#2a2a34"), V(4.5, 2.2, 4.2), { cast: true }));
      A.add(mesh(new THREE.SphereGeometry(0.28, 16, 12), glow("#ffe2a0", 2.4), V(4.5, 4.4, 4.2), { noink: true }));
      const lamp = new THREE.PointLight("#ffd9a0", 8, 12, 1.6); lamp.position.set(4.5, 4.2, 4.2); A.add(lamp);
      // prédios do outro lado (fundo do close)
      for (let i = 0; i < 7; i++) {
        const h = 6 + (i % 3) * 3, x = -14 + i * 4.6;
        A.add(mesh(box(4.2, h, 3), toon(["#3b3550", "#46405e", "#352f48"][i % 3]), V(x, h / 2, 16)));
        for (let k = 0; k < 6; k++) if ((i + k) % 3 !== 0) A.add(mesh(new THREE.PlaneGeometry(0.7, 0.9), glow("#ffcf7a", 1.2), V(x - 1.2 + (k % 3) * 1.2, 2 + Math.floor(k / 3) * 2.6, 14.49), { noink: true }));
      }
      this.jA = new Char(LOOK_JOAO); this.jA.root.position.set(-0.3, 0, 0.8); this.jA.root.rotation.y = Math.PI; A.add(this.jA.root);
    }

    // ================= 2. COZINHA (flashback) (x=200)
    {
      const B = set(200);
      const tiles = canvasTex(256, 256, (g) => { g.fillStyle = "#f6efe2"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#e8d9c0"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64); }, [10, 8]);
      B.add(mesh(new THREE.PlaneGeometry(12, 10).rotateX(-Math.PI / 2), toonTex(tiles), V(0, 0, 0)));
      B.add(mesh(box(12, 4, 0.2), toon("#f7d9a8"), V(0, 2, -3.1)));
      B.add(mesh(box(0.2, 4, 8), toon("#f2cf98"), V(-3.6, 2, 0.5)));
      // janela com luz da tarde
      B.add(mesh(new THREE.PlaneGeometry(1.6, 1.2), glow("#fff1c8", 1.5), V(-1.4, 2.2, -2.99), { noink: true }));
      for (const [w, h, x, y] of [[1.8, 0.1, -1.4, 1.6], [1.8, 0.1, -1.4, 2.8], [0.1, 1.3, -2.25, 2.2], [0.1, 1.3, -0.55, 2.2], [0.06, 1.2, -1.4, 2.2]]) B.add(mesh(box(w, h, 0.12), toon("#ffffff"), V(x, y, -2.95)));
      // armários e bancada
      B.add(mesh(box(3, 0.9, 0.7), toon("#7fb0c8"), V(-1.6, 0.45, -2.65), { cast: true }));
      B.add(mesh(box(3.1, 0.06, 0.75), toon("#f4f2ee"), V(-1.6, 0.93, -2.63)));
      // geladeira
      B.add(mesh(box(0.95, 1.9, 0.7), toon("#e9f3f8"), V(1.5, 0.95, -2.6), { cast: true }));
      B.add(mesh(box(0.96, 0.03, 0.71), toon("#b8c8d0"), V(1.5, 1.32, -2.6)));
      B.add(mesh(box(0.05, 0.5, 0.06), toon("#9aa8b0"), V(1.12, 1.62, -2.22)));
      const cal = mesh(new THREE.PlaneGeometry(0.34, 0.44), unlit(calendarTex(), { color: new THREE.Color(0.95, 0.95, 0.95) }), V(1.28, 1.25, -2.243), { noink: true });
      B.add(cal);
      this.drawing = mesh(new THREE.PlaneGeometry(0.36, 0.27), unlit(drawingTex(), { side: THREE.DoubleSide, color: new THREE.Color(0.95, 0.95, 0.95) }), V(0, 0, 0), { noink: true });
      B.add(this.drawing);
      for (const [x, y, c] of [[1.62, 1.47, "#e2453c"], [1.86, 1.45, "#3f6fb5"]] as const) B.add(mesh(new THREE.SphereGeometry(0.02, 8, 6), toon(c), V(x, y, -2.22)));
      // mesinha da criança com giz
      B.add(mesh(box(1.0, 0.06, 0.7), toon("#f2c14e"), V(-0.6, 0.48, -0.95), { cast: true }));
      for (const [x, z] of [[-1.05, -1.25], [-0.15, -1.25], [-1.05, -0.65], [-0.15, -0.65]]) B.add(mesh(box(0.06, 0.48, 0.06), toon("#c9893a"), V(x, 0.24, z)));
      ["#e2453c", "#3f6fb5", "#2f9a5f"].forEach((c, i) => { const cr = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), toon(c), V(-0.95 + i * 0.06, 0.52, -1.1)); cr.rotation.z = Math.PI / 2; B.add(cr); });
      this.girlB = new Char(LOOK_GIRL); B.add(this.girlB.root);
    }

    // ================= 3/4. ESCRITÓRIO (x=400)
    {
      const C = set(400);
      const carpet = canvasTex(256, 256, (g) => { g.fillStyle = "#7d8fa6"; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 400; i++) g.fillRect((i * 53) % 256, (i * 97) % 256, 3, 3); }, [8, 8]);
      C.add(mesh(new THREE.PlaneGeometry(16, 14).rotateX(-Math.PI / 2), toonTex(carpet), V(0, 0, 0)));
      C.add(mesh(box(16, 4, 0.2), toon("#e9e4da"), V(0, 2, -4.5)));
      C.add(mesh(box(0.2, 4, 12), toon("#e2ddd2"), V(-5.5, 2, 1)));
      // janela com persiana
      const blinds = canvasTex(256, 256, (g) => { g.fillStyle = "#cfe6ff"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#f6f2ea"; for (let y = 0; y < 256; y += 22) g.fillRect(0, y, 256, 12); });
      C.add(mesh(new THREE.PlaneGeometry(3, 1.8), unlit(blinds, { color: new THREE.Color(1.1, 1.1, 1.1) }), V(-1.2, 2.3, -4.39), { noink: true }));
      C.add(mesh(new THREE.PlaneGeometry(1.6, 0.5), unlit(sign("RH", 400, 125, "#2a3f6a", "#ffffff", 90)), V(1.6, 3.0, -4.39), { noink: true }));
      // mesa do gerente
      C.add(mesh(box(2.2, 0.08, 0.95), toon("#8a5a34"), V(0, 0.78, -2.1), { cast: true }));
      C.add(mesh(box(2.1, 0.7, 0.08), toon("#6f4626"), V(0, 0.4, -1.68), { cast: true }));
      C.add(mesh(box(0.5, 0.36, 0.04), toon("#1c1f26"), V(-0.6, 1.05, -2.4), { cast: true }));
      C.add(mesh(new THREE.PlaneGeometry(0.46, 0.32), glow("#9cc8ff", 1.1), V(-0.6, 1.05, -2.375), { noink: true }));
      C.add(mesh(box(0.06, 0.2, 0.06), toon("#1c1f26"), V(-0.6, 0.86, -2.4)));
      C.add(mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.12, 12), toon("#e2453c"), V(0.7, 0.88, -2.3)));
      // carta (na mão do João, depois na mesa)
      this.letter = mesh(new THREE.PlaneGeometry(0.3, 0.4), unlit(letterTex(), { side: THREE.DoubleSide, color: new THREE.Color(0.97, 0.97, 0.97) }), V(0, 0, 0), { noink: true });
      C.add(this.letter);
      // mesas dos colegas, com plantinhas
      for (const [x, z] of [[-3.2, 0.6], [-3.6, -1.6], [3.4, -1.4]]) {
        C.add(mesh(box(1.4, 0.06, 0.8), toon("#f4f2ee"), V(x, 0.75, z), { cast: true }));
        C.add(mesh(box(0.42, 0.3, 0.04), toon("#1c1f26"), V(x, 1.0, z - 0.25)));
        C.add(mesh(new THREE.PlaneGeometry(0.38, 0.26), glow("#9cc8ff", 1.0), V(x, 1.0, z - 0.225), { noink: true }));
        for (const lx of [-0.6, 0.6]) C.add(mesh(box(0.05, 0.75, 0.05), toon("#9aa0aa"), V(x + lx, 0.375, z)));
      }
      for (const [x, z] of [[-5.0, -4.0], [4.6, -4.0]]) { C.add(mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.5, 14), toon("#e0663b"), V(x, 0.25, z), { cast: true })); C.add(mesh(new THREE.SphereGeometry(0.55, 14, 10), toon("#3f8f45"), V(x, 0.95, z), { cast: true })); }
      this.boss = new Char({ shirt: "#5a6070", skin: "#f1c7a0", hat: "hair", hair: "#8a8a8a", mustache: true, collar: true, tie: "#8a2b2b", scale: 1.05 });
      this.boss.root.position.set(0, 0, -2.9); C.add(this.boss.root);
      this.jC = new Char(LOOK_JOAO); C.add(this.jC.root);
      const ml = [
        { shirt: "#2f9a5f", skin: "#c99067", hat: "bun" as const, hair: "#2a201a", collar: true },
        { shirt: "#f2c14e", skin: "#ffe0bf", hat: "hair" as const, hair: "#c9893a" },
        { shirt: "#8a5ad8", skin: "#8a5a3c", hat: "curly" as const, hair: "#1d1612", collar: true },
      ];
      const mp: [number, number][] = [[-2.6, 1.3], [-3.0, -0.9], [2.7, -0.7]];
      ml.forEach((l, i) => { const c = new Char(l); c.root.position.set(mp[i][0], 0, mp[i][1]); this.mates.push(c); C.add(c.root); });
    }

    // ================= 5/6. ÔNIBUS COM CHUVA (x=600)
    {
      const D = set(600);
      D.add(mesh(new THREE.PlaneGeometry(2.6, 16).rotateX(-Math.PI / 2), toon("#3a3d46"), V(0.2, 0, 0)));
      D.add(mesh(new THREE.PlaneGeometry(0.6, 16).rotateX(-Math.PI / 2), toon("#c9a23a"), V(-0.25, 0.005, 0)));
      // lateral da janela (x = +1.25): parte de baixo, de cima e colunas; o vão mostra a rua com chuva
      const side = toon("#d6dbe2");
      D.add(mesh(box(0.12, 0.95, 16), side, V(1.3, 0.475, 0)), mesh(box(0.12, 0.5, 16), side, V(1.3, 2.25, 0)));
      for (let z = -7.2; z <= 7.2; z += 1.6) D.add(mesh(box(0.14, 1.1, 0.12), toon("#2a2f3a"), V(1.3, 1.5, z)));
      D.add(mesh(new THREE.PlaneGeometry(16, 1.1).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#9fb4c8", transparent: true, opacity: 0.16, depthWrite: false }), V(1.24, 1.5, 0), { noink: true }));
      // gotas no vidro
      for (let i = 0; i < 70; i++) {
        const d = mesh(new THREE.SphereGeometry(0.012 + (i % 3) * 0.006, 6, 4), new THREE.MeshBasicMaterial({ color: "#e8f2ff", transparent: true, opacity: 0.55 }), V(1.235, 0.98 + ((i * 37) % 100) / 100 * 1.0, -1.8 + ((i * 53) % 100) / 100 * 3.6), { noink: true });
        d.scale.set(0.4, 1.4, 1); D.add(d);
      }
      // teto, barra de apoio, outro lado
      D.add(mesh(box(2.8, 0.1, 16), toon("#eef0f3"), V(0.2, 2.5, 0)));
      D.add(stick(V(-0.3, 2.2, -8), V(-0.3, 2.2, 8), 0.025, toon("#d0b040")));
      D.add(mesh(box(0.12, 2.5, 16), side, V(-1.0, 1.25, 0)));
      // bancos azuis
      for (const z of [-2.2, -1.1, 0, 1.1, 2.2]) for (const x of [0.75, 0.2]) {
        D.add(mesh(box(0.5, 0.1, 0.48), toon("#2f5fa8"), V(x, 0.45, z), { cast: true }));
        D.add(mesh(box(0.5, 0.6, 0.1), toon("#2f5fa8"), V(x, 0.78, z - 0.24), { cast: true }));
        D.add(mesh(box(0.06, 0.4, 0.06), toon("#5a5f6e"), V(x, 0.2, z)));
      }
      // rua lá fora: prédios passando e chuva
      D.add(mesh(new THREE.PlaneGeometry(30, 80).rotateX(-Math.PI / 2), toon("#4a4f5a"), V(10, -0.6, 0)));
      for (let i = 0; i < 14; i++) {
        const g = new THREE.Group(), h = 4 + (i % 4) * 2.2;
        g.add(mesh(box(3, h, 3), toon(["#5a6478", "#6a6070", "#4e5a6a", "#707a88"][i % 4]), V(0, h / 2, 0)));
        for (let k = 0; k < 6; k++) g.add(mesh(new THREE.PlaneGeometry(0.6, 0.7), glow(k % 2 ? "#ffd58a" : "#cfe2ff", 1.1), V(-1.51, 1.4 + k * 1.1 % (h - 1), -0.8 + (k % 3) * 0.8), { noink: true }));
        g.children.slice(1).forEach((c) => (c.rotation.y = -Math.PI / 2));
        g.position.set(9 + (i % 3) * 1.5, 0, -40 + i * 6);
        this.city.push(g); D.add(g);
      }
      const rm = new THREE.MeshBasicMaterial({ color: "#dfe8f4", transparent: true, opacity: 0.5 });
      for (let i = 0; i < 160; i++) { const r = mesh(box(0.012, 0.5, 0.012), rm, V(0, 0, 0), { noink: true }); r.rotation.x = 0.25; this.rain.push(r); D.add(r); }
      this.jD = new Char(LOOK_JOAO); this.jD.root.position.set(0.75, -0.13, 0.08); D.add(this.jD.root);
      // celular
      this.phone = new THREE.Group();
      this.phone.add(mesh(box(0.085, 0.165, 0.012), toon("#1c1f26"), V(0, 0, 0), { cast: true }));
      this.phoneScreen = mesh(new THREE.PlaneGeometry(0.075, 0.15), unlit(this.phoneTex.bike, { color: new THREE.Color(1.3, 1.3, 1.3) }), V(0, 0, 0.0065), { noink: true });
      this.phone.add(this.phoneScreen);
      D.add(this.phone);
      this.phoneLight = new THREE.PointLight("#cfe0ff", 0, 2.2, 1.5); D.add(this.phoneLight);
      for (const [t, h] of [["SÚMULA", 0.15], ["157", 0.22], ["DO TST", 0.15]] as const) { const w = floatWord(t, h); this.words.push(w); D.add(w); }
    }

    // ================= 7. CALCULADORA GIGANTE (x=800)
    {
      const F = set(800);
      F.add(mesh(new THREE.CircleGeometry(30, 48).rotateX(-Math.PI / 2), toon("#9fe0d4"), V(0, 0, 0)));
      F.add(mesh(new THREE.CylinderGeometry(2.6, 2.7, 0.18, 48), toon("#ffffff"), V(0.4, 0.09, -2.2)));
      const calc = new THREE.Group();
      calc.add(mesh(box(1.9, 2.9, 0.45), toon("#2a3346"), V(0, 1.45, 0), { cast: true }));
      calc.add(mesh(box(1.7, 0.62, 0.05), toon("#16202c"), V(0, 2.45, 0.235)));
      this.display = mesh(new THREE.PlaneGeometry(1.6, 0.52), unlit(this.dispTex("0")), V(0, 2.45, 0.262), { noink: true });
      calc.add(this.display);
      const lab = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "=", "+"];
      lab.forEach((l, i) => {
        const r = Math.floor(i / 4), c = i % 4, op = c === 3 || l === "=";
        const k = mesh(box(0.34, 0.3, 0.1), toon(op ? "#f08a2c" : "#e9edf2"), V(-0.6 + c * 0.4, 1.8 - r * 0.4, 0.25), { cast: true });
        calc.add(k);
        calc.add(mesh(new THREE.PlaneGeometry(0.24, 0.22), unlit(sign(l, 120, 110, op ? "#f08a2c" : "#e9edf2", op ? "#ffffff" : "#2a3346", 80)), V(-0.6 + c * 0.4, 1.8 - r * 0.4, 0.302), { noink: true }));
      });
      calc.position.set(0.5, 0.18, -2.4); calc.rotation.set(-0.12, -0.18, 0);
      F.add(calc);
      for (let i = 0; i < 46; i++) { const c = coin(); this.coins.push(c); F.add(c); }
      // cifrões e confete no fundo
      for (let i = 0; i < 10; i++) F.add(mesh(new THREE.SphereGeometry(0.35, 14, 10), toon(["#ffd23f", "#e2453c", "#3f6fb5", "#f27aa6"][i % 4]), V(-6 + i * 1.4, 4 + (i % 3) * 1.2, -9 - (i % 2) * 2), { cast: false }));
      this.jF = new Char(LOOK_JOAO); this.jF.root.position.set(-1.25, 0.18, -1.5); F.add(this.jF.root);
    }

    // ================= 8. SALA DE NATAL DE MANHÃ (x=1000)
    {
      const G = set(1000);
      const wood = canvasTex(512, 512, (g) => { g.fillStyle = "#c08a52"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(80,40,10,.35)"; g.lineWidth = 3; for (let y = 0; y < 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64) % 2 ? 0 : 128; x < 512; x += 256) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, [6, 6]);
      G.add(mesh(new THREE.PlaneGeometry(14, 12).rotateX(-Math.PI / 2), toonTex(wood), V(0, 0, 0)));
      G.add(mesh(box(14, 4.5, 0.2), toon("#eadfc8"), V(0, 2.25, -3.6)));
      G.add(mesh(box(0.2, 4.5, 10), toon("#e4d6ba"), V(-4.2, 2.25, 0.8)));
      G.add(mesh(new THREE.PlaneGeometry(1.8, 1.6), glow("#fff3d6", 1.6), V(-1.6, 2.1, -3.49), { noink: true }));
      for (const [w, h, x, y] of [[2.0, 0.1, -1.6, 1.3], [2.0, 0.1, -1.6, 2.9], [0.1, 1.7, -2.55, 2.1], [0.1, 1.7, -0.65, 2.1], [0.06, 1.6, -1.6, 2.1]]) G.add(mesh(box(w, h, 0.12), toon("#ffffff"), V(x, y, -3.45)));
      // tapete, sofá, guirlanda
      G.add(mesh(new THREE.CircleGeometry(1.6, 40).rotateX(-Math.PI / 2), toon("#c84a4a"), V(0.1, 0.01, -1.2)));
      G.add(mesh(box(2.4, 0.5, 0.9), toon("#3f6fb5"), V(-2.6, 0.25, -0.4), { cast: true }));
      G.add(mesh(box(2.4, 0.6, 0.25), toon("#3f6fb5"), V(-2.6, 0.75, -0.8), { cast: true }));
      for (let i = 0; i < 16; i++) G.add(mesh(new THREE.SphereGeometry(0.07, 8, 6), i % 4 === 0 ? glow(["#ffd23f", "#e2453c", "#7be08f", "#7ab8ff"][(i / 4) % 4 | 0], 1.6) : toon("#2f8a45"), V(-3.2 + i * 0.42, 3.4 - Math.sin((i / 15) * Math.PI) * 0.35, -3.48), { noink: true }));
      const tr = tree(1.15); tr.position.set(1.7, 0, -2.6); G.add(tr);
      G.add(present(0.45, 0.35, 0.45, "#e2453c", "#ffd23f").translateX(2.3).translateZ(-1.9));
      const p2 = present(0.35, 0.28, 0.35, "#3f6fb5", "#ffffff"); p2.position.set(1.2, 0, -1.85); G.add(p2);
      const p3 = present(0.5, 0.25, 0.4, "#2f9a5f", "#e2453c"); p3.position.set(2.6, 0, -2.6); G.add(p3);
      const bk = bike(0.9); bk.position.set(0.35, 0, -1.6); bk.rotation.y = Math.PI / 2 - 0.35; G.add(bk);
      this.jG = new Char(LOOK_JOAO); G.add(this.jG.root);
      this.girlG = new Char(LOOK_GIRL); G.add(this.girlG.root);
    }
  }

  dispTex(s: string) {
    let t = this.dispCache.get(s);
    if (!t) {
      t = canvasTex(800, 260, (g) => {
        g.fillStyle = "#cfe8c8"; g.fillRect(0, 0, 800, 260);
        g.fillStyle = "#16301c"; g.textAlign = "right"; g.textBaseline = "middle"; g.font = FONT(s.length > 9 ? 96 : 150, 900);
        g.fillText(s, 770, 140);
      });
      this.dispCache.set(s, t);
    }
    return t;
  }

  /** pose de tudo no quadro f; devolve o ponto de foco da lente */
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene): THREE.Vector3 {
    const t = f / FPS, s = shotAt(f);
    const c = camAt(f);
    cam.position.copy(c.pos); cam.up.set(0, 1, 0); cam.lookAt(c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 1200; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    // luz do lugar
    const L = LIGHTS[s.light];
    (skyMat.uniforms.top.value as THREE.Color).set(L.top); (skyMat.uniforms.hor.value as THREE.Color).set(L.hor);
    this.sky.position.copy(cam.position);
    this.hemi.color.set(L.hemi[0]); this.hemi.groundColor.set(L.hemi[1]); this.hemi.intensity = L.hemi[2];
    this.sun.color.set(L.sun[0]); this.sun.intensity = L.sun[1];
    const focus = c.look.clone();
    const sunDir = V(...L.dir).normalize();
    this.sun.position.copy(focus).addScaledVector(sunDir, 80); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; const Rr = 9;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 160; sc.updateProjectionMatrix();
    this.fog.color.set(L.hor); this.fog.near = L.fog[0]; this.fog.far = L.fog[1];
    scene.fog = this.fog; scene.background = null;
    const place = s.id <= 2 ? s.id - 1 : s.id <= 4 ? 2 : s.id <= 6 ? 3 : s.id === 7 ? 4 : 5;
    this.sets.forEach((g, i) => (g.visible = i === place));

    const blink = (i: number) => { const k = (Math.round(f) + i * 37) % 83; return k === 0 || k === 3 ? 0.5 : k === 1 || k === 2 ? 1 : 0; };
    const gest = (t0: number, d = 0.32) => (t < t0 - 0.14 ? 0 : t < t0 ? -0.22 * sm((t - (t0 - 0.14)) / 0.14) : back((t - t0) / d));
    const sit = (ch: Char) => { ch.legL.root.rotation.x = -1.5; ch.legR.root.rotation.x = -1.5; ch.legL.mid.rotation.x = 1.45; ch.legR.mid.rotation.x = 1.45; };

    if (s.id === 1) {
      const J = this.jA;
      const sad = t > T.perdido - 0.1;
      J.pose({ t, face: sad ? "sad" : "worried", blink: blink(1), nod: 0.1 + (sad ? 0.06 : 0), tilt: Math.sin(t * 0.7) * 0.03, armL: 0.12, armR: 0.12, elbowL: 0.4, elbowR: 0.4, lean: -0.03 });
      this.shopLight.intensity = 18; this.faceLight.intensity = 6;
    } else if (s.id === 2) {
      // a filha desenha a bicicleta e cola na geladeira, ao lado do calendário
      const G = this.girlB, B = this.sets[1].position.x;
      const t1 = 6.5, t2 = 8.0, t3 = 8.45;
      let pos: THREE.Vector3, rot: number;
      if (t < t1) { pos = V(-0.6, 0, -0.42); rot = Math.PI; }
      else if (t < t2) { const u = sm((t - t1) / (t2 - t1)); pos = V(lerp(-0.6, 1.62, u), 0, lerp(-0.42, -1.72, u)); rot = Math.PI - 0.9 * Math.sin(u * Math.PI) - 0.2 * u; }
      else { pos = V(1.62, 0, -1.72); rot = Math.PI - 0.15; }
      G.root.position.copy(pos); G.root.rotation.y = rot;
      const walking = t >= t1 && t < t2;
      const draw = t < t1 ? Math.sin(t * 14) * 0.12 : 0;
      const reach = t >= t2 - 0.1 && t < t3 + 0.5 ? gest(t2 + 0.05, 0.35) : 0;
      const proud = t > t3 + 0.4;
      G.pose({ t, walk: walking ? t * 2.4 : undefined, stride: 1.2, face: t < t1 ? "smile" : proud ? "cheer" : "grin", blink: blink(5),
        fwdR: t < t1 ? 0.9 + draw : walking ? 0.6 : 0.4 + reach * 1.9 - (proud ? 0.4 : 0), elbowR: t < t1 ? 1.0 : 0.3, armR: 0.25 + (proud ? 0.4 : 0), lean: t < t1 ? -0.22 : 0, nod: t < t1 ? 0.22 : proud ? -0.1 : 0,
        armL: proud ? 2.0 + Math.sin(t * 9) * 0.15 : 0.2, elbowL: proud ? 0.4 : 0.25, hop: proud ? Math.abs(Math.sin((t - t3) * 8)) * 0.05 : 0 });
      // o desenho: na mesa → na mão → na geladeira
      const Dr = this.drawing; G.root.updateMatrixWorld(true);
      const hand = new THREE.Vector3(); G.armR.tip.getWorldPosition(hand); hand.x -= B;
      const fridge = V(1.73, 1.33, -2.238);
      if (t < t1 - 0.3) { Dr.position.set(-0.6, 0.515, -0.98); Dr.rotation.set(-Math.PI / 2, 0, 0.1); }
      else if (t < t3) { Dr.position.copy(hand).add(V(0, 0.08, 0.04)); Dr.rotation.set(-0.15, rot - Math.PI, 0.1); }
      else { const u = eo((t - t3) / 0.2); Dr.position.copy(hand.clone().lerp(fridge, u)); Dr.rotation.set(0, 0, 0.06 * u); }
      if (t >= t3 + 0.2) { Dr.position.copy(fridge); Dr.rotation.set(0, 0, 0.06); }
    } else if (s.id === 3 || s.id === 4) {
      const J = this.jC, M = this.boss;
      // João entra com a carta e entrega
      const u = sm((t - 9.8) / 2.0);
      const pJ = s.id === 3 ? V(lerp(-1.9, 0.15, u), 0, lerp(1.5, -1.05, u)) : V(0.15, 0, lerp(-1.05, -0.6, sm((t - 15.0) / 0.6)));
      J.root.position.copy(pJ); J.root.rotation.y = s.id === 3 && u < 1 ? Math.PI - 0.6 * (1 - u) : Math.PI;
      const walking = s.id === 3 && u > 0.01 && u < 0.99;
      const give = s.id === 3 ? gest(12.2, 0.4) * (t < T.carta + 0.3 ? 1 : Math.max(0, 1 - (t - T.carta - 0.3) / 0.4)) : 0;
      const shock = s.id === 4 && t > T.balao + 0.1;
      J.pose({ t, walk: walking ? t * 1.8 : undefined, face: s.id === 3 ? (t < T.melhor - 0.3 ? "smile" : "proud") : shock ? (t > 17.4 ? "sad" : "shock") : "neutral", blink: blink(1),
        fwdR: walking ? 0.5 : 0.3 + give * 1.1, elbowR: walking ? 0.9 : 0.4, lean: shock ? 0.08 : 0, nod: shock && t > 17.4 ? 0.12 : 0, squash: shock && t < T.balao + 0.45 ? -0.06 : 0,
        armL: shock && t > 17.4 ? 0.05 : 0.18 });
      // a carta
      const Lt = this.letter, X = this.sets[2].position.x;
      if (s.id === 3 && t < T.carta) { J.root.updateMatrixWorld(true); const h = new THREE.Vector3(); J.armR.tip.getWorldPosition(h); h.x -= X; Lt.position.copy(h).add(V(0, 0.12, -0.05)); Lt.rotation.set(-0.3, 0, 0.1); }
      else { const k = s.id === 3 ? eo((t - T.carta) / 0.35) : 1; Lt.position.set(lerp(0.12, 0.08, k), lerp(1.1, 0.826, k), lerp(-1.35, -1.9, k)); Lt.rotation.set(lerp(-0.3, -Math.PI / 2, k), 0, lerp(0.1, 0.12, k)); }
      // gerente: lê a carta, depois dá de ombros ("pediu pra sair?")
      const sh = s.id === 4 ? gest(T.shrug, 0.4) * (t < 19.4 ? 1 : Math.max(0, 1 - (t - 19.4) / 0.4)) : 0;
      const talk = s.id === 4 && t > T.balao && t < 18.0;
      M.root.rotation.y = 0;
      M.pose({ t, face: talk ? "talk" : s.id === 4 ? "neutral" : t > T.carta ? "neutral" : "smile", mouth: talk ? Math.abs(Math.sin(t * 15)) : 0, blink: blink(2),
        armL: 0.18 + sh * 0.75, armR: 0.18 + sh * 0.75, elbowL: 0.25 + sh * 1.2, elbowR: 0.25 + sh * 1.2, fwdL: sh * 0.5, fwdR: sh * 0.5, tilt: sh * 0.18, lean: sh * 0.05,
        nod: s.id === 3 && t > T.carta + 0.3 ? 0.28 : 0, hop: sh * 0.03 });
      // colegas: olham pro João e concordam com a cabeça
      this.mates.forEach((m, i) => {
        const dx = J.root.position.x - m.root.position.x, dz = J.root.position.z - m.root.position.z;
        m.root.rotation.y = Math.atan2(dx, dz);
        const agree = s.id === 4 && t > 16.4 + i * 0.25;
        m.pose({ t: t + i, face: agree ? "neutral" : "smile", blink: blink(i + 6), nod: agree ? 0.1 + Math.max(0, Math.sin((t - 16.4 - i * 0.25) * 5.5)) * 0.22 : 0, armL: 0.2, armR: 0.2, fwdR: i === 1 ? 0.3 : 0, elbowR: i === 1 ? 1.4 : 0.25 });
      });
    } else if (s.id === 5 || s.id === 6) {
      const J = this.jD, X = this.sets[3].position.x;
      // chuva e cidade passando (o ônibus anda pra +z)
      this.rain.forEach((r, i) => {
        const sp = 9 + (i % 5);
        const y = 3.2 - ((t * sp + i * 0.37) % 4.4);
        r.position.set(1.6 + ((i * 0.73) % 4.6), y, -6 + ((i * 1.37) % 12) - ((t * 6) % 0.8));
      });
      this.city.forEach((g, i) => { g.position.z = ((-40 + i * 6 - t * 7) % 84 + 84) % 84 - 42; });
      const v6 = s.id === 6;
      const lookUp = v6 && t > T.descobrir - 0.2;
      const happy = v6 && t > T.quem;
      J.root.rotation.y = 0;
      J.pose({ t, face: !v6 ? "sad" : happy ? (t > T.proporcional ? "grin" : "smile") : lookUp ? "shock" : "worried", blink: blink(1),
        tilt: !v6 ? -0.28 : lerp(-0.28, 0, eo((t - 23.6) / 0.6)), nod: v6 ? 0.18 : 0.1, armL: -0.05, armR: -0.05, fwdL: v6 ? 0.95 : 0.55, fwdR: v6 ? 0.95 : 0.55, elbowL: v6 ? 1.35 : 1.0, elbowR: v6 ? 1.35 : 1.0, lean: v6 ? -0.05 : 0.08,
        squash: lookUp && t < T.descobrir + 0.3 ? -0.05 : 0 });
      sit(J);
      // celular nas mãos, tela virada pro rosto
      J.root.updateMatrixWorld(true);
      const local = v6 ? V(0, 1.22, 0.34) : V(0, 0.95, 0.3);
      const p = J.root.localToWorld(local); p.x -= X;
      this.phone.position.copy(p);
      this.phone.rotation.set(v6 ? -0.25 : -0.9, Math.PI, 0);
      (this.phoneScreen.material as THREE.MeshBasicMaterial).map = v6 && t > T.descobrir - 0.5 ? this.phoneTex.search : this.phoneTex.bike;
      this.phoneLight.position.copy(p).add(V(0, 0.05, 0.12));
      this.phoneLight.intensity = v6 ? 2.2 + (t > T.sumula ? 2.5 * Math.max(0, 1 - (t - T.sumula) / 0.6) : 0) : 0.4;
      // "SÚMULA 157 DO TST" sai do celular e flutua em 3D
      const finals = [V(0.14, 2.2, 0.85), V(0.7, 2.24, 0.85), V(0.42, 2.0, 0.95)];
      this.words.forEach((w, i) => {
        const t0 = T.sumula + i * 0.16;
        w.visible = v6 && t > t0;
        if (!w.visible) return;
        const k = clamp01((t - t0) / 0.7), e = back(k);
        const from = p.clone();
        w.position.copy(from.lerp(finals[i], e)).add(V(0, Math.sin(t * 2.2 + i) * 0.02, 0));
        const sc = lerp(0.1, 0.68, e);
        w.scale.setScalar(sc);
        w.lookAt(cam.position);
        w.rotateZ(Math.sin(t * 1.6 + i * 2) * 0.05);
      });
    } else if (s.id === 7) {
      const J = this.jF;
      const d = t < T.s2400 + 0.2 ? "0" : t < T.oito ? "2.400" : t < T.s1600 - 0.1 ? "2.400÷12×8" : "1.600";
      (this.display.material as THREE.MeshBasicMaterial).map = this.dispTex(d);
      const cheer = t > T.s1600;
      J.root.rotation.y = 0.55;
      const pt = gest(T.s2400 - 0.1, 0.3) * (t < T.s1600 - 0.2 ? 1 : 0);
      J.pose({ t, face: cheer ? "cheer" : "smile", blink: blink(1), armR: cheer ? 2.3 + Math.sin(t * 9) * 0.2 : 0.2, armL: cheer ? 2.3 + Math.cos(t * 9) * 0.2 : 0.18 + pt * 0.4, fwdL: pt * 1.5, elbowL: 0.15, elbowR: cheer ? 0.4 : 0.25,
        hop: cheer ? Math.abs(Math.sin((t - T.s1600) * 7)) * 0.12 : 0, squash: cheer ? (Math.abs(Math.sin((t - T.s1600) * 7)) - 0.5) * 0.08 : 0 });
      // moedas caindo e formando um monte
      this.coins.forEach((c, i) => {
        const t0 = T.s1600 - 0.35 + i * 0.03;
        const ring = i < 16 ? 0 : i < 30 ? 1 : 2;
        const a = i * 2.39996, r = ring === 0 ? 0.15 + (i % 4) * 0.12 : ring === 1 ? 0.25 + (i % 3) * 0.14 : 0.2 + (i % 2) * 0.12;
        const tx = 0.6 + Math.cos(a) * r * 1.6, tz = -0.75 + Math.sin(a) * r, ty = 0.2 + ring * 0.09 + (i % 3) * 0.04;
        if (t < t0) { c.visible = false; return; }
        c.visible = true;
        const fall = (t - t0) / 0.55, k = clamp01(fall);
        const bounce = fall > 1 ? Math.abs(Math.sin((fall - 1) * 9)) * 0.06 * Math.max(0, 1 - (fall - 1) * 2) : 0;
        c.position.set(tx + (1 - k) * Math.sin(i) * 0.4, lerp(5.5, ty, k * k) + bounce, tz);
        c.rotation.set(k < 1 ? t * 9 + i : 0.08 * Math.sin(i), i, k < 1 ? t * 6 : 0.12 * Math.cos(i * 3));
      });
    } else if (s.id === 8) {
      const Gl = this.girlG, J = this.jG;
      // a filha corre da porta até a bicicleta; o João olha da porta e sorri
      const t1 = 38.4, t2 = 39.5;
      const u = sm((t - t1) / (t2 - t1));
      Gl.root.position.set(lerp(-2.4, -0.25, u), 0, lerp(1.4, -1.25, u));
      Gl.root.rotation.y = u < 1 ? Math.atan2(2.15, -2.65) : 0.9;
      const run = u > 0 && u < 1, joy = t > t2;
      const jk = joy ? Math.abs(Math.sin((t - t2) * 8)) : 0;
      Gl.pose({ t, walk: run ? t * 3.2 : undefined, stride: 1.4, face: joy ? "cheer" : "laugh", blink: blink(4), armL: joy ? 2.4 + Math.sin(t * 10) * 0.2 : 0.4, armR: joy ? 2.4 + Math.cos(t * 10) * 0.2 : 0.4,
        elbowL: joy ? 0.4 : 0.9, elbowR: joy ? 0.4 : 0.9, hop: joy && t < 44 ? jk * 0.1 : 0, squash: joy && t < 44 ? (jk - 0.5) * 0.1 : 0, lean: run ? -0.12 : 0 });
      J.root.position.set(-0.95, 0, -2.4); J.root.rotation.y = 0.45;
      J.pose({ t, face: t > T.natal - 0.4 ? "grin" : "smile", blink: blink(1), fwdL: 0.7, fwdR: 0.7, armL: -0.15, armR: -0.15, elbowL: 1.3, elbowR: 1.3, tilt: 0.08, nod: -0.04 });
    }
    return focus;
  }
}

// ------------------------------------------------------------------ câmera
type Cam = { pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number };
type Key = { t: number; pos: [number, number, number]; look: [number, number, number]; fov: number; roll?: number; cut?: boolean };
const K = (x0: number, keys: Key[]) => keys.map((k) => ({ ...k, pos: [k.pos[0] + x0, k.pos[1], k.pos[2]] as [number, number, number], look: [k.look[0] + x0, k.look[1], k.look[2]] as [number, number, number] }));
const KEYS: Record<number, Key[]> = {
  // 1. close no rosto preocupado (do lado da vitrine), depois por cima do ombro: a bicicleta lá dentro
  1: K(0, [
    { t: 0.0, pos: [0.3, 1.5, -1.55], look: [-0.3, 1.3, 0.8], fov: 34 },
    { t: 2.2, pos: [0.2, 1.5, -1.35], look: [-0.3, 1.32, 0.8], fov: 31 },
    { t: 3.4, pos: [0.9, 1.75, 2.5], look: [0.0, 1.0, -3.8], fov: 36 },
    { t: 4.9, pos: [0.65, 1.62, 1.9], look: [0.0, 0.95, -4.0], fov: 31 },
  ]),
  // 2. flashback: a filha desenhando; segue até a geladeira; fecha no desenho ao lado do calendário
  2: K(200, [
    { t: 4.9, pos: [-0.35, 0.95, -2.05], look: [-0.6, 0.62, -0.6], fov: 40 },
    { t: 6.4, pos: [-0.3, 0.92, -1.95], look: [-0.6, 0.62, -0.7], fov: 36 },
    { t: 6.5, pos: [-1.6, 1.25, 1.4], look: [0.8, 0.8, -1.6], fov: 44, cut: true },
    { t: 8.0, pos: [-0.2, 1.3, 0.9], look: [1.5, 1.0, -2.2], fov: 40 },
    { t: 8.7, pos: [1.45, 1.32, -1.25], look: [1.52, 1.28, -2.3], fov: 36 },
    { t: 9.8, pos: [1.5, 1.3, -1.45], look: [1.52, 1.28, -2.3], fov: 32 },
  ]),
  // 3. escritório: João entra com a carta; corte pra carta na mesa (PEDIDO DE DEMISSÃO legível)
  3: K(400, [
    { t: 9.8, pos: [-3.2, 1.7, 2.8], look: [-0.4, 1.2, -1.3], fov: 44 },
    { t: 12.4, pos: [-1.3, 1.6, 1.0], look: [0.1, 1.2, -1.6], fov: 38 },
    { t: 12.9, pos: [0.06, 1.42, -1.42], look: [0.08, 0.8, -1.92], fov: 36, cut: true },
    { t: 15.0, pos: [0.07, 1.36, -1.5], look: [0.08, 0.8, -1.92], fov: 31 },
  ]),
  // 4. por cima do ombro do João: o gerente dá de ombros; depois a câmera gira devagar em volta do João
  4: K(400, [
    { t: 15.0, pos: [1.35, 1.75, 0.3], look: [-0.1, 1.35, -2.9], fov: 36 },
    { t: 16.5, pos: [1.28, 1.73, 0.2], look: [-0.1, 1.38, -2.9], fov: 33 },
    { t: 16.6, pos: [1.6, 1.55, -1.55], look: [0.05, 1.4, -0.5], fov: 40, cut: true },
    { t: 18.5, pos: [1.65, 1.6, 0.35], look: [-0.3, 1.38, -0.65], fov: 40 },
    { t: 20.5, pos: [0.4, 1.65, 1.6], look: [-0.4, 1.35, -0.9], fov: 40 },
  ]),
  // 5. ônibus: cabeça encostada na janela com chuva
  5: K(600, [
    { t: 20.5, pos: [0.0, 1.32, 1.45], look: [0.85, 1.25, 0.1], fov: 40 },
    { t: 23.5, pos: [0.22, 1.32, 1.15], look: [0.85, 1.25, 0.1], fov: 34 },
  ]),
  // 6. a tela ilumina o rosto; as letras saem do celular; afasta pra ver as letras flutuando
  6: K(600, [
    { t: 23.5, pos: [0.55, 1.42, 1.05], look: [0.78, 1.38, 0.1], fov: 34 },
    { t: 25.2, pos: [0.52, 1.44, 0.98], look: [0.78, 1.4, 0.1], fov: 30 },
    { t: 26.6, pos: [-0.15, 1.75, 2.7], look: [0.45, 1.8, 0.45], fov: 52 },
    { t: 32.6, pos: [-0.05, 1.78, 2.5], look: [0.45, 1.8, 0.45], fov: 49 },
  ]),
  // 7. calculadora gigante: a conta no visor; moedas caindo
  7: K(800, [
    { t: 32.6, pos: [-1.3, 1.6, 3.4], look: [0.3, 1.6, -2.2], fov: 44 },
    { t: 35.0, pos: [0.1, 2.3, 0.9], look: [0.5, 2.5, -2.3], fov: 36 },
    { t: 36.1, pos: [0.15, 2.35, 0.75], look: [0.5, 2.55, -2.3], fov: 33 },
    { t: 36.2, pos: [-0.6, 1.6, 2.9], look: [0.2, 1.5, -1.2], fov: 46, cut: true },
    { t: 38.2, pos: [-0.4, 1.55, 2.6], look: [0.2, 1.5, -1.2], fov: 42 },
  ]),
  // 8. manhã de Natal: a câmera sobe devagar
  8: K(1000, [
    { t: 38.2, pos: [-0.4, 0.95, 2.4], look: [-0.3, 0.9, -1.4], fov: 46 },
    { t: 41.6, pos: [-0.2, 2.5, 3.0], look: [0.0, 0.7, -1.6], fov: 46 },
    { t: 48.0, pos: [0.1, 3.2, 3.4], look: [0.1, 0.8, -1.7], fov: 44 },
  ]),
};
const KICKS = [T.tum, T.descobrir, T.s1600];
export const camAt = (f: number): Cam => {
  const t = f / FPS, s = shotAt(f), ks = KEYS[s.id];
  let i = 0;
  while (i < ks.length - 1 && t >= ks[i + 1].t) i++;
  const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)];
  let u = b.t > a.t ? clamp01((t - a.t) / (b.t - a.t)) : 0;
  if (b.cut) u = 0;
  const w = sm(u);
  const Lp = (x: [number, number, number], y: [number, number, number]) => V(lerp(x[0], y[0], w), lerp(x[1], y[1], w), lerp(x[2], y[2], w));
  const kick = KICKS.reduce((acc, k) => { const d = t - k; return d >= 0 && d < 0.25 ? acc + (1 - d / 0.25) * 0.03 * (Math.round(d * FPS) % 2 ? 1 : -1) : acc; }, 0);
  const pos = Lp(a.pos, b.pos); pos.y += kick;
  return { pos, look: Lp(a.look, b.look), fov: lerp(a.fov, b.fov, w), roll: lerp(a.roll ?? 0, b.roll ?? 0, w) };
};
/** foco da lente: a cabeça de quem importa na cena */
export const focusAt = (f: number, w: JoaoWorld): THREE.Vector3 => {
  const s = shotAt(f), t = f / FPS;
  const head = (c: Char) => c.root.getWorldPosition(new THREE.Vector3()).add(V(0, 1.45 * c.root.scale.y, 0));
  if (s.id === 1) return t < 3.0 ? head(w.jA) : V(0, 1.1, -4.2);
  if (s.id === 2) return t < 8.5 ? head(w.girlB) : w.drawing.getWorldPosition(new THREE.Vector3());
  if (s.id === 3) return t < 12.9 ? head(w.jC) : w.letter.getWorldPosition(new THREE.Vector3());
  if (s.id === 4) return t < 16.6 ? head(w.boss) : head(w.jC);
  if (s.id === 5 || s.id === 6) return t > 26.6 ? w.words[1].getWorldPosition(new THREE.Vector3()) : head(w.jD).add(V(0, -0.15, 0));
  if (s.id === 7) return t < 36.2 ? V(800.5, 2.45, -2.3) : V(800.4, 0.6, -1.0);
  return V(1000.3, 0.8, -1.5);
};

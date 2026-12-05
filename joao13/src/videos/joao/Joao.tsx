// "O 13º do João" — composição: mundo 3D (mesma cadeia de acabamento do Santos Dumont) + legendas e cartões em HTML.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/bangers/400.css";
import { InkPass, noInkFallback } from "../pisa/ink";
import { LensBlur } from "../pisa/lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "../pisa/grade";
import { JoaoWorld, TOTAL, FLASHES, FPS, T, shotAt, focusAt, gradeOf } from "./scene";
import { CAPS, isHi } from "./narr";

export const JOAO_FRAMES = TOTAL;

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.55, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass;
  const setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3();

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => new JoaoWorld(), []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const gl = useThree((st) => st.gl);
  const size = useThree((st) => st.size);
  const nopost = (getInputProps() as { nopost?: boolean }).nopost;
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    c.addPass(fx.ink);
    c.addPass(new EffectPass(camera, fx.lens.pre));
    c.addPass(new EffectPass(camera, fx.lens.main));
    c.addPass(new EffectPass(camera, fx.bloom, fx.tone, fx.grade));
    return c;
  }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  useFrame((_, dt) => { if (nopost) gl.render(scene, camera); else composer.render(dt); }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  world.update(f, cam, scene);
  noInkFallback(world.root);
  world.root.updateMatrixWorld(true);
  cam.getWorldDirection(fwd);
  const fp = focusAt(f, world);
  fx.lens.focus = Math.max(0.3, fp.sub(cam.position).dot(fwd));
  const s = shotAt(f), t = f / FPS;
  // desfoque: closes forte, planos médios médio, cartão final bem desfocado
  fx.lens.cInf = t > T.card ? 18 : s.id === 1 || s.id === 5 || (s.id === 6 && t < 26.6) || (s.id === 3 && t > 12.9) ? 13 : s.id === 7 ? 7 : 10;
  gradeFor(fx.grade, gradeOf(s.light));
  return <primitive object={world.root} dispose={null} />;
};

// ------------------------------------------------------------------ camada de texto
const W = 1080;
const CAP: React.CSSProperties = {
  fontFamily: "Montserrat", fontWeight: 900, fontSize: 76, lineHeight: 1.08, color: "#fff", textAlign: "center",
  WebkitTextStroke: "14px #121018", paintOrder: "stroke fill", letterSpacing: -0.5,
};
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CAPS.find((k) => t >= k.a && t < k.b);
  if (!c) return null;
  const pop = Math.min(1, (t - c.a) / 0.12);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: t > 26.6 && t < 32.6 ? 1600 : 1290, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 20px", transform: `scale(${0.86 + 0.14 * pop})` }}>
      {c.words.map(([w, a], i) => (
        <span key={i} style={{ ...CAP, color: isHi(w) ? "#ffd23f" : "#fff", opacity: t >= a - 0.05 ? 1 : 0.35 }}>{w}</span>
      ))}
    </div>
  );
};
const fadeIO = (t: number, a: number, b: number, d = 0.25) => Math.min(clamp((t - a) / d), clamp((b - t) / d));
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const Card: React.FC<{ t: number; a: number; b: number; top: number; children: React.ReactNode; bg?: string; small?: boolean }> = ({ t, a, b, top, children, bg = "rgba(18,16,24,.82)", small }) => {
  const o = fadeIO(t, a, b);
  if (o <= 0) return null;
  const { fps } = useVideoConfig();
  const sc = spring({ frame: Math.round((t - a) * fps), fps, config: { damping: 12, stiffness: 170 } });
  return (
    <div style={{ position: "absolute", top, left: 0, width: W, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ background: bg, borderRadius: small ? 22 : 34, padding: small ? "14px 28px" : "26px 40px", maxWidth: 940, transform: `scale(${0.7 + 0.3 * sc})`, boxShadow: "0 12px 40px rgba(0,0,0,.35)",
        fontFamily: "Montserrat", fontWeight: 900, color: "#fff", fontSize: small ? 40 : 62, lineHeight: 1.12, textAlign: "center" }}>
        {children}
      </div>
    </div>
  );
};
const Y = ({ children }: { children: React.ReactNode }) => <span style={{ color: "#ffd23f" }}>{children}</span>;
const Check = () => (
  <svg width="78" height="78" viewBox="0 0 24 24" style={{ verticalAlign: "-14px", marginRight: 14 }}><circle cx="12" cy="12" r="11" fill="#2fb85f" /><path d="M6.5 12.5l3.6 3.6 7.4-8" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Warn = () => (
  <svg width="70" height="70" viewBox="0 0 24 24"><path d="M12 2.5L23 21.5H1z" fill="#ffb21f" stroke="#5a3a00" strokeWidth="1.2" strokeLinejoin="round" /><rect x="11" y="9" width="2" height="7" rx="1" fill="#3a2600" /><circle cx="12" cy="18.3" r="1.2" fill="#3a2600" /></svg>
);
const Pin = () => (
  <svg width="64" height="70" viewBox="0 0 24 26"><circle cx="12" cy="8" r="6.5" fill="#e2453c" /><circle cx="10" cy="6" r="2" fill="#ff9a92" /><path d="M12 14.5v10" stroke="#5a5f6e" strokeWidth="2" strokeLinecap="round" /></svg>
);
const Bike = () => (
  <svg width="300" height="190" viewBox="0 0 300 190">
    <g fill="none" stroke="#d8262e" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="70" cy="130" r="48" /><circle cx="230" cy="130" r="48" />
      <path d="M70 130 L118 62 L200 64 L230 130 M118 62 L140 130 L70 130 M140 130 L200 64" />
    </g>
    <path d="M100 52 h40 M200 64 l-8 -30 l22 -8" stroke="#25202a" strokeWidth="10" strokeLinecap="round" fill="none" />
    <g fill="#ffd23f" stroke="#a87a00" strokeWidth="3"><ellipse cx="190" cy="22" rx="22" ry="13" transform="rotate(-25 190 22)" /><ellipse cx="226" cy="22" rx="22" ry="13" transform="rotate(25 226 22)" /><circle cx="208" cy="26" r="9" /></g>
  </svg>
);

const Overlay: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const { fps } = useVideoConfig();
  // balão do gerente
  const bo = fadeIO(t, T.balao, 19.9, 0.15);
  const bs = spring({ frame: Math.max(0, f - Math.round(T.balao * fps)), fps, config: { damping: 9, stiffness: 220 } });
  // conta: aparece por partes junto com a voz
  const part = (a: number) => ({ opacity: clamp((t - a) / 0.2), display: "inline-block", transform: `translateY(${(1 - clamp((t - a) / 0.2)) * 20}px)` });
  // cartão final
  const fo = clamp((t - T.card) / 0.45);
  const step = (a: number) => ({ opacity: clamp((t - a) / 0.3), transform: `translateY(${(1 - clamp((t - a) / 0.3)) * 30}px)` });
  return (
    <AbsoluteFill>
      {/* cena 1: gancho */}
      <Card t={t} a={0.25} b={4.75} top={210} bg="rgba(216,38,46,.94)">Disseram que ele tinha <Y>perdido o 13º</Y>.</Card>
      {/* cena 3: letreiro discreto */}
      <Card t={t} a={10.6} b={14.8} top={190} small bg="rgba(18,16,24,.7)">📅&nbsp;8 meses trabalhados</Card>
      {/* cena 4: balão */}
      {bo > 0 && (
        <div style={{ position: "absolute", top: 230, left: 110, width: 860, opacity: bo, transform: `scale(${0.5 + 0.5 * bs}) rotate(-2deg)`, transformOrigin: "30% 100%" }}>
          <div style={{ background: "#fff", border: "8px solid #121018", borderRadius: 60, padding: "36px 46px", fontFamily: "Bangers", fontSize: 92, lineHeight: 1.0, color: "#121018", textAlign: "center", letterSpacing: 2, boxShadow: "0 14px 0 rgba(0,0,0,.25)" }}>
            PEDIU PRA SAIR?<br />ENTÃO <span style={{ color: "#d8262e" }}>PERDEU O 13<span style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 64, verticalAlign: "18px" }}>º</span></span>.
          </div>
          <svg width="140" height="120" style={{ position: "absolute", left: 190, top: "calc(100% - 10px)" }}><path d="M10 0 L120 0 L40 110 Z" fill="#fff" stroke="#121018" strokeWidth="8" strokeLinejoin="round" /><rect x="14" y="0" width="100" height="10" fill="#fff" /></svg>
        </div>
      )}
      {/* cena 6: a virada */}
      <Card t={t} a={T.check} b={32.5} top={110} bg="rgba(255,255,255,.95)">
        <span style={{ color: "#121018" }}><Check />Pediu demissão =<br /><span style={{ color: "#1f9a4f" }}>recebe 13º proporcional</span></span>
      </Card>
      {/* cena 7: a conta */}
      <Card t={t} a={T.s2400 - 0.1} b={38.1} top={190} bg="rgba(18,16,24,.86)">
        <span style={part(T.s2400 - 0.1)}>R$ 2.400</span> <span style={part(T.oito - 0.4)}>÷ 12</span> <span style={part(T.oito)}>× 8</span><br />
        <span style={{ ...part(T.s1600), fontSize: 92 }}>= <Y>R$ 1.600</Y></span>
        <div style={{ ...part(T.s1600 + 0.5), fontSize: 34, fontWeight: 700, opacity: 0.85 * clamp((t - T.s1600 - 0.5) / 0.2) }}>(valor bruto)</div>
      </Card>
      {t < T.card + 0.4 && <Captions t={t} />}
      {/* cena 9: fechamento e CTA */}
      {fo > 0 && (
        <AbsoluteFill style={{ background: `rgba(255,248,236,${0.93 * fo})`, alignItems: "center", paddingTop: 280, fontFamily: "Montserrat", color: "#1b1822", opacity: fo }}>
          <div style={{ ...step(T.card + 0.1), transform: `${step(T.card + 0.1).transform} scale(1.45)`, marginBottom: 60 }}><Bike /></div>
          <div style={{ ...step(T.card + 0.35), display: "flex", alignItems: "center", gap: 26, width: 940, marginTop: 50, background: "#fff", borderRadius: 34, padding: "30px 36px", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
            <Warn /><div style={{ fontWeight: 900, fontSize: 64, lineHeight: 1.12 }}>Só perde o proporcional quem sai por <span style={{ color: "#d8262e" }}>justa causa</span>.</div>
          </div>
          <div style={{ ...step(44.4), display: "flex", alignItems: "center", gap: 26, width: 940, marginTop: 40, background: "#fff", borderRadius: 34, padding: "30px 36px", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
            <Pin /><div style={{ fontWeight: 800, fontSize: 58, lineHeight: 1.14 }}>Salva e manda pra quem <b style={{ fontWeight: 900 }}>pediu demissão</b> este ano.</div>
          </div>
          <div style={{ ...step(45.2), marginTop: 90, fontWeight: 900, fontSize: 76, color: "#fff", background: "#1b1822", borderRadius: 999, padding: "18px 48px" }}>@marceloabade.adv</div>
          <div style={{ ...step(45.6), marginTop: 50, fontWeight: 700, fontSize: 32, opacity: 0.6, textAlign: "center", width: 900 }}>
            Conteúdo informativo · Súmula 157 do TST · Lei 4.090/1962
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const JoaoShort: React.FC = () => {
  const f = useCurrentFrame();
  const [handle] = useState(() => delayRender("fontes"));
  useEffect(() => {
    Promise.all(["900 60px Montserrat", "800 60px Montserrat", "700 60px Montserrat", "400 60px Bangers"].map((x) => document.fonts.load(x))).then(() => continueRender(handle));
  }, [handle]);
  const flash = FLASHES.reduce((a, F) => (f >= F && f < F + 5 ? [1, 0.75, 0.45, 0.2, 0.08][f - F] : a), 0);
  const t = f / FPS;
  // vinheta suave no flashback (cena 2) para marcar a lembrança
  const memory = t >= 4.9 && t < 9.8;
  // fade in do preto no começo
  const fadeIn = interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0a1434" }}>
      <ThreeCanvas width={1080} height={1920} shadows gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
        camera={{ fov: 40, near: 0.05, far: 1200 }}>
        <Inner />
      </ThreeCanvas>
      {memory && <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(255,220,160,0) 55%, rgba(120,70,20,.45) 100%)" }} />}
      <Overlay f={f} />
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
      {fadeIn > 0 && <AbsoluteFill style={{ background: "#000", opacity: fadeIn }} />}
    </AbsoluteFill>
  );
};

// TEKNIKA 3D - PANGGUNG: kanvas 3D + kamera + langit + cahaya + kabut + efek akhir, lalu lapisan layar di atasnya.
//   <Stage rig={RIG} shadow={{ center, size }} overlay={<>Tag, Num, Captions</>}> ...isi dunia 3D... </Stage>
// Pose kamera dihitung SEKALI per frame dan dibagi ke dunia 3D dan overlay (label menempel tepat di bendanya).
import React, { createContext, useContext, useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import P from "../project.json";
import { applyPose, camAt, Pose, Rig } from "./camera";
import { LOOK } from "./look";
import { add3, rad, V3 } from "./math";
import { useT } from "./time";

type PoseCtxT = { pose: Pose; w: number; h: number };
const PoseCtx = createContext<PoseCtxT | null>(null);
export const usePose = () => { const c = useContext(PoseCtx); if (!c) throw new Error("usePose di luar <Stage>"); return c; };

const NEAR = 0.3, FAR = 9000;
const opt = P as { post?: boolean; grain?: boolean };

/** pasang pose ke kamera bawaan + atur renderer (dipanggil sebelum tiap render) */
const CamRig: React.FC<{ pose: Pose }> = ({ pose }) => {
  const { camera, gl, size } = useThree();
  const ref = React.useRef(pose); ref.current = pose;
  const apply = () => {
    const c = camera as THREE.PerspectiveCamera; c.near = NEAR; c.far = FAR;
    applyPose(c, ref.current, size.width / size.height);
  };
  useLayoutEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = LOOK.exposure;
    gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl]);
  useLayoutEffect(apply);
  useFrame(apply, -1);
  return null;
};

const SKY_V = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const SKY_F = `uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 glow; uniform vec3 sunDir; varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 c = h > 0.0 ? mix(horizon, top, pow(clamp(h * 1.15, 0.0, 1.0), 0.5)) : mix(horizon, bottom, pow(clamp(-h * 4.0, 0.0, 1.0), 0.6));
  float s = max(dot(d, sunDir), 0.0);
  c += glow * (pow(s, 5.0) * 0.22 + pow(s, 48.0) * 0.45 + pow(s, 1200.0) * 2.5);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const sunDir = (): V3 => { const a = rad(LOOK.sun.az), e = rad(LOOK.sun.el); return [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]; };

const Sky: React.FC = () => {
  const m = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(LOOK.sky.top) }, horizon: { value: new THREE.Color(LOOK.sky.horizon) }, bottom: { value: new THREE.Color(LOOK.sky.bottom) },
      glow: { value: new THREE.Color(LOOK.sky.sunGlow) }, sunDir: { value: new THREE.Vector3(...sunDir()) },
    },
  }), []);
  return <mesh material={m} renderOrder={-10} frustumCulled={false}><sphereGeometry args={[FAR * 0.85, 48, 24]} /></mesh>;
};

const Sun: React.FC<{ center: V3; size: number }> = ({ center, size }) => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  const pos = add3(center, sunDir().map((v) => v * 600) as V3);
  return <>
    <primitive object={tgt} position={center} />
    <directionalLight position={pos} target={tgt} color={LOOK.sun.color} intensity={LOOK.sun.intensity} castShadow
      shadow-mapSize={[4096, 4096]} shadow-bias={-0.0003} shadow-normalBias={0.04}
      shadow-camera-left={-size} shadow-camera-right={size} shadow-camera-top={size} shadow-camera-bottom={-size}
      shadow-camera-near={10} shadow-camera-far={1400} />
  </>;
};

/** efek akhir: MSAA, ruang tajam (bila pose.dof > 0), bloom untuk anotasi menyala, tone mapping */
const Post: React.FC<{ pose: Pose }> = ({ pose }) => {
  const { gl, scene, camera, size } = useThree();
  const ref = React.useRef(pose); ref.current = pose;
  const chain = useMemo(() => {
    const rt = new THREE.WebGLRenderTarget(size.width, size.height, { type: THREE.HalfFloatType, samples: 4 });
    const comp = new EffectComposer(gl, rt);
    comp.addPass(new RenderPass(scene, camera));
    const bokeh = new BokehPass(scene, camera, { focus: 30, aperture: 0.0002, maxblur: 0.008 });
    bokeh.enabled = false; comp.addPass(bokeh);
    const bloom = new UnrealBloomPass(new THREE.Vector2(size.width, size.height), LOOK.bloom * 0.55, 0.55, 0.92);
    comp.addPass(bloom);
    comp.addPass(new OutputPass());
    comp.setSize(size.width, size.height);
    return { comp, bokeh };
  }, [gl, scene, camera, size.width, size.height]);
  useFrame(() => {
    const p = ref.current, u = chain.bokeh.uniforms as unknown as Record<string, { value: number }>;
    chain.bokeh.enabled = p.dof > 0.02;
    u.focus.value = p.focus; u.aperture.value = 0.00028 * p.dof; u.maxblur.value = 0.009 * p.dof;
    chain.comp.render();
  }, 1);
  return null;
};

/** lapisan warna, vinyet, butiran film halus (butiran berbiji frame -> sama tiap render) */
const Grade: React.FC = () => {
  const f = useCurrentFrame();
  return <>
    <AbsoluteFill style={{ background: LOOK.grade, mixBlendMode: "soft-light", pointerEvents: "none" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 46%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)", pointerEvents: "none" }} />
    {opt.grain !== false ? <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 997} stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#grain)" /></svg>
    </AbsoluteFill> : null}
  </>;
};

export type StageProps = {
  rig: Rig;
  /** kotak bayangan matahari: pusat & setengah lebar (m). Tutup area yang paling sering dilihat */
  shadow?: { center: V3; size: number };
  overlay?: React.ReactNode;
  children: React.ReactNode;
};

export const Stage: React.FC<StageProps> = ({ rig, shadow = { center: [0, 0, 0], size: 90 }, overlay, children }) => {
  const { width, height } = useVideoConfig(); const t = useT();
  const pose = camAt(rig, t);
  const blur = pose.blurX > 0.01 ? `url(#whip)` : pose.blurR > 0.01 ? `blur(${(pose.blurR * 9).toFixed(2)}px)` : undefined;
  return <PoseCtx.Provider value={{ pose, w: width, h: height }}>
    <AbsoluteFill style={{ background: LOOK.sky.horizon }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="whip" x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${(pose.blurX * 34).toFixed(2)} 0`} /></filter>
      </svg>
      <AbsoluteFill style={{ filter: blur, transform: pose.blurR > 0.01 ? `scale(${1 + pose.blurR * 0.05})` : undefined }}>
        <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }}>
          <CamRig pose={pose} />
          <Sky />
          <fog attach="fog" args={[LOOK.fog.color, LOOK.fog.near, LOOK.fog.far]} />
          <hemisphereLight args={[LOOK.hemi.sky, LOOK.hemi.ground, LOOK.hemi.intensity]} />
          <Sun center={shadow.center} size={shadow.size} />
          {children}
          {opt.post !== false ? <Post pose={pose} /> : null}
        </ThreeCanvas>
      </AbsoluteFill>
      <Grade />
      {overlay}
    </AbsoluteFill>
  </PoseCtx.Provider>;
};

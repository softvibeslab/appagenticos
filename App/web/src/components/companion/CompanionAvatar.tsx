"use client";

import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { AnimationMixer, HalfFloatType, type Group, type Material, type Mesh, type MeshStandardMaterial, type Object3D, type SkinnedMesh } from "three";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { stepCompanionFrame } from "./frame";
import { companionModelUrl, readLodSignals, selectCompanionLod, type CompanionLod } from "./lod";
import { playGreetingWave, syncBaseClip } from "./playback";
import { claimGreeting } from "./greeting";
import { CompanionError, CompanionFallback } from "./CompanionFallback";
import type { CompanionAvatarProps } from "./types";

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function tuneGlow(root: Object3D) {
  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;
    const materials: Material[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      if (material.name !== "Compa_Glow") continue;
      const glow = material as MeshStandardMaterial;
      glow.emissiveIntensity = Math.max(glow.emissiveIntensity, 2.5);
      // Leave the green above 1 so the bloom pass can see it. Tone mapping runs after bloom.
      glow.toneMapped = false;
    }
  });
}

function findFace(root: Object3D): SkinnedMesh | null {
  let face: SkinnedMesh | null = null;
  root.traverse((obj) => {
    if (obj.name === "Compa_Face") face = obj as SkinnedMesh;
  });
  return face;
}

type ModelProps = {
  url: string;
  animation: "idle" | "wave";
  waveToken: number;
  expression: CompanionAvatarProps["expression"];
  viseme: CompanionAvatarProps["viseme"];
  audioLevel: number | undefined;
  audioLevelRef: RefObject<number | undefined> | undefined;
  reducedMotion: boolean;
  /** Survives a model remount so a new outfit does not replay the last greeting. */
  playedWave: RefObject<number>;
  onReady: () => void;
  onWaveEnd: () => void;
};

function CompaModel({ url, animation, waveToken, expression, viseme, audioLevel, audioLevelRef, reducedMotion, playedWave, onReady, onWaveEnd }: ModelProps) {
  const gltf = useGLTF(url);
  const model = useMemo(() => {
    const cloned = cloneSkinned(gltf.scene) as Group;
    tuneGlow(cloned);
    return cloned;
  }, [gltf.scene]);
  const mixer = useMemo(() => new AnimationMixer(model), [model]);
  const face = useMemo(() => findFace(model), [model]);
  const invalidate = useThree((state) => state.invalidate);
  const onWaveEndRef = useRef(onWaveEnd);
  const announced = useRef(false);
  const morphMemory = useRef(new Map<string, number>());
  const stillPose = useRef<Float32Array | null>(null);

  useEffect(() => {
    onWaveEndRef.current = onWaveEnd;
  }, [onWaveEnd]);

  useLayoutEffect(() => {
    stillPose.current = null;
    return syncBaseClip({
      mixer,
      clips: gltf.animations,
      root: model,
      animation,
      reducedMotion,
      invalidate,
    });
  }, [animation, gltf.animations, invalidate, mixer, model, reducedMotion]);

  useLayoutEffect(() => {
    if (!claimGreeting(playedWave, waveToken, !reducedMotion && animation === "idle")) return;
    return playGreetingWave({
      mixer,
      clips: gltf.animations,
      root: model,
      onWaveEnd: () => onWaveEndRef.current(),
    });
  }, [animation, gltf.animations, mixer, model, playedWave, reducedMotion, waveToken]);

  useLayoutEffect(() => {
    if (announced.current) return;
    announced.current = true;
    onReady();
  }, [onReady]);

  useEffect(() => {
    invalidate();
  }, [audioLevel, expression, invalidate, viseme]);

  useFrame((_, delta) => {
    stepCompanionFrame({
      face,
      mixer,
      delta,
      reducedMotion,
      stillPose,
      morphMemory: morphMemory.current,
      expression,
      viseme,
      audioLevel,
      audioLevelRef,
    });
  }, 0.5);

  // Origin is at the feet and the mesh faces +Z, so the camera sits on +Z.
  return <primitive object={model} />;
}

function StageLights() {
  return (
    <>
      <ambientLight intensity={0.42} />
      <hemisphereLight args={["#e7f6ef", "#1a2420", 0.4]} />
      <directionalLight position={[1.4, 2.6, 2.4]} intensity={2.1} />
      <directionalLight position={[-1.8, 1.1, 1.2]} intensity={0.55} />
    </>
  );
}

function FrameCamera() {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(0, 0.5, 2.28);
    camera.lookAt(0, 0.48, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

function Glow({ lod, enabled }: { lod: CompanionLod; enabled: boolean }) {
  return (
    <EffectComposer enableNormalPass={false} multisampling={lod === "low" ? 0 : 2} frameBufferType={HalfFloatType}>
      {enabled && (
        <Bloom
          intensity={lod === "low" ? 0.55 : 0.85}
          luminanceThreshold={1}
          luminanceSmoothing={0.2}
          mipmapBlur
          radius={0.42}
        />
      )}
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

type BoundaryProps = { resetKey: number; onError: (error: Error) => void; children: ReactNode };
type BoundaryState = { error: Error | null };

class ModelBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidCatch(error: Error) {
    this.props.onError(error);
  }

  componentDidUpdate(prev: BoundaryProps) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  render() {
    if (this.state.error) return null;
    return this.props.children;
  }
}

/**
 * Compañero AgenticOS. Fiber (not `<model-viewer>`) so we can crossfade Idle/Wave,
 * override morph targets per frame, and bloom the emissive green.
 * Load it through `CompanionSlot` so three.js stays out of the route's first chunk.
 */
export function CompanionAvatar({
  className,
  label = "Compañero, mascota de AgenticOS",
  animation = "idle",
  greet = false,
  waveSignal = 0,
  expression,
  viseme,
  audioLevel,
  audioLevelRef,
  variant = "base",
  lod: lodPreference = "auto",
  onReady,
  onWaveEnd,
}: CompanionAvatarProps) {
  const lod = useState(() => selectCompanionLod(readLodSignals(lodPreference)))[0];
  const url = companionModelUrl(variant, lod);
  const [shownUrl, setShownUrl] = useState(url);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [webgl, setWebgl] = useState(webglAvailable);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  if (shownUrl !== url) {
    setShownUrl(url);
    setReady(false);
    setFailed(false);
  }
  const [attempt, setAttempt] = useState(0);
  const greetSeen = useRef(greet);
  const signalSeen = useRef(waveSignal);
  const [waveToken, setWaveToken] = useState(() => (greet ? 1 : 0));
  const playedWaveRef = useRef(0);
  const onReadyProp = useRef(onReady);
  const onWaveEndProp = useRef(onWaveEnd);

  useEffect(() => {
    onReadyProp.current = onReady;
    onWaveEndProp.current = onWaveEnd;
  }, [onReady, onWaveEnd]);

  useEffect(() => {
    const greetEdge = greet && !greetSeen.current;
    greetSeen.current = greet;
    const signalEdge = waveSignal !== signalSeen.current;
    signalSeen.current = waveSignal;
    if (greetEdge || signalEdge) setWaveToken((value) => value + 1);
  }, [greet, waveSignal]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function retry() {
    if (!webglAvailable()) {
      setWebgl(false);
      return;
    }
    useGLTF.clear(url);
    setWebgl(true);
    setFailed(false);
    setReady(false);
    setAttempt((value) => value + 1);
  }

  return (
    <div
      className={`companion-stage relative h-full w-full overflow-hidden rounded-[24px] border border-acero ${className ?? ""}`}
      data-testid="companion-avatar"
      data-state={failed || !webgl ? "error" : ready ? "ready" : "loading"}
      data-lod={variant === "staff" ? "high" : lod}
      data-variant={variant}
    >
      {webgl && !failed && (
        <ModelBoundary resetKey={attempt} onError={() => setFailed(true)}>
          <div className="absolute inset-0" role="img" aria-label={label}>
          <Canvas
            key={attempt}
            flat
            frameloop={reducedMotion && !audioLevelRef ? "demand" : "always"}
            dpr={lod === "low" ? 1 : [1, 1.6]}
            camera={{ fov: 26, near: 0.1, far: 20, position: [0, 0.5, 2.28] }}
            gl={{
              alpha: true,
              antialias: lod !== "low",
              powerPreference: lod === "low" ? "low-power" : "default",
            }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
              gl.domElement.addEventListener("webglcontextlost", (event) => {
                event.preventDefault();
                setFailed(true);
              });
            }}
            aria-hidden
            className={ready ? undefined : "invisible"}
          >
            <FrameCamera />
            <StageLights />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0.04]}>
              <circleGeometry args={[0.46, 32]} />
              <meshBasicMaterial color="#050807" transparent opacity={0.4} depthWrite={false} />
            </mesh>
            <Suspense fallback={null}>
              <CompaModel
                key={url}
                url={url}
                animation={animation}
                waveToken={waveToken}
                expression={expression}
                viseme={viseme}
                audioLevel={audioLevel}
                audioLevelRef={audioLevelRef}
                reducedMotion={reducedMotion}
                playedWave={playedWaveRef}
                onReady={() => {
                  setReady(true);
                  onReadyProp.current?.({ lod: variant === "staff" ? "high" : lod, variant });
                }}
                onWaveEnd={() => onWaveEndProp.current?.()}
              />
            </Suspense>
            <Glow lod={lod} enabled={!reducedMotion} />
          </Canvas>
          </div>
        </ModelBoundary>
      )}
      {webgl && !failed && !ready && <div className="absolute inset-0"><CompanionFallback /></div>}
      {(!webgl || failed) && <CompanionError onRetry={webgl ? retry : undefined} />}
    </div>
  );
}

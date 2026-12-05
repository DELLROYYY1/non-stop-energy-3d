import { Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Lock } from 'lucide-react';
import type { DrinkItem } from '../../data/drinks';
import { uk } from '../../i18n/uk';
import { CanModel } from './CanModel';
import { CanvasLoader } from './CanvasLoader';
import { FlavorParticles } from './FlavorParticles';

interface CanSceneProps {
  drink: DrinkItem;
  autoRotate: boolean;
  resetSignal: number;
  dragHint: string;
}

function StudioLighting({ drink }: { drink: DrinkItem }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={1.8} color="#ffffff" />
      <spotLight
        position={[-4, 3, -3]}
        intensity={4.5}
        angle={0.55}
        penumbra={0.8}
        color={drink.theme.rimLightPrimary}
      />
      <spotLight
        position={[4, -1, -3]}
        intensity={4.0}
        angle={0.55}
        penumbra={0.8}
        color={drink.theme.rimLightSecondary}
      />

      {/* Procedural HDRI studio softboxes for realistic aluminum reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Main top-front softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#ffffff"
            scale={[6, 2.5, 1]}
            position={[0, 3, 4]}
          />
          {/* Left cool neon strip */}
          <Lightformer
            form="rect"
            intensity={3.2}
            color={drink.theme.rimLightPrimary}
            scale={[1.2, 7, 1]}
            position={[-5, 0, -1]}
            target={[0, 0, 0]}
          />
          {/* Right warm neon strip */}
          <Lightformer
            form="rect"
            intensity={3.0}
            color={drink.theme.rimLightSecondary}
            scale={[1.2, 7, 1]}
            position={[5, 0, -1]}
            target={[0, 0, 0]}
          />
          {/* Overhead ring highlight for lid & pull-tab */}
          <Lightformer
            form="ring"
            intensity={2.0}
            color="#e2e8f0"
            scale={4}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}

function ControlsWithReset({ resetSignal }: { resetSignal: number }) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      controlsRef.current?.reset();
    }
  }, [resetSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      rotateSpeed={0.85}
      zoomSpeed={0.8}
      minDistance={3.2}
      maxDistance={8.5}
      minPolarAngle={Math.PI * 0.18}
      maxPolarAngle={Math.PI * 0.82}
    />
  );
}

export function CanScene({
  drink,
  autoRotate,
  resetSignal,
  dragHint,
}: CanSceneProps) {
  return (
    <div className="relative h-full w-full min-h-[420px] lg:min-h-[600px] select-none">
      {/* Soft radial neon glow behind the can */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-all duration-700 sm:h-[420px] sm:w-[420px]"
        style={{
          background: `radial-gradient(circle, ${drink.theme.secondaryColor}66 0%, ${drink.theme.accentColor}44 45%, transparent 72%)`,
        }}
      />

      {drink.isAvailable ? (
        <>
          <Canvas
            key="can-camera-v2"
            dpr={[1, 2]}
            camera={{ position: [0, 0.35, 5.8], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="cursor-grab active:cursor-grabbing"
          >
            <Suspense fallback={<CanvasLoader accentColor={drink.theme.accentColor} />}>
              <StudioLighting drink={drink} />

              <Float
                speed={2.1}
                rotationIntensity={0.22}
                floatIntensity={0.35}
                floatingRange={[-0.08, 0.08]}
              >
                <CanModel drink={drink} autoRotate={autoRotate} />
              </Float>

              <FlavorParticles colors={drink.theme.particleColors} />

              <ContactShadows
                position={[0, -2.05, 0]}
                opacity={0.55}
                scale={7}
                blur={2.4}
                far={4}
                color="#000000"
              />

              <ControlsWithReset resetSignal={resetSignal} />
            </Suspense>
          </Canvas>

          {/* Subtle interaction hint */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-3.5 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: drink.theme.accentColor }}
              />
              {dragHint}
            </span>
          </div>
        </>
      ) : (
        /* Stylish dark silhouette placeholder for upcoming 3D flavors */
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 py-12 text-center">
          <div className="relative mb-6 flex h-64 w-32 items-center justify-center">
            {/* Metallic top rim silhouette */}
            <div className="absolute top-0 h-3 w-24 rounded-t-xl border border-white/15 bg-white/10 backdrop-blur-sm" />
            {/* Dark frosted can body silhouette */}
            <div
              className="relative mt-2 flex h-56 w-28 flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/55 shadow-2xl backdrop-blur-md"
              style={{
                boxShadow: `0 0 50px -10px ${drink.theme.glowColor}, inset 0 1px 0 rgba(255,255,255,0.12)`,
              }}
            >
              <div
                className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5"
                style={{ color: drink.theme.accentColor }}
              >
                <Lock className="h-5 w-5" />
              </div>
              <span className="font-display text-xs font-extrabold tracking-widest text-white/75 uppercase">
                {drink.shortName}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-wider text-slate-400">
                500 ML
              </span>
            </div>
            {/* Metallic bottom rim silhouette */}
            <div className="absolute bottom-0 h-2.5 w-24 rounded-b-xl border border-white/10 bg-white/5" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: drink.theme.accentColor }}
            />
            {uk.scene.placeholderTitle}
          </div>
          <p className="mt-2 max-w-xs text-xs text-slate-400">
            {uk.scene.placeholderSubtitle}
          </p>
        </div>
      )}
    </div>
  );
}

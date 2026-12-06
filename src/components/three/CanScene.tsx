import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Preload,
} from '@react-three/drei';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { DrinkItem } from '../../data/drinks';
import { uk } from '../../i18n/uk';
import { AssetPreloader } from './CanModel';
import { CanTransitionStage } from './CanTransitionStage';
import { CanvasLoader } from './CanvasLoader';
import { FlavorParticles } from './FlavorParticles';

interface CanSceneProps {
  drink: DrinkItem;
}

function StudioLighting({ drink }: { drink: DrinkItem }) {
  return (
    <>
      <ambientLight intensity={0.32} />
      <directionalLight position={[3.5, 5.5, 4.5]} intensity={1.25} color="#ffffff" />
      <directionalLight position={[-3.5, 1.5, 4.0]} intensity={0.5} color="#f1f5f9" />
      <spotLight
        position={[-4.2, 3, -2.5]}
        intensity={2.4}
        angle={0.55}
        penumbra={0.85}
        color={drink.theme.rimLightPrimary}
      />
      <spotLight
        position={[4.2, 2, -2.5]}
        intensity={2.0}
        angle={0.55}
        penumbra={0.85}
        color={drink.theme.rimLightSecondary}
      />

      {/* Balanced dark-studio HDRI: soft 360° dome + controlled softboxes without blown-out highlights */}
      <Environment resolution={256}>
        {/* 360° soft dark-slate dome so shadows stay velvety without lifting overall exposure */}
        <mesh scale={30}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#2b313c" side={THREE.BackSide} />
        </mesh>

        <group rotation={[0, 0, 0]}>
          {/* Gentle front studio bounce */}
          <Lightformer
            form="rect"
            intensity={0.45}
            color="#cbd5e1"
            scale={[18, 14, 1]}
            position={[0, 0, 7]}
            target={[0, 0, 0]}
          />
          {/* Controlled vertical key strip (front-left) */}
          <Lightformer
            form="rect"
            intensity={1.15}
            color="#f8fafc"
            scale={[3.2, 12, 1]}
            position={[-2.6, 0.2, 5.2]}
            target={[0, 0, 0]}
          />
          {/* Soft fill card (front-right) */}
          <Lightformer
            form="rect"
            intensity={0.75}
            color="#cbd5e1"
            scale={[5.5, 11, 1]}
            position={[3.8, 0, 4.2]}
            target={[0, 0, 0]}
          />
          {/* Left flavor neon rim strip */}
          <Lightformer
            form="rect"
            intensity={1.4}
            color={drink.theme.rimLightPrimary}
            scale={[1.8, 11, 1]}
            position={[-5.4, 0, -2.0]}
            target={[0, 0, 0]}
          />
          {/* Right flavor neon rim strip */}
          <Lightformer
            form="rect"
            intensity={1.25}
            color={drink.theme.rimLightSecondary}
            scale={[1.8, 11, 1]}
            position={[5.4, 0, -2.0]}
            target={[0, 0, 0]}
          />
          {/* Overhead ring highlight for lid & pull-tab */}
          <Lightformer
            form="ring"
            intensity={1.35}
            color="#e2e8f0"
            scale={4.5}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}

export function CanScene({ drink }: CanSceneProps) {
  return (
    <div className="relative h-full w-full min-h-[420px] lg:min-h-[600px] select-none">
      {/* Soft radial neon glow behind the can with synchronized 560ms pulse */}
      <motion.div
        key={`halo-${drink.id}`}
        initial={{ scale: 0.94, opacity: 0.72 }}
        animate={{ scale: [0.94, 1.16, 1], opacity: [0.72, 1, 0.92] }}
        transition={{
          duration: 0.56,
          times: [0, 0.38, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] sm:h-[420px] sm:w-[420px]"
        style={{
          background: `radial-gradient(circle, ${drink.theme.secondaryColor}66 0%, ${drink.theme.accentColor}44 45%, transparent 72%)`,
        }}
      />

      <AnimatePresence mode="wait">
        {drink.isAvailable ? (
          <motion.div
            key="available-canvas"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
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
                  <CanTransitionStage drink={drink} autoRotate />
                </Float>

                <FlavorParticles
                  colors={drink.theme.particleColors}
                  burstTrigger={drink.id}
                />

                <ContactShadows
                  position={[0, -2.05, 0]}
                  opacity={0.55}
                  scale={7}
                  blur={2.4}
                  far={4}
                  color="#000000"
                />

                <OrbitControls
                  enablePan={false}
                  enableZoom={false}
                  enableDamping
                  dampingFactor={0.055}
                  rotateSpeed={0.85}
                  minPolarAngle={Math.PI * 0.18}
                  maxPolarAngle={Math.PI * 0.82}
                />
              </Suspense>

              {/* Non-blocking background preloader for all flavors & GPU textures */}
              <Suspense fallback={null}>
                <AssetPreloader />
                <Preload all />
              </Suspense>
            </Canvas>
          </motion.div>
        ) : (
          /* Stylish dark silhouette placeholder for upcoming 3D flavors */
          <motion.div
            key={`placeholder-${drink.id}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 py-12 text-center"
          >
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
                <span className="mt-1 px-2 text-center text-[10px] font-medium tracking-wider text-slate-400">
                  {drink.specs.volume}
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

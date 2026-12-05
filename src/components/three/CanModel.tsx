import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { DRINKS, type DrinkItem } from '../../data/drinks';
import { createCanLabelTextures } from './createCanLabelTexture';

interface CanModelProps {
  drink: DrinkItem;
  autoRotate?: boolean;
}

function GlbCanModel({
  modelPath,
  autoRotate,
  drink,
}: {
  modelPath: string;
  autoRotate: boolean;
  drink: DrinkItem;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(modelPath, true, true, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });

  // Clone scene so per-flavor material overrides don't mutate the cached GLTF
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    // Normalize model height to ~3.2 units regardless of source export units
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const targetHeight = 3.25;
      const scaleFactor = targetHeight / maxDim;
      clone.scale.setScalar(scaleFactor);
    }

    // Optional material tuning or future retail reskinning
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material instanceof THREE.MeshStandardMaterial) {
          const mat = child.material.clone();
          mat.envMapIntensity = 1.35;
          if (drink.assets.resetSurfaceWear) {
            mat.normalMap = null;
            mat.roughness = drink.assets.roughness;
            mat.metalness = drink.assets.metalness;
          }
          mat.needsUpdate = true;
          child.material = mat;
        }
      }
    });

    return clone;
  }, [scene, drink.assets.resetSurfaceWear, drink.assets.roughness, drink.assets.metalness]);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.32;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.35, -0.07]}>
      <Center>
        <primitive object={clonedScene} />
      </Center>
    </group>
  );
}

/**
 * High-detail 0.5L aluminum beverage can:
 * - Uses external .glb model when drink.assets.modelPath is configured
 * - Otherwise renders a parametric 0.5L aluminum can with procedural PBR label
 */
export function CanModel({ drink, autoRotate = true }: CanModelProps) {
  if (drink.assets.modelPath) {
    return (
      <GlbCanModel
        modelPath={drink.assets.modelPath}
        autoRotate={autoRotate}
        drink={drink}
      />
    );
  }

  return <ProceduralCanModel drink={drink} autoRotate={autoRotate} />;
}

function ProceduralCanModel({ drink, autoRotate = true }: CanModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => createCanLabelTextures(drink), [drink]);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.roughnessMap.dispose();
      textures.metalnessMap.dispose();
    };
  }, [textures]);

  // Top shoulder + rim + recessed lid profile (LatheGeometry)
  const topShoulderGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.66, 1.37), // meets top of label sleeve
      new THREE.Vector2(0.652, 1.44),
      new THREE.Vector2(0.615, 1.54),
      new THREE.Vector2(0.57, 1.61),
      new THREE.Vector2(0.555, 1.645),
      new THREE.Vector2(0.572, 1.665), // outer rolled rim
      new THREE.Vector2(0.585, 1.675), // rim peak
      new THREE.Vector2(0.562, 1.675),
      new THREE.Vector2(0.545, 1.65),
      new THREE.Vector2(0.535, 1.605), // recessed lid edge
      new THREE.Vector2(0.42, 1.595),
      new THREE.Vector2(0.0, 1.595), // center of lid
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  // Bottom chime + concave dome profile (LatheGeometry)
  const bottomGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -1.51), // concave center dome
      new THREE.Vector2(0.34, -1.53),
      new THREE.Vector2(0.49, -1.61), // standing chime ring
      new THREE.Vector2(0.54, -1.61),
      new THREE.Vector2(0.59, -1.55),
      new THREE.Vector2(0.645, -1.46),
      new THREE.Vector2(0.66, -1.37), // meets bottom of label sleeve
    ];
    return new THREE.LatheGeometry(pts, 96);
  }, []);

  // Pull tab geometry (extruded rounded ring)
  const pullTabGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 0.12;
    const l = 0.34;
    shape.absarc(0, l * 0.5, w, 0, Math.PI, false);
    shape.lineTo(-w, -l * 0.45);
    shape.absarc(0, -l * 0.45, w, Math.PI, Math.PI * 2, false);
    shape.closePath();

    // Finger hole
    const hole = new THREE.Path();
    hole.absarc(0, l * 0.48, w * 0.56, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    // Rivet opening
    const hole2 = new THREE.Path();
    hole2.absarc(0, -l * 0.38, w * 0.42, 0, Math.PI * 2, true);
    shape.holes.push(hole2);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 3,
      curveSegments: 24,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      topShoulderGeo.dispose();
      bottomGeo.dispose();
      pullTabGeo.dispose();
    };
  }, [topShoulderGeo, bottomGeo, pullTabGeo]);

  // Subtle studio idle rotation
  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.32;
    }
  });

  const aluminumMaterialProps = {
    color: '#dce3ec',
    metalness: 0.94,
    roughness: 0.2,
    envMapIntensity: 1.4,
  };

  return (
    <group ref={groupRef} rotation={[0.06, -0.35, 0.04]}>
      {/* Main cylindrical label sleeve (0.5L proportions) */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.66, 0.66, 2.74, 96, 1, true]} />
        <meshStandardMaterial
          map={textures.map}
          roughnessMap={textures.roughnessMap}
          metalnessMap={textures.metalnessMap}
          metalness={drink.assets.metalness}
          roughness={drink.assets.roughness}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Brushed aluminum top shoulder & recessed lid */}
      <mesh geometry={topShoulderGeo} castShadow receiveShadow>
        <meshStandardMaterial {...aluminumMaterialProps} />
      </mesh>

      {/* Brushed aluminum bottom dome */}
      <mesh geometry={bottomGeo} castShadow receiveShadow>
        <meshStandardMaterial {...aluminumMaterialProps} />
      </mesh>

      {/* Pull tab (key/ring) on top lid */}
      <mesh
        geometry={pullTabGeo}
        position={[0, 1.622, 0.09]}
        rotation={[0.03, 0.3, 0]}
        castShadow
      >
        <meshStandardMaterial
          color="#e5eaf0"
          metalness={0.96}
          roughness={0.18}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Center rivet securing the pull tab */}
      <mesh position={[0, 1.615, 0.0]} castShadow>
        <cylinderGeometry args={[0.038, 0.042, 0.03, 24]} />
        <meshStandardMaterial {...aluminumMaterialProps} />
      </mesh>
    </group>
  );
}

// Preload all configured .glb models for instant rendering
DRINKS.forEach((d) => {
  if (d.assets.modelPath) {
    useGLTF.preload(d.assets.modelPath, true, true, (loader) => {
      loader.setMeshoptDecoder(MeshoptDecoder);
    });
  }
});

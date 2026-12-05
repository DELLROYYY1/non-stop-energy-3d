import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlavorParticlesProps {
  colors: [string, string, string];
  count?: number;
}

/**
 * Lightweight 3D ambient particle field orbiting the can,
 * colored to match the active drink's theme.
 */
export function FlavorParticles({ colors, count = 75 }: FlavorParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colorArray } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const palette = colors.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for pure render
      const s1 = ((Math.sin(i * 12.9898 + 1.23) * 43758.5453) % 1 + 1) % 1;
      const s2 = ((Math.sin(i * 78.233 + 4.56) * 43758.5453) % 1 + 1) % 1;
      const s3 = ((Math.sin(i * 39.346 + 7.89) * 43758.5453) % 1 + 1) % 1;

      const radius = 1.4 + s1 * 2.4;
      const theta = s2 * Math.PI * 2;
      const y = (s3 - 0.5) * 4.8;

      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * radius;

      const c = palette[i % palette.length];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return { positions: pos, colorArray: cols };
  }, [colors, count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.08;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colorArray, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

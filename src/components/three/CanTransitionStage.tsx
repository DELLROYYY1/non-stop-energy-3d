import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import type { DrinkItem } from '../../data/drinks';
import { CanModel } from './CanModel';

interface CanTransitionStageProps {
  drink: DrinkItem;
  autoRotate: boolean;
}

const EXIT_DURATION = 0.21;
const ENTER_DURATION = 0.35;

/**
 * Orchestrates a 560ms two-phase Vortex Spin transition (210ms EXIT -> 350ms ENTER)
 * synchronized with the Bouncing Dot ballistic arc in FlavorSidebar.
 */
export function CanTransitionStage({
  drink,
  autoRotate,
}: CanTransitionStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayedDrink, setDisplayedDrink] = useState<DrinkItem>(drink);
  const stageRef = useRef<THREE.Group>(null);
  const phaseRef = useRef<'idle' | 'exit' | 'enter'>('idle');
  const elapsedRef = useRef(0);
  const pendingDrinkRef = useRef<DrinkItem>(drink);
  const displayedIdRef = useRef(drink.id);

  useEffect(() => {
    pendingDrinkRef.current = drink;

    if (prefersReducedMotion) {
      displayedIdRef.current = drink.id;
      phaseRef.current = 'idle';
      if (stageRef.current) {
        stageRef.current.scale.setScalar(1);
        stageRef.current.rotation.set(0, 0, 0);
        stageRef.current.position.set(0, 0, 0);
      }
      return;
    }

    if (drink.id === displayedIdRef.current) {
      return;
    }

    if (phaseRef.current === 'idle' || phaseRef.current === 'enter') {
      phaseRef.current = 'exit';
      elapsedRef.current = 0;
    }
  }, [drink, prefersReducedMotion]);

  useFrame((_, delta) => {
    const group = stageRef.current;
    if (!group || phaseRef.current === 'idle') return;

    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;

    if (phaseRef.current === 'exit') {
      const pExit = Math.min(1, elapsedRef.current / EXIT_DURATION);
      const scale = THREE.MathUtils.lerp(1, 0.12, pExit * pExit);
      group.scale.setScalar(scale);
      group.rotation.y = pExit * pExit * Math.PI * 1.4;
      group.rotation.z = -pExit * 0.22;
      group.position.y = -pExit * 0.16;

      if (pExit >= 1) {
        const next = pendingDrinkRef.current;
        displayedIdRef.current = next.id;
        setDisplayedDrink(next);
        phaseRef.current = 'enter';
        elapsedRef.current = 0;
      }
      return;
    }

    if (phaseRef.current === 'enter') {
      const pEnter = Math.min(1, elapsedRef.current / ENTER_DURATION);
      const inv = 1 - pEnter;
      const springScale =
        1 - Math.exp(-6.5 * pEnter) * Math.cos(pEnter * Math.PI * 1.6) * 0.88;

      group.scale.setScalar(Math.max(0.08, springScale));
      group.rotation.y = -inv * inv * inv * Math.PI * 1.65;
      group.rotation.z = inv * inv * 0.2;
      group.position.y = inv * inv * 0.16;

      if (pEnter >= 1) {
        group.scale.setScalar(1);
        group.rotation.set(0, 0, 0);
        group.position.set(0, 0, 0);
        phaseRef.current = 'idle';
      }
    }
  });

  return (
    <group ref={stageRef}>
      <CanModel
        drink={prefersReducedMotion ? drink : displayedDrink}
        autoRotate={autoRotate}
      />
    </group>
  );
}

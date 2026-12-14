/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Three.js scene graph combining the 2.5D depth-mapped portrait, orbiting identity words, and ambient brass dust particles.
 */

'use client';

import { Suspense } from 'react';
import { Sparkles } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { DepthPortraitMesh, type HeroAnimationState } from './DepthPortraitMesh';
import { IdentityOrbit3D } from './IdentityOrbit3D';
import type { IdentityWord } from '@/types/portfolio';

interface HeroSceneProps {
  words: IdentityWord[];
  animationRef: React.MutableRefObject<HeroAnimationState>;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  onPortraitReady?: () => void;
}

export function HeroScene({
  words,
  animationRef,
  isPaused,
  prefersReducedMotion,
  onPortraitReady,
}: HeroSceneProps) {
  const { viewport } = useThree();
  const compact = viewport.width < 5.6;
  const responsiveScale = Math.max(0.46, Math.min(1, viewport.width / 5.4));

  return (
    <>
      <Suspense fallback={null}>
        <DepthPortraitMesh
          animationRef={animationRef}
          isPaused={isPaused}
          prefersReducedMotion={prefersReducedMotion}
          onReady={onPortraitReady}
        />
        <IdentityOrbit3D
          words={words}
          animationRef={animationRef}
          isPaused={isPaused}
          prefersReducedMotion={prefersReducedMotion}
          responsiveScale={responsiveScale}
        />
      </Suspense>

      {/* Subtle atmospheric brass studio dust motes */}
      <Sparkles
        count={compact ? 22 : 42}
        scale={[6.5, 4.5, 3.5]}
        size={1.6}
        speed={isPaused || prefersReducedMotion ? 0 : 0.25}
        opacity={0.32}
        color="#D4AF6A"
      />
    </>
  );
}

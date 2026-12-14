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
  const { size, viewport } = useThree();
  const useCompactRibbon = size.width < 1024;
  const isPhone = size.width < 640;

  // Frame portrait cleanly across phone, portrait tablet, and desktop aspect ratios
  const portraitScale = isPhone ? 0.68 : useCompactRibbon ? 0.84 : 1.0;
  const portraitY = isPhone ? -0.12 : useCompactRibbon ? -0.18 : -0.46;
  const portraitX = isPhone ? -0.08 : -0.14;

  // Scale 3D orbit smoothly for landscape tablets & desktops
  const responsiveScale = Math.max(0.68, Math.min(1, viewport.width / 6.2));

  return (
    <>
      <Suspense fallback={null}>
        <DepthPortraitMesh
          animationRef={animationRef}
          prefersReducedMotion={prefersReducedMotion}
          portraitScale={portraitScale}
          portraitY={portraitY}
          portraitX={portraitX}
          onReady={onPortraitReady}
        />
        {!useCompactRibbon && (
          <IdentityOrbit3D
            words={words}
            animationRef={animationRef}
            isPaused={isPaused}
            prefersReducedMotion={prefersReducedMotion}
            responsiveScale={responsiveScale}
          />
        )}
      </Suspense>

      {/* Subtle atmospheric brass studio dust motes */}
      <Sparkles
        count={isPhone ? 18 : useCompactRibbon ? 28 : 42}
        scale={[isPhone ? 3.5 : 6.5, 4.5, 3.5]}
        size={1.6}
        speed={isPaused || prefersReducedMotion ? 0 : 0.25}
        opacity={0.32}
        color="#D4AF6A"
      />
    </>
  );
}

/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Renders the five identity phrases as high-DPI 3D obsidian-and-brass pills orbiting smoothly in front of and behind the portrait.
 */

'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeOrbitPosition } from '@/lib/orbitMath';
import type { IdentityWord } from '@/types/portfolio';
import type { HeroAnimationState } from './DepthPortraitMesh';

interface IdentityOrbit3DProps {
  words: IdentityWord[];
  animationRef: React.MutableRefObject<HeroAnimationState>;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  responsiveScale: number;
}

interface PillTextureResult {
  texture: THREE.CanvasTexture;
  worldWidth: number;
  worldHeight: number;
}

/**
 * Draws a crisp, retina-resolution obsidian & brass glass pill onto an offscreen canvas
 * so Three.js can render it natively in 3D space with true depth occlusion.
 */
function createPillTexture(label: string): PillTextureResult {
  const scale = 2;
  const fontSize = 26 * scale;
  const paddingX = 32 * scale;
  const dotSpace = 22 * scale;
  const height = 62 * scale;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return { texture: fallback, worldWidth: 1.4, worldHeight: 0.3 };
  }

  const fontSpec = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.font = fontSpec;
  const textWidth = Math.ceil(ctx.measureText(label).width);
  const width = Math.max(220 * scale, textWidth + paddingX * 2 + dotSpace);

  canvas.width = width;
  canvas.height = height;

  // Re-apply font after resizing canvas
  ctx.font = fontSpec;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const radius = height / 2;
  const inset = 2 * scale;

  // Draw rounded pill path
  ctx.beginPath();
  ctx.moveTo(radius, inset);
  ctx.lineTo(width - radius, inset);
  ctx.arcTo(width - inset, inset, width - inset, radius, radius - inset);
  ctx.arcTo(width - inset, height - inset, width - radius, height - inset, radius - inset);
  ctx.lineTo(radius, height - inset);
  ctx.arcTo(inset, height - inset, inset, radius, radius - inset);
  ctx.arcTo(inset, inset, radius, inset, radius - inset);
  ctx.closePath();

  // Obsidian translucent glass fill
  const fillGrad = ctx.createLinearGradient(0, 0, width, height);
  fillGrad.addColorStop(0, 'rgba(18, 21, 27, 0.90)');
  fillGrad.addColorStop(1, 'rgba(11, 13, 17, 0.84)');
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Brushed brass hairline border
  const strokeGrad = ctx.createLinearGradient(0, 0, width, height);
  strokeGrad.addColorStop(0, 'rgba(232, 205, 147, 0.58)');
  strokeGrad.addColorStop(0.5, 'rgba(212, 175, 106, 0.28)');
  strokeGrad.addColorStop(1, 'rgba(212, 175, 106, 0.52)');
  ctx.lineWidth = 2.2 * scale;
  ctx.strokeStyle = strokeGrad;
  ctx.stroke();

  // Warm brass accent dot
  const dotX = paddingX + 4 * scale;
  const dotY = height / 2;
  ctx.beginPath();
  ctx.arc(dotX, dotY, 4.5 * scale, 0, Math.PI * 2);
  ctx.fillStyle = '#D4AF6A';
  ctx.fill();

  // Crisp alabaster label
  ctx.fillStyle = '#F5F2EB';
  ctx.fillText(label, dotX + dotSpace, height / 2 + 1 * scale);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;

  const worldHeight = 0.225;
  const worldWidth = (width / height) * worldHeight;

  return { texture, worldWidth, worldHeight };
}

interface OrbitPillProps {
  word: IdentityWord;
  index: number;
  totalCount: number;
  animationRef: React.MutableRefObject<HeroAnimationState>;
  elapsedRef: React.MutableRefObject<number>;
  prefersReducedMotion: boolean;
  responsiveScale: number;
}

function OrbitPill({
  word,
  index,
  totalCount,
  animationRef,
  elapsedRef,
  prefersReducedMotion,
  responsiveScale,
}: OrbitPillProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);

  const pillAsset = useMemo(() => createPillTexture(word.label), [word.label]);

  useEffect(() => {
    return () => {
      pillAsset.texture.dispose();
    };
  }, [pillAsset.texture]);

  useFrame(({ camera }) => {
    const mesh = meshRef.current;
    const mat = materialRef.current;
    if (!mesh || !mat) return;

    const scaledWord: IdentityWord = {
      ...word,
      orbitRadiusX: word.orbitRadiusX * responsiveScale,
      orbitRadiusZ: word.orbitRadiusZ * responsiveScale,
    };

    const orbit = computeOrbitPosition(scaledWord, elapsedRef.current, 0.2, 0.065);

    // Staggered Stage 3 emergence scaled cleanly to any number of orbiting phrases
    const rawReveal = prefersReducedMotion
      ? 1
      : animationRef.current.orbitProgress;
    const staggerStart = (index / Math.max(totalCount, 1)) * 0.55;
    const localReveal = THREE.MathUtils.clamp(
      (rawReveal - staggerStart) / (1 - staggerStart),
      0,
      1
    );
    const easedReveal = 1 - Math.pow(1 - localReveal, 3);

    // Slight radial expansion on entrance around head center (y = 0.34)
    const expand = THREE.MathUtils.lerp(0.62, 1.0, easedReveal);
    mesh.position.set(
      orbit.x * expand,
      0.34 + orbit.y * expand,
      orbit.z * expand
    );

    // Billboard toward camera for crisp legibility at every orbit angle
    mesh.quaternion.copy(camera.quaternion);

    const pillSizeScale = Math.max(0.56, Math.min(1, responsiveScale * 1.08));
    const finalScale =
      orbit.scale * THREE.MathUtils.lerp(0.75, 1.0, easedReveal) * pillSizeScale;
    mesh.scale.set(finalScale, finalScale, 1);

    mat.opacity = orbit.opacity * easedReveal;
    mesh.visible = mat.opacity > 0.01;
  });

  return (
    <mesh ref={meshRef} renderOrder={3}>
      <planeGeometry args={[pillAsset.worldWidth, pillAsset.worldHeight]} />
      <meshBasicMaterial
        ref={materialRef}
        map={pillAsset.texture}
        transparent
        depthWrite={false}
        opacity={0}
      />
    </mesh>
  );
}

export function IdentityOrbit3D({
  words,
  animationRef,
  isPaused,
  prefersReducedMotion,
  responsiveScale,
}: IdentityOrbit3DProps) {
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!isPaused && !prefersReducedMotion) {
      elapsedRef.current += Math.min(delta, 0.05);
    }
  });

  return (
    <group>
      {words.map((word, index) => (
        <OrbitPill
          key={word.id}
          word={word}
          index={index}
          totalCount={words.length}
          animationRef={animationRef}
          elapsedRef={elapsedRef}
          prefersReducedMotion={prefersReducedMotion}
          responsiveScale={responsiveScale}
        />
      ))}
    </group>
  );
}

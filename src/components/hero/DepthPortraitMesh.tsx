/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Interactive 2.5D depth-mapped portrait mesh with Stage 1 pop-up choreography, pointer parallax, and brass rim lighting.
 */

'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import {
  PORTRAIT_FRAGMENT_SHADER,
  PORTRAIT_VERTEX_SHADER,
} from './shaders/portraitShader';

export interface HeroAnimationState {
  portraitProgress: number;
  orbitProgress: number;
}

interface DepthPortraitMeshProps {
  animationRef: React.MutableRefObject<HeroAnimationState>;
  prefersReducedMotion: boolean;
  portraitScale?: number;
  portraitY?: number;
  portraitX?: number;
  onReady?: () => void;
}

export function DepthPortraitMesh({
  animationRef,
  prefersReducedMotion,
  portraitScale = 1,
  portraitY = -0.46,
  portraitX = -0.14,
  onReady,
}: DepthPortraitMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const [colorMap, depthMap] = useLoader(THREE.TextureLoader, [
    '/images/portrait-cutout.png',
    '/images/portrait-depth.png',
  ]);

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.anisotropy = 8;
    depthMap.anisotropy = 4;
    onReady?.();
  }, [colorMap, depthMap, onReady]);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: PORTRAIT_VERTEX_SHADER,
      fragmentShader: PORTRAIT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uColorMap: { value: colorMap },
        uDepthMap: { value: depthMap },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uParallaxStrength: { value: 0.0 },
        uRimIntensity: { value: 0 },
        uRevealAlpha: { value: 0 },
        uRimColor: { value: new THREE.Color('#D4AF6A') },
      },
    });
  }, [colorMap, depthMap]);

  useEffect(() => {
    return () => {
      shaderMaterial.dispose();
    };
  }, [shaderMaterial]);

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const progress = prefersReducedMotion
      ? 1
      : animationRef.current.portraitProgress;

    // Stage 1: Smooth studio fade-in at resting position (responsive across phone, tablet, and desktop)
    mesh.position.x = portraitX;
    mesh.position.y = portraitY;
    mesh.position.z = 0;
    mesh.scale.set(portraitScale, portraitScale, 1);
    mesh.rotation.set(0, 0, 0);

    // Smooth opacity and brass rim-light fade-in
    shaderMaterial.uniforms.uRimIntensity.value = progress;
    shaderMaterial.uniforms.uRevealAlpha.value = progress;
  });

  return (
    <mesh ref={meshRef} material={shaderMaterial} renderOrder={2}>
      <planeGeometry args={[3.45, 3.45, 1, 1]} />
    </mesh>
  );
}

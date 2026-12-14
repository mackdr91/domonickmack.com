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
  onReady?: () => void;
}

export function DepthPortraitMesh({
  animationRef,
  prefersReducedMotion,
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
        uRevealAlpha: { value: 1 },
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

    // Stage 1: Head & shoulders pop up cleanly from below the lower stage, then rest completely still
    const baseRestingY = -0.46;
    const startY = -3.35;

    // Slight horizontal offset (-0.14) centers Domonick's head on the vertical axis
    mesh.position.x = -0.14;
    mesh.position.y = THREE.MathUtils.lerp(startY, baseRestingY, progress);
    mesh.position.z = 0;

    const scale = THREE.MathUtils.lerp(0.9, 1.0, progress);
    mesh.scale.set(scale, scale, 1);

    mesh.rotation.set(0, 0, 0);

    // Update shader uniforms (static studio rim lighting, zero face distortion)
    shaderMaterial.uniforms.uRimIntensity.value = progress;
    shaderMaterial.uniforms.uRevealAlpha.value = Math.min(1, progress * 1.35);
  });

  return (
    <mesh ref={meshRef} material={shaderMaterial} renderOrder={2}>
      <planeGeometry args={[3.45, 3.45, 1, 1]} />
    </mesh>
  );
}

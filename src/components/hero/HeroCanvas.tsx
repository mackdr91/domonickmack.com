/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Client-only React Three Fiber Canvas wrapper with WebGL error boundary for graceful degradation.
 */

'use client';

import React, { Component, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroScene } from './HeroScene';
import type { HeroAnimationState } from './DepthPortraitMesh';
import type { IdentityWord } from '@/types/portfolio';

interface HeroCanvasProps {
  words: IdentityWord[];
  animationRef: React.MutableRefObject<HeroAnimationState>;
  isPaused: boolean;
  prefersReducedMotion: boolean;
  onPortraitReady?: () => void;
  onWebGLError?: () => void;
}

interface BoundaryProps {
  onError?: () => void;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function HeroCanvas({
  words,
  animationRef,
  isPaused,
  prefersReducedMotion,
  onPortraitReady,
  onWebGLError,
}: HeroCanvasProps) {
  return (
    <WebGLErrorBoundary onError={onWebGLError}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.05, 5.2], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            onWebGLError?.();
          });
        }}
        aria-hidden="true"
        className="h-full w-full"
      >
        <HeroScene
          words={words}
          animationRef={animationRef}
          isPaused={isPaused}
          prefersReducedMotion={prefersReducedMotion}
          onPortraitReady={onPortraitReady}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}

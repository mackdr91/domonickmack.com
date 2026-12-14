/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: First-fold 3D hero orchestrating the GSAP pop-up portrait, slow single-line name reveal, orbiting identity words, and WCAG motion controls.
 */

'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Pause, Play, ArrowDown } from 'lucide-react';
import type { HeroAnimationState } from './DepthPortraitMesh';
import type { IdentityWord } from '@/types/portfolio';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
});

interface HeroSectionProps {
  fullName: string;
  tagline: string;
  identityWords: IdentityWord[];
}

export function HeroSection({
  fullName,
  tagline,
  identityWords,
}: HeroSectionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const animationRef = useRef<HeroAnimationState>({
    portraitProgress: 0,
    orbitProgress: 0,
  });

  // Detect OS reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  // Run 3-stage GSAP choreography:
  // 1) Portrait pops up smoothly from bottom
  // 2) Slow, single-line reveal of "Domonick Mack" above head
  // 3) 5 identity phrases float into 3D orbit around head
  useEffect(() => {
    const nameEl = nameRef.current;
    const subtitleEl = subtitleRef.current;

    if (prefersReducedMotion) {
      animationRef.current.portraitProgress = 1;
      animationRef.current.orbitProgress = 1;
      if (nameEl) {
        gsap.set(nameEl, {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          letterSpacing: '0.02em',
        });
      }
      if (subtitleEl) {
        gsap.set(subtitleEl, { opacity: 1, y: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Initial hidden choreography states
      animationRef.current.portraitProgress = 0;
      animationRef.current.orbitProgress = 0;

      if (nameEl) {
        gsap.set(nameEl, {
          opacity: 0,
          y: 26,
          clipPath: 'inset(0% 0% 100% 0%)',
          letterSpacing: '0.14em',
        });
      }
      if (subtitleEl) {
        gsap.set(subtitleEl, { opacity: 0, y: 12 });
      }

      // Stage 1: Head & portrait pop up smoothly (0.0s - 1.15s)
      tl.to(animationRef.current, {
        portraitProgress: 1,
        duration: 1.15,
        ease: 'back.out(1.25)',
      });

      // Stage 2: Slow, cinematic single-line name reveal above head (0.85s - 2.35s)
      if (nameEl) {
        tl.to(
          nameEl,
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            letterSpacing: '0.02em',
            duration: 1.5,
            ease: 'power2.out',
          },
          0.85
        );
      }

      if (subtitleEl) {
        tl.to(
          subtitleEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power2.out',
          },
          1.6
        );
      }

      // Stage 3: Identity phrases float and orbit around head (1.85s - 3.15s)
      tl.to(
        animationRef.current,
        {
          orbitProgress: 1,
          duration: 1.35,
          ease: 'power2.out',
        },
        1.85
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePortraitReady = useCallback(() => {
    setWebglReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="studio-backdrop relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-24 sm:px-6"
    >
      {/* Subtle architectural hairline ring behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[54%] h-[min(74vw,540px)] w-[min(74vw,540px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)] opacity-55"
      />

      {/* Stage 2: Single-line Name Reveal positioned cleanly above Domonick's head */}
      <div className="relative z-20 flex w-full max-w-5xl flex-col items-center text-center">
        <p
          ref={subtitleRef}
          className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-brass sm:text-xs"
        >
          {tagline}
        </p>
        <h1
          ref={nameRef}
          className="hero-name-gradient whitespace-nowrap font-display text-[clamp(2.25rem,7.5vw,5.75rem)] font-bold leading-none tracking-tight"
        >
          {fullName}
        </h1>
      </div>

      {/* Center 3D Stage (Portrait + 3D Orbiting Identity Words) */}
      <div className="pointer-events-auto absolute inset-0 z-10 flex items-end justify-center pt-20">
        {/* High-priority LCP static cutout fallback (shown instantly before WebGL mounts or if WebGL is unavailable) */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 flex justify-center transition-opacity duration-500 ${
            webglReady && !webglFailed ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden={webglReady && !webglFailed}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portrait-cutout.webp"
            alt={`${fullName} portrait`}
            width={1024}
            height={1024}
            fetchPriority="high"
            className="h-[min(72vh,640px)] w-auto max-w-none -translate-x-3 object-contain [mask-image:linear-gradient(to_top,transparent_0%,black_18%)]"
          />
        </div>

        {/* Interactive Three.js 2.5D Portrait & Orbiting Words Canvas */}
        {!webglFailed && (
          <div className="h-full w-full">
            <HeroCanvas
              words={identityWords}
              animationRef={animationRef}
              isPaused={isPaused}
              prefersReducedMotion={prefersReducedMotion}
              onPortraitReady={handlePortraitReady}
              onWebGLError={handleWebGLError}
            />
          </div>
        )}
      </div>

      {/* Accessible semantic list of floating roles (visible fallback when WebGL is unavailable, sr-only otherwise) */}
      <ul
        aria-label="Roles and disciplines"
        className={
          webglFailed
            ? 'relative z-20 mt-auto flex max-w-2xl flex-wrap justify-center gap-2 pb-16'
            : 'sr-only'
        }
      >
        {identityWords.map((word) => (
          <li
            key={word.id}
            className="rounded-full border border-[var(--border-strong)] bg-surface/85 px-3.5 py-1.5 font-mono text-xs text-foreground backdrop-blur-md"
          >
            {word.label}
          </li>
        ))}
      </ul>

      {/* Bottom Controls: Scroll Cue + WCAG 2.2.2 Pause/Resume Motion Control */}
      <div className="relative z-20 mt-auto flex w-full max-w-6xl items-end justify-between gap-4">
        <span className="hidden font-mono text-xs text-muted sm:inline-block">
          Move cursor to explore 2.5D depth
        </span>

        <a
          href="#about"
          className="group mx-auto flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-muted uppercase transition-colors hover:text-brass sm:mx-0"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[var(--border-strong)] p-1">
            <span className="scroll-cue-dot h-1.5 w-1.5 rounded-full bg-brass" />
          </span>
          <ArrowDown className="sr-only h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-surface/80 px-3.5 py-2 font-mono text-xs text-foreground backdrop-blur-md transition-colors hover:border-[var(--border-strong)] hover:text-brass"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              <span>Resume motion</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              <span>Pause motion</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}

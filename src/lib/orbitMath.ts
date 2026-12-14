/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Pure mathematical utilities for 3D elliptical orbital positioning and depth-based visual attenuation around the portrait.
 */

import type { IdentityWord } from '@/types/portfolio';

export interface OrbitPosition {
  x: number;
  y: number;
  z: number;
  /** Normalized depth in [0, 1], where 1 is closest to the camera and 0 is furthest behind the head. */
  depthFactor: number;
  /** Computed opacity for smooth depth readability behind vs in front of the portrait. */
  opacity: number;
  /** Computed scale multiplier for subtle 3D perspective emphasis. */
  scale: number;
}

/**
 * Computes the 3D position and depth-based styling cues for an identity phrase
 * orbiting around the portrait at a given elapsed time (in seconds).
 */
export function computeOrbitPosition(
  word: IdentityWord,
  elapsedSeconds: number,
  baseAngularVelocity = 0.22,
  bobAmplitude = 0.08
): OrbitPosition {
  const angle =
    word.initialAngleRad + elapsedSeconds * baseAngularVelocity * word.speedMultiplier;

  const x = Math.cos(angle) * word.orbitRadiusX;
  const z = Math.sin(angle) * word.orbitRadiusZ;
  const bob = Math.sin(elapsedSeconds * 1.1 + word.initialAngleRad * 2) * bobAmplitude;
  const y = word.verticalOffset + bob;

  // Map z in [-orbitRadiusZ, +orbitRadiusZ] -> depthFactor in [0, 1]
  const safeRadiusZ = Math.max(word.orbitRadiusZ, 0.001);
  const rawDepth = (z + safeRadiusZ) / (2 * safeRadiusZ);
  const depthFactor = Math.max(0, Math.min(1, rawDepth));

  const opacity = 0.42 + depthFactor * 0.58;
  const scale = 0.84 + depthFactor * 0.22;

  return { x, y, z, depthFactor, opacity, scale };
}

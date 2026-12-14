/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Unit tests for 3D orbital positioning and depth-based visual attenuation math.
 */

import { describe, expect, it } from 'vitest';
import { computeOrbitPosition } from '@/lib/orbitMath';
import type { IdentityWord } from '@/types/portfolio';

const SAMPLE_WORD: IdentityWord = {
  id: 'network-engineer',
  label: 'Network Engineer',
  orbitRadiusX: 2.2,
  orbitRadiusZ: 1.3,
  verticalOffset: 0.25,
  initialAngleRad: 0,
  speedMultiplier: 1,
};

describe('computeOrbitPosition', () => {
  it('places the phrase at +orbitRadiusX and z=0 when angle is 0', () => {
    const pos = computeOrbitPosition(SAMPLE_WORD, 0, 0.2, 0);
    expect(pos.x).toBeCloseTo(2.2, 5);
    expect(pos.z).toBeCloseTo(0, 5);
    expect(pos.y).toBeCloseTo(0.25, 5);
    expect(pos.depthFactor).toBeCloseTo(0.5, 5);
  });

  it('increases opacity and scale when orbiting in front (+z) vs behind (-z)', () => {
    const inFront = computeOrbitPosition(
      { ...SAMPLE_WORD, initialAngleRad: Math.PI / 2 },
      0,
      0.2,
      0
    );
    const behind = computeOrbitPosition(
      { ...SAMPLE_WORD, initialAngleRad: -Math.PI / 2 },
      0,
      0.2,
      0
    );

    expect(inFront.z).toBeGreaterThan(0);
    expect(behind.z).toBeLessThan(0);
    expect(inFront.depthFactor).toBeCloseTo(1, 5);
    expect(behind.depthFactor).toBeCloseTo(0, 5);
    expect(inFront.opacity).toBeGreaterThan(behind.opacity);
    expect(inFront.scale).toBeGreaterThan(behind.scale);
  });

  it('guards against zero orbitRadiusZ without producing NaN', () => {
    const pos = computeOrbitPosition(
      { ...SAMPLE_WORD, orbitRadiusZ: 0 },
      1.5
    );
    expect(Number.isNaN(pos.depthFactor)).toBe(false);
    expect(pos.opacity).toBeGreaterThanOrEqual(0.42);
    expect(pos.opacity).toBeLessThanOrEqual(1);
  });
});

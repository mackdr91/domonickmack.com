/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Component tests verifying the HeroSection name heading, accessible identity roles, and WCAG motion pause toggle.
 */

import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HeroSection } from '@/components/hero/HeroSection';
import { PORTFOLIO_DATA } from '@/data/portfolio';

vi.mock('next/dynamic', () => ({
  default: () => {
    const MockCanvas = () => <div data-testid="mock-hero-canvas" />;
    MockCanvas.displayName = 'MockHeroCanvas';
    return MockCanvas;
  },
}));

describe('HeroSection', () => {
  it('renders Domonick Mack as a single-line primary heading', () => {
    render(
      <HeroSection
        fullName={PORTFOLIO_DATA.fullName}
        tagline={PORTFOLIO_DATA.tagline}
        identityWords={PORTFOLIO_DATA.identityWords}
      />
    );

    const heading = screen.getByRole('heading', { level: 1, name: 'Domonick Mack' });
    expect(heading).toBeInTheDocument();
    expect(heading.className).toContain('whitespace-nowrap');
  });

  it('exposes all ten identity words accessibly', () => {
    render(
      <HeroSection
        fullName={PORTFOLIO_DATA.fullName}
        tagline={PORTFOLIO_DATA.tagline}
        identityWords={PORTFOLIO_DATA.identityWords}
      />
    );

    const expectedLabels = [
      'Datacenter Technician',
      'System Admin',
      'AI-Assisted Indie Software Developer',
      'Cybersecurity Enthusiast',
      'Network Engineer',
      'Sneakerhead',
      'Digital/Sketch Artist',
      'Semi-Nomad',
      'Street Fashion Enthusiast',
      '& more',
    ];

    const rolesList = screen.getByRole('list', { name: /roles and disciplines/i });
    for (const label of expectedLabels) {
      expect(within(rolesList).getByText(label)).toBeInTheDocument();
    }
  });

  it('toggles between Pause motion and Resume motion without aria-pressed conflict', () => {
    render(
      <HeroSection
        fullName={PORTFOLIO_DATA.fullName}
        tagline={PORTFOLIO_DATA.tagline}
        identityWords={PORTFOLIO_DATA.identityWords}
      />
    );

    const pauseBtn = screen.getByRole('button', { name: /pause motion/i });
    expect(pauseBtn).not.toHaveAttribute('aria-pressed');

    fireEvent.click(pauseBtn);
    const resumeBtn = screen.getByRole('button', { name: /resume motion/i });
    expect(resumeBtn).toBeInTheDocument();
    expect(resumeBtn).not.toHaveAttribute('aria-pressed');
  });
});

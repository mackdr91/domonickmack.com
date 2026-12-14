/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Revamped editorial About section featuring U.S. Navy Veteran & Googler highlights, personal interests, and core technical disciplines.
 */

import {
  Anchor,
  Building2,
  Cpu,
  Footprints,
  Network,
  Pencil,
  Plane,
  Server,
  Shield,
  Shirt,
  Terminal,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import type {
  AboutCredential,
  InterestIconKey,
  InterestItem,
} from '@/types/portfolio';

interface AboutSectionProps {
  headline: string;
  bio: string[];
  credentials: AboutCredential[];
  interests: InterestItem[];
  location: string;
  availability: string;
}

const CREDENTIAL_ICONS: Record<AboutCredential['iconKey'], LucideIcon> = {
  navy: Anchor,
  googler: Building2,
};

const INTEREST_ICONS: Record<InterestIconKey, LucideIcon> = {
  cooking: Utensils,
  traveling: Plane,
  drawing: Pencil,
  sneakers: Footprints,
  streetwear: Shirt,
};

const DISCIPLINES = [
  {
    icon: Server,
    title: 'Datacenter Technician',
    detail:
      'Hands-on rack, fiber/copper cabling, hardware triage, and high-availability ops.',
  },
  {
    icon: Terminal,
    title: 'System Admin',
    detail:
      'Linux & server fleet management, containers, backups, and resilient automation.',
  },
  {
    icon: Network,
    title: 'Network Engineer',
    detail:
      'Segmented VLANs, L2/L3 routing, switching, DNS/VPNs, and clean topology design.',
  },
  {
    icon: Shield,
    title: 'Cybersecurity Enthusiast',
    detail:
      'Hardening, firewall policy audits, log analysis, and defense-in-depth engineering.',
  },
  {
    icon: Cpu,
    title: 'AI-Assisted Indie Software Developer',
    detail:
      'Shipping full-stack apps and practical tools with modern TypeScript and AI-assisted engineering workflows.',
  },
] as const;

export function AboutSection({
  headline,
  bio,
  credentials,
  interests,
  location,
  availability,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border-subtle)] bg-canvas py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass">
            01 / About
          </span>
          <h2
            id="about-heading"
            className="max-w-3xl font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {headline}
          </h2>
        </div>

        {/* Highlight Badges: U.S. Navy Veteran & Googler */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          {credentials.map((cred) => {
            const Icon = CREDENTIAL_ICONS[cred.iconKey];
            return (
              <div
                key={cred.id}
                className="flex items-center gap-4 rounded-xl border border-[var(--border-strong)] bg-surface/90 p-5"
              >
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-elevated text-brass">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {cred.label}
                  </p>
                  <p className="font-mono text-xs text-muted">{cred.sublabel}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Story + Off-the-Clock Interests + Location/Status */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {bio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            {/* Likes / Off the Clock */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-surface p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass">
                Off the Clock &amp; Likes
              </h3>
              <ul
                aria-label="Personal interests"
                className="mt-3.5 flex flex-wrap gap-2.5"
              >
                {interests.map((interest) => {
                  const Icon = INTEREST_ICONS[interest.iconKey];
                  return (
                    <li
                      key={interest.id}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-elevated px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--border-strong)] hover:text-brass-bright"
                    >
                      <Icon
                        className="h-3.5 w-3.5 text-brass"
                        aria-hidden="true"
                      />
                      <span>{interest.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <dl className="grid grid-cols-1 gap-4 rounded-xl border border-[var(--border-subtle)] bg-surface p-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {location}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Status
                </dt>
                <dd className="mt-1 text-sm font-medium text-brass">
                  {availability}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: 5 Technical Disciplines (5th spans cleanly across 2 columns) */}
          <div className="grid gap-4 self-start sm:grid-cols-2 lg:col-span-7">
            {DISCIPLINES.map((item, idx) => {
              const Icon = item.icon;
              const isFullWidth = idx === DISCIPLINES.length - 1;
              return (
                <article
                  key={item.title}
                  className={`group rounded-xl border border-[var(--border-subtle)] bg-surface p-5 transition-colors hover:border-[var(--border-strong)] ${
                    isFullWidth ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-elevated text-brass transition-colors group-hover:border-[var(--border-strong)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

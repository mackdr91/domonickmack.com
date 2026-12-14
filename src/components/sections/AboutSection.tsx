/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Editorial About section highlighting Domonick's five core technical disciplines from datacenter racks to AI-assisted software.
 */

import { Cpu, Network, Server, Shield, Terminal } from 'lucide-react';

interface AboutSectionProps {
  headline: string;
  bio: string[];
  location: string;
  availability: string;
}

const DISCIPLINES = [
  {
    icon: Server,
    title: 'Datacenter Technician',
    detail: 'Hands-on rack, fiber/copper cabling, hardware triage, and high-availability ops.',
  },
  {
    icon: Terminal,
    title: 'System Admin',
    detail: 'Linux & server fleet management, containers, backups, and resilient automation.',
  },
  {
    icon: Network,
    title: 'Network Engineer',
    detail: 'Segmented VLANs, L2/L3 routing, switching, DNS/VPNs, and clean topology design.',
  },
  {
    icon: Shield,
    title: 'Cybersecurity Enthusiast',
    detail: 'Hardening, firewall policy audits, log analysis, and defense-in-depth engineering.',
  },
  {
    icon: Cpu,
    title: 'AI-Assisted Indie Software Developer',
    detail: 'Shipping full-stack apps and practical tools with modern TypeScript and AI workflows.',
  },
] as const;

export function AboutSection({
  headline,
  bio,
  location,
  availability,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border-subtle)] bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-3">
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

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            {bio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-2 grid grid-cols-1 gap-4 rounded-xl border border-[var(--border-subtle)] bg-surface p-5 sm:grid-cols-2">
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

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group rounded-xl border border-[var(--border-subtle)] bg-surface p-5 transition-colors hover:border-[var(--border-strong)]"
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

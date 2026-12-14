/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Skills matrix and vertical experience timeline section.
 */

import type { ExperienceItem, SkillGroup } from '@/types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  skills: SkillGroup[];
}

export function ExperienceSection({
  experience,
  skills,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--border-subtle)] bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass">
            03 / Experience &amp; Stack
          </span>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Hands-On Operations &amp; Technical Toolkit
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Timeline */}
          <div className="space-y-8 lg:col-span-7">
            {experience.map((item) => (
              <article
                key={item.id}
                className="relative border-l border-[var(--border-strong)] pl-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-brass ring-4 ring-canvas"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-brass">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted">
                  {item.organization}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Skills Matrix */}
          <div className="grid gap-4 self-start sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[var(--border-subtle)] bg-surface p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                  {group.category}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[var(--border-subtle)] bg-elevated px-2.5 py-1 text-xs text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Experience timeline, education, certifications, military/academic honors, and technical skills matrix sourced from LinkedIn resume.
 */

import { Award, GraduationCap, Medal } from 'lucide-react';
import type {
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '@/types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  honors: string[];
  skills: SkillGroup[];
}

export function ExperienceSection({
  experience,
  education,
  certifications,
  honors,
  skills,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--border-subtle)] bg-canvas py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass">
            03 / Experience &amp; Credentials
          </span>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            10+ Years Across Datacenters, Networks &amp; Defense
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Work Experience Timeline + Education */}
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-9">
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
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-surface p-6">
              <div className="mb-5 flex items-center gap-2.5">
                <GraduationCap
                  className="h-4 w-4 text-brass"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
                  Education
                </h3>
              </div>
              <div className="space-y-5">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-b border-[var(--border-subtle)] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-base font-semibold text-foreground">
                        {edu.institution}
                      </p>
                      <span className="font-mono text-xs text-muted">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {edu.program}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Certifications + Technical Toolkit + Honors */}
          <div className="space-y-4 self-start lg:col-span-5">
            {/* Certifications */}
            <div className="rounded-xl border border-[var(--border-strong)] bg-surface p-5">
              <div className="mb-3.5 flex items-center gap-2">
                <Award className="h-4 w-4 text-brass" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                  Certifications ({certifications.length})
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <li
                    key={cert}
                    className="rounded-md border border-[var(--border-subtle)] bg-elevated px-2.5 py-1.5 text-xs font-medium text-foreground"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Skills Matrix */}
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

            {/* Honors & Awards */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-surface p-5">
              <div className="mb-3 flex items-center gap-2">
                <Medal className="h-4 w-4 text-brass" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
                  Honors &amp; Awards
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {honors.map((honor) => (
                  <li
                    key={honor}
                    className="rounded-md border border-[var(--border-subtle)] bg-elevated px-2.5 py-1 text-xs text-muted"
                  >
                    {honor}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

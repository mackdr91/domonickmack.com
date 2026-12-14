/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Interactive category-filterable Featured Projects section using Obsidian & Brass cards.
 */

'use client';

import { useState } from 'react';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '@/types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Cybersecurity',
  'Infrastructure',
  'AI & Software',
];

function formatUpdatedDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border-subtle)] bg-surface/40 py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-brass">
              02 / GitHub Projects
            </span>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Synced From @mackdr91
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border-brass bg-brass text-canvas font-medium'
                      : 'border-[var(--border-subtle)] bg-surface text-muted hover:border-[var(--border-strong)] hover:text-foreground'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-surface p-10 text-center">
            <p className="text-sm text-muted">
              No projects listed under {selectedCategory} yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-4 rounded-full border border-[var(--border-strong)] px-4 py-1.5 font-mono text-xs text-brass hover:bg-brass hover:text-canvas"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-surface p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[var(--border-subtle)] bg-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-brass">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-3">
                      {typeof project.stars === 'number' && project.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-brass">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {project.stars}
                        </span>
                      )}
                      {formatUpdatedDate(project.updatedAt) && (
                        <span className="font-mono text-[11px] text-muted">
                          {formatUpdatedDate(project.updatedAt)}
                        </span>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="text-muted transition-colors hover:text-brass"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live link`}
                          className="text-muted transition-colors hover:text-brass"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-brass-bright">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <p className="mt-3 border-l-2 border-brass/50 pl-3 text-xs text-muted">
                    {project.impact}
                  </p>
                </div>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-elevated/80 px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/mackdr91?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-surface px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-brass transition-colors hover:bg-brass hover:text-canvas"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Explore All Repositories on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

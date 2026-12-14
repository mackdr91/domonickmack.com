/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Server-side GitHub repository fetcher that enriches curated project cards with live GitHub metadata and falls back gracefully offline.
 */

import type { ProjectItem } from '@/types/portfolio';

interface GitHubRepoApiResponse {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

const GITHUB_USERNAME = 'mackdr91';

/**
 * Fetches public GitHub repositories for mackdr91 and merges live stars,
 * links, primary language, and push dates into the curated featured project list.
 */
export async function fetchGitHubProjects(
  curatedProjects: ProjectItem[]
): Promise<ProjectItem[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=30`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'domonickmack.com-portfolio',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return curatedProjects;
    }

    const repos: GitHubRepoApiResponse[] = await response.json();
    const repoMap = new Map(
      repos.filter((repo) => !repo.fork).map((repo) => [repo.name.toLowerCase(), repo])
    );

    return curatedProjects.map((project) => {
      const lookupKey = (project.repoName ?? project.id).toLowerCase();
      const liveRepo = repoMap.get(lookupKey);
      if (!liveRepo) {
        return project;
      }

      const techStack =
        liveRepo.language && !project.techStack.includes(liveRepo.language)
          ? [liveRepo.language, ...project.techStack]
          : project.techStack;

      return {
        ...project,
        summary: project.summary || liveRepo.description || 'Public GitHub project.',
        repoUrl: liveRepo.html_url,
        liveUrl: liveRepo.homepage || project.liveUrl,
        stars: liveRepo.stargazers_count,
        updatedAt: liveRepo.pushed_at,
        techStack,
      };
    });
  } catch {
    return curatedProjects;
  }
}

/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: TypeScript domain models for the 3D hero orbit and portfolio content configuration.
 */

export type ProjectCategory =
  | 'Infrastructure'
  | 'Cybersecurity'
  | 'AI & Software'
  | 'Networking';

export interface IdentityWord {
  id: string;
  label: string;
  orbitRadiusX: number;
  orbitRadiusZ: number;
  verticalOffset: number;
  initialAngleRad: number;
  speedMultiplier: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  impact: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface PortfolioConfig {
  fullName: string;
  headline: string;
  tagline: string;
  bio: string[];
  email: string;
  location: string;
  availability: string;
  socials: SocialLink[];
  identityWords: IdentityWord[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
}

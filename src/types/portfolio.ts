/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: TypeScript domain models for the 3D hero orbit and portfolio content configuration.
 */

export type ProjectCategory =
  | 'Infrastructure'
  | 'Cybersecurity'
  | 'AI & Software';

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
  repoName?: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  impact: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  stars?: number;
  updatedAt?: string;
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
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

export type InterestIconKey =
  | 'cooking'
  | 'traveling'
  | 'drawing'
  | 'sneakers'
  | 'streetwear';

export interface AboutCredential {
  id: string;
  label: string;
  sublabel: string;
  iconKey: 'navy' | 'googler';
}

export interface InterestItem {
  id: string;
  label: string;
  iconKey: InterestIconKey;
}

export interface PortfolioConfig {
  fullName: string;
  headline: string;
  tagline: string;
  bio: string[];
  credentials: AboutCredential[];
  interests: InterestItem[];
  email: string;
  location: string;
  availability: string;
  socials: SocialLink[];
  identityWords: IdentityWord[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  honors: string[];
  skills: SkillGroup[];
}

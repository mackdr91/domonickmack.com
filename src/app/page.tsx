/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Main portfolio landing page uniting the 3D hero first fold with About, Projects, Experience, and Contact sections.
 */

import { HeroSection } from '@/components/hero/HeroSection';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { fetchGitHubProjects } from '@/lib/github';

export default async function HomePage() {
  const projects = await fetchGitHubProjects(PORTFOLIO_DATA.projects);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection
          fullName={PORTFOLIO_DATA.fullName}
          tagline={PORTFOLIO_DATA.tagline}
          identityWords={PORTFOLIO_DATA.identityWords}
        />
        <AboutSection
          headline={PORTFOLIO_DATA.headline}
          bio={PORTFOLIO_DATA.bio}
          credentials={PORTFOLIO_DATA.credentials}
          interests={PORTFOLIO_DATA.interests}
          location={PORTFOLIO_DATA.location}
          availability={PORTFOLIO_DATA.availability}
        />
        <ProjectsSection projects={projects} />
        <ExperienceSection
          experience={PORTFOLIO_DATA.experience}
          education={PORTFOLIO_DATA.education}
          certifications={PORTFOLIO_DATA.certifications}
          honors={PORTFOLIO_DATA.honors}
          skills={PORTFOLIO_DATA.skills}
        />
        <ContactSection
          email={PORTFOLIO_DATA.email}
          socials={PORTFOLIO_DATA.socials}
        />
      </main>
      <Footer fullName={PORTFOLIO_DATA.fullName} />
    </>
  );
}

import { MotionConfig } from 'motion/react';
import { portfolioData } from './data/portfolio';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, NavItem } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsMarquee } from './components/SkillsMarquee';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const navItems: NavItem[] = [
    ...(portfolioData.experience.length > 0
      ? [{ label: 'Experience', href: '#experience' }]
      : []),
    ...(portfolioData.projects.length > 0
      ? [{ label: 'Projects', href: '#projects' }]
      : []),
    ...(portfolioData.education.length > 0 || portfolioData.languages.length > 0
      ? [{ label: 'Education', href: '#education' }]
      : []),
    { label: 'About', href: '#about' },
  ];

  const primaryHref = portfolioData.experience.length > 0 ? '#experience' : '#about';
  const primaryLabel = portfolioData.experience.length > 0 ? 'View experience' : 'Read profile';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <CustomCursor />
        <Navbar displayName={portfolioData.displayName} items={navItems} />

        <main>
          <Hero
            displayName={portfolioData.displayName}
            nameLines={portfolioData.nameLines}
            headline={portfolioData.headline}
            careerDirection={portfolioData.careerDirection}
            location={portfolioData.location}
            heroSummary={portfolioData.heroSummary}
            portraitSrc={portfolioData.portraitCutoutSrc}
            portraitAlt={portfolioData.portraitCutoutAlt}
            resumePdfUrl={portfolioData.resumePdfUrl}
            primaryHref={primaryHref}
            primaryLabel={primaryLabel}
          />

          <SkillsMarquee skills={portfolioData.skills} />

          <About
            preferredName={portfolioData.preferredName}
            paragraphs={portfolioData.aboutParagraphs}
            focusAreas={portfolioData.focusAreas}
            portraitSrc={portfolioData.portraitFormalSrc}
            portraitAlt={portfolioData.portraitFormalAlt}
          />

          <Experience items={portfolioData.experience} />

          <Projects items={portfolioData.projects} />

          <Education
            education={portfolioData.education}
            languages={portfolioData.languages}
          />
        </main>

        <ContactFooter
          displayName={portfolioData.displayName}
          heading={portfolioData.contact.heading}
          invitation={portfolioData.contact.invitation}
          email={portfolioData.contact.email}
          phone={portfolioData.contact.phone}
          location={portfolioData.location}
          resumePdfUrl={portfolioData.resumePdfUrl}
          profiles={portfolioData.contact.profiles}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailDrawer } from './components/ProjectDetailDrawer';
import { ResumeModal } from './components/ResumeModal';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#263747]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#163B5B] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onJumpContact={() => scrollToSection('contact')}
      />

      <main id="main-content">
        <HeroSection
          onExploreWork={() => scrollToSection('work')}
          onGetInTouch={() => scrollToSection('contact')}
          onOpenResume={() => setResumeOpen(true)}
        />

        <SelectedWorkSection onSelectProject={setSelectedProject} />

        <CapabilitiesSection />

        <ExperienceSection />

        <AboutSection onJumpContact={() => scrollToSection('contact')} />

        <FaqSection />

        <ContactSection />
      </main>

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

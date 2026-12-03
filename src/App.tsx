import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Toast } from './components/Toast';
import { Project } from './types';
import { personalData } from './data/personal';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contact.email);
    handleShowToast(`Copied email to clipboard: ${personalData.contact.email}`);
  };

  const handleDownloadResume = () => {
    handleShowToast(`Downloading ${personalData.resumeFileName}...`);
  };

  return (
    <div className="relative min-h-screen bg-[#101010] text-[#F5F3EF] selection:bg-[#B8A27C]/25 selection:text-[#F5F3EF] print:bg-white print:text-black print:min-h-0">
      <div className={isResumeOpen ? 'print:hidden' : ''}>
        {/* Non-intrusive Desktop Custom Cursor */}
        <CustomCursor />

        {/* Reading Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Primary Sticky Header */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content Sections */}
        <main>
          {/* Section 01: Hero */}
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onDownloadResume={handleDownloadResume}
            onCopyEmail={handleCopyEmail}
          />

          {/* Section 02: About Me */}
          <About />

          {/* Section 03: Technical Skills */}
          <Skills />

          {/* Section 04: Featured Projects */}
          <Projects onSelectProject={(p) => setSelectedProject(p)} />

          {/* Section 05: Experience & Learning */}
          <Experience />

          {/* Section 06: Achievements & Milestones */}
          <Achievements />

          {/* Section 07: Contact */}
          <Contact onShowToast={handleShowToast} />
        </main>

        {/* Section 08: Footer */}
        <Footer onOpenResume={() => setIsResumeOpen(true)} />

        {/* Deep Architecture Project Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* System Toast Notifications */}
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      </div>

      {/* Printable / Downloadable Full Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onDownloadResume={handleDownloadResume}
      />
    </div>
  );
};

export default App;

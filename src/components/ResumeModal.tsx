import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, Mail, Phone, MapPin, Github } from 'lucide-react';
import { personalData } from '../data/personal';
import { skillCategories } from '../data/skills';
import { projectsData } from '../data/projects';
import { timelineData } from '../data/timeline';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadResume?: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onDownloadResume }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto print:static print:inset-auto print:block print:p-0 print:overflow-visible">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0A0A0A]/85 backdrop-blur-md print:hidden"
        />

        {/* Modal / Paper Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#2E2E2E] bg-[#141414] shadow-2xl text-[#F5F3EF] print:max-h-none print:max-w-none print:w-full print:overflow-visible print:border-none print:shadow-none print:bg-white print:text-black print:rounded-none"
        >
          {/* Action Bar (Hidden on Print) */}
          <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] bg-[#141414]/95 px-6 py-4 backdrop-blur-md print:hidden">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#B8A27C] font-semibold">
                CURRICULUM VITAE
              </span>
              <span className="text-[#3E3E3E]">/</span>
              <span className="text-xs font-mono text-[#A3A3A3]">Nekkanti Tanush Sai</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={personalData.resumeUrl}
                download={personalData.resumeFileName}
                onClick={onDownloadResume}
                className="flex items-center gap-1.5 rounded-lg bg-[#B8A27C] px-3.5 py-1.5 text-xs font-semibold text-[#101010] hover:bg-[#C8B695] transition-colors"
                title="Download PDF Resume"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </a>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 rounded-lg border border-[#2A2A2A] bg-[#1C1C1C] px-3 py-1.5 text-xs font-medium text-[#F5F3EF] hover:border-[#B8A27C]/60 hover:text-[#B8A27C] transition-colors"
                title="Print Resume"
              >
                <Printer size={13} />
                <span>Print</span>
              </button>

              <a
                href={`mailto:${personalData.contact.email}?subject=Resume Inquiry - Tanush Sai`}
                className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#2A2A2A] bg-[#1C1C1C] px-3 py-1.5 text-xs font-medium text-[#A3A3A3] hover:border-[#B8A27C]/60 hover:text-[#F5F3EF] transition-colors"
              >
                <Mail size={13} />
                <span>Contact</span>
              </a>

              <button
                onClick={onClose}
                className="rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-1.5 text-[#A3A3A3] hover:text-[#F5F3EF] transition-colors ml-1"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Document Content */}
          <div className="p-8 sm:p-12 space-y-8 bg-[#141414] print:bg-white print:text-black print:p-8">
            {/* Header */}
            <div className="border-b border-[#262626] pb-6 print:border-black/20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF] tracking-tight print:text-black">
                    {personalData.name}
                  </h1>
                  <p className="mt-1 font-mono text-xs text-[#B8A27C] tracking-wide print:text-neutral-700">
                    {personalData.headline}
                  </p>
                </div>
                <div className="text-xs font-mono space-y-1 text-[#A3A3A3] print:text-neutral-600 sm:text-right">
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Mail size={12} className="text-[#B8A27C]" />
                    <a href={`mailto:${personalData.contact.email}`} className="hover:underline">
                      {personalData.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Phone size={12} className="text-[#B8A27C]" />
                    <span>{personalData.contact.phone}</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <MapPin size={12} className="text-[#B8A27C]" />
                    <span>{personalData.contact.location}</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Github size={12} className="text-[#B8A27C]" />
                    <a href={personalData.contact.github} target="_blank" rel="noreferrer" className="hover:underline">
                      github.com/kanna-tan
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C] mb-2 print:text-black font-semibold">
                Summary
              </h2>
              <p className="text-sm leading-relaxed text-[#D1D1D1] print:text-neutral-800">
                {personalData.bio.primary}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C] mb-3 print:text-black font-semibold">
                Education
              </h2>
              <div className="rounded-lg border border-[#262626] bg-[#181818]/60 p-4 print:border-neutral-300 print:bg-transparent">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#F5F3EF] print:text-black">
                    {personalData.education.institution}
                  </h3>
                  <span className="text-xs font-mono text-[#A3A3A3] print:text-neutral-600">
                    {personalData.education.status}
                  </span>
                </div>
                <div className="text-xs text-[#B8A27C] font-mono mt-0.5 print:text-neutral-700">
                  {personalData.education.degree}
                </div>
                <div className="text-xs text-[#A3A3A3] mt-1 print:text-neutral-600">
                  {personalData.education.focus} • {personalData.education.location}
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C] mb-3 print:text-black font-semibold">
                Technical Proficiencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="p-3 rounded-lg border border-[#222222] bg-[#161616] print:border-neutral-300 print:bg-transparent">
                    <span className="font-mono text-[11px] text-[#B8A27C] font-medium block mb-1 print:text-black">
                      {cat.title}
                    </span>
                    <span className="text-[#D1D1D1] print:text-neutral-800 leading-relaxed">
                      {cat.skills.map((s) => s.name).join(' • ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C] mb-3 print:text-black font-semibold">
                Featured Engineering Projects
              </h2>
              <div className="space-y-4">
                {projectsData.map((proj) => (
                  <div key={proj.id} className="border-l-2 border-[#B8A27C]/60 pl-4 py-1 print:border-black">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#F5F3EF] print:text-black">
                        {proj.title}
                      </h3>
                      <span className="text-xs font-mono text-[#A3A3A3] print:text-neutral-600">
                        {proj.category} • {proj.year}
                      </span>
                    </div>
                    <p className="text-xs text-[#A3A3A3] mt-1 print:text-neutral-700 leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C1C1C] border border-[#262626] text-[#A3A3A3] print:border-neutral-300 print:text-black">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Timeline */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C] mb-3 print:text-black font-semibold">
                Experience & Milestones
              </h2>
              <div className="space-y-3">
                {timelineData.map((item) => (
                  <div key={item.id} className="text-xs">
                    <div className="flex justify-between items-baseline font-medium text-[#F5F3EF] print:text-black">
                      <span>{item.title} — {item.organization}</span>
                      <span className="font-mono text-[#A3A3A3] text-[11px] print:text-neutral-600">{item.year}</span>
                    </div>
                    <p className="text-[#A3A3A3] mt-0.5 print:text-neutral-700">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer notice */}
            <div className="pt-4 border-t border-[#262626] text-[11px] font-mono text-[#737373] text-center print:border-black/20 print:text-neutral-600">
              Verified portfolio & repository code available at github.com/kanna-tan
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

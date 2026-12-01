import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Layers, Server, Sparkles } from 'lucide-react';
import { Project } from '../types';
import { ProjectMockup } from './ProjectMockups';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0A0A0A]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#2A2A2A] bg-[#141414] shadow-2xl text-[#F5F3EF]"
        >
          {/* Header bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#262626] bg-[#141414]/95 px-6 py-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#B8A27C] font-semibold">
                PROJECT {project.number}
              </span>
              <span className="text-[#3E3E3E]">/</span>
              <span className="text-xs font-mono text-[#A3A3A3]">{project.category}</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] p-2 text-[#A3A3A3] transition-colors hover:border-[#B8A27C]/50 hover:text-[#F5F3EF]"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Title & Headline */}
            <div>
              <div className="inline-block px-2.5 py-1 rounded bg-[#1C1C1C] border border-[#2A2A2A] font-mono text-[11px] text-[#B8A27C] mb-3">
                {project.status} • {project.year}
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#F5F3EF] tracking-tight">
                {project.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A3A3A3] max-w-2xl leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Interactive Preview Mockup */}
            <div className="rounded-xl border border-[#262626] overflow-hidden bg-[#101010]">
              <ProjectMockup type={project.previewMockupType} />
            </div>

            {/* Metric counters */}
            {project.metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-[#262626] bg-[#181818]/60">
                    <div className="text-[11px] font-mono text-[#A3A3A3]">{metric.label}</div>
                    <div className="text-sm font-semibold text-[#F5F3EF] mt-1">{metric.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#262626] bg-[#181818]/40 p-5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#B8A27C] mb-2 flex items-center gap-1.5">
                  <Sparkles size={13} /> The Challenge
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>

              <div className="rounded-xl border border-[#262626] bg-[#181818]/40 p-5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#B8A27C] mb-2 flex items-center gap-1.5">
                  <Layers size={13} /> Architectural Approach
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  {project.longDescription}
                </p>
              </div>
            </div>

            {/* Core Features */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5F3EF] mb-4">
                Key System Capabilities
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-[#202020] bg-[#161616] p-3 text-xs sm:text-sm text-[#D1D1D1]"
                  >
                    <CheckCircle2 size={16} className="text-[#B8A27C] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Stack Architecture */}
            {project.architecture && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5F3EF] mb-3">
                  Technical Architecture
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {project.architecture.frontend && (
                    <div className="p-3.5 rounded-lg border border-[#262626] bg-[#181818]">
                      <div className="flex items-center gap-2 text-[#B8A27C] font-mono text-[11px] mb-1">
                        <Layers size={13} /> Frontend & Presentation
                      </div>
                      <div className="text-[#E0E0E0]">{project.architecture.frontend}</div>
                    </div>
                  )}
                  {project.architecture.backend && (
                    <div className="p-3.5 rounded-lg border border-[#262626] bg-[#181818]">
                      <div className="flex items-center gap-2 text-[#B8A27C] font-mono text-[11px] mb-1">
                        <Server size={13} /> Backend & APIs
                      </div>
                      <div className="text-[#E0E0E0]">{project.architecture.backend}</div>
                    </div>
                  )}
                  {project.architecture.aiEngine && (
                    <div className="p-3.5 rounded-lg border border-[#262626] bg-[#181818]">
                      <div className="flex items-center gap-2 text-[#B8A27C] font-mono text-[11px] mb-1">
                        <Cpu size={13} /> AI / Model Pipeline
                      </div>
                      <div className="text-[#E0E0E0]">{project.architecture.aiEngine}</div>
                    </div>
                  )}
                  {project.architecture.deployment && (
                    <div className="p-3.5 rounded-lg border border-[#262626] bg-[#181818]">
                      <div className="flex items-center gap-2 text-[#B8A27C] font-mono text-[11px] mb-1">
                        <ExternalLink size={13} /> Deployment Infrastructure
                      </div>
                      <div className="text-[#E0E0E0]">{project.architecture.deployment}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Technologies list */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3] mb-2.5">
                Technologies & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#2A2A2A] bg-[#1A1A1A] px-2.5 py-1 font-mono text-xs text-[#E0E0E0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions / Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#262626]">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F5F3EF] px-4 py-2.5 text-xs font-semibold text-[#101010] transition-colors hover:bg-[#B8A27C]"
                  >
                    <ExternalLink size={15} />
                    <span>Launch Live Demo</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                      project.liveUrl
                        ? 'border border-[#2C2C2C] bg-[#1A1A1A] text-[#F5F3EF] hover:border-[#B8A27C]/60 hover:text-[#B8A27C]'
                        : 'bg-[#F5F3EF] text-[#101010] hover:bg-[#B8A27C]'
                    }`}
                  >
                    <Github size={15} />
                    <span>Inspect Repository on GitHub</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="text-xs font-mono text-[#A3A3A3] hover:text-[#F5F3EF] transition-colors"
              >
                Press [Esc] to Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import { Project } from '../types';
import { ProjectMockup } from '../components/ProjectMockups';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-3">
            <span>04</span>
            <span className="text-[#3E3E3E]">/</span>
            <span className="text-[#A3A3A3] uppercase tracking-wider">Featured Engineering Works</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F3EF] leading-tight">
            Selected projects & AI systems.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] max-w-2xl">
            Each project explores a practical intersection of generative AI, automated workflows, and robust web architecture.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-[#A3A3A3]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#B8A27C]" />
          <span>{projectsData.length} Selected Systems &amp; Live Deployments</span>
        </div>
      </div>

      {/* Projects Stack */}
      <div className="space-y-16 sm:space-y-24">
        {projectsData.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={project.id}
              className="group rounded-3xl border border-[#262626] bg-[#141414] p-6 sm:p-10 transition-all duration-300 hover:border-[#B8A27C]/50 hover:bg-[#161616] shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Project Visual Mockup (Takes 7 columns on desktop) */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  } overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#0E0E0E] transition-transform duration-300 group-hover:scale-[1.01]`}
                >
                  <ProjectMockup type={project.previewMockupType} />
                </div>

                {/* Project Details (Takes 5 columns on desktop) */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  } space-y-6 flex flex-col justify-between`}
                >
                  <div>
                    {/* Eyebrow info */}
                    <div className="flex items-center justify-between font-mono text-xs text-[#A3A3A3] mb-3">
                      <span className="text-base font-bold text-[#B8A27C] font-mono">
                        {project.number}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#1C1C1C] border border-[#262626] text-[#A3A3A3] text-[11px]">
                          {project.year}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#B8A27C]/15 border border-[#B8A27C]/30 text-[#B8A27C] text-[11px]">
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-2xl sm:text-3xl font-serif text-[#F5F3EF] leading-snug group-hover:text-[#F5F3EF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-mono text-[#B8A27C]">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-4 text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Core Features list preview */}
                    <div className="mt-5 space-y-2 pt-4 border-t border-[#202020]">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
                        Core Capabilities
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#D1D1D1]">
                        {project.features.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <span className="text-[#B8A27C] font-bold mt-0.5">•</span>
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Stack tags */}
                    <div className="mt-5 pt-4 border-t border-[#202020]">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#737373] mb-2">
                        Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-2 py-1 rounded bg-[#1C1C1C] border border-[#282828] text-[#C8B695]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-6 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F5F3EF] px-4 py-2.5 text-xs font-semibold text-[#101010] transition-colors hover:bg-[#B8A27C]"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    <button
                      onClick={() => onSelectProject(project)}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                        project.liveUrl
                          ? 'border border-[#2C2C2C] bg-[#1A1A1A] text-[#F5F3EF] hover:border-[#B8A27C]/60 hover:text-[#B8A27C]'
                          : 'bg-[#F5F3EF] text-[#101010] hover:bg-[#B8A27C]'
                      }`}
                    >
                      <Layers size={14} />
                      <span>Explore System Details</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#2C2C2C] bg-[#1A1A1A] px-3.5 py-2.5 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#B8A27C]/60 hover:text-[#B8A27C]"
                      >
                        <Github size={14} />
                        <span>Repository</span>
                        <ArrowUpRight size={13} className="text-[#737373]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

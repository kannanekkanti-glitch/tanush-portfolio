import React from 'react';
import { ArrowUp, Github, Mail } from 'lucide-react';
import { personalData } from '../data/personal';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-16 pb-12 px-6 sm:px-8 max-w-7xl mx-auto text-[#A3A3A3] text-xs">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#222222]">
        {/* Brand identity column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded border border-[#262626] bg-[#161616] text-[11px] font-mono font-medium text-[#B8A27C]">
              TS
            </div>
            <span className="text-sm font-bold tracking-wider uppercase text-[#F5F3EF]">
              {personalData.name}
            </span>
          </div>

          <p className="text-xs text-[#737373] max-w-sm leading-relaxed">
            {personalData.headline} • Undergraduate Engineer at {personalData.education.institution}. Focused on intelligent architectures and human-centric software.
          </p>

          <div className="pt-2 flex items-center gap-4 text-xs font-mono">
            <a
              href={personalData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A3A3A3] hover:text-[#B8A27C] transition-colors flex items-center gap-1.5"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${personalData.contact.email}`}
              className="text-[#A3A3A3] hover:text-[#B8A27C] transition-colors flex items-center gap-1.5"
            >
              <Mail size={13} />
              <span>Email</span>
            </a>
            <button
              onClick={onOpenResume}
              className="text-[#A3A3A3] hover:text-[#B8A27C] transition-colors"
            >
              Resume
            </button>
          </div>
        </div>

        {/* Quick Navigation links */}
        <div className="md:col-span-4 space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#F5F3EF]">
            Index Navigation
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <a href="#projects" className="hover:text-[#F5F3EF] transition-colors">01. Selected Works</a>
            <a href="#about" className="hover:text-[#F5F3EF] transition-colors">02. About & Ethos</a>
            <a href="#skills" className="hover:text-[#F5F3EF] transition-colors">03. Technical Stack</a>
            <a href="#experience" className="hover:text-[#F5F3EF] transition-colors">04. Learning Trajectory</a>
            <a href="#achievements" className="hover:text-[#F5F3EF] transition-colors">05. Credentials & Records</a>
            <a href="#contact" className="hover:text-[#F5F3EF] transition-colors">06. Contact Channel</a>
          </div>
        </div>

        {/* Colophon & Back to Top */}
        <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end space-y-4">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-lg border border-[#262626] bg-[#161616] px-3.5 py-2 text-xs font-mono text-[#F5F3EF] hover:border-[#B8A27C]/50 hover:text-[#B8A27C] transition-all"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" />
          </button>

          <div className="font-mono text-[11px] text-[#737373] text-left md:text-right">
            <span>Hyderabad, India</span>
            <span className="block mt-0.5">IST UTC+05:30</span>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#737373]">
        <div>
          &copy; {currentYear} {personalData.name}. All rights reserved.
        </div>

        <div className="flex items-center gap-2">
          <span>Crafted with intentional typography &amp; zero template bloat</span>
        </div>
      </div>
    </footer>
  );
};

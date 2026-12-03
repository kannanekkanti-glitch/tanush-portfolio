import React from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, FileText, Mail, Terminal } from 'lucide-react';
import { personalData } from '../data/personal';

interface HeroProps {
  onOpenResume: () => void;
  onDownloadResume: () => void;
  onCopyEmail: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onDownloadResume, onCopyEmail }) => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Background subtle watermark grid / noise */}
      <div className="absolute inset-0 pointer-events-none -z-10 opacity-40 bg-noise" />

      {/* Top Editorial Eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#A3A3A3] pb-6 border-b border-[#202020]">
        <div className="flex items-center gap-2">
          <span className="text-[#B8A27C]">01 / INDEX</span>
          <span className="text-[#3E3E3E]">•</span>
          <span>PORTFOLIO 2024–2025</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>OPEN FOR INTERNSHIPS & AI/ML COLLABORATIONS</span>
        </div>
      </div>

      {/* Main Typography Statement */}
      <div className="my-auto py-12 sm:py-16">
        <div className="space-y-6">
          {/* Role badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2E2E2E] bg-[#161616] px-3.5 py-1 text-xs font-mono text-[#B8A27C]">
            <Terminal size={12} className="text-[#B8A27C]" />
            <span>{personalData.headline}</span>
          </div>

          {/* Name - Grand Editorial Typography */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F5F3EF] leading-[0.95] uppercase">
            {personalData.name}
          </h1>

          {/* Editorial Philosophy Quote */}
          <div className="pt-2">
            <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#C8B695] font-light max-w-3xl leading-snug">
              &ldquo;{personalData.subHeadline}&rdquo;
            </p>
          </div>

          {/* Professional Introduction Paragraph */}
          <p className="text-sm sm:text-base md:text-lg text-[#A3A3A3] max-w-2xl leading-relaxed pt-2">
            {personalData.bio.primary}
          </p>

          {/* Call to Actions & Links */}
          <div className="flex flex-wrap items-center gap-3.5 pt-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#F5F3EF] px-5 py-3 text-xs sm:text-sm font-semibold text-[#101010] transition-all hover:bg-[#B8A27C] hover:text-[#101010]"
            >
              <span>View My Work</span>
              <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href={personalData.resumeUrl}
              download={personalData.resumeFileName}
              onClick={onDownloadResume}
              className="group inline-flex items-center gap-2 rounded-lg border border-[#2C2C2C] bg-[#181818] px-5 py-3 text-xs sm:text-sm font-medium text-[#F5F3EF] transition-all hover:border-[#B8A27C]/60 hover:bg-[#1F1F1F] hover:text-[#B8A27C]"
            >
              <Download size={14} className="text-[#B8A27C] transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <button
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2 rounded-lg border border-[#2C2C2C] bg-[#181818] px-4 py-3 text-xs sm:text-sm font-medium text-[#A3A3A3] transition-all hover:border-[#B8A27C]/60 hover:text-[#F5F3EF]"
              title="Preview Resume in Modal"
            >
              <FileText size={14} className="text-[#B8A27C]" />
              <span>View CV</span>
            </button>

            <a
              href={personalData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[#2C2C2C] bg-[#181818] px-4 py-3 text-xs sm:text-sm font-medium text-[#A3A3A3] transition-all hover:border-[#B8A27C]/60 hover:text-[#F5F3EF]"
            >
              <Github size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={13} className="text-[#737373] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={onCopyEmail}
              className="group inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#333333] px-3.5 py-3 text-xs font-mono text-[#A3A3A3] hover:border-[#B8A27C] hover:text-[#B8A27C] transition-colors"
              title="Copy Email to Clipboard"
            >
              <Mail size={13} />
              <span className="hidden sm:inline">Copy Email</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Grid & Scroll Indicator */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8 border-t border-[#202020] text-xs">
        <div>
          <span className="font-mono text-[10px] text-[#737373] uppercase tracking-wider block mb-1">
            01 / Primary Discipline
          </span>
          <span className="text-[#F5F3EF] font-medium">Artificial Intelligence & ML</span>
        </div>

        <div>
          <span className="font-mono text-[10px] text-[#737373] uppercase tracking-wider block mb-1">
            02 / Engineering Alma Mater
          </span>
          <span className="text-[#F5F3EF] font-medium">{personalData.education.institution}</span>
        </div>

        <div>
          <span className="font-mono text-[10px] text-[#737373] uppercase tracking-wider block mb-1">
            03 / Core Approach
          </span>
          <span className="text-[#F5F3EF] font-medium">Practical Systems & Clean Craft</span>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 text-[#A3A3A3]">
          <span className="font-mono text-[11px]">SCROLL TO EXPLORE</span>
          <div className="h-7 w-7 rounded-full border border-[#262626] flex items-center justify-center text-[#B8A27C] animate-bounce">
            <ArrowDown size={12} />
          </div>
        </div>
      </div>
    </section>
  );
};

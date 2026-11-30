import React from 'react';
import { Compass, Code2, MapPin, GraduationCap, UserCheck } from 'lucide-react';
import { personalData } from '../data/personal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Section Eyebrow */}
      <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-8">
        <span>02</span>
        <span className="text-[#3E3E3E]">/</span>
        <span className="text-[#A3A3A3] uppercase tracking-wider">About Me & Philosophy</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column - Natural human narrative */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF] leading-tight">
              Engineering systems that turn complex machine learning into dependable software.
            </h2>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
            {personalData.bio.paragraphs.map((para, idx) => (
              <p key={idx} className="first-of-type:text-[#F5F3EF] first-of-type:font-normal">
                {para}
              </p>
            ))}
          </div>

          {/* Three Core Principles */}
          <div className="pt-6 border-t border-[#222222] space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C]">
              Core Principles
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {personalData.approach.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-[#262626] bg-[#161616] hover:border-[#B8A27C]/40 transition-colors"
                >
                  <div className="font-mono text-xs text-[#B8A27C] mb-1.5">0{idx + 1}.</div>
                  <h4 className="text-sm font-semibold text-[#F5F3EF] mb-1.5">{item.title}</h4>
                  <p className="text-xs text-[#737373] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Editorial Personal Portrait & Identity Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Editorial Portrait Frame */}
          <div className="relative rounded-2xl border border-[#282828] bg-[#151515] p-3 shadow-xl overflow-hidden group">
            {/* Visual Portrait Graphic */}
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-br from-[#1F1F1F] via-[#141414] to-[#0D0D0D] border border-[#242424] flex flex-col justify-between p-6">
              {/* Subtle background noise / geometric lines */}
              <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none" />
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#B8A27C]/5 blur-3xl pointer-events-none" />

              {/* Card top */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#737373]">
                <span className="text-[#B8A27C]">NTS / 2024</span>
                <span>17.3850° N, 78.4867° E</span>
              </div>

              {/* Graphic Silhouette / Monogram Art */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="h-28 w-28 rounded-2xl border border-[#B8A27C]/40 bg-[#1A1A1A] flex items-center justify-center shadow-inner mb-4 group-hover:border-[#B8A27C] transition-colors">
                  <span className="font-serif text-5xl font-light text-[#B8A27C]">T</span>
                </div>
                <div className="font-serif text-xl text-[#F5F3EF] tracking-wide">
                  Tanush Sai Nekkanti
                </div>
                <div className="text-xs font-mono text-[#A3A3A3] mt-1">
                  AI/ML & Full-Stack Developer
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#202020] border border-[#2E2E2E] text-[10px] font-mono text-[#B8A27C]">
                  <GraduationCap size={12} />
                  <span>St. Mary&apos;s Engineering College</span>
                </div>
              </div>

              {/* Card bottom */}
              <div className="relative z-10 pt-4 border-t border-[#242424] flex items-center justify-between text-[11px] font-mono text-[#A3A3A3]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#B8A27C]" />
                  <span>India</span>
                </span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Active Builder</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Context Bio Points */}
          <div className="rounded-xl border border-[#242424] bg-[#161616] p-5 space-y-3.5 text-xs">
            <div className="flex items-start gap-3">
              <Compass size={16} className="text-[#B8A27C] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#F5F3EF] font-medium block">Current Curiosity</span>
                <span className="text-[#737373]">
                  Autonomous tool-calling agents, few-shot prompt distillation, and low-latency vector retrieval.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#202020]">
              <Code2 size={16} className="text-[#B8A27C] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#F5F3EF] font-medium block">Engineering Standard</span>
                <span className="text-[#737373]">
                  Writing type-safe, human-readable code with purposeful architecture, avoiding unnecessary bloat.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#202020]">
              <UserCheck size={16} className="text-[#B8A27C] shrink-0 mt-0.5" />
              <div>
                <span className="text-[#F5F3EF] font-medium block">Looking Forward</span>
                <span className="text-[#737373]">
                  Seeking opportunities to collaborate with ambitious product teams building real-world AI applications.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

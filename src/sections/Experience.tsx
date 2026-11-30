import React from 'react';
import { timelineData } from '../data/timeline';
import { GraduationCap, BookOpen, Cpu, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  const getIcon = (roleType: string) => {
    switch (roleType) {
      case 'Education':
        return <GraduationCap size={15} className="text-[#B8A27C]" />;
      case 'Engineering Focus':
        return <Cpu size={15} className="text-[#B8A27C]" />;
      default:
        return <BookOpen size={15} className="text-[#B8A27C]" />;
    }
  };

  return (
    <section id="experience" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-3">
            <span>05</span>
            <span className="text-[#3E3E3E]">/</span>
            <span className="text-[#A3A3A3] uppercase tracking-wider">Trajectory & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F3EF]">
            Experience & continuous learning.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] max-w-2xl">
            A genuine chronicle of engineering studies, self-directed machine learning experiments, and architectural milestones.
          </p>
        </div>

        <div className="font-mono text-xs text-[#737373]">
          [ Verified student & builder timeline ]
        </div>
      </div>

      {/* Timeline List */}
      <div className="relative pl-6 sm:pl-8 border-l border-[#262626] ml-2 sm:ml-4 space-y-12">
        {timelineData.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline node dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border border-[#3E3E3E] bg-[#141414] flex items-center justify-center group-hover:border-[#B8A27C] transition-colors">
              <div className="h-1.5 w-1.5 rounded-full bg-[#B8A27C]" />
            </div>

            {/* Timeline Card */}
            <div className="rounded-2xl border border-[#242424] bg-[#151515] p-6 sm:p-8 hover:border-[#383838] transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#222222]">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded bg-[#1C1C1C] border border-[#262626]">
                    {getIcon(item.roleType)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F3EF]">{item.title}</h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
                      <span>{item.organization}</span>
                      <span className="text-[#3E3E3E]">•</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:self-start">
                  <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#1C1C1C] border border-[#2A2A2A] text-[#B8A27C]">
                    {item.year}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-1 rounded bg-[#222222] text-[#A3A3A3] hidden md:inline-block">
                    {item.roleType}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                {item.description}
              </p>

              {/* Highlights */}
              <div className="mt-4 space-y-2">
                {item.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs text-[#C8C8C8]">
                    <CheckCircle2 size={14} className="text-[#B8A27C] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Skills applied */}
              <div className="mt-6 pt-4 border-t border-[#202020] flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase text-[#737373] mr-2">Focus:</span>
                {item.skillsApplied.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#181818] border border-[#242424] text-[#A3A3A3]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

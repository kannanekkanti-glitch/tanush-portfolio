import React, { useState } from 'react';
import { skillCategories } from '../data/skills';
import { Sparkles, Terminal, Code, Wrench, CheckCircle } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sparkles size={14} className="text-[#B8A27C]" />;
      case 1:
        return <Terminal size={14} className="text-[#B8A27C]" />;
      case 2:
        return <Code size={14} className="text-[#B8A27C]" />;
      default:
        return <Wrench size={14} className="text-[#B8A27C]" />;
    }
  };

  const filteredCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.title.toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <section id="skills" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Section Eyebrow */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-3">
            <span>03</span>
            <span className="text-[#3E3E3E]">/</span>
            <span className="text-[#A3A3A3] uppercase tracking-wider">Technical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
            Applied proficiencies & tools.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] max-w-2xl">
            A practical toolkit cultivated through engineering coursework, continuous experimentation, and end-to-end full-stack projects.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'all'
                ? 'bg-[#B8A27C] text-[#101010] font-semibold'
                : 'bg-[#181818] border border-[#282828] text-[#A3A3A3] hover:text-[#F5F3EF]'
            }`}
          >
            All Fields
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'ai'
                ? 'bg-[#B8A27C] text-[#101010] font-semibold'
                : 'bg-[#181818] border border-[#282828] text-[#A3A3A3] hover:text-[#F5F3EF]'
            }`}
          >
            AI & ML
          </button>
          <button
            onClick={() => setActiveTab('programming')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'programming'
                ? 'bg-[#B8A27C] text-[#101010] font-semibold'
                : 'bg-[#181818] border border-[#282828] text-[#A3A3A3] hover:text-[#F5F3EF]'
            }`}
          >
            Languages
          </button>
          <button
            onClick={() => setActiveTab('development')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'development'
                ? 'bg-[#B8A27C] text-[#101010] font-semibold'
                : 'bg-[#181818] border border-[#282828] text-[#A3A3A3] hover:text-[#F5F3EF]'
            }`}
          >
            Development
          </button>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((category, catIndex) => (
          <div
            key={category.title}
            className="rounded-2xl border border-[#262626] bg-[#151515] p-6 sm:p-8 hover:border-[#383838] transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#222222]">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-md bg-[#1F1F1F] border border-[#2A2A2A]">
                    {getCategoryIcon(catIndex)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F3EF]">{category.title}</h3>
                    <span className="font-mono text-[10px] text-[#B8A27C]">{category.tag}</span>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#737373]">
                  {category.skills.length} Skills
                </span>
              </div>

              <p className="mt-4 text-xs text-[#A3A3A3] leading-relaxed">
                {category.description}
              </p>

              {/* Skill Items */}
              <div className="mt-6 space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group rounded-xl border border-[#202020] bg-[#1A1A1A] p-3.5 hover:border-[#B8A27C]/30 hover:bg-[#1E1E1E] transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#F5F3EF] group-hover:text-[#B8A27C] transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#737373]">
                          ({skill.experience})
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          skill.level === 'Core'
                            ? 'bg-[#B8A27C]/15 text-[#B8A27C] border border-[#B8A27C]/30'
                            : skill.level === 'Advanced'
                            ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/30'
                            : 'bg-[#242424] text-[#A3A3A3] border border-[#333333]'
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    {skill.notes && (
                      <p className="mt-1.5 text-xs text-[#808080] leading-snug">
                        {skill.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#222222] flex items-center justify-between text-[11px] font-mono text-[#737373]">
              <span className="flex items-center gap-1 text-[#A3A3A3]">
                <CheckCircle size={12} className="text-[#B8A27C]" /> Verified Competency
              </span>
              <span>Easily editable in config</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

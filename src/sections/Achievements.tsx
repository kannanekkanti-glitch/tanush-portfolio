import React from 'react';
import { achievementsData } from '../data/achievements';
import { CheckCircle, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-3">
            <span>06</span>
            <span className="text-[#3E3E3E]">/</span>
            <span className="text-[#A3A3A3] uppercase tracking-wider">Milestones & Records</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#F5F3EF]">
            Achievements & credentials.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3A3A3] max-w-2xl">
            A transparent inventory of verified technical deliverables, coursework milestones, and upcoming hackathon goals.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-[#A3A3A3]">
          <ShieldCheck size={14} className="text-[#B8A27C]" />
          <span>Strictly Verified Data</span>
        </div>
      </div>

      {/* Grid of Achievement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievementsData.map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
              item.verified
                ? 'border-[#262626] bg-[#151515] hover:border-[#B8A27C]/40'
                : 'border-dashed border-[#333333] bg-[#131313]'
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#202020] mb-4">
                <span className="font-mono text-[11px] text-[#B8A27C]">
                  {item.year}
                </span>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#1F1F1F] text-[#D1D1D1] border border-[#2A2A2A]">
                      {item.badge}
                    </span>
                  )}
                  {item.verified ? (
                    <span className="flex items-center text-emerald-400" title="Verified milestone">
                      <CheckCircle size={13} />
                    </span>
                  ) : (
                    <span className="flex items-center text-amber-400" title="Placeholder / Upcoming">
                      <Clock size={13} />
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Issuer */}
              <h3 className="text-base font-semibold text-[#F5F3EF] leading-snug">
                {item.title}
              </h3>
              <p className="text-xs font-mono text-[#A3A3A3] mt-1">
                {item.issuer}
              </p>

              {/* Description */}
              <p className="mt-3 text-xs text-[#808080] leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Footer action / link */}
            <div className="mt-6 pt-3 border-t border-[#202020] flex items-center justify-between text-xs">
              <span className="text-[10px] font-mono text-[#555555]">
                {item.type}
              </span>

              {item.linkUrl && (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-[#B8A27C] hover:text-[#F5F3EF] flex items-center gap-1 transition-colors"
                >
                  <span>{item.linkText || 'Details'}</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

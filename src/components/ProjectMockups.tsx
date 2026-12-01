import React from 'react';
import { 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  ShieldAlert, 
  TrendingUp, 
  Bot, 
  Cpu, 
  Play, 
  CheckCircle2,
  Terminal,
  Layers,
  Database,
  Calendar,
  MapPin,
  Sun
} from 'lucide-react';

interface MockupProps {
  type: 'marketplace' | 'intelligence' | 'agent-platform' | 'grand-horizon';
}

export const ProjectMockup: React.FC<MockupProps> = ({ type }) => {
  if (type === 'marketplace') {
    return (
      <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#141414] rounded-xl border border-[#262626] overflow-hidden flex flex-col select-none font-sans">
        {/* Browser / App Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#181818] border-b border-[#262626]">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">aetheria.ai/explore</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#222222] text-[10px] text-[#B8A27C] font-mono">
            <Sparkles size={10} />
            <span>AI Verified Directory</span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 border-b border-[#202020] bg-[#161616]/60 flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-2 bg-[#1C1C1C] px-3 py-1.5 rounded-md border border-[#2A2A2A] text-xs text-[#A3A3A3] w-full sm:w-auto flex-1 max-w-sm">
            <Search size={12} className="text-[#B8A27C]" />
            <span className="text-[11px] text-[#737373]">Search AI creators, ComfyUI, ElevenLabs...</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A3A3A3]">
            <span className="px-2 py-1 rounded bg-[#1C1C1C] border border-[#262626] text-[#F5F3EF]">All Models</span>
            <span className="px-2 py-1 rounded bg-[#1C1C1C] border border-[#262626] text-[#A3A3A3] hidden sm:inline-block">Midjourney v6</span>
            <span className="px-2 py-1 rounded bg-[#1C1C1C] border border-[#262626] text-[#A3A3A3] hidden sm:inline-block">ControlNet</span>
            <div className="p-1 rounded bg-[#1C1C1C] border border-[#262626] text-[#B8A27C]">
              <SlidersHorizontal size={12} />
            </div>
          </div>
        </div>

        {/* Mock Content Grid */}
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 overflow-hidden bg-[#121212]">
          {/* Creator Card 1 */}
          <div className="rounded-lg border border-[#262626] bg-[#181818] p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#B8A27C]/40 to-[#2A2A2A] border border-[#B8A27C]/50 flex items-center justify-center text-[10px] font-bold text-[#F5F3EF]">
                    EV
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-[#F5F3EF] leading-tight">Elena Vance</h4>
                    <p className="text-[10px] text-[#A3A3A3]">Neural Concept & Synth-Video</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
                  98% Match
                </span>
              </div>
              <div className="h-16 rounded bg-[#202020] border border-[#2A2A2A] overflow-hidden relative mb-2 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-[#B8A27C]/10 to-transparent" />
                <span className="text-[10px] font-mono text-[#A3A3A3] z-10 flex items-center gap-1">
                  <Layers size={11} className="text-[#B8A27C]" />
                  ComfyUI + SDXL Pipeline
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#737373] pt-1 border-t border-[#222222]">
              <span>18 Campaigns Completed</span>
              <span className="text-[#B8A27C]">View Portfolio →</span>
            </div>
          </div>

          {/* Creator Card 2 */}
          <div className="rounded-lg border border-[#262626] bg-[#181818] p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#7C9CB8]/40 to-[#2A2A2A] border border-[#7C9CB8]/50 flex items-center justify-center text-[10px] font-bold text-[#F5F3EF]">
                    KC
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-[#F5F3EF] leading-tight">Kaelen Chen</h4>
                    <p className="text-[10px] text-[#A3A3A3]">Generative Brand Assets</p>
                  </div>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
                  96% Match
                </span>
              </div>
              <div className="h-16 rounded bg-[#202020] border border-[#2A2A2A] overflow-hidden relative mb-2 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-[#7C9CB8]/10 to-transparent" />
                <span className="text-[10px] font-mono text-[#A3A3A3] z-10 flex items-center gap-1">
                  <Cpu size={11} className="text-[#7C9CB8]" />
                  Flux.1 Pro Fine-Tuning
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#737373] pt-1 border-t border-[#222222]">
              <span>24 Campaign Briefs</span>
              <span className="text-[#B8A27C]">View Portfolio →</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'intelligence') {
    return (
      <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#141414] rounded-xl border border-[#262626] overflow-hidden flex flex-col select-none font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#181818] border-b border-[#262626]">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">senroai.vercel.app/dashboard</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/40 text-[10px] text-amber-400 font-mono border border-amber-800/40">
            <ShieldAlert size={10} />
            <span>Scraping Active</span>
          </div>
        </div>

        {/* Threat Score Panel */}
        <div className="p-4 border-b border-[#222222] bg-[#161616] flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase text-[#A3A3A3] tracking-wider">Strategic Gap Index • Threat Score</div>
            <div className="text-xl font-bold text-[#F5F3EF] flex items-center gap-2 mt-0.5">
              <span>72.4</span>
              <span className="text-xs font-mono font-normal text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30">
                Competitor Matrix Active
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono text-[#737373]">Hindsight + Jina AI</div>
            <div className="text-xs font-mono text-[#F5F3EF] flex items-center gap-1 justify-end mt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Signals (7d)</span>
            </div>
          </div>
        </div>

        {/* Signal Feed */}
        <div className="p-4 space-y-2.5 flex-1 bg-[#121212] overflow-hidden">
          {/* Signal 1 */}
          <div className="rounded-lg border border-red-950/50 bg-[#1A1515] p-2.5 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-red-950 text-red-400 border border-red-800/40 font-semibold">
                PRICING STRATEGY
              </span>
              <span className="text-[10px] font-mono text-[#737373]">Recommended Action</span>
            </div>
            <p className="text-[11px] text-[#F5F3EF] font-medium leading-snug">
              Adjust standard tier messaging to highlight transparent pricing against opaque enterprise models.
            </p>
            <div className="mt-1.5 text-[10px] font-mono text-[#B8A27C] flex items-center gap-1">
              <TrendingUp size={10} />
              <span>Sales Enablement: Battlecard generated for checkout & SSO objections.</span>
            </div>
          </div>

          {/* Signal 2 */}
          <div className="rounded-lg border border-[#262626] bg-[#181818] p-2.5 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-950 text-blue-400 border border-blue-800/40">
                BATTLECARD READY
              </span>
              <span className="text-[10px] font-mono text-[#737373]">Hindsight Vectorize</span>
            </div>
            <p className="text-[11px] text-[#F5F3EF] font-medium leading-snug">
              Head-to-head comparison matrix & executive email briefing ready to dispatch.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'grand-horizon') {
    return (
      <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#141414] rounded-xl border border-[#262626] overflow-hidden flex flex-col select-none font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#181818] border-b border-[#262626]">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
            <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">grand-horizon-hotel-ivory.vercel.app</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#221D15] text-[10px] text-[#B8A27C] font-mono border border-[#B8A27C]/30">
            <Sun size={10} />
            <span>Miami Beach • 27°C</span>
          </div>
        </div>

        {/* Hero Showcase Banner */}
        <div className="p-5 border-b border-[#222222] bg-gradient-to-br from-[#1A1611] via-[#141414] to-[#101010]">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#B8A27C] uppercase tracking-widest mb-1.5">
            <span>5-Star Luxury Resort &amp; Suites</span>
            <span>USD / EUR • EN / ES</span>
          </div>
          <h4 className="font-serif text-lg sm:text-xl text-[#F5F3EF] tracking-tight">
            THE GRAND HORIZON
          </h4>
          <p className="text-[11px] text-[#A3A3A3] mt-1">
            Oceanfront suites, L&apos;Horizon Gastronomie fine dining &amp; 24/7 digital concierge.
          </p>
        </div>

        {/* Booking Search & Suites Preview */}
        <div className="p-4 space-y-3 flex-1 bg-[#121212] flex flex-col justify-between">
          {/* Quick Booking Bar */}
          <div className="rounded-lg border border-[#2A2A2A] bg-[#181818] p-2.5 grid grid-cols-3 gap-2 text-[10px]">
            <div className="border-r border-[#262626] pr-2">
              <span className="font-mono text-[#737373] block">Check-in / Out</span>
              <span className="text-[#F5F3EF] flex items-center gap-1 mt-0.5">
                <Calendar size={10} className="text-[#B8A27C]" /> 3 Nights
              </span>
            </div>
            <div className="border-r border-[#262626] pr-2">
              <span className="font-mono text-[#737373] block">Suite Class</span>
              <span className="text-[#F5F3EF] block mt-0.5 truncate">Executive Panorama</span>
            </div>
            <div className="flex items-center justify-center rounded bg-[#B8A27C] text-[#101010] font-semibold">
              Check Availability
            </div>
          </div>

          {/* Suites Grid */}
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg border border-[#262626] bg-[#181818] p-2.5">
              <div className="text-[10px] font-mono text-[#B8A27C]">OCEANFRONT</div>
              <div className="text-xs font-serif text-[#F5F3EF] mt-0.5">Presidential Penthouse</div>
              <div className="text-[10px] text-[#737373] mt-1">Private Infinity Pool &amp; Butler</div>
            </div>
            <div className="rounded-lg border border-[#262626] bg-[#181818] p-2.5">
              <div className="text-[10px] font-mono text-[#B8A27C]">FINE DINING</div>
              <div className="text-xs font-serif text-[#F5F3EF] mt-0.5">L&apos;Horizon Gastronomie</div>
              <div className="text-[10px] text-[#737373] mt-1">Interactive Table Reservation</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#202020] text-[10px] font-mono text-[#737373]">
            <span className="flex items-center gap-1 text-[#A3A3A3]">
              <MapPin size={10} className="text-[#B8A27C]" /> Interactive Concierge Chat Widget
            </span>
            <span className="text-[#B8A27C]">Live on Vercel</span>
          </div>
        </div>
      </div>
    );
  }

  // Vyuha Agent Platform Mockup
  return (
    <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#141414] rounded-xl border border-[#262626] overflow-hidden flex flex-col select-none font-sans">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#181818] border-b border-[#262626]">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">vyuha-delta.vercel.app/#/home</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/40 text-[10px] text-emerald-400 font-mono border border-emerald-800/40">
          <Play size={9} />
          <span>Vyuha Intelligence</span>
        </div>
      </div>

      {/* Visual Canvas Diagram */}
      <div className="p-4 flex-1 bg-[#121212] flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          {/* Node 1 */}
          <div className="p-2 rounded border border-[#2C2C2C] bg-[#181818] flex flex-col items-center">
            <div className="h-6 w-6 rounded bg-[#242424] text-[#B8A27C] flex items-center justify-center mb-1">
              <Bot size={13} />
            </div>
            <span className="text-[10px] font-mono text-[#F5F3EF]">Custom Agents</span>
            <span className="text-[8px] text-[#737373]">RAG &amp; Multi-Step</span>
          </div>

          {/* Node 2 */}
          <div className="p-2 rounded border border-[#B8A27C]/50 bg-[#1D1914] flex flex-col items-center shadow-sm">
            <div className="h-6 w-6 rounded bg-[#B8A27C]/20 text-[#B8A27C] flex items-center justify-center mb-1">
              <Database size={13} />
            </div>
            <span className="text-[10px] font-mono text-[#B8A27C] font-semibold">Knowledge Base</span>
            <span className="text-[8px] text-[#A3A3A3]">Docs, URLs &amp; FAQs</span>
          </div>

          {/* Node 3 */}
          <div className="p-2 rounded border border-[#2C2C2C] bg-[#181818] flex flex-col items-center">
            <div className="h-6 w-6 rounded bg-[#242424] text-emerald-400 flex items-center justify-center mb-1">
              <Terminal size={13} />
            </div>
            <span className="text-[10px] font-mono text-[#F5F3EF]">Embed Widget</span>
            <span className="text-[8px] text-[#737373]">widget.v1.js + API</span>
          </div>
        </div>

        {/* Live Execution Trace Box */}
        <div className="mt-3 rounded-lg border border-[#262626] bg-[#0E0E0E] p-3 font-mono text-[10px] text-[#A3A3A3]">
          <div className="flex items-center justify-between text-[#737373] pb-1.5 mb-1.5 border-b border-[#1E1E1E]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Embeddable Widget &amp; REST API
            </span>
            <span className="text-[#B8A27C]">Ready to Deploy</span>
          </div>
          <p className="text-[#F5F3EF] leading-relaxed">
            &lt;script src=&quot;https://cdn.vyuha.ai/widget.v1.js&quot; data-agent-id=&quot;...&quot;&gt;
          </p>
          <p className="text-[#A3A3A3] leading-relaxed mt-0.5">
            <span className="text-[#B8A27C]">[MARKETPLACE]</span> Install pre-built Code Reviewer, Lead Qual &amp; Research agents.
          </p>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between pt-2 border-t border-[#202020] text-[10px] font-mono text-[#737373]">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 size={11} /> Rotatable Developer API Keys
          </span>
          <span className="text-[#A3A3A3]">Playground Tested</span>
        </div>
      </div>
    </div>
  );
};

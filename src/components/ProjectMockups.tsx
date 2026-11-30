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
  Database
} from 'lucide-react';

interface MockupProps {
  type: 'marketplace' | 'intelligence' | 'agent-platform';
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
            <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">radar-intel.internal/matrix</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/40 text-[10px] text-amber-400 font-mono border border-amber-800/40">
            <ShieldAlert size={10} />
            <span>3 Critical Market Signals</span>
          </div>
        </div>

        {/* Threat Score Panel */}
        <div className="p-4 border-b border-[#222222] bg-[#161616] flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase text-[#A3A3A3] tracking-wider">Sector Threat Index</div>
            <div className="text-xl font-bold text-[#F5F3EF] flex items-center gap-2 mt-0.5">
              <span>72.4</span>
              <span className="text-xs font-mono font-normal text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30">
                Moderate-High
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono text-[#737373]">Surveillance Frequency</div>
            <div className="text-xs font-mono text-[#F5F3EF] flex items-center gap-1 justify-end mt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Real-time Cron (30m)</span>
            </div>
          </div>
        </div>

        {/* Signal Feed */}
        <div className="p-4 space-y-2.5 flex-1 bg-[#121212] overflow-hidden">
          {/* Signal 1 */}
          <div className="rounded-lg border border-red-950/50 bg-[#1A1515] p-2.5 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-red-950 text-red-400 border border-red-800/40 font-semibold">
                PRICING PIVOT
              </span>
              <span className="text-[10px] font-mono text-[#737373]">18m ago</span>
            </div>
            <p className="text-[11px] text-[#F5F3EF] font-medium leading-snug">
              Competitor "AlphaCloud" discounted API rates by 35% on enterprise tiers.
            </p>
            <div className="mt-1.5 text-[10px] font-mono text-[#B8A27C] flex items-center gap-1">
              <TrendingUp size={10} />
              <span>AI Recommendation: Emphasize SLA reliability and bundled agent tooling.</span>
            </div>
          </div>

          {/* Signal 2 */}
          <div className="rounded-lg border border-[#262626] bg-[#181818] p-2.5 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-950 text-blue-400 border border-blue-800/40">
                PRODUCT LAUNCH
              </span>
              <span className="text-[10px] font-mono text-[#737373]">1h 40m ago</span>
            </div>
            <p className="text-[11px] text-[#F5F3EF] font-medium leading-snug">
              Competitor "SynthEngine" updated docs with autonomous tool-calling primitives.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Agent Platform Mockup
  return (
    <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#141414] rounded-xl border border-[#262626] overflow-hidden flex flex-col select-none font-sans">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#181818] border-b border-[#262626]">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#383838]" />
          <span className="ml-2 font-mono text-[10px] text-[#A3A3A3]">agentbuilder.io/session/agt-902</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/40 text-[10px] text-emerald-400 font-mono border border-emerald-800/40">
          <Play size={9} />
          <span>Agent Loop: Active</span>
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
            <span className="text-[10px] font-mono text-[#F5F3EF]">Supervisor</span>
            <span className="text-[8px] text-[#737373]">Goal Dispatcher</span>
          </div>

          {/* Node 2 */}
          <div className="p-2 rounded border border-[#B8A27C]/50 bg-[#1D1914] flex flex-col items-center shadow-sm">
            <div className="h-6 w-6 rounded bg-[#B8A27C]/20 text-[#B8A27C] flex items-center justify-center mb-1">
              <Terminal size={13} />
            </div>
            <span className="text-[10px] font-mono text-[#B8A27C] font-semibold">Tool Caller</span>
            <span className="text-[8px] text-[#A3A3A3]">ReAct Logic</span>
          </div>

          {/* Node 3 */}
          <div className="p-2 rounded border border-[#2C2C2C] bg-[#181818] flex flex-col items-center">
            <div className="h-6 w-6 rounded bg-[#242424] text-emerald-400 flex items-center justify-center mb-1">
              <Database size={13} />
            </div>
            <span className="text-[10px] font-mono text-[#F5F3EF]">Vector Store</span>
            <span className="text-[8px] text-[#737373]">Memory Index</span>
          </div>
        </div>

        {/* Live Execution Trace Box */}
        <div className="mt-3 rounded-lg border border-[#262626] bg-[#0E0E0E] p-3 font-mono text-[10px] text-[#A3A3A3]">
          <div className="flex items-center justify-between text-[#737373] pb-1.5 mb-1.5 border-b border-[#1E1E1E]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Execution Trace
            </span>
            <span className="text-[#B8A27C]">Step 3/4</span>
          </div>
          <p className="text-[#F5F3EF] leading-relaxed">
            <span className="text-emerald-400">[EXEC]</span> fetchExternalDataset(target=&quot;competitor_apis&quot;)
          </p>
          <p className="text-[#A3A3A3] leading-relaxed mt-0.5">
            <span className="text-[#B8A27C]">[THOUGHT]</span> Parameter validation succeeded. Formatting 89 parsed entities into standardized JSON.
          </p>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between pt-2 border-t border-[#202020] text-[10px] font-mono text-[#737373]">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 size={11} /> Human-in-the-loop Guardrail Active
          </span>
          <span className="text-[#A3A3A3]">Latency: 180ms</span>
        </div>
      </div>
    </div>
  );
};

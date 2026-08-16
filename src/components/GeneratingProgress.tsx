import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, Loader2, Cpu, Layout, Palette, ShieldCheck, Layers, FileText, Check } from 'lucide-react';
import { ThemeDesignSystem } from '../types/presentation';

interface Step {
  id: string;
  title: string;
  description: string;
}

const STAGES: Step[] = [
  { id: '1', title: 'Understanding the topic', description: 'Extracting key themes, domain terminology & audience requirements' },
  { id: '2', title: 'Planning the structure', description: 'Structuring narrative curve, chapter milestones & slide layouts' },
  { id: '3', title: 'Writing content', description: 'Synthesizing concise titles, quantitative metrics & pillar takeaways' },
  { id: '4', title: 'Designing slides', description: 'Applying mathematical typography scales and balanced whitespace' },
  { id: '5', title: 'Choosing visuals', description: 'Selecting icons, data diagrams, comparison tables & charts' },
  { id: '6', title: 'Quality checking', description: 'Verifying WCAG contrast, typography flow and density heuristics' },
  { id: '7', title: 'Final rendering', description: 'Packaging editable presentation vectors and 16:9 canvas layout' },
];

interface GeneratingProgressProps {
  topic: string;
  slideCount: number;
  theme: ThemeDesignSystem;
}

export const GeneratingProgress: React.FC<GeneratingProgressProps> = ({
  topic,
  slideCount,
  theme,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STAGES.length - 1) {
          const next = prev + 1;
          setProgressPercent(Math.min(95, Math.round(((next + 1) / STAGES.length) * 100)));
          return next;
        }
        return prev;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl w-full bg-[#080808] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 space-y-8">
        {/* Header & Topic */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-indigo-400 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Creating your presentation</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white line-clamp-2 px-4">
            "{topic}"
          </h2>

          <div className="flex items-center justify-center gap-3 text-xs font-mono text-white/40">
            <span>{slideCount} slides</span>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <span className="text-white/60">{theme.name} Theme</span>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/40">Generation Progress</span>
            <span className="text-white font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 16. REAL-TIME SKELETON SLIDE THUMBNAILS STREAM */}
        <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 mb-2">
            Synthesizing Slide Hierarchy:
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
            {Array.from({ length: slideCount }).map((_, idx) => {
              const completedCount = Math.floor(
                ((currentStepIndex + 1) / STAGES.length) * slideCount
              );
              const isRendered = idx < completedCount;
              const isRendering = idx === completedCount;

              return (
                <div
                  key={idx}
                  className={`aspect-[16/9] rounded-lg border text-[10px] font-mono flex items-center justify-center transition-all ${
                    isRendered
                      ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-300 font-bold'
                      : isRendering
                      ? 'bg-white/10 border-white/30 text-white animate-pulse'
                      : 'bg-white/[0.01] border-white/5 text-white/20'
                  }`}
                >
                  {isRendered ? (
                    <span className="flex items-center gap-0.5">
                      <span>{(idx + 1).toString().padStart(2, '0')}</span>
                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                    </span>
                  ) : (
                    <span>{(idx + 1).toString().padStart(2, '0')}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 15. 7 STAGES PIPELINE LIST */}
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {STAGES.map((step, idx) => {
            const isDone = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const isPending = idx > currentStepIndex;

            return (
              <div
                key={step.id}
                className={`flex items-center justify-between p-2.5 px-3.5 rounded-xl text-xs transition-all ${
                  isCurrent
                    ? 'bg-white/[0.06] border border-white/15 text-white'
                    : isDone
                    ? 'bg-white/[0.02] border border-transparent text-white/70'
                    : 'bg-transparent text-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : isCurrent
                        ? 'bg-indigo-500/20 text-indigo-400 animate-pulse'
                        : 'bg-white/5 text-white/30'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                  </div>
                  <span className={`font-medium ${isCurrent ? 'text-white' : ''}`}>
                    {step.title}
                  </span>
                </div>

                <div className="text-[10px] font-mono">
                  {isDone && <span className="text-emerald-400 font-bold">✓ Ready</span>}
                  {isCurrent && (
                    <span className="text-indigo-400 font-bold flex items-center gap-1">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>Generating</span>
                    </span>
                  )}
                  {isPending && <span className="text-white/20">Pending</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="text-center border-t border-white/5 pt-3">
          <p className="text-[11px] text-white/30 font-mono">
            Applying visual design rules & strict mathematical ratios...
          </p>
        </div>
      </div>
    </div>
  );
};

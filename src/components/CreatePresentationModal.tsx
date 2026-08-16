import React, { useState, useMemo } from 'react';
import { X, ArrowRight, Check, Search, Palette } from 'lucide-react';
import { ThemeId } from '../types/presentation';
import { THEME_LIST, THEME_REGISTRY } from '../lib/themes';

interface CreatePresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (topic: string, slideCount: number, theme: ThemeId) => void;
  initialTopic?: string;
}

export const CreatePresentationModal: React.FC<CreatePresentationModalProps> = ({
  isOpen,
  onClose,
  onGenerate,
  initialTopic = '',
}) => {
  const [topic, setTopic] = useState<string>(initialTopic);
  const [slideCount, setSlideCount] = useState<number>(10);
  const [customSlideCount, setCustomSlideCount] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>('technology');
  const [themeSearch, setThemeSearch] = useState<string>('');
  const [themeCategory, setThemeCategory] = useState<'all' | 'dark' | 'light'>('all');

  const filteredThemes = useMemo(() => {
    return THEME_LIST.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(themeSearch.toLowerCase()) ||
        t.tagline.toLowerCase().includes(themeSearch.toLowerCase()) ||
        t.description.toLowerCase().includes(themeSearch.toLowerCase());
      const matchesCategory =
        themeCategory === 'all' ||
        (themeCategory === 'dark' && t.isDark) ||
        (themeCategory === 'light' && !t.isDark);
      return matchesSearch && matchesCategory;
    });
  }, [themeSearch, themeCategory]);

  if (!isOpen) return null;

  const SLIDE_COUNT_PRESETS = [5, 8, 10, 12, 15, 20];

  const handleStartGeneration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    const count = customSlideCount ? Math.max(3, Math.min(30, parseInt(customSlideCount) || 10)) : slideCount;
    onGenerate(topic.trim(), count, selectedTheme);
  };

  const activeThemeObj = THEME_REGISTRY[selectedTheme];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0]">
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/30">
              <div className="w-3.5 h-3.5 bg-white rounded-xs transform rotate-45" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400">
                Orchestrator Setup
              </div>
              <h3 className="font-light text-xl text-white">Create New Presentation</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleStartGeneration} className="p-6 sm:p-8 space-y-6">
          {/* INPUT 1: TOPIC */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400">
              <span className="opacity-40">01</span> Presentation Topic
            </label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Masalan: Sun’iy intellektning ta’limdagi o‘rni"
              className="w-full text-base bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 focus:bg-white/[0.05] transition-all"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] font-mono uppercase text-white/30 mr-1 self-center">Namuna:</span>
              {[
                'Sun’iy intellektning ta’limdagi o‘rni',
                'Kiberxavfsizlik asoslari',
                'Fintech & Digital Banking 2026',
                'Clean Energy & Sustainability',
              ].map((sample, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setTopic(sample)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.08] transition-colors border border-white/5 cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* INPUT 2: NUMBER OF SLIDES */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400">
                <span className="opacity-40">02</span> Slide Count
              </label>
              <span className="text-xs text-white/40 font-mono font-medium">
                {customSlideCount ? `${customSlideCount} slides` : `${slideCount} slides`}
              </span>
            </div>

            <div className="flex bg-white/[0.03] p-1.5 rounded-2xl border border-white/10 justify-between items-center">
              {SLIDE_COUNT_PRESETS.map((count) => {
                const isSelected = !customSlideCount && slideCount === count;
                return (
                  <button
                    type="button"
                    key={count}
                    onClick={() => {
                      setSlideCount(count);
                      setCustomSlideCount('');
                    }}
                    className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                        : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {count}
                  </button>
                );
              })}
            </div>

            <input
              type="number"
              min="3"
              max="30"
              value={customSlideCount}
              onChange={(e) => setCustomSlideCount(e.target.value)}
              placeholder="Yoki boshqa son kiriting (3-30)"
              className="w-full text-xs bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-white/70 placeholder:text-white/20 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* INPUT 3: THEME SELECTOR */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400">
                <span className="opacity-40">03</span> Visual Theme ({THEME_LIST.length} styles)
              </label>

              {/* Filter pills */}
              <div className="flex items-center gap-1.5 text-[10px] font-mono">
                {(['all', 'dark', 'light'] as const).map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setThemeCategory(cat)}
                    className={`px-2 py-0.5 rounded capitalize transition-all cursor-pointer ${
                      themeCategory === cat
                        ? 'bg-white/20 text-white font-bold'
                        : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              <input
                type="text"
                placeholder="Search themes (Swiss, Luxury, Blueprint, Cyber, Minimal, Ocean...)"
                value={themeSearch}
                onChange={(e) => setThemeSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto p-1 pr-2">
              {filteredThemes.map((theme) => {
                const isSelected = selectedTheme === theme.id;
                return (
                  <button
                    type="button"
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      isSelected
                        ? 'border-indigo-500 ring-1 ring-indigo-500 bg-white/[0.08]'
                        : 'border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: theme.primaryColor }}
                        />
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                        <div
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.backgroundColor }}
                        />
                      </div>
                      <span className="text-[9px] text-white/40 font-mono">
                        {theme.isDark ? 'Dark' : 'Light'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-white truncate">{theme.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                    </div>

                    <span className="text-[10px] text-white/30 truncate mt-0.5 font-mono">
                      {theme.tagline}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeThemeObj && (
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Palette className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="font-bold text-white shrink-0">{activeThemeObj.name}:</span>
                  <span className="text-white/50 text-[11px] truncate">
                    {activeThemeObj.tagline}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs font-medium text-white/40 hover:text-white rounded-xl transition-colors cursor-pointer"
            >
              Bekor qilish
            </button>

            <button
              type="submit"
              disabled={!topic.trim()}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-black font-black text-xs shadow-xl hover:bg-neutral-100 disabled:opacity-40 transition-all active:scale-95 cursor-pointer"
            >
              <span>GENERATE PRESENTATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

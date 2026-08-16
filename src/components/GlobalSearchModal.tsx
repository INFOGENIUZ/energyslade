import React, { useState, useMemo } from 'react';
import { Search, X, Layers, Plus, FileText, Sparkles, ArrowRight } from 'lucide-react';
import { Presentation } from '../types/presentation';
import { THEME_LIST } from '../lib/themes';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  presentations: Presentation[];
  onOpenPresentation: (p: Presentation) => void;
  onCreateNew: (initialTopic?: string) => void;
  onSelectTheme: (themeId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  presentations,
  onOpenPresentation,
  onCreateNew,
  onSelectTheme,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) {
      return {
        presentations: presentations.slice(0, 3),
        themes: THEME_LIST.slice(0, 4),
      };
    }

    const q = query.toLowerCase();
    return {
      presentations: presentations.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.theme.toLowerCase().includes(q)
      ),
      themes: THEME_LIST.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      ),
    };
  }, [query, presentations]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden text-[#E0E0E0]">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-white/5 flex items-center gap-3">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search decks, templates, styles or type topic to generate..."
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-white/30 focus:outline-none"
          />
          <kbd className="hidden sm:inline px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-white/40">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/40 hover:text-white transition-colors cursor-pointer sm:hidden"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 space-y-5 max-h-96 overflow-y-auto">
          {/* Quick Action: Generate from query */}
          {query.trim().length > 2 && (
            <button
              onClick={() => {
                onCreateNew(query.trim());
                onClose();
              }}
              className="w-full p-3 rounded-2xl bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-between text-left transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                    Generate New Deck: "{query}"
                  </div>
                  <div className="text-[10px] text-white/40 font-mono">
                    Instant AI Presentation with automatic structure
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
            </button>
          )}

          {/* Presentations Matches */}
          {results.presentations.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 px-2">
                Presentations ({results.presentations.length})
              </div>
              <div className="space-y-1">
                {results.presentations.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onOpenPresentation(p);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-white/[0.04] border border-transparent hover:border-white/5 flex items-center justify-between cursor-pointer transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="w-4 h-4 text-white/40 group-hover:text-indigo-400 transition-colors shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white group-hover:text-indigo-300 truncate">
                          {p.title}
                        </div>
                        <div className="text-[10px] text-white/40 font-mono truncate">
                          {p.slides.length} slides • Theme: {p.theme}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Themes Matches */}
          {results.themes.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/40 px-2">
                Design System Themes ({results.themes.length})
              </div>
              <div className="grid grid-cols-2 gap-2">
                {results.themes.map((theme) => (
                  <div
                    key={theme.id}
                    onClick={() => {
                      onSelectTheme(theme.id);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: theme.primaryColor }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {theme.name}
                        </div>
                        <div className="text-[9px] text-white/40 truncate font-mono">
                          {theme.tagline}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-white/5 bg-white/[0.01] flex items-center justify-between text-[11px] font-mono text-white/30 px-4">
          <span>Navigate with mouse or keyboard</span>
          <span>SlideAI Command Palette</span>
        </div>
      </div>
    </div>
  );
};

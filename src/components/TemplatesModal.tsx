import React, { useState, useMemo } from 'react';
import { X, Search, Sparkles, ArrowRight, Check, Eye, Layers } from 'lucide-react';
import { ThemeDesignSystem, ThemeId } from '../types/presentation';
import { THEME_LIST, THEME_REGISTRY } from '../lib/themes';
import { SlideRenderer } from './SlideRenderer';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (themeId: ThemeId) => void;
}

const CATEGORIES = [
  'All',
  'Minimal',
  'Business',
  'Academic',
  'Technology',
  'Creative',
  'Luxury',
  'Dark',
  'Nature',
  'Medical',
  'Finance',
  'Marketing',
  'Education',
  'Editorial',
  'Futuristic',
];

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  onSelectTheme,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePreviewTheme, setActivePreviewTheme] = useState<ThemeDesignSystem | null>(null);

  const filteredThemes = useMemo(() => {
    return THEME_LIST.filter((theme) => {
      const matchesSearch =
        theme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        theme.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        theme.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (selectedCategory === 'All') return matchesSearch;
      if (selectedCategory === 'Dark') return matchesSearch && theme.isDark;
      if (selectedCategory === 'Minimal')
        return (
          matchesSearch &&
          (theme.id.includes('minimal') || theme.id.includes('swiss') || theme.id.includes('mono'))
        );
      if (selectedCategory === 'Technology')
        return (
          matchesSearch &&
          (theme.id.includes('tech') || theme.id.includes('cyber') || theme.id.includes('data'))
        );
      if (selectedCategory === 'Business')
        return (
          matchesSearch &&
          (theme.id.includes('business') ||
            theme.id.includes('pitch') ||
            theme.id.includes('corporate'))
        );
      if (selectedCategory === 'Finance')
        return (
          matchesSearch && (theme.id.includes('fintech') || theme.id.includes('business'))
        );
      if (selectedCategory === 'Academic')
        return (
          matchesSearch && (theme.id.includes('academic') || theme.id.includes('paper'))
        );
      if (selectedCategory === 'Luxury')
        return matchesSearch && theme.id.includes('luxury');
      if (selectedCategory === 'Nature')
        return (
          matchesSearch && (theme.id.includes('forest') || theme.id.includes('ocean'))
        );
      if (selectedCategory === 'Medical')
        return matchesSearch && theme.id.includes('medical');
      if (selectedCategory === 'Editorial')
        return (
          matchesSearch && (theme.id.includes('editorial') || theme.id.includes('newspaper'))
        );
      if (selectedCategory === 'Futuristic')
        return (
          matchesSearch &&
          (theme.id.includes('space') ||
            theme.id.includes('cyber') ||
            theme.id.includes('future'))
        );

      return matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  // Sample slide for interactive theme preview
  const previewSampleSlide = {
    id: 'preview-sample',
    order: 1,
    layout: 'hero' as const,
    content: {
      title: activePreviewTheme
        ? `${activePreviewTheme.name} Style`
        : 'Intelligent Presentation Architecture',
      subtitle: activePreviewTheme
        ? activePreviewTheme.tagline
        : 'Engineered with strict mathematical contrast and typographic hierarchy',
      categoryBadge: 'AI DESIGN SYSTEM',
      body: activePreviewTheme?.description,
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-6 text-[#E0E0E0] flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono">
                Theme Architecture
              </div>
              <h2 className="text-xl font-bold text-white">
                Template & Style Library ({THEME_LIST.length} Styles)
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Categories Bar */}
        <div className="p-6 border-b border-white/5 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search design templates by name, vibe or typography..."
              className="w-full pl-11 pr-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-2xl text-xs sm:text-sm text-white placeholder-white/30 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-mono">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-black font-bold shadow-sm'
                    : 'bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.07] border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content: Theme Grid or Detail Preview */}
        <div className="flex-1 overflow-y-auto p-6">
          {activePreviewTheme ? (
            /* Theme Detailed Preview View */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setActivePreviewTheme(null)}
                  className="text-xs text-white/50 hover:text-white flex items-center gap-1.5 cursor-pointer font-mono"
                >
                  <span>← Back to all templates</span>
                </button>

                <button
                  onClick={() => {
                    onSelectTheme(activePreviewTheme.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-all cursor-pointer shadow-lg"
                >
                  <Check className="w-4 h-4" />
                  <span>Use This Theme</span>
                </button>
              </div>

              {/* Live Rendered 16:9 Canvas of Sample Slide */}
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <SlideRenderer slide={previewSampleSlide} theme={activePreviewTheme} />
              </div>

              {/* Theme Specs Card */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white/[0.02] border border-white/5 rounded-2xl p-4">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 block mb-1">
                    Typography Pairing
                  </span>
                  <p className="text-xs font-bold text-white">
                    {activePreviewTheme.headingFont} / {activePreviewTheme.bodyFont}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 block mb-1">
                    Color Palette
                  </span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ backgroundColor: activePreviewTheme.primaryColor }}
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ backgroundColor: activePreviewTheme.accentColor }}
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-white/20"
                      style={{ backgroundColor: activePreviewTheme.backgroundColor }}
                    />
                    <span className="text-xs font-mono text-white/60">
                      {activePreviewTheme.isDark ? 'Dark Surface' : 'Light Surface'}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 block mb-1">
                    Layout Radius & Mood
                  </span>
                  <p className="text-xs font-mono text-white/70">
                    Radius: {activePreviewTheme.cardRadius} • {activePreviewTheme.tagline}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Grid View */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredThemes.map((theme) => (
                <div
                  key={theme.id}
                  className="group bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-white/20 rounded-2xl p-4 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Header palette swatch */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-3.5 h-3.5 rounded-full"
                          style={{ backgroundColor: theme.primaryColor }}
                        />
                        <div
                          className="w-3.5 h-3.5 rounded-full"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                        <div
                          className="w-3.5 h-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: theme.backgroundColor }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-white/40">
                        {theme.isDark ? 'Dark' : 'Light'}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-white mb-1 group-hover:text-indigo-400 transition-colors">
                      {theme.name}
                    </h3>
                    <p className="text-xs text-white/50 line-clamp-2 leading-relaxed mb-4">
                      {theme.tagline} — {theme.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <button
                      onClick={() => setActivePreviewTheme(theme)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/80 hover:text-white text-xs font-medium border border-white/5 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                    <button
                      onClick={() => {
                        onSelectTheme(theme.id);
                        onClose();
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-all cursor-pointer shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Use Theme</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

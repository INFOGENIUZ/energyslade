import React, { useState } from 'react';
import {
  Plus,
  Search,
  Play,
  Edit3,
  Copy,
  Trash2,
  Download,
  Sparkles,
  Home,
  FileText,
  Layers,
  Users,
  Star,
  Settings,
  HelpCircle,
  Zap,
  ChevronRight,
  MoreVertical,
  Bell,
  Command,
  LayoutGrid,
} from 'lucide-react';
import { Presentation, ThemeId } from '../types/presentation';
import { THEME_LIST, getTheme } from '../lib/themes';
import { SlideRenderer } from './SlideRenderer';
import { exportToPPTX } from '../lib/exportUtils';

interface DashboardProps {
  presentations: Presentation[];
  onOpenPresentation: (presentation: Presentation) => void;
  onPresentPresentation: (presentation: Presentation) => void;
  onCreateNew: () => void;
  onDuplicatePresentation: (id: string) => void;
  onDeletePresentation: (id: string) => void;
  onOpenTemplates?: () => void;
  onOpenSettings?: () => void;
  onOpenPricing?: () => void;
  onOpenShortcuts?: () => void;
  onOpenSearch?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  presentations,
  onOpenPresentation,
  onPresentPresentation,
  onCreateNew,
  onDuplicatePresentation,
  onDeletePresentation,
  onOpenTemplates,
  onOpenSettings,
  onOpenPricing,
  onOpenShortcuts,
  onOpenSearch,
}) => {
  const [sidebarTab, setSidebarTab] = useState<'all' | 'favorites' | 'shared' | 'trash'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTheme, setFilterTheme] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [trashList, setTrashList] = useState<string[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMoveToTrash = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (trashList.includes(id)) {
      onDeletePresentation(id);
      setTrashList((prev) => prev.filter((item) => item !== id));
    } else {
      setTrashList((prev) => [...prev, id]);
    }
  };

  const filteredPresentations = presentations.filter((p) => {
    const isTrashed = trashList.includes(p.id);
    if (sidebarTab === 'trash') {
      return isTrashed;
    }
    if (isTrashed) return false;

    if (sidebarTab === 'favorites' && !favorites.includes(p.id)) {
      return false;
    }

    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTheme = filterTheme === 'all' || p.theme === filterTheme;
    return matchesSearch && matchesTheme;
  });

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-[#050505] text-[#E0E0E0] overflow-hidden">
      {/* 18. SIDEBAR (240-260px) */}
      <aside
        className={`${
          sidebarCollapsed ? 'w-18' : 'w-64'
        } bg-[#080808] border-r border-white/5 flex flex-col justify-between p-3.5 transition-all duration-300 shrink-0 select-none`}
      >
        <div className="space-y-6">
          {/* Create Button in Sidebar */}
          <button
            onClick={onCreateNew}
            className="w-full flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-white hover:bg-neutral-200 text-black font-bold text-xs shadow-lg shadow-white/5 transition-all cursor-pointer group active:scale-98"
          >
            <Plus className="w-4 h-4 text-black group-hover:rotate-90 transition-transform" />
            {!sidebarCollapsed && <span>New Presentation</span>}
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { id: 'all', label: 'My Presentations', icon: <FileText className="w-4 h-4" /> },
              { id: 'favorites', label: 'Favorites', icon: <Star className="w-4 h-4" /> },
              { id: 'shared', label: 'Shared with me', icon: <Users className="w-4 h-4" /> },
              { id: 'trash', label: 'Trash', icon: <Trash2 className="w-4 h-4" /> },
            ].map((item) => {
              const isActive = sidebarTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSidebarTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white/10 text-white font-bold'
                      : 'text-white/40 hover:text-white hover:bg-white/[0.04]'
                  }`}
                  title={item.label}
                >
                  <span className={isActive ? 'text-indigo-400' : ''}>{item.icon}</span>
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}

            {/* Templates shortcut */}
            <button
              onClick={onOpenTemplates}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-white/40 hover:text-white hover:bg-white/[0.04] transition-all cursor-pointer"
              title="Templates Library"
            >
              <Layers className="w-4 h-4 text-purple-400" />
              {!sidebarCollapsed && <span>Templates Library</span>}
            </button>
          </nav>
        </div>

        {/* Sidebar Footer: Usage, Upgrade, Settings, Shortcuts */}
        <div className="space-y-3 pt-4 border-t border-white/5">
          {!sidebarCollapsed && (
            <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-white/40">AI Generations</span>
                <span className="text-indigo-400 font-bold">12 / 50</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[24%]" />
              </div>
              <button
                onClick={onOpenPricing}
                className="w-full py-1.5 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 text-[10px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer border border-indigo-500/20"
              >
                <Zap className="w-3 h-3" />
                <span>Upgrade Plan</span>
              </button>
            </div>
          )}

          <div className="space-y-1">
            <button
              onClick={onOpenShortcuts}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-white/40 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
              title="Shortcuts"
            >
              <HelpCircle className="w-4 h-4" />
              {!sidebarCollapsed && <span>Shortcuts (⌘K)</span>}
            </button>

            <button
              onClick={onOpenSettings}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-white/40 hover:text-white hover:bg-white/[0.04] transition-colors cursor-pointer"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
              {!sidebarCollapsed && <span>Settings</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* 19. MAIN DASHBOARD WORKSPACE */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Dashboard Top Search & Context Bar */}
        <header className="h-16 border-b border-white/5 px-6 flex items-center justify-between gap-4 sticky top-0 bg-[#050505]/90 backdrop-blur-xl z-20">
          {/* Quick Search */}
          <div className="flex-1 max-w-lg relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search presentations (or press ⌘K)..."
              onClick={onOpenSearch}
              className="w-full pl-10 pr-12 py-2 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500 transition-all cursor-pointer"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-white/30 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
              ⌘K
            </kbd>
          </div>

          {/* Theme Quick Filter */}
          <div className="flex items-center gap-3">
            <select
              value={filterTheme}
              onChange={(e) => setFilterTheme(e.target.value)}
              className="bg-[#080808] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white/70 focus:outline-none focus:border-indigo-500 cursor-pointer hidden sm:block"
            >
              <option value="all">All Styles ({THEME_LIST.length})</option>
              {THEME_LIST.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <button
              onClick={onOpenTemplates}
              className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-mono text-white/80 border border-white/10 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden md:inline">Browse Themes</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 md:p-10 space-y-8 flex-1">
          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white capitalize flex items-center gap-3">
                <span>
                  {sidebarTab === 'all'
                    ? 'All Presentations'
                    : sidebarTab === 'favorites'
                    ? 'Favorite Presentations'
                    : sidebarTab === 'shared'
                    ? 'Shared Presentations'
                    : 'Trash'}
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/5 text-white/60 border border-white/10">
                  {filteredPresentations.length}
                </span>
              </h2>
              <p className="text-xs text-white/40 mt-1">
                AI presentation workspaces with 16:9 real-time visual fidelity
              </p>
            </div>
          </div>

          {/* 20 & 21. PRESENTATION CARDS GRID */}
          {filteredPresentations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPresentations.map((pres) => {
                const theme = pres.design || getTheme(pres.theme);
                const firstSlide = pres.slides[0];
                const isFav = favorites.includes(pres.id);

                return (
                  <div
                    key={pres.id}
                    className="group bg-[#080808] border border-white/10 hover:border-white/20 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* 16:9 REAL SLIDE PREVIEW CONTAINER */}
                    <div
                      onClick={() => onOpenPresentation(pres)}
                      className="relative w-full aspect-[16/9] bg-[#050505] overflow-hidden cursor-pointer border-b border-white/5"
                    >
                      {firstSlide ? (
                        <div className="w-full h-full pointer-events-none transform scale-100 origin-top-left">
                          <SlideRenderer slide={firstSlide} theme={theme} />
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/20 text-xs font-mono">
                          [Empty Deck]
                        </div>
                      )}

                      {/* Favorite Button */}
                      <button
                        onClick={(e) => toggleFavorite(pres.id, e)}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-black/60 backdrop-blur-md text-white/50 hover:text-amber-400 transition-colors z-10"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            isFav ? 'fill-amber-400 text-amber-400' : ''
                          }`}
                        />
                      </button>

                      {/* Hover Overlay with Action Buttons */}
                      <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5 backdrop-blur-xs">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenPresentation(pres);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-white text-black font-bold text-xs flex items-center gap-1.5 shadow-lg transition-transform hover:scale-105 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Open Studio</span>
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onPresentPresentation(pres);
                          }}
                          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                          title="Fullscreen Presenter"
                        >
                          <Play className="w-4 h-4" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            exportToPPTX(pres);
                          }}
                          className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                          title="Download PPTX"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Card Meta */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border uppercase"
                            style={{
                              backgroundColor: `${theme.primaryColor}15`,
                              color: theme.primaryColor,
                              borderColor: `${theme.primaryColor}30`,
                            }}
                          >
                            {theme.name}
                          </span>

                          <span className="text-[11px] font-mono text-white/40">
                            {pres.slides.length} slides
                          </span>
                        </div>

                        <h3
                          onClick={() => onOpenPresentation(pres)}
                          className="font-bold text-sm text-white group-hover:text-indigo-400 cursor-pointer line-clamp-1 transition-colors"
                        >
                          {pres.title}
                        </h3>

                        <p className="text-xs text-white/40 line-clamp-1 mt-1">
                          {pres.topic}
                        </p>
                      </div>

                      {/* Card Bottom Meta */}
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5 text-[11px] font-mono text-white/30">
                        <span>
                          {new Date(pres.updatedAt || pres.createdAt).toLocaleDateString()}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDuplicatePresentation(pres.id);
                            }}
                            className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors cursor-pointer"
                            title="Duplicate deck"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={(e) => handleMoveToTrash(pres.id, e)}
                            className="p-1.5 hover:bg-rose-950/40 rounded-lg text-white/40 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Move to trash"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* 52. EMPTY STATE DESIGN */
            <div className="bg-[#080808] border border-white/10 rounded-3xl p-12 text-center max-w-md mx-auto my-12">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-500/20">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                No presentations yet.
              </h3>
              <p className="text-xs text-white/40 mb-6 leading-relaxed">
                Start with an idea and let AI build your first deck with full design fidelity.
              </p>
              <button
                onClick={onCreateNew}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold shadow-xl hover:bg-neutral-200 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Presentation</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

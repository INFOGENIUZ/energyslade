import React from 'react';
import { Plus, LayoutGrid, Shield, Sparkles, Layers, Wand2, DollarSign } from 'lucide-react';

interface NavbarProps {
  currentView: 'landing' | 'dashboard' | 'admin' | 'editor';
  onNavigate: (view: 'landing' | 'dashboard' | 'admin') => void;
  onCreateNew: () => void;
  onScrollToSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onCreateNew,
  onScrollToSection,
}) => {
  const handleNavClick = (sectionId: string) => {
    if (currentView !== 'landing') {
      onNavigate('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="h-16 border-b border-white/5 bg-[#080808]/90 backdrop-blur-xl sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between text-[#E0E0E0]">
      {/* Brand */}
      <div
        onClick={() => onNavigate('landing')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
          <div className="w-3.5 h-3.5 bg-white rounded-xs transform rotate-45" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-black text-lg tracking-tighter text-white">
            PRZNT<span className="text-indigo-400 font-normal">.AI</span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase hidden md:inline">
            SlideGenius
          </span>
        </div>
      </div>

      {/* Middle SaaS Section Links (visible on Landing) */}
      <div className="hidden lg:flex items-center gap-1">
        <button
          onClick={() => handleNavClick('features-section')}
          className="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
        >
          Features
        </button>
        <button
          onClick={() => handleNavClick('templates-section')}
          className="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
        >
          Templates
        </button>
        <button
          onClick={() => handleNavClick('workflow-section')}
          className="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
        >
          Workflow
        </button>
        <button
          onClick={() => handleNavClick('pricing-section')}
          className="px-3 py-1.5 rounded-lg text-xs text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
        >
          Pricing
        </button>
      </div>

      {/* Right Action Links */}
      <nav className="flex items-center gap-1.5 sm:gap-2.5">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            currentView === 'dashboard'
              ? 'bg-white/10 text-white border border-white/10 shadow-sm'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Workspace</span>
        </button>

        <button
          onClick={() => onNavigate('admin')}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            currentView === 'admin'
              ? 'bg-white/10 text-white border border-white/10 shadow-sm'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Telemetry</span>
        </button>

        <div className="h-4 w-px bg-white/10 mx-1" />

        <button
          onClick={onCreateNew}
          className="flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Deck</span>
        </button>
      </nav>
    </header>
  );
};

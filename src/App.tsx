import React, { useState, useEffect } from 'react';
import { Presentation, ThemeId } from './types/presentation';
import { getTheme } from './lib/themes';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { SlideEditor } from './components/SlideEditor';
import { PresentationViewer } from './components/PresentationViewer';
import { CreatePresentationModal } from './components/CreatePresentationModal';
import { GeneratingProgress } from './components/GeneratingProgress';
import { AdminPanel } from './components/AdminPanel';
import { TemplatesModal } from './components/TemplatesModal';
import { PricingModal } from './components/PricingModal';
import { SettingsModal } from './components/SettingsModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'editor' | 'presenter' | 'admin'>('landing');
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [activePresentation, setActivePresentation] = useState<Presentation | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationParams, setGenerationParams] = useState<{
    topic: string;
    slideCount: number;
    theme: ThemeId;
  } | null>(null);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [modalInitialTopic, setModalInitialTopic] = useState<string>('');
  const [isTemplatesModalOpen, setIsTemplatesModalOpen] = useState<boolean>(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  // Fetch saved presentations on mount
  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.projects && data.projects.length > 0) {
          setPresentations(data.projects);
        }
      })
      .catch((err) => {
        console.error('Failed to load initial presentations:', err);
      });
  }, []);

  // Global Keyboard Shortcuts (Cmd+K, etc.)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      } else if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setIsShortcutsModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Save / Update presentation in backend
  const handleSavePresentation = async (updated: Presentation) => {
    try {
      setActivePresentation(updated);
      setPresentations((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );

      await fetch(`/api/projects/${updated.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error('Error saving presentation:', err);
    }
  };

  // Start Generation Flow
  const handleStartGeneration = async (topic: string, slideCount: number, theme: ThemeId) => {
    setIsCreateModalOpen(false);
    setGenerationParams({ topic, slideCount, theme });
    setIsGenerating(true);

    try {
      const response = await fetch('/api/ai/generate-presentation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          slideCount,
          theme,
        }),
      });

      const data = await response.json();
      if (data.success && data.presentation) {
        const newPres: Presentation = data.presentation;
        setPresentations((prev) => [newPres, ...prev]);
        setActivePresentation(newPres);
        setCurrentView('editor');
      } else {
        throw new Error(data.error || 'Generation returned invalid presentation payload');
      }
    } catch (err) {
      console.error('Failed to generate presentation:', err);
      // Fallback: create smart structured presentation locally if network drops
      const fallbackDesign = getTheme(theme);
      const localPres: Presentation = {
        id: `pres-${Date.now()}`,
        title: topic,
        topic,
        language: 'Uzbek',
        aspectRatio: '16:9',
        slideCount,
        theme,
        design: fallbackDesign,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        slides: [
          {
            id: 's1',
            order: 1,
            layout: 'hero',
            content: {
              title: topic,
              subtitle: 'Professional tahlil va amaliy tavsiyalar',
              categoryBadge: 'KIRISH',
              body: 'Ushbu taqdimotda asosiy tamoyillar, tahlillar va kelajak istiqbollari ko‘rib chiqiladi.',
            },
          },
          {
            id: 's2',
            order: 2,
            layout: 'three-cards',
            content: {
              title: 'Asosiy Yo‘nalishlar va Ustunlar',
              subtitle: 'Strategik rejalashtirish omillari',
              categoryBadge: 'TAHLIL',
              cards: [
                { id: '1', title: '1-Ustun', description: 'Bozor va ehtiyojlar tahlili.', icon: 'Brain' },
                { id: '2', title: '2-Ustun', description: 'Texnologik samaradorlik va tezlik.', icon: 'Zap' },
                { id: '3', title: '3-Ustun', description: 'Xavfsizlik va barqarorlik.', icon: 'Shield' },
              ],
            },
          },
        ],
      };
      setPresentations((prev) => [localPres, ...prev]);
      setActivePresentation(localPres);
      setCurrentView('editor');
    } finally {
      setIsGenerating(false);
      setGenerationParams(null);
    }
  };

  // Duplicate presentation
  const handleDuplicatePresentation = async (id: string) => {
    try {
      const res = await fetch(`/api/projects/${id}/duplicate`, { method: 'POST' });
      const data = await res.json();
      if (data.project) {
        setPresentations((prev) => [data.project, ...prev]);
      }
    } catch (err) {
      console.error('Failed to duplicate:', err);
    }
  };

  // Delete presentation
  const handleDeletePresentation = async (id: string) => {
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      setPresentations((prev) => prev.filter((p) => p.id !== id));
      if (activePresentation?.id === id) {
        setActivePresentation(null);
        setCurrentView('dashboard');
      }
    } catch (err) {
      console.error('Failed to delete:', err);
    }
  };

  // Modal open helper
  const openCreateModal = (initialTopic = '') => {
    setModalInitialTopic(initialTopic);
    setIsCreateModalOpen(true);
  };

  // When in generation pipeline
  if (isGenerating && generationParams) {
    return (
      <GeneratingProgress
        topic={generationParams.topic}
        slideCount={generationParams.slideCount}
        theme={getTheme(generationParams.theme)}
      />
    );
  }

  // When in fullscreen presenter mode
  if (currentView === 'presenter' && activePresentation) {
    return (
      <PresentationViewer
        presentation={activePresentation}
        onClose={() => setCurrentView('editor')}
      />
    );
  }

  // When in slide editor
  if (currentView === 'editor' && activePresentation) {
    return (
      <SlideEditor
        initialPresentation={activePresentation}
        onBack={() => setCurrentView('dashboard')}
        onPresent={() => setCurrentView('presenter')}
        onSave={handleSavePresentation}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] flex flex-col font-sans">
      {/* Top Universal Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onCreateNew={() => openCreateModal()}
      />

      {/* Main Routed View */}
      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            onStartCreate={handleStartGeneration}
            onOpenDashboard={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'dashboard' && (
          <Dashboard
            presentations={presentations}
            onOpenPresentation={(p) => {
              setActivePresentation(p);
              setCurrentView('editor');
            }}
            onPresentPresentation={(p) => {
              setActivePresentation(p);
              setCurrentView('presenter');
            }}
            onCreateNew={() => openCreateModal()}
            onDuplicatePresentation={handleDuplicatePresentation}
            onDeletePresentation={handleDeletePresentation}
            onOpenTemplates={() => setIsTemplatesModalOpen(true)}
            onOpenSettings={() => setIsSettingsModalOpen(true)}
            onOpenPricing={() => setIsPricingModalOpen(true)}
            onOpenShortcuts={() => setIsShortcutsModalOpen(true)}
            onOpenSearch={() => setIsSearchModalOpen(true)}
          />
        )}

        {currentView === 'admin' && (
          <AdminPanel onBack={() => setCurrentView('dashboard')} />
        )}
      </main>

      {/* 3-Input Creation Wizard Modal */}
      <CreatePresentationModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onGenerate={handleStartGeneration}
        initialTopic={modalInitialTopic}
      />

      {/* Templates Library Modal */}
      <TemplatesModal
        isOpen={isTemplatesModalOpen}
        onClose={() => setIsTemplatesModalOpen(false)}
        onSelectTheme={(themeId) => {
          setIsTemplatesModalOpen(false);
          openCreateModal();
        }}
      />

      {/* Commercial Plans & Pricing Modal */}
      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
      />

      {/* Workspace Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={isShortcutsModalOpen}
        onClose={() => setIsShortcutsModalOpen(false)}
      />

      {/* Global Command Palette Search Modal (Cmd+K) */}
      <GlobalSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        presentations={presentations}
        onOpenPresentation={(p) => {
          setActivePresentation(p);
          setCurrentView('editor');
        }}
        onCreateNew={(topic) => openCreateModal(topic)}
        onSelectTheme={(themeId) => {
          setIsTemplatesModalOpen(true);
        }}
      />
    </div>
  );
}

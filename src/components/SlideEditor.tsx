import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Undo,
  Redo,
  Sparkles,
  Play,
  Download,
  Plus,
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Layout,
  Palette,
  FileText,
  Save,
  Check,
  Send,
  Loader2,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Image as ImageIcon,
  Upload,
  Link,
  RefreshCw,
  Share2,
} from 'lucide-react';
import { Presentation, Slide, SlideLayout, ThemeId } from '../types/presentation';
import { THEME_LIST, getTheme } from '../lib/themes';
import { SlideRenderer } from './SlideRenderer';
import { exportToPPTX, exportToPDF, exportSlideToPNG, exportToJSON } from '../lib/exportUtils';
import { ShareModal } from './ShareModal';
import { ExportModal } from './ExportModal';

interface SlideEditorProps {
  initialPresentation: Presentation;
  onBack: () => void;
  onPresent: () => void;
  onSave?: (presentation: Presentation) => void;
}

export const SlideEditor: React.FC<SlideEditorProps> = ({
  initialPresentation,
  onBack,
  onPresent,
  onSave,
}) => {
  const [presentation, setPresentation] = useState<Presentation>(initialPresentation);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [history, setHistory] = useState<Presentation[]>([initialPresentation]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [isAiProcessing, setIsAiProcessing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'properties' | 'theme' | 'notes'>('properties');
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [exportingType, setExportingType] = useState<string | null>(null);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showExportModal, setShowExportModal] = useState<boolean>(false);

  const activeSlide = presentation.slides[activeSlideIndex] || presentation.slides[0];

  // Record history state for Undo / Redo
  const updatePresentationWithHistory = (newPresentation: Presentation) => {
    setSaveStatus('saving');
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newPresentation);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setPresentation(newPresentation);

    // Save callback
    if (onSave) {
      onSave(newPresentation);
    }

    setTimeout(() => {
      setSaveStatus('saved');
    }, 500);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setPresentation(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setPresentation(history[historyIndex + 1]);
    }
  };

  // Keyboard shortcut listener for Ctrl+Z / Ctrl+Shift+Z
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, history]);

  // Update active slide content
  const handleUpdateSlideContent = (updatedContent: Partial<Slide['content']>) => {
    const updatedSlides = [...presentation.slides];
    updatedSlides[activeSlideIndex] = {
      ...updatedSlides[activeSlideIndex],
      content: {
        ...updatedSlides[activeSlideIndex].content,
        ...updatedContent,
      },
    };

    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
    });
  };

  // Change layout of active slide
  const handleChangeLayout = (layout: SlideLayout) => {
    const updatedSlides = [...presentation.slides];
    const current = updatedSlides[activeSlideIndex];
    let newContent = { ...current.content };

    // Default structure fill if missing for new layout
    if ((layout === 'three-cards' || layout === 'four-cards') && (!newContent.cards || newContent.cards.length === 0)) {
      newContent.cards = [
        { id: '1', title: 'Tizim Ustuni 1', description: 'Asosiy strategik yo‘nalish va tahlil.', icon: 'Brain' },
        { id: '2', title: 'Tizim Ustuni 2', description: 'Avtomatlashtirilgan jarayonlar.', icon: 'Zap' },
        { id: '3', title: 'Tizim Ustuni 3', description: 'Xavfsizlik va barqarorlik.', icon: 'Shield' },
      ];
    } else if (layout === 'chart' && (!newContent.chartData || newContent.chartData.length === 0)) {
      newContent.chartType = 'bar';
      newContent.chartData = [
        { label: 'Q1', value: 65 },
        { label: 'Q2', value: 78 },
        { label: 'Q3', value: 92 },
        { label: 'Q4', value: 98 },
      ];
    } else if (layout === 'statistics' && !newContent.statistic) {
      newContent.statistic = {
        value: '+88.5%',
        label: 'O‘sish Ko‘rsatkichi',
        context: 'O‘tgan davrga nisbatan unumdorlik ortishi',
        growth: '+22.4%',
      };
    } else if (layout === 'architecture' && (!newContent.architectureLayers || newContent.architectureLayers.length === 0)) {
      newContent.architectureLayers = [
        {
          layer: 'Ingress & Edge Routing',
          components: ['API Gateway', 'Load Balancer', 'WAF Shield', 'mTLS Proxy'],
          protocol: 'HTTP/3 // gRPC',
          description: 'Low-latency global routing and perimeter defense',
        },
        {
          layer: 'Neural Processing Cluster',
          components: ['AI Inference Core', 'Context Memory', 'Orchestration Engine'],
          protocol: 'CUDA // TensorRT',
          description: 'Distributed real-time model computation',
        },
        {
          layer: 'Distributed Data Storage',
          components: ['Vector DB', 'Append-Only Log', 'State Cache'],
          protocol: 'Zero-Trust Protocol',
          description: 'High-throughput persistent data storage',
        },
      ];
    } else if (layout === 'code' && !newContent.codeSnippet) {
      newContent.codeSnippet = {
        filename: 'neural_pipeline.ts',
        language: 'TypeScript',
        code: `// Neural execution pipeline configuration\nexport const cluster = new AIComputeCluster({\n  nodes: 128,\n  precision: "fp16",\n  zeroTrust: true,\n});\n\nawait cluster.startTelemetry();`,
        terminalOutput: '✓ Cluster initialized • 128 nodes online [LATENCY: 4.2ms]',
      };
    }

    updatedSlides[activeSlideIndex] = {
      ...current,
      layout,
      content: newContent,
    };

    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
    });
  };

  // Change theme
  const handleChangeTheme = (themeId: ThemeId) => {
    const newDesign = getTheme(themeId);
    updatePresentationWithHistory({
      ...presentation,
      theme: themeId,
      design: newDesign,
    });
  };

  // Slide actions: Add, Duplicate, Delete, Move
  const handleAddSlide = () => {
    const newSlide: Slide = {
      id: `slide-${Date.now()}`,
      order: presentation.slides.length + 1,
      layout: 'three-cards',
      content: {
        title: 'Yangi Slayd Sarlavhasi',
        subtitle: 'Qisqacha izoh yoki kichik sarlavha',
        categoryBadge: `BO‘LIM 0${presentation.slides.length + 1}`,
        cards: [
          { id: '1', title: '1-Asosiy Nuqta', description: 'Tushuntirish va misollar.', icon: 'Layers' },
          { id: '2', title: '2-Asosiy Nuqta', description: 'Tushuntirish va misollar.', icon: 'Zap' },
          { id: '3', title: '3-Asosiy Nuqta', description: 'Tushuntirish va misollar.', icon: 'CheckCircle' },
        ],
        speakerNotes: 'Ushbu yangi slayd bo‘yicha izoh.',
      },
    };

    const updatedSlides = [...presentation.slides, newSlide];
    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
      slideCount: updatedSlides.length,
    });
    setActiveSlideIndex(updatedSlides.length - 1);
  };

  const handleDuplicateSlide = (index: number) => {
    const sourceSlide = presentation.slides[index];
    const clonedSlide: Slide = {
      ...sourceSlide,
      id: `slide-${Date.now()}`,
      order: index + 2,
      content: JSON.parse(JSON.stringify(sourceSlide.content)),
    };

    const updatedSlides = [...presentation.slides];
    updatedSlides.splice(index + 1, 0, clonedSlide);
    // Re-index order
    updatedSlides.forEach((s, idx) => (s.order = idx + 1));

    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
      slideCount: updatedSlides.length,
    });
    setActiveSlideIndex(index + 1);
  };

  const handleDeleteSlide = (index: number) => {
    if (presentation.slides.length <= 1) return;
    const updatedSlides = presentation.slides.filter((_, idx) => idx !== index);
    updatedSlides.forEach((s, idx) => (s.order = idx + 1));

    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
      slideCount: updatedSlides.length,
    });
    setActiveSlideIndex(Math.max(0, index - 1));
  };

  const handleMoveSlide = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= presentation.slides.length) return;
    const updatedSlides = [...presentation.slides];
    const [moved] = updatedSlides.splice(fromIndex, 1);
    updatedSlides.splice(toIndex, 0, moved);
    updatedSlides.forEach((s, idx) => (s.order = idx + 1));

    updatePresentationWithHistory({
      ...presentation,
      slides: updatedSlides,
    });
    setActiveSlideIndex(toIndex);
  };

  // AI Assistant trigger for active slide
  const handleExecuteAiEdit = async (customInstruction?: string) => {
    const instruction = customInstruction || aiPrompt;
    if (!instruction.trim()) return;

    setIsAiProcessing(true);
    try {
      const response = await fetch('/api/ai/edit-slide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slide: activeSlide,
          instruction,
          theme: presentation.theme,
          topic: presentation.topic,
        }),
      });

      const data = await response.json();
      if (data.success && data.slide) {
        const updatedSlides = [...presentation.slides];
        updatedSlides[activeSlideIndex] = data.slide;
        updatePresentationWithHistory({
          ...presentation,
          slides: updatedSlides,
        });
        setAiPrompt('');
      }
    } catch (err) {
      console.error('Failed to edit slide with AI:', err);
    } finally {
      setIsAiProcessing(false);
    }
  };

  // Export handlers
  const handleExportPPTX = async () => {
    setExportingType('pptx');
    try {
      await exportToPPTX(presentation);
    } catch (err) {
      console.error('PPTX export error:', err);
    } finally {
      setExportingType(null);
    }
  };

  const handleExportPDF = async () => {
    setExportingType('pdf');
    try {
      await exportToPDF(`slide-canvas-${activeSlide.id}`, presentation.title);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setExportingType(null);
    }
  };

  const handleExportPNG = async () => {
    setExportingType('png');
    try {
      await exportSlideToPNG(
        `slide-canvas-${activeSlide.id}`,
        `${presentation.title}_Slide_${activeSlideIndex + 1}`
      );
    } catch (err) {
      console.error('PNG export error:', err);
    } finally {
      setExportingType(null);
    }
  };

  const LAYOUT_OPTIONS: { id: SlideLayout; label: string }[] = [
    { id: 'hero', label: 'Hero / Sarlavha' },
    { id: 'three-cards', label: '3 Ta Karta (Pillars)' },
    { id: 'four-cards', label: '4 Ta Karta (Grid)' },
    { id: 'image-text', label: 'Rasm + Matn' },
    { id: 'text-image', label: 'Matn + Rasm' },
    { id: 'statistics', label: 'Statistika & Raqam' },
    { id: 'architecture', label: 'Tizim Arxitekturasi (Architecture)' },
    { id: 'code', label: 'Kod & Terminal (Code)' },
    { id: 'timeline', label: 'Vaqt Xaritasi (Timeline)' },
    { id: 'comparison', label: 'Taqqoslash Jadvali' },
    { id: 'chart', label: 'Ma’lumotlar Grafigi' },
    { id: 'diagram', label: 'Ketma-ketlik Diagrammasi' },
    { id: 'checklist', label: 'Qoidalar / Checklist' },
    { id: 'quote', label: 'Iqtibos / Ekspert Fikri' },
    { id: 'conclusion', label: 'Yakuniy Xulosa' },
  ];

  return (
    <div className="h-screen w-screen flex flex-col bg-[#050505] text-[#E0E0E0] overflow-hidden select-none">
      {/* 1. TOP HEADER / TOOLBAR */}
      <header className="h-16 border-b border-white/5 bg-[#080808] px-5 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Bosh sahifaga qaytish"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="h-5 w-px bg-white/10" />

          <div>
            <input
              type="text"
              value={presentation.title}
              onChange={(e) =>
                updatePresentationWithHistory({
                  ...presentation,
                  title: e.target.value,
                })
              }
              className="font-light text-base bg-transparent border-b border-transparent hover:border-white/20 focus:border-indigo-500 focus:outline-none px-1 text-white max-w-xs md:max-w-md truncate"
            />
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/40 ml-2 font-mono">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                saveStatus === 'saved' ? 'bg-emerald-500' : 'bg-amber-500 animate-ping'
              }`}
            />
            <span>{saveStatus === 'saved' ? 'Saved' : 'Saving...'}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Undo / Redo */}
          <div className="flex items-center bg-white/[0.03] rounded-xl p-1 border border-white/10">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-20 disabled:hover:bg-transparent text-white/70 transition-colors"
              title="Undo (Ctrl+Z)"
            >
              <Undo className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-20 disabled:hover:bg-transparent text-white/70 transition-colors"
              title="Redo (Ctrl+Shift+Z)"
            >
              <Redo className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Theme Switcher Quick Menu */}
          <select
            value={presentation.theme}
            onChange={(e) => handleChangeTheme(e.target.value as ThemeId)}
            className="text-xs bg-[#080808] border border-white/10 rounded-xl px-3 py-2 text-white/80 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            {THEME_LIST.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* AI Assistant Toggle */}
          <button
            onClick={() => setIsAiDrawerOpen(!isAiDrawerOpen)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              isAiDrawerOpen
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                : 'bg-white/[0.04] text-indigo-400 border-white/10 hover:bg-white/[0.08]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Copilot</span>
          </button>

          {/* Presentation Mode */}
          <button
            onClick={onPresent}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Present</span>
          </button>

          {/* Share Action */}
          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Share</span>
          </button>

          {/* Export Actions */}
          <button
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-black shadow-lg hover:bg-neutral-100 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </header>

      {/* 2. MAIN 3-COLUMN WORKSPACE */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* LEFT COLUMN: Slide Thumbnails */}
        <aside className="w-68 bg-[#080808] border-r border-white/5 flex flex-col shrink-0 overflow-hidden">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] font-mono">
              Slides ({presentation.slides.length})
            </span>
            <button
              onClick={handleAddSlide}
              className="flex items-center gap-1 text-xs font-bold text-white bg-white/[0.04] hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {presentation.slides.map((s, idx) => {
              const isActive = idx === activeSlideIndex;

              return (
                <div
                  key={s.id}
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`group relative rounded-2xl p-2 border transition-all cursor-pointer ${
                    isActive
                      ? 'border-indigo-500 bg-white/[0.05] shadow-lg ring-1 ring-indigo-500'
                      : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5 text-[10px] text-white/40 font-mono">
                    <span className="font-bold">#{idx + 1}</span>
                    <span className="truncate max-w-[130px] text-white/80 font-sans">
                      {s.content.title || `Slide ${idx + 1}`}
                    </span>
                  </div>

                  {/* Thumbnail Scaled Container */}
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/5 pointer-events-none transform scale-100 origin-top-left bg-[#050505]">
                    <SlideRenderer
                      slide={s}
                      theme={presentation.design}
                      slideNumber={idx + 1}
                      totalSlides={presentation.slides.length}
                    />
                  </div>

                  {/* Slide Action Bar on Hover */}
                  <div className="absolute top-3 right-3 hidden group-hover:flex items-center gap-1 bg-[#080808]/95 backdrop-blur rounded-xl p-1 border border-white/10 shadow-xl">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMoveSlide(idx, idx - 1);
                      }}
                      disabled={idx === 0}
                      className="p-1 hover:bg-white/10 rounded-lg text-white/70 disabled:opacity-20 cursor-pointer"
                      title="Move up"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMoveSlide(idx, idx + 1);
                      }}
                      disabled={idx === presentation.slides.length - 1}
                      className="p-1 hover:bg-white/10 rounded-lg text-white/70 disabled:opacity-20 cursor-pointer"
                      title="Move down"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDuplicateSlide(idx);
                      }}
                      className="p-1 hover:bg-white/10 rounded-lg text-white/70 cursor-pointer"
                      title="Duplicate"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSlide(idx);
                      }}
                      disabled={presentation.slides.length <= 1}
                      className="p-1 hover:bg-rose-950/40 rounded-lg text-white/70 hover:text-rose-400 disabled:opacity-20 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* CENTER COLUMN: Central 16:9 Slide Canvas */}
        <main className="flex-1 bg-[#050505] flex flex-col items-center justify-center p-6 sm:p-10 overflow-auto relative">
          <div className="w-full max-w-5xl aspect-[16/9] shadow-2xl rounded-3xl overflow-hidden border border-white/10">
            <SlideRenderer
              slide={activeSlide}
              theme={presentation.design}
              slideNumber={activeSlideIndex + 1}
              totalSlides={presentation.slides.length}
              isEditable={true}
              onUpdateContent={handleUpdateSlideContent}
            />
          </div>

          {/* Canvas Bottom Navigation Pill */}
          <div className="absolute bottom-6 flex items-center gap-4 bg-[#080808]/90 backdrop-blur-md border border-white/10 rounded-full px-5 py-2 shadow-xl text-xs font-mono">
            <button
              onClick={() => setActiveSlideIndex(Math.max(0, activeSlideIndex - 1))}
              disabled={activeSlideIndex === 0}
              className="px-2.5 py-1 hover:bg-white/10 rounded-full disabled:opacity-20 text-white/70 hover:text-white cursor-pointer"
            >
              Prev
            </button>

            <span className="text-white/40">
              Slide <strong className="text-white font-mono">{activeSlideIndex + 1}</strong> of {presentation.slides.length}
            </span>

            <button
              onClick={() =>
                setActiveSlideIndex(
                  Math.min(presentation.slides.length - 1, activeSlideIndex + 1)
                )
              }
              disabled={activeSlideIndex === presentation.slides.length - 1}
              className="px-2.5 py-1 hover:bg-white/10 rounded-full disabled:opacity-20 text-white/70 hover:text-white cursor-pointer"
            >
              Next
            </button>
          </div>
        </main>

        {/* RIGHT COLUMN: Property Inspector */}
        <aside className="w-80 bg-[#080808] border-l border-white/5 flex flex-col shrink-0 overflow-y-auto">
          {/* Tabs */}
          <div className="flex border-b border-white/5">
            <button
              onClick={() => setActiveTab('properties')}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider text-center border-b-2 transition-colors cursor-pointer ${
                activeTab === 'properties'
                  ? 'border-indigo-500 text-white'
                  : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              Layout & Content
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider text-center border-b-2 transition-colors cursor-pointer ${
                activeTab === 'notes'
                  ? 'border-indigo-500 text-white'
                  : 'border-transparent text-white/40 hover:text-white'
              }`}
            >
              Speaker Notes
            </button>
          </div>

          <div className="p-5 space-y-6 flex-1">
            {activeTab === 'properties' && (
              <>
                {/* Layout Selector */}
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 block mb-2 font-mono">
                    Slide Layout
                  </label>
                  <select
                    value={activeSlide.layout}
                    onChange={(e) => handleChangeLayout(e.target.value as SlideLayout)}
                    className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white/90 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {LAYOUT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-[#080808] text-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Section / Category Badge */}
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 block mb-2 font-mono">
                    Category Tag
                  </label>
                  <input
                    type="text"
                    value={activeSlide.content.categoryBadge || ''}
                    onChange={(e) => handleUpdateSlideContent({ categoryBadge: e.target.value })}
                    placeholder="e.g. OVERVIEW, ANALYSIS"
                    className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Subtitle Input */}
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 block mb-2 font-mono">
                    Subtitle / Framing
                  </label>
                  <textarea
                    rows={2}
                    value={activeSlide.content.subtitle || ''}
                    onChange={(e) => handleUpdateSlideContent({ subtitle: e.target.value })}
                    placeholder="Add descriptive subtitle"
                    className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Bullet Points Editor if applicable */}
                {activeSlide.content.bulletPoints && (
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 block mb-2 font-mono">
                      Bullet Points ({activeSlide.content.bulletPoints.length})
                    </label>
                    <div className="space-y-2">
                      {activeSlide.content.bulletPoints.map((bp, bIdx) => (
                        <div key={bIdx} className="flex gap-2">
                          <input
                            type="text"
                            value={bp}
                            onChange={(e) => {
                              const updated = [...(activeSlide.content.bulletPoints || [])];
                              updated[bIdx] = e.target.value;
                              handleUpdateSlideContent({ bulletPoints: updated });
                            }}
                            className="flex-1 text-xs bg-white/[0.03] border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-indigo-500"
                          />
                          <button
                            onClick={() => {
                              const updated = activeSlide.content.bulletPoints?.filter(
                                (_, idx) => idx !== bIdx
                              );
                              handleUpdateSlideContent({ bulletPoints: updated });
                            }}
                            className="p-2.5 text-white/40 hover:text-rose-400 hover:bg-white/5 rounded-xl cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => {
                          const updated = [
                            ...(activeSlide.content.bulletPoints || []),
                            'Yangi muhim nuqta',
                          ];
                          handleUpdateSlideContent({ bulletPoints: updated });
                        }}
                        className="w-full py-2 border border-dashed border-white/10 rounded-xl text-xs font-bold text-indigo-400 hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        + Add Bullet
                      </button>
                    </div>
                  </div>
                )}

                {/* IMAGE MANAGEMENT SECTION */}
                <div className="pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Slide Image / Rasm</span>
                    </label>
                    {activeSlide.layout !== 'image-text' && activeSlide.layout !== 'text-image' && (
                      <button
                        onClick={() => handleChangeLayout('image-text')}
                        className="text-[10px] text-indigo-400 hover:underline font-mono"
                      >
                        + Show Image Layout
                      </button>
                    )}
                  </div>

                  <div className="space-y-3 bg-white/[0.02] border border-white/10 rounded-2xl p-3.5">
                    {/* Current Image Preview if present */}
                    {activeSlide.content.imageUrl ? (
                      <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video group">
                        <img
                          src={activeSlide.content.imageUrl}
                          alt="Slide visual"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleUpdateSlideContent({ imageUrl: undefined })}
                            className="px-2.5 py-1.5 bg-rose-600/90 text-white rounded-lg text-[10px] font-bold hover:bg-rose-500 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>O‘chirish</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-3 border border-dashed border-white/10 rounded-xl">
                        <p className="text-[11px] text-white/40">Rasm yuklanmagan</p>
                      </div>
                    )}

                    {/* File Upload Button */}
                    <div>
                      <label className="block w-full">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                const base64 = event.target?.result as string;
                                handleUpdateSlideContent({ imageUrl: base64 });
                                if (
                                  activeSlide.layout !== 'image-text' &&
                                  activeSlide.layout !== 'text-image'
                                ) {
                                  handleChangeLayout('image-text');
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                        <div className="flex items-center justify-center gap-2 py-2 px-3 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-xl text-xs font-bold text-white transition-all cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Qurilmadan rasm yuklash (Upload)</span>
                        </div>
                      </label>
                    </div>

                    {/* Image URL Input */}
                    <div>
                      <div className="relative">
                        <Link className="w-3 h-3 text-white/30 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={activeSlide.content.imageUrl || ''}
                          onChange={(e) => {
                            handleUpdateSlideContent({ imageUrl: e.target.value });
                            if (
                              e.target.value &&
                              activeSlide.layout !== 'image-text' &&
                              activeSlide.layout !== 'text-image'
                            ) {
                              handleChangeLayout('image-text');
                            }
                          }}
                          placeholder="Yoki rasm URL havolasini kiriting (https://...)"
                          className="w-full text-xs pl-8 pr-2.5 py-2 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    {/* Curated Presets */}
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-white/30 block mb-1.5 font-mono">
                        Tayyor sifatli rasmlar (Presets):
                      </span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          {
                            name: 'Tech',
                            url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
                          },
                          {
                            name: 'AI/Data',
                            url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
                          },
                          {
                            name: 'Business',
                            url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
                          },
                          {
                            name: 'Creative',
                            url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
                          },
                        ].map((preset, pIdx) => (
                          <button
                            key={pIdx}
                            onClick={() => {
                              handleUpdateSlideContent({ imageUrl: preset.url });
                              if (
                                activeSlide.layout !== 'image-text' &&
                                activeSlide.layout !== 'text-image'
                              ) {
                                handleChangeLayout('image-text');
                              }
                            }}
                            className="text-[10px] p-1.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 rounded-lg text-white/70 hover:text-white transition-all text-center truncate cursor-pointer"
                          >
                            {preset.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Image Caption */}
                    {activeSlide.content.imageUrl && (
                      <div>
                        <input
                          type="text"
                          value={activeSlide.content.imageCaption || ''}
                          onChange={(e) => handleUpdateSlideContent({ imageCaption: e.target.value })}
                          placeholder="Rasm izohi (Caption)..."
                          className="w-full text-[11px] p-2 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'notes' && (
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 block mb-2 font-mono">
                  Presenter Guidance & Notes
                </label>
                <textarea
                  rows={10}
                  value={activeSlide.content.speakerNotes || ''}
                  onChange={(e) => handleUpdateSlideContent({ speakerNotes: e.target.value })}
                  placeholder="Notes you can reference during your talk..."
                  className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
                />
              </div>
            )}
          </div>
        </aside>

        {/* 4. AI COPILOT DRAWER (RIGHT OVERLAY) */}
        {isAiDrawerOpen && (
          <div className="absolute right-0 top-0 bottom-0 w-96 bg-[#080808]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl z-40 flex flex-col">
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-400">
                <Sparkles className="w-4 h-4" />
                <span className="font-light text-base text-white">AI Slide Copilot</span>
              </div>
              <button
                onClick={() => setIsAiDrawerOpen(false)}
                className="text-white/40 hover:text-white text-xs cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto space-y-5">
              <p className="text-xs text-white/50">
                Instantly transform, enrich, translate, or redesign the current slide.
              </p>

              {/* Quick AI Action Chips */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest font-mono">
                  Quick Actions
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    'Ushbu slaydni professionalroq va qisqa qil',
                    'Matnni 3 ta aniq ustunga (kartaga) aylantir',
                    'Ushbu ma’lumotlarni statistik grafik (chart)ga o‘zgartir',
                    'Vaqt ketma-ketligi (Timeline) qilib qayta yoz',
                    'Yana bitta amaliy misol qo‘sh',
                    'Ingliz tiliga professional tarjima qil',
                  ].map((quickText, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleExecuteAiEdit(quickText)}
                      disabled={isAiProcessing}
                      className="text-left text-xs p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 text-white/80 hover:text-white transition-all flex items-center justify-between cursor-pointer"
                    >
                      <span>{quickText}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Prompt Box */}
              <div>
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-2 font-mono">
                  Custom AI Instruction
                </label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="Masalan: Ushbu slaydga xulosa va 3 ta tavsiya qo‘sh..."
                    className="w-full text-xs bg-white/[0.02] border border-white/10 rounded-2xl p-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-indigo-500 pr-10"
                  />
                  <button
                    onClick={() => handleExecuteAiEdit()}
                    disabled={isAiProcessing || !aiPrompt.trim()}
                    className="absolute right-2.5 bottom-3.5 p-2 bg-white text-black disabled:opacity-30 rounded-xl transition-colors cursor-pointer"
                  >
                    {isAiProcessing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        presentation={presentation}
      />

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        presentation={presentation}
        currentSlideIndex={activeSlideIndex}
      />
    </div>
  );
};

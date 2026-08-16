import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Layers,
  Download,
  Sparkles,
  CheckCircle2,
  Check,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
  Brain,
  FileText,
  BarChart3,
  Presentation as PresentationIcon,
  Palette,
  Sliders,
  Maximize2,
  FileCheck,
} from 'lucide-react';
import { ThemeId, Slide } from '../types/presentation';
import { THEME_LIST, getTheme } from '../lib/themes';
import { SlideRenderer } from './SlideRenderer';

interface LandingPageProps {
  onStartCreate: (topic: string, slideCount: number, theme: ThemeId) => void;
  onOpenDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartCreate,
  onOpenDashboard,
}) => {
  const [topic, setTopic] = useState('Sun’iy intellektning ta’limdagi o‘rni');
  const [slideCount, setSlideCount] = useState<number>(10);
  const [selectedTheme, setSelectedTheme] = useState<ThemeId>('modern');

  // Interactive Live Demo Showcase State
  const [showcaseSlideIndex, setShowcaseSlideIndex] = useState<number>(0);
  const [showcaseTheme, setShowcaseTheme] = useState<ThemeId>('academic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onStartCreate(topic.trim(), slideCount, selectedTheme);
    }
  };

  const THEME_PREVIEWS: { id: ThemeId; name: string; bg: string; accent: string }[] = [
    { id: 'technology', name: 'Midnight Tech', bg: '#060a12', accent: '#00f0ff' },
    { id: 'swiss-editorial', name: 'Swiss Editorial', bg: '#f6f6f4', accent: '#dc2626' },
    { id: 'luxury-black', name: 'Luxury Black', bg: '#080808', accent: '#d4af37' },
    { id: 'corporate-blueprint', name: 'Blueprint', bg: '#082846', accent: '#38bdf8' },
    { id: 'neon-cyber', name: 'Neon Cyber', bg: '#050811', accent: '#10b981' },
    { id: 'japanese-minimal', name: 'Japanese Minimal', bg: '#f9f6f0', accent: '#c83e35' },
    { id: 'space-exploration', name: 'Space Explorer', bg: '#030712', accent: '#38bdf8' },
    { id: 'fintech-precision', name: 'Fintech Precision', bg: '#f8fafc', accent: '#059669' },
  ];

  // Sample slides for the interactive browser-style showcase
  const showcaseSlides: Slide[] = [
    {
      id: 'demo-s1',
      order: 1,
      layout: 'hero',
      content: {
        title: 'Sun’iy Intellektning Ta’limdagi O‘rni',
        subtitle: 'Zamonaviy pedagogika, individual ta’lim traektoriyasi va istiqbollar',
        categoryBadge: 'ILMIY MA’RUZA',
        body: 'Sun’iy intellekt texnologiyalari ta’lim sohasida inqilobiy o‘zgarishlarni amalga oshirib, o‘qitish samaradorligini sifat jihatidan yangi bosqichga ko‘tarmoqda.',
        bulletPoints: [
          'Har bir o‘quvchiga moslashtirilgan o‘qitish tezligi va darajasi',
          'O‘qituvchilarning ma’muriy yuklamasini 40% ga kamaytirish',
          '24/7 rejimida ishlovchi aqlli individual tyutorlik tizimlari',
        ],
      },
    },
    {
      id: 'demo-s2',
      order: 2,
      layout: 'three-cards',
      content: {
        title: 'AI Ta’limdagi Asosiy Uch Ustuni',
        subtitle: 'Pedagogik jarayonni boyituvchi asosiy funksional yo‘nalishlar',
        categoryBadge: 'STRUKTURA',
        cards: [
          {
            id: 'c1',
            title: 'Adaptiv Ta’lim',
            description: 'Talabaning bilim darajasiga qarab qiyinlik darajasini avtomatik sozlash.',
            icon: 'Brain',
            metric: '+35% o‘zlashtirish',
          },
          {
            id: 'c2',
            title: 'Baholash Avtomatizatsiyasi',
            description: 'Insholar, testlar va kodlarni soniyalar ichida xolisona tekshirish.',
            icon: 'CheckCircle',
            metric: '<2 soniya',
          },
          {
            id: 'c3',
            title: 'Prediktiv Analitika',
            description: 'Talabaning orqada qolish xavfini erta aniqlash va yordam ko‘rsatish.',
            icon: 'TrendingUp',
            metric: '92% aniqlik',
          },
        ],
      },
    },
    {
      id: 'demo-s3',
      order: 3,
      layout: 'architecture',
      content: {
        title: 'Tarmoqlangan AI Klaster Arxitekturasi',
        subtitle: 'Haqiqiy vaqt rejimida neyron hisoblash va ma’lumotlar oqimi',
        categoryBadge: 'ARXITEKTURA',
        architectureLayers: [
          {
            layer: 'Ingress & Edge Routing',
            components: ['Global API Gateway', 'mTLS Proxy', 'WAF Shield', 'Load Balancer'],
            protocol: 'HTTP/3 // gRPC',
            description: 'Past kechikishli xavfsiz global ulanish',
          },
          {
            layer: 'Neyron Hisoblash & Model Infratuzilmasi',
            components: ['TensorRT Cluster', 'Context Orchestrator', 'Autonomous Guardrails'],
            protocol: 'CUDA Accelerated',
            description: 'Haqiqiy vaqtda generativ xulosa chiqarish',
          },
          {
            layer: 'Vektorli Xotira & Doimiy Saqlash',
            components: ['Distributed Vector DB', 'Encrypted WAL', 'Cold Blob Storage'],
            protocol: 'Zero-Trust Protocol',
            description: 'Yuqori unumdorlikka ega semantik qidiruv',
          },
        ],
      },
    },
    {
      id: 'demo-s4',
      order: 4,
      layout: 'statistics',
      content: {
        title: 'Global Ta’limda AI Samaradorligi Ko‘rsatkichlari',
        subtitle: 'Dunyo universitetlari va maktablaridagi empirik tadqiqot natijalari',
        categoryBadge: 'STATISTIKA',
        statistic: {
          value: '+42.8%',
          label: 'Materiallarni O‘zlashtirish Tezligi',
          context: 'AI yordamchi dasturlaridan foydalangan talabalar guruhida',
          growth: '+18% an’anaviy darslarga nisbatan',
        },
        bulletPoints: [
          'Vaqtni tejash: haftasiga o‘rtacha 6 soat o‘qituvchi vaqti ozod qilinadi',
          'Talabalar faolligi: interaktiv metodlar orqali 2.5 barobar oshadi',
        ],
      },
    },
    {
      id: 'demo-s5',
      order: 5,
      layout: 'comparison',
      content: {
        title: 'Taqqoslash: An’anaviy vs AI Asosidagi Ta’lim',
        subtitle: 'Metodologik o‘zgarishlar va sifat tafovuti',
        categoryBadge: 'TAQQOSLASH',
        comparisonItems: [
          {
            id: 'cmp1',
            feature: 'O‘qitish tezligi',
            optionA: 'Barcha uchun yagona o‘rtacha tezlik',
            optionB: 'Har bir talaba uchun moslashuvchan individual tezlik',
            isPositiveA: false,
            isPositiveB: true,
          },
          {
            id: 'cmp2',
            feature: 'Fikr-mulohaza (Feedback)',
            optionA: 'Bir necha kundan so‘ng olinadi',
            optionB: 'Har bir topshiriqdan so‘ng bir zumda',
            isPositiveA: false,
            isPositiveB: true,
          },
          {
            id: 'cmp3',
            feature: 'Qamrov va qulaylik',
            optionA: 'Faqat dars vaqti bilan cheklangan',
            optionB: '24/7 istalgan joyda mavjud',
            isPositiveA: false,
            isPositiveB: true,
          },
        ],
      },
    },
  ];

  const currentShowcaseThemeObj = getTheme(showcaseTheme);

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] selection:bg-indigo-600 selection:text-white relative overflow-hidden font-sans">
      {/* Subtle Background Radial Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-3xl pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-8 backdrop-blur-sm shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Next-Generation AI Presentation Platform</span>
        </div>

        {/* Hero Headline & Subheadline */}
        <header className="space-y-5 text-center mb-12 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.12]">
            Create presentations.{' '}
            <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/50 block sm:inline">
              Let AI do the rest.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-white/50 max-w-2xl mx-auto font-normal leading-relaxed">
            Choose a topic, number of slides, and a visual style. Our autonomous AI handles the narrative structure, content writing, data visuals, and design.
          </p>
        </header>

        {/* 2. HERO GENERATOR CARD (Prominent & Responsive) */}
        <div className="w-full bg-[#080808] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-20">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 01: Presentation Topic */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 font-mono">
                <span className="opacity-40">01</span> What do you want to present?
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Sun’iy intellektning ta’limdagi o‘rni"
                className="w-full bg-white/[0.03] border border-white/10 p-5 sm:p-6 text-base sm:text-xl rounded-2xl focus:border-indigo-500 focus:bg-white/[0.05] outline-none transition-all placeholder:text-white/20 text-white font-medium shadow-inner"
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-white/30">Suggestions:</span>
                {[
                  'Sun’iy intellektning ta’limdagi o‘rni',
                  'Fintech & Digital Banking 2026',
                  'Kiberxavfsizlik va Ma’lumotlar Himoyasi',
                  'Clean Energy & ESG Strategy',
                ].map((sample, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setTopic(sample)}
                    className="text-xs px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/50 hover:text-white hover:bg-white/[0.08] transition-all cursor-pointer"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            {/* 02 & 03: Slide Count & Visual Theme Selector */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 02: Slide Count Segmented Control */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 font-mono">
                  <span className="opacity-40">02</span> Slides Count
                </label>
                <div className="flex bg-white/[0.03] p-1.5 rounded-2xl border border-white/10 justify-between items-center">
                  {[5, 8, 10, 12, 15, 20].map((cnt) => (
                    <button
                      type="button"
                      key={cnt}
                      onClick={() => setSlideCount(cnt)}
                      className={`px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        slideCount === cnt
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                          : 'text-white/40 hover:text-white'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 03: Visual Theme Selector (Visual Cards) */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-indigo-400 font-mono">
                  <span className="opacity-40">03</span> Visual Style
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                  {THEME_PREVIEWS.map((themeItem) => {
                    const isSelected = selectedTheme === themeItem.id;
                    return (
                      <div
                        key={themeItem.id}
                        onClick={() => setSelectedTheme(themeItem.id)}
                        className={`relative group cursor-pointer transition-all ${
                          isSelected ? 'opacity-100 scale-100' : 'opacity-50 hover:opacity-80'
                        }`}
                      >
                        <div
                          className={`h-11 w-full rounded-xl border p-2 flex flex-col justify-end transition-all ${
                            isSelected
                              ? 'border-cyan-400 bg-[#0d1527] shadow-md shadow-cyan-500/20 ring-1 ring-cyan-400'
                              : 'border-white/10 bg-[#10141f]'
                          }`}
                          style={{
                            backgroundColor: themeItem.bg,
                          }}
                        >
                          <div
                            className="h-1.5 w-1/2 rounded-full mb-1"
                            style={{ backgroundColor: themeItem.accent }}
                          />
                          <div className="h-1 w-1/3 bg-white/20 rounded-full" />
                        </div>
                        <span className="text-[9px] uppercase tracking-wider block text-center mt-1 font-bold text-white/80 font-mono truncate">
                          {themeItem.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* GENERATE ACTION BUTTON */}
            <button
              type="submit"
              disabled={!topic.trim()}
              className="w-full group relative py-5 sm:py-6 bg-white text-black font-black text-base sm:text-lg rounded-2xl active:scale-[0.99] transition-all flex items-center justify-center gap-3 overflow-hidden shadow-2xl hover:bg-neutral-100 disabled:opacity-40 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span>GENERATE PRESENTATION</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Engine Status Bar */}
          <div className="h-14 border-t border-white/5 flex flex-wrap items-center px-4 sm:px-6 justify-between bg-black/40 backdrop-blur-xl mt-8 -mx-6 sm:-mx-10 -mb-6 sm:-mb-10 rounded-b-3xl text-[10px] font-bold text-white/30 uppercase tracking-widest font-mono">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Real-time Synthesis
              </div>
              <div className="flex items-center gap-2 hidden sm:flex">
                <span className="w-2 h-2 rounded-full bg-indigo-500" /> Vector Charts
              </div>
              <div className="flex items-center gap-2 hidden sm:flex">
                <span className="w-2 h-2 rounded-full bg-white/30" /> PPTX / PDF Export
              </div>
            </div>
            <div className="text-white/40">
              PRZNT Studio AI Engine
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PRESENTATION EXAMPLE SHOWCASE */}
      <section id="features-section" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-10">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Live Showcase
          </div>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-white mb-3">
            What your generated <span className="font-bold">presentation looks like</span>
          </h2>
          <p className="text-sm text-white/40 max-w-xl mx-auto">
            Interact with this live preview to experience genuine editorial typesetting, adaptive cards, and crisp vector typography.
          </p>

          {/* Theme Quick Switcher for Demo */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {THEME_PREVIEWS.map((t) => (
              <button
                key={t.id}
                onClick={() => setShowcaseTheme(t.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  showcaseTheme === t.id
                    ? 'bg-white text-black border-white shadow-lg'
                    : 'bg-white/[0.03] border-white/10 text-white/50 hover:text-white'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Browser Mockup Window */}
        <div className="max-w-4xl mx-auto bg-[#080808] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          {/* Mockup Topbar */}
          <div className="h-12 border-b border-white/5 px-5 flex items-center justify-between bg-black/40 text-xs font-mono text-white/40">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-white/60">Sun’iy intellektning ta’limdagi o‘rni.prznt</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Slide {showcaseSlideIndex + 1} of {showcaseSlides.length}</span>
            </div>
          </div>

          {/* 16:9 Slide Canvas Screen */}
          <div className="p-4 sm:p-6 bg-[#050505] flex items-center justify-center">
            <div className="w-full aspect-[16/9] shadow-2xl rounded-2xl overflow-hidden border border-white/10">
              <SlideRenderer
                slide={showcaseSlides[showcaseSlideIndex]}
                theme={currentShowcaseThemeObj}
                slideNumber={showcaseSlideIndex + 1}
                totalSlides={showcaseSlides.length}
              />
            </div>
          </div>

          {/* Interactive Slide Thumbnail Strip */}
          <div className="p-4 border-t border-white/5 bg-[#080808] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowcaseSlideIndex(Math.max(0, showcaseSlideIndex - 1))}
                disabled={showcaseSlideIndex === 0}
                className="p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/10 disabled:opacity-20 text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setShowcaseSlideIndex(
                    Math.min(showcaseSlides.length - 1, showcaseSlideIndex + 1)
                  )
                }
                disabled={showcaseSlideIndex === showcaseSlides.length - 1}
                className="p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/10 disabled:opacity-20 text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto py-1">
              {showcaseSlides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setShowcaseSlideIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                    showcaseSlideIndex === idx
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-white/[0.02] border-white/5 text-white/40 hover:text-white'
                  }`}
                >
                  Slide 0{idx + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => onStartCreate(topic, slideCount, selectedTheme)}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-white text-black hover:bg-neutral-200 transition-all cursor-pointer"
            >
              <span>Generate Like This</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (4 Crisp Steps) */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Intuitive Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            How It Works <span className="font-bold">in 4 Simple Steps</span>
          </h2>
          <p className="text-sm text-white/40 mt-2 max-w-xl mx-auto">
            From raw idea to boardroom-ready deck in under 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-3xl bg-[#080808] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
            <div>
              <span className="text-2xl font-black text-indigo-400/40 font-mono block mb-4">01</span>
              <h3 className="text-base font-bold text-white mb-2">Describe Your Topic</h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Provide any topic, keyword, or prompt in any language. Pick your slide count and design tone.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-indigo-400 uppercase">
              Instant Semantic Ingestion
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-[#080808] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
            <div>
              <span className="text-2xl font-black text-purple-400/40 font-mono block mb-4">02</span>
              <h3 className="text-base font-bold text-white mb-2">AI Plans the Deck</h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Our engine designs the narrative arc, executive pillars, comparison points, and statistical milestones.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-purple-400 uppercase">
              Narrative Architecture
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-[#080808] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
            <div>
              <span className="text-2xl font-black text-emerald-400/40 font-mono block mb-4">03</span>
              <h3 className="text-base font-bold text-white mb-2">AI Designs Every Slide</h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Mathematical typography scales, color harmony, vector icons, and layout rules are applied automatically.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-emerald-400 uppercase">
              Automated Typography & Layout
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-[#080808] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
            <div>
              <span className="text-2xl font-black text-amber-400/40 font-mono block mb-4">04</span>
              <h3 className="text-base font-bold text-white mb-2">Edit & Export</h3>
              <p className="text-xs text-white/40 leading-relaxed">
                Fine-tune with the interactive canvas, consult the AI Copilot, and export to native PowerPoint (.pptx) or PDF.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-amber-400 uppercase">
              Native PPTX & PDF Outputs
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI WORKFLOW TIMELINE */}
      <section id="workflow-section" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-14">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Autonomous Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Behind the Scenes: <span className="font-bold">The AI Workflow</span>
          </h2>
          <p className="text-sm text-white/40 mt-2 max-w-xl mx-auto">
            How our multi-layer synthesis orchestrates high-end editorial presentations.
          </p>
        </div>

        <div className="bg-[#080808] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
            {[
              { step: 'Topic', icon: Sparkles, color: 'text-indigo-400', desc: 'Raw Concept' },
              { step: 'Analyze', icon: Brain, color: 'text-blue-400', desc: 'Audience & Scope' },
              { step: 'Plan', icon: Layers, color: 'text-purple-400', desc: 'Narrative Arc' },
              { step: 'Write', icon: FileText, color: 'text-rose-400', desc: 'Content Synthesis' },
              { step: 'Design', icon: Palette, color: 'text-amber-400', desc: 'Visual System' },
              { step: 'Visualize', icon: BarChart3, color: 'text-emerald-400', desc: 'Data & Diagrams' },
              { step: 'Export', icon: Download, color: 'text-white', desc: 'PPTX & PDF' },
            ].map((node, idx) => (
              <div key={idx} className="flex flex-col items-center p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 ${node.color}`}>
                  <node.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-white font-mono">{node.step}</span>
                <span className="text-[10px] text-white/40 mt-1">{node.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AI DIFFERENTIATOR SECTION / USP */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="bg-gradient-to-b from-[#0e0e0e] to-[#080808] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-[0.25em]">
              The Core Difference
            </span>
            <h2 className="text-2xl sm:text-4xl font-light text-white mt-2">
              “You choose the idea. <span className="font-bold">AI builds the presentation.”</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* User Input Column */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400">
                You Provide
              </span>
              <div className="mt-4 space-y-2">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-white font-mono font-bold">
                  ✓ Topic / Prompt
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-white font-mono font-bold">
                  ✓ Slide Count (5 - 20)
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-white font-mono font-bold">
                  ✓ Visual Style Theme
                </div>
              </div>
            </div>

            {/* Middle Divider Arrow */}
            <div className="text-center py-2 md:py-0">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-indigo-400">
                <ArrowRight className="w-5 h-5 hidden md:block" />
                <ArrowRight className="w-5 h-5 block md:hidden rotate-90" />
              </div>
            </div>

            {/* AI Output Column */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                AI Autonomously Constructs
              </span>
              <div className="mt-4 grid grid-cols-2 gap-2 text-left">
                {[
                  'Structure Arc',
                  'Editorial Content',
                  '14+ Layouts',
                  'Vector Charts',
                  'Color Contrast',
                  'Speaker Notes',
                  'Visual Icons',
                  'Native PPTX',
                ].map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-black/40 border border-white/5 text-[11px] text-white/80 font-mono flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TEMPLATES SHOWCASE */}
      <section id="templates-section" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Design Tokens & Themes
          </div>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-white mb-3">
            30 Distinct Editorial <span className="font-bold">Visual Themes</span>
          </h2>
          <p className="text-sm text-white/40 max-w-xl mx-auto">
            Engineered with strict mathematical type ratios, accessible contrast rules, authentic architectural motifs, and calibrated padding.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {THEME_LIST.slice(0, 12).map((t) => (
            <div
              key={t.id}
              onClick={() => {
                setSelectedTheme(t.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group p-6 rounded-3xl bg-[#080808] border border-white/10 hover:border-white/20 hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div
                  className="h-28 rounded-2xl border p-3 flex flex-col justify-between mb-4 transition-all"
                  style={{
                    backgroundColor: t.isDark ? '#0a0a0c' : '#f8fafc',
                    borderColor: t.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: `${t.primaryColor}20`,
                        color: t.primaryColor,
                      }}
                    >
                      {t.name}
                    </span>
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: t.accentColor }}
                    />
                  </div>
                  <div className="space-y-1">
                    <div
                      className="h-2 w-3/4 rounded"
                      style={{ backgroundColor: t.isDark ? '#ffffff' : '#0f172a' }}
                    />
                    <div
                      className="h-1.5 w-1/2 rounded"
                      style={{ backgroundColor: t.isDark ? '#ffffff40' : '#0f172a40' }}
                    />
                  </div>
                </div>

                <h3 className="font-bold text-sm text-white mb-1">{t.name}</h3>
                <p className="text-xs text-white/40 leading-relaxed line-clamp-2">
                  {t.tagline}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-indigo-400 font-bold uppercase">
                <span>Select Style</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-xs font-mono text-white border border-white/10 transition-all cursor-pointer"
          >
            <span>Explore All 30 Themes in Generator Above</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 8. FEATURES GRID */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Engineered for <span className="font-bold">Speed and Precision</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'AI-Powered Structure',
              desc: 'Autonomous narrative frameworks tailored to business, science, and lectures.',
              icon: Layers,
            },
            {
              title: 'Dynamic Layouts',
              desc: '14+ purpose-built layouts: 3-cards, timelines, statistics, comparisons, and charts.',
              icon: Sliders,
            },
            {
              title: 'Professional Typography',
              desc: 'Mathematical hierarchy scales with strict optical line-height and letter-spacing.',
              icon: FileText,
            },
            {
              title: 'AI Slide Copilot',
              desc: 'In-editor chat & quick actions to rewrite, translate, or expand any slide on the fly.',
              icon: Sparkles,
            },
            {
              title: 'Instant PPTX Export',
              desc: 'Download editable Microsoft PowerPoint (.pptx) decks compatible with Keynote & Slides.',
              icon: PresentationIcon,
            },
            {
              title: 'High-Res PDF Export',
              desc: 'Export print-ready PDF files with true vector sharpness and exact color matching.',
              icon: FileCheck,
            },
            {
              title: 'Presenter Mode',
              desc: 'Full-screen slide view with live stopwatch, speaker notes, and keyboard shortcuts.',
              icon: Maximize2,
            },
            {
              title: 'Quality & Contrast Checks',
              desc: 'Automated heuristics verify WCAG AA legibility and layout density balance.',
              icon: Shield,
            },
          ].map((feat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#080808] border border-white/5 hover:border-white/15 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 text-indigo-400 flex items-center justify-center mb-4">
                <feat.icon className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">{feat.title}</h4>
              <p className="text-xs text-white/40 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. PRICING SECTION */}
      <section id="pricing-section" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-2 font-mono">
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Simple, Transparent <span className="font-bold">SaaS Plans</span>
          </h2>
          <p className="text-sm text-white/40 mt-2 max-w-xl mx-auto">
            Everything you need to create, present, and export AI-generated presentations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Starter Tier */}
          <div className="p-8 rounded-3xl bg-[#080808] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/50">Starter</span>
              <div className="text-3xl font-light text-white mt-3 mb-1">
                $0 <span className="text-xs text-white/40 font-normal">/ month</span>
              </div>
              <p className="text-xs text-white/40 mb-6">For students and individual hobbyists.</p>

              <div className="space-y-3 pt-4 border-t border-white/5 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>5 Free AI presentations / mo</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Standard 14+ layouts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>PDF & Web presentations</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onStartCreate(topic, slideCount, selectedTheme)}
              className="w-full mt-8 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 text-xs font-bold transition-all cursor-pointer"
            >
              Get Started Free
            </button>
          </div>

          {/* Pro Tier (Featured) */}
          <div className="p-8 rounded-3xl bg-[#0c0c10] border border-indigo-500/50 shadow-2xl relative flex flex-col justify-between ring-1 ring-indigo-500/50">
            <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-widest font-mono shadow-md">
              Most Popular
            </div>

            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">Pro Studio</span>
              <div className="text-3xl font-light text-white mt-3 mb-1">
                $19 <span className="text-xs text-white/40 font-normal">/ month</span>
              </div>
              <p className="text-xs text-white/40 mb-6">For professionals, founders & educators.</p>

              <div className="space-y-3 pt-4 border-t border-white/5 text-xs text-white/90">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Unlimited AI presentations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Full PPTX, PDF & PNG Exports</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>AI Slide Copilot Assistant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Custom theme typography</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onStartCreate(topic, slideCount, selectedTheme)}
              className="w-full mt-8 py-3.5 rounded-xl bg-white text-black text-xs font-black shadow-xl hover:bg-neutral-200 transition-all cursor-pointer"
            >
              Start 14-Day Free Trial
            </button>
          </div>

          {/* Team / Enterprise Tier */}
          <div className="p-8 rounded-3xl bg-[#080808] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/50">Enterprise</span>
              <div className="text-3xl font-light text-white mt-3 mb-1">
                $49 <span className="text-xs text-white/40 font-normal">/ month</span>
              </div>
              <p className="text-xs text-white/40 mb-6">For agencies and fast-scaling teams.</p>

              <div className="space-y-3 pt-4 border-t border-white/5 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Shared team workspace</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Custom brand kits & logos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-400" />
                  <span>Dedicated API access</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onStartCreate(topic, slideCount, selectedTheme)}
              className="w-full mt-8 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 text-xs font-bold transition-all cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* 10. FINAL FOOTER CTA */}
      <footer className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/5 text-center">
        <h2 className="text-3xl sm:text-4xl font-light text-white mb-3">
          Taqdimotlaringizni <span className="font-bold">yangi darajaga</span> olib chiqing
        </h2>
        <p className="text-sm text-white/40 mb-8 max-w-md mx-auto">
          Hech qanday murakkab sozlamalarsiz, soniyalar ichida professional natija.
        </p>

        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-black font-black text-sm shadow-2xl hover:bg-neutral-200 transition-all active:scale-95 cursor-pointer"
        >
          <span>Start Creating (Yangi Taqdimot)</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-white/30 pt-8 border-t border-white/5">
          <div>© 2026 PRZNT.AI • Professional AI Presentation Platform</div>
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
            <span className="hover:text-white cursor-pointer">API Docs</span>
            <span className="hover:text-white cursor-pointer">Status</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

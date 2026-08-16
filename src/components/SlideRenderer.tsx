import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Slide, ThemeDesignSystem } from '../types/presentation';
import { renderSlideIcon } from '../lib/iconMap';
import {
  Check,
  Quote,
  ArrowRight,
  TrendingUp,
  Terminal,
  Cpu,
  Layers,
  Shield,
  Server,
  Database,
  Code2,
  CheckCircle2,
  Box,
  Network,
  Zap,
} from 'lucide-react';

interface SlideRendererProps {
  slide: Slide;
  theme: ThemeDesignSystem;
  slideNumber?: number;
  totalSlides?: number;
  isEditable?: boolean;
  onUpdateContent?: (updatedContent: Partial<Slide['content']>) => void;
  scale?: number;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  theme,
  slideNumber,
  totalSlides,
  isEditable = false,
  onUpdateContent,
}) => {
  const { content, layout } = slide;
  const isDark = theme.isDark;
  const isMidnightTech = theme.id === 'technology';

  const handleTextChange = (field: keyof Slide['content'], value: string) => {
    if (onUpdateContent && isEditable) {
      onUpdateContent({ [field]: value });
    }
  };

  const handleCardChange = (cardIndex: number, field: 'title' | 'description', value: string) => {
    if (onUpdateContent && isEditable && content.cards) {
      const updatedCards = [...content.cards];
      updatedCards[cardIndex] = { ...updatedCards[cardIndex], [field]: value };
      onUpdateContent({ cards: updatedCards });
    }
  };

  return (
    <div
      id={`slide-canvas-${slide.id}`}
      className="relative w-full aspect-[16/9] overflow-hidden select-none flex flex-col justify-between transition-colors duration-300"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: theme.bodyFont,
        padding: '3.5rem 4rem',
      }}
    >
      {/* THEME SPECIFIC BACKGROUNDS & ATMOSPHERE */}
      {isMidnightTech && (
        <>
          <div
            className="absolute -top-12 -right-12 w-96 h-96 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, rgba(59, 130, 246, 0.02) 45%, transparent 70%)',
              filter: 'blur(32px)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0, 240, 255, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 240, 255, 0.12) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="absolute top-3.5 left-4 text-[9px] font-mono tracking-widest text-cyan-400/40 select-none flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
            <span>SYS // 001.TECH</span>
          </div>
          <div className="absolute bottom-2.5 right-6 text-[9px] font-mono tracking-widest text-cyan-400/30 select-none">
            SEC_PROTOCOL // ENCRYPTED
          </div>
        </>
      )}

      {/* SWISS EDITORIAL: Precise grid ticks & surgical red square */}
      {theme.id === 'swiss-editorial' && (
        <>
          <div className="absolute top-0 left-0 w-8 h-1.5 bg-red-600 pointer-events-none" />
          <div className="absolute top-3 left-4 text-[9px] font-mono text-neutral-400 select-none tracking-widest">
            SWISS_GRID // 021
          </div>
          <div className="absolute bottom-3 left-6 text-[9px] font-mono text-neutral-400 select-none tracking-widest">
            + ALIGNMENT_INDEX
          </div>
          <div className="absolute inset-0 border border-neutral-300/40 m-2.5 pointer-events-none" />
        </>
      )}

      {/* LUXURY BLACK: Champagne gold hairline accent & dark matte sheen */}
      {theme.id === 'luxury-black' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 50% 15%, rgba(212, 175, 55, 0.04) 0%, transparent 60%)',
            }}
          />
          <div className="absolute inset-4 border border-[#d4af37]/20 pointer-events-none" />
          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[9px] font-serif tracking-[0.4em] text-[#d4af37]/60 uppercase select-none">
            Excellence & Heritage
          </div>
        </>
      )}

      {/* CORPORATE BLUEPRINT: Engineering grid, dimension markings, and crosshairs */}
      {theme.id === 'corporate-blueprint' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56, 189, 248, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.25) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute top-2 right-4 text-[9px] font-mono text-sky-300/60 select-none">
            SCALE: 1:100 // CAD_REF
          </div>
          <div className="absolute bottom-2 left-4 text-[9px] font-mono text-sky-300/50 select-none flex items-center gap-2">
            <span>✛ X:1920 Y:1080</span>
            <span>SPEC_CERTIFIED</span>
          </div>
        </>
      )}

      {/* NEON CYBER: Dark grid, threat status, and glowing matrix telemetry */}
      {theme.id === 'neon-cyber' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(16, 185, 129, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.15) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="absolute top-3 left-4 flex items-center gap-1.5 text-[9px] font-mono text-emerald-400/70 select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>[DEFENSE_GRID_ARMED]</span>
          </div>
          <div className="absolute bottom-2 right-4 text-[9px] font-mono text-emerald-400/40 select-none">
            SHA256::7F8B9C1E
          </div>
        </>
      )}

      {/* SPACE EXPLORATION: Star points & celestial telemetry */}
      {theme.id === 'space-exploration' && (
        <>
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, rgba(56, 189, 248, 0.03) 50%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />
          <div className="absolute top-4 left-6 text-[9px] font-mono text-sky-400/50 tracking-widest select-none">
            ORBIT_TELEMETRY // DEEP_SPACE_036
          </div>
          <div className="absolute bottom-3 right-6 text-[9px] font-mono text-purple-400/40 select-none">
            PARSEC // 14.28 LY
          </div>
        </>
      )}

      {/* JAPANESE MINIMAL: Red Hanko seal stamp & disciplined Ma */}
      {theme.id === 'japanese-minimal' && (
        <>
          <div className="absolute top-4 right-5 w-6 h-6 border border-[#c83e35] text-[#c83e35] flex items-center justify-center text-[10px] font-serif rounded-xs opacity-85 select-none">
            和
          </div>
          <div className="absolute bottom-3 left-6 text-[9px] font-mono text-stone-400 select-none tracking-widest">
            MA // 間
          </div>
        </>
      )}

      {/* PAPER NOTEBOOK: Soft notebook lines & warm paper aura */}
      {theme.id === 'paper-notebook' && (
        <>
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(44, 62, 80, 0.08) 1px, transparent 1px)',
              backgroundSize: '100% 28px',
            }}
          />
          <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-rose-300/40 pointer-events-none" />
        </>
      )}

      {/* NEWSPAPER DAILY: Broadsheet masthead line & edition stamp */}
      {theme.id === 'newspaper-daily' && (
        <>
          <div className="absolute top-0 inset-x-0 h-1 bg-black pointer-events-none" />
          <div className="absolute top-2 inset-x-6 pb-1 border-b border-black flex justify-between items-center text-[9px] font-serif text-black uppercase tracking-wider select-none">
            <span>THE GLOBAL INTELLIGENCER • DAILY EDITION</span>
            <span>VOL. XXVI — NO. 408</span>
          </div>
        </>
      )}

      {/* ARCHITECTURAL MONO: Drafting dimension ticks & pure monochrome lines */}
      {theme.id === 'architectural-mono' && (
        <>
          <div className="absolute top-2 left-2 text-[8px] font-mono text-neutral-400 select-none">
            [ELEVATION +12.4m]
          </div>
          <div className="absolute bottom-2 right-4 text-[8px] font-mono text-neutral-400 select-none">
            GRID_AXIS A-10
          </div>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-black" />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-black" />
        </>
      )}

      {/* DATA INTELLIGENCE: Analytics status marker */}
      {theme.id === 'data-intelligence' && (
        <>
          <div className="absolute top-3 left-4 flex items-center gap-1.5 text-[9px] font-mono text-teal-300/70 select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]" />
            <span>REALTIME_ANALYTICS_V4</span>
          </div>
        </>
      )}

      {/* Top Header / Breadcrumb / Category Tag */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {content.categoryBadge && (
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-md tracking-wider uppercase flex items-center gap-1.5"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                color: theme.primaryColor,
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'}`,
              }}
            >
              {isMidnightTech && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              {content.categoryBadge}
            </span>
          )}
        </div>

        {/* Minimal slide counter */}
        {slideNumber && totalSlides && (
          <div
            className="text-xs font-mono font-medium opacity-60"
            style={{ color: theme.textMutedColor }}
          >
            {slideNumber.toString().padStart(2, '0')} / {totalSlides.toString().padStart(2, '0')}
          </div>
        )}
      </div>

      {/* Main Slide Body Layout Routing */}
      <div className="flex-1 flex flex-col justify-center my-auto z-10 py-2">
        {/* LAYOUT: HERO / TITLE */}
        {layout === 'hero' && (
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className={content.imageUrl || isMidnightTech ? 'col-span-7' : 'col-span-12'}>
              {isMidnightTech && (
                <div className="w-12 h-1 bg-cyan-400 rounded-full mb-4" />
              )}

              {isEditable ? (
                <input
                  type="text"
                  value={content.title}
                  onChange={(e) => handleTextChange('title', e.target.value)}
                  className="w-full text-4xl lg:text-5xl font-extrabold tracking-tight bg-transparent border-b border-dashed border-gray-400 focus:outline-none"
                  style={{ fontFamily: theme.headingFont, color: theme.textColor }}
                />
              ) : (
                <h1
                  className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight"
                  style={{ fontFamily: theme.headingFont, color: theme.textColor }}
                >
                  {content.title}
                </h1>
              )}

              {content.subtitle && (
                <p
                  className="text-lg lg:text-xl mt-4 font-medium leading-relaxed"
                  style={{ color: theme.primaryColor }}
                >
                  {content.subtitle}
                </p>
              )}

              {content.body && (
                <p
                  className="text-sm lg:text-base mt-4 leading-relaxed max-w-2xl"
                  style={{ color: theme.textMutedColor }}
                >
                  {content.body}
                </p>
              )}

              {content.bulletPoints && content.bulletPoints.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {content.bulletPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs lg:text-sm px-3 py-1.5 rounded-md font-medium"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'}`,
                      }}
                    >
                      <Check className="w-3.5 h-3.5" style={{ color: theme.primaryColor }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {(content.imageUrl || isMidnightTech) && (
              <div className="col-span-5 relative">
                <div
                  className="relative rounded-xl overflow-hidden shadow-2xl border"
                  style={{ borderColor: theme.surfaceBorderColor, backgroundColor: theme.surfaceColor }}
                >
                  {content.imageUrl ? (
                    <img
                      src={content.imageUrl}
                      alt={content.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-64 object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-64 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-slate-900/60">
                      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 to-blue-950/20" />
                      <div className="w-16 h-16 rounded-xl border border-cyan-500/40 bg-cyan-950/50 flex items-center justify-center mb-4 text-cyan-400 z-10 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
                        <Cpu className="w-8 h-8" />
                      </div>
                      <div className="text-sm font-semibold text-white z-10">AI & Neural Engine Architecture</div>
                      <div className="text-xs text-slate-400 mt-1 z-10 font-mono">SPEC_V2 // AUTONOMOUS RUNTIME</div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* LAYOUT: THREE CARDS & FOUR CARDS */}
        {(layout === 'three-cards' || layout === 'four-cards') && (
          <div className="flex flex-col h-full justify-center">
            <div className="mb-6">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div
              className={`grid gap-4 ${
                layout === 'four-cards'
                  ? 'grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {(content.cards || []).map((card, idx) => (
                <div
                  key={card.id || idx}
                  className="p-5 rounded-xl border flex flex-col justify-between transition-all"
                  style={{
                    backgroundColor: theme.surfaceColor,
                    borderColor: theme.surfaceBorderColor,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{
                          backgroundColor: isDark
                            ? 'rgba(255,255,255,0.08)'
                            : 'rgba(0,0,0,0.04)',
                          color: theme.primaryColor,
                        }}
                      >
                        {renderSlideIcon(card.icon, 'w-5 h-5')}
                      </div>
                      {card.metric && (
                        <span
                          className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                            color: theme.primaryColor,
                          }}
                        >
                          {card.metric}
                        </span>
                      )}
                    </div>

                    {isEditable ? (
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => handleCardChange(idx, 'title', e.target.value)}
                        className="w-full font-bold text-base bg-transparent border-b border-dashed border-gray-400 focus:outline-none mb-1.5"
                        style={{ color: theme.textColor }}
                      />
                    ) : (
                      <h3 className="font-bold text-base mb-1.5" style={{ color: theme.textColor }}>
                        {card.title}
                      </h3>
                    )}

                    {isEditable ? (
                      <textarea
                        value={card.description}
                        onChange={(e) => handleCardChange(idx, 'description', e.target.value)}
                        rows={3}
                        className="w-full text-xs leading-relaxed bg-transparent border border-dashed border-gray-400 p-1 rounded focus:outline-none"
                        style={{ color: theme.textMutedColor }}
                      />
                    ) : (
                      <p className="text-xs leading-relaxed" style={{ color: theme.textMutedColor }}>
                        {card.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: IMAGE-TEXT / TEXT-IMAGE */}
        {(layout === 'image-text' || layout === 'text-image') && (
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className={`${layout === 'text-image' ? 'order-1 col-span-7' : 'order-2 col-span-7'}`}>
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm font-medium mt-1 mb-4" style={{ color: theme.primaryColor }}>
                  {content.subtitle}
                </p>
              )}
              {content.body && (
                <p className="text-sm leading-relaxed mb-4" style={{ color: theme.textColor }}>
                  {content.body}
                </p>
              )}
              {content.bulletPoints && (
                <ul className="space-y-2 mt-3">
                  {content.bulletPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs lg:text-sm">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)' }}
                      >
                        <Check className="w-2.5 h-2.5" style={{ color: theme.primaryColor }} />
                      </div>
                      <span style={{ color: theme.textMutedColor }}>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={`${layout === 'text-image' ? 'order-2 col-span-5' : 'order-1 col-span-5'}`}>
              <div
                className="rounded-2xl overflow-hidden border shadow-lg relative"
                style={{ borderColor: theme.surfaceBorderColor }}
              >
                <img
                  src={content.imageUrl || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80'}
                  alt={content.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 object-cover object-center"
                />
                {content.imageCaption && (
                  <div className="p-2.5 bg-black/70 backdrop-blur-sm text-white text-[11px] text-center font-medium">
                    {content.imageCaption}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LAYOUT: STATISTICS / BIG-NUMBER */}
        {(layout === 'statistics' || layout === 'big-number') && (
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-5 p-6 rounded-2xl border flex flex-col justify-center text-center relative overflow-hidden"
              style={{
                backgroundColor: theme.surfaceColor,
                borderColor: theme.surfaceBorderColor,
              }}
            >
              <div
                className="text-5xl lg:text-6xl font-extrabold tracking-tight font-mono mb-2"
                style={{ color: theme.primaryColor }}
              >
                {content.statistic?.value || '+94.2%'}
              </div>
              <div className="text-base font-bold mb-1" style={{ color: theme.textColor }}>
                {content.statistic?.label || 'Total Efficiency Growth'}
              </div>
              {content.statistic?.context && (
                <div className="text-xs leading-relaxed" style={{ color: theme.textMutedColor }}>
                  {content.statistic.context}
                </div>
              )}
              {content.statistic?.growth && (
                <div className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 px-2.5 py-1 rounded-full mx-auto">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{content.statistic.growth}</span>
                </div>
              )}
            </div>

            <div className="col-span-7">
              <h2
                className="text-3xl font-bold tracking-tight mb-2"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mb-4" style={{ color: theme.primaryColor }}>
                  {content.subtitle}
                </p>
              )}
              {content.bulletPoints && (
                <div className="space-y-3">
                  {content.bulletPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg border flex items-start gap-3 text-xs lg:text-sm"
                      style={{
                        backgroundColor: theme.surfaceColor,
                        borderColor: theme.surfaceBorderColor,
                      }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                        style={{
                          backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                          color: theme.primaryColor,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span style={{ color: theme.textColor }}>{point}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* LAYOUT: TIMELINE */}
        {layout === 'timeline' && (
          <div>
            <div className="mb-6">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {(content.timelineItems || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="p-4 rounded-xl border relative flex flex-col justify-between"
                  style={{
                    backgroundColor: theme.surfaceColor,
                    borderColor: theme.surfaceBorderColor,
                  }}
                >
                  <div>
                    <span
                      className="text-[11px] font-mono font-bold px-2 py-0.5 rounded uppercase"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                        color: theme.primaryColor,
                      }}
                    >
                      {item.phase}
                    </span>
                    <h3 className="font-bold text-sm mt-2 mb-1" style={{ color: theme.textColor }}>
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: theme.textMutedColor }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: COMPARISON */}
        {layout === 'comparison' && (
          <div>
            <div className="mb-5">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: theme.surfaceColor,
                borderColor: theme.surfaceBorderColor,
              }}
            >
              <div
                className="grid grid-cols-12 p-3 font-bold text-xs uppercase tracking-wider border-b"
                style={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                  borderColor: theme.surfaceBorderColor,
                }}
              >
                <div className="col-span-4" style={{ color: theme.textMutedColor }}>
                  Mezon / Feature
                </div>
                <div className="col-span-4" style={{ color: theme.textMutedColor }}>
                  An’anaviy / Option A
                </div>
                <div className="col-span-4 font-bold" style={{ color: theme.primaryColor }}>
                  Zamonaviy / Option B (Tavsiya)
                </div>
              </div>

              {(content.comparisonItems || []).map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="grid grid-cols-12 p-3 text-xs border-b last:border-b-0 items-center"
                  style={{ borderColor: theme.surfaceBorderColor }}
                >
                  <div className="col-span-4 font-semibold" style={{ color: theme.textColor }}>
                    {item.feature}
                  </div>
                  <div className="col-span-4 opacity-75" style={{ color: theme.textMutedColor }}>
                    {item.optionA}
                  </div>
                  <div className="col-span-4 font-medium flex items-center gap-1.5" style={{ color: theme.primaryColor }}>
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.optionB}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: CHART */}
        {layout === 'chart' && (
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-5">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm font-medium mt-1 mb-4" style={{ color: theme.primaryColor }}>
                  {content.subtitle}
                </p>
              )}
              {content.bulletPoints && (
                <ul className="space-y-2 text-xs lg:text-sm">
                  {content.bulletPoints.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: theme.primaryColor }} />
                      <span style={{ color: theme.textColor }}>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div
              className="col-span-7 p-4 rounded-xl border h-64 flex items-center justify-center"
              style={{
                backgroundColor: theme.surfaceColor,
                borderColor: theme.surfaceBorderColor,
              }}
            >
              {content.chartData && content.chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={content.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <XAxis dataKey="label" stroke={theme.textMutedColor} fontSize={10} tickLine={false} />
                    <YAxis stroke={theme.textMutedColor} fontSize={10} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: theme.surfaceColor,
                        borderColor: theme.surfaceBorderColor,
                        borderRadius: '8px',
                        color: theme.textColor,
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {content.chartData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={theme.chartColors[index % theme.chartColors.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-xs" style={{ color: theme.textMutedColor }}>
                  No chart data available
                </div>
              )}
            </div>
          </div>
        )}

        {/* LAYOUT: DIAGRAM */}
        {layout === 'diagram' && (
          <div>
            <div className="mb-6">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
              {(content.diagramNodes || []).map((node, idx) => (
                <React.Fragment key={node.id || idx}>
                  <div
                    className="p-4 rounded-xl border text-center flex flex-col justify-center"
                    style={{
                      backgroundColor: theme.surfaceColor,
                      borderColor: theme.surfaceBorderColor,
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mx-auto mb-2"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                        color: theme.primaryColor,
                      }}
                    >
                      {idx + 1}
                    </div>
                    <div className="font-bold text-xs mb-1" style={{ color: theme.textColor }}>
                      {node.label}
                    </div>
                    {node.description && (
                      <div className="text-[11px] leading-tight" style={{ color: theme.textMutedColor }}>
                        {node.description}
                      </div>
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: ARCHITECTURE */}
        {layout === 'architecture' && (
          <div>
            <div className="mb-5">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div className="space-y-3">
              {(content.architectureLayers && content.architectureLayers.length > 0
                ? content.architectureLayers
                : [
                    {
                      layer: 'Edge & Ingestion Layer',
                      components: ['API Gateway', 'mTLS Proxy', 'Rate Limiter', 'WAF Filter'],
                      protocol: 'HTTP/3 // gRPC',
                      description: 'Low-latency global ingress routing',
                    },
                    {
                      layer: 'AI Core & Neural Execution Engine',
                      components: ['Inference Cluster', 'Model Orchestrator', 'Context Cache', 'Safety Guard'],
                      protocol: 'TensorRT // CUDA',
                      description: 'Distributed model inference and dynamic reasoning',
                    },
                    {
                      layer: 'State & Storage Fabric',
                      components: ['Distributed Vector DB', 'WAL Log Stream', 'Encrypted S3 Blobs'],
                      protocol: 'Zero-Trust Storage',
                      description: 'High-throughput persistent vector indexing',
                    },
                  ]
              ).map((arch, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 relative transition-all"
                  style={{
                    backgroundColor: theme.surfaceColor,
                    borderColor: theme.surfaceBorderColor,
                  }}
                >
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
                      style={{
                        backgroundColor: isDark ? 'rgba(0,240,255,0.08)' : 'rgba(0,0,0,0.04)',
                        borderColor: isDark ? 'rgba(0,240,255,0.2)' : 'rgba(0,0,0,0.1)',
                        color: theme.primaryColor,
                      }}
                    >
                      {idx === 0 ? <Server className="w-4 h-4" /> : idx === 1 ? <Cpu className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold" style={{ color: theme.textColor }}>
                        {arch.layer}
                      </div>
                      {arch.protocol && (
                        <div className="text-[10px] font-mono" style={{ color: theme.primaryColor }}>
                          {arch.protocol}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 flex-1 justify-start md:justify-center">
                    {arch.components.map((comp, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium border"
                        style={{
                          backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                          borderColor: theme.surfaceBorderColor,
                          color: theme.textColor,
                        }}
                      >
                        {comp}
                      </span>
                    ))}
                  </div>

                  {arch.description && (
                    <div className="text-[11px] opacity-75 md:text-right min-w-[150px]" style={{ color: theme.textMutedColor }}>
                      {arch.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: CODE & TERMINAL */}
        {layout === 'code' && (
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-5">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm font-medium mt-1 mb-4" style={{ color: theme.primaryColor }}>
                  {content.subtitle}
                </p>
              )}
              {content.body && (
                <p className="text-xs leading-relaxed mb-4" style={{ color: theme.textMutedColor }}>
                  {content.body}
                </p>
              )}
              {content.bulletPoints && (
                <ul className="space-y-2 text-xs">
                  {content.bulletPoints.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: theme.primaryColor }} />
                      <span style={{ color: theme.textColor }}>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="col-span-7">
              <div
                className="rounded-xl border overflow-hidden shadow-2xl font-mono text-xs"
                style={{
                  backgroundColor: '#060a12',
                  borderColor: theme.surfaceBorderColor,
                }}
              >
                {/* Terminal Header */}
                <div
                  className="px-4 py-2.5 border-b flex items-center justify-between"
                  style={{
                    backgroundColor: '#0d1527',
                    borderColor: theme.surfaceBorderColor,
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="text-[11px] font-mono ml-2 text-slate-400">
                      {content.codeSnippet?.filename || 'system_core.ts'}
                    </span>
                  </div>
                  <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-mono">
                    {content.codeSnippet?.language || 'TYPESCRIPT'}
                  </span>
                </div>

                {/* Code Body */}
                <div className="p-4 text-[11px] leading-relaxed overflow-x-auto text-slate-300">
                  <pre>
                    <code>
                      {content.codeSnippet?.code ||
                        `// Initialize Distributed Neural Orchestration\nconst runtime = new AIEnterpriseCluster({\n  concurrency: 64,\n  zeroTrust: true,\n  vectorIndex: "hnsw-cosine-v4",\n});\n\nawait runtime.deployGuardrails({\n  latencyTargetMs: 12,\n  threatDetection: "autonomous",\n});`}
                    </code>
                  </pre>
                </div>

                {content.codeSnippet?.terminalOutput && (
                  <div className="p-3 border-t bg-black/50 text-[10px] text-cyan-300/90 font-mono">
                    {content.codeSnippet.terminalOutput}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LAYOUT: CHECKLIST */}
        {layout === 'checklist' && (
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-6">
              <h2
                className="text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.headingFont, color: theme.textColor }}
              >
                {content.title}
              </h2>
              {content.subtitle && (
                <p className="text-sm mt-1" style={{ color: theme.textMutedColor }}>
                  {content.subtitle}
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              {(content.checklist || []).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border flex items-center gap-3 text-xs lg:text-sm font-medium"
                  style={{
                    backgroundColor: theme.surfaceColor,
                    borderColor: theme.surfaceBorderColor,
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: theme.primaryColor,
                      color: '#ffffff',
                    }}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span style={{ color: theme.textColor }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LAYOUT: QUOTE */}
        {layout === 'quote' && (
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center justify-center py-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                color: theme.primaryColor,
              }}
            >
              <Quote className="w-6 h-6" />
            </div>

            <p
              className="text-xl lg:text-2xl font-medium italic leading-relaxed mb-6"
              style={{ fontFamily: theme.headingFont, color: theme.textColor }}
            >
              {content.quote?.text || '“Innovation distinguishes between a leader and a follower.”'}
            </p>

            <div>
              <div className="font-bold text-sm" style={{ color: theme.primaryColor }}>
                {content.quote?.author || 'Executive Leadership'}
              </div>
              {content.quote?.role && (
                <div className="text-xs" style={{ color: theme.textMutedColor }}>
                  {content.quote.role}
                </div>
              )}
            </div>
          </div>
        )}

        {/* LAYOUT: CONCLUSION / DEFAULT */}
        {layout === 'conclusion' && (
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center justify-center">
            <h2
              className="text-4xl font-extrabold tracking-tight mb-3"
              style={{ fontFamily: theme.headingFont, color: theme.textColor }}
            >
              {content.title}
            </h2>
            {content.subtitle && (
              <p className="text-base font-medium mb-5" style={{ color: theme.primaryColor }}>
                {content.subtitle}
              </p>
            )}
            {content.body && (
              <p className="text-sm leading-relaxed mb-6 max-w-xl" style={{ color: theme.textMutedColor }}>
                {content.body}
              </p>
            )}
            {content.bulletPoints && (
              <div className="flex flex-wrap justify-center gap-2">
                {content.bulletPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-medium"
                    style={{
                      backgroundColor: theme.surfaceColor,
                      borderColor: theme.surfaceBorderColor,
                      borderWidth: '1px',
                    }}
                  >
                    <Check className="w-3.5 h-3.5" style={{ color: theme.primaryColor }} />
                    <span style={{ color: theme.textColor }}>{point}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Slide Footer */}
      <div
        className="flex items-center justify-between pt-2 border-t text-[11px] font-medium z-10"
        style={{ borderColor: theme.surfaceBorderColor, color: theme.textMutedColor }}
      >
        <span>SlideGenius AI</span>
        <span>{theme.name}</span>
      </div>
    </div>
  );
};

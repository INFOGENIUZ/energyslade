import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, FileText, Clock } from 'lucide-react';
import { Presentation } from '../types/presentation';
import { SlideRenderer } from './SlideRenderer';

interface PresentationViewerProps {
  presentation: Presentation;
  initialSlideIndex?: number;
  onClose: () => void;
}

export const PresentationViewer: React.FC<PresentationViewerProps> = ({
  presentation,
  initialSlideIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialSlideIndex);
  const [showNotes, setShowNotes] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const totalSlides = presentation.slides.length;
  const currentSlide = presentation.slides[currentIndex];

  // Timer ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentIndex < totalSlides - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, totalSlides]);

  return (
    <div className="fixed inset-0 bg-[#050505] text-[#E0E0E0] z-50 flex flex-col justify-between overflow-hidden select-none">
      {/* Slide Screen Area */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-10 relative">
        <div className="w-full max-w-6xl aspect-[16/9] shadow-2xl rounded-3xl overflow-hidden border border-white/10">
          <SlideRenderer
            slide={currentSlide}
            theme={presentation.design}
            slideNumber={currentIndex + 1}
            totalSlides={totalSlides}
          />
        </div>

        {/* Presenter Notes Overlay */}
        {showNotes && (
          <div className="absolute right-8 bottom-24 w-88 max-h-96 bg-[#080808]/95 backdrop-blur-xl border border-white/10 text-white rounded-3xl p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400">
                Speaker Notes
              </span>
              <button
                onClick={() => setShowNotes(false)}
                className="text-white/40 hover:text-white text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              {currentSlide.content.speakerNotes ||
                'Ushbu slayd uchun maxsus eslatma kiritilmagan.'}
            </p>
          </div>
        )}
      </div>

      {/* Floating Control Bar */}
      <div className="h-18 bg-[#080808] border-t border-white/5 px-8 flex items-center justify-between text-white/70">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-white/40">
            <Clock className="w-4 h-4" />
            <span className="text-white font-bold">{formatTimer(seconds)}</span>
          </div>
          <span className="text-white/20">|</span>
          <span className="text-white/40">
            Slide <strong className="text-white font-mono">{currentIndex + 1}</strong> of {totalSlides}
          </span>
        </div>

        {/* Center Arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-white disabled:opacity-20 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] text-white disabled:opacity-20 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right tools */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              showNotes
                ? 'bg-indigo-600 border-indigo-500 text-white'
                : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Notes</span>
          </button>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-rose-950/40 hover:text-rose-400 text-white/60 transition-colors cursor-pointer"
            title="Exit Presentation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

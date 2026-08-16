import React, { useState } from 'react';
import { X, Download, FileText, Image as ImageIcon, CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { Presentation } from '../types/presentation';
import { exportToPPTX, exportToPDF, exportSlideToPNG, exportToJSON } from '../lib/exportUtils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  presentation: Presentation;
  currentSlideIndex: number;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  presentation,
  currentSlideIndex,
}) => {
  const [exportFormat, setExportFormat] = useState<'pptx' | 'pdf' | 'png' | 'json'>('pptx');
  const [isExporting, setIsExporting] = useState(false);
  const [exportStage, setExportStage] = useState<string>('');
  const [isDone, setIsDone] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRunExport = async () => {
    setIsExporting(true);
    setErrorMessage(null);
    setIsDone(false);

    try {
      setExportStage('Preparing slides & assets...');
      await new Promise((r) => setTimeout(r, 600));

      if (exportFormat === 'pptx') {
        setExportStage('Synthesizing PPTX shapes & typography...');
        await exportToPPTX(presentation);
      } else if (exportFormat === 'pdf') {
        setExportStage('Rasterizing vector canvas to PDF...');
        await exportToPDF('editor-slide-canvas-viewport', presentation.title);
      } else if (exportFormat === 'png') {
        setExportStage('Rendering high-res slide image...');
        await exportSlideToPNG(
          'editor-slide-canvas-viewport',
          `${presentation.title}_slide_${currentSlideIndex + 1}`
        );
      } else if (exportFormat === 'json') {
        setExportStage('Encoding project tree JSON...');
        exportToJSON(presentation);
      }

      setExportStage('Export completed successfully!');
      setIsDone(true);
      setTimeout(() => {
        setIsExporting(false);
        onClose();
      }, 1400);
    } catch (err: any) {
      console.error('Export error:', err);
      setErrorMessage(err.message || 'Export failed. Please try again.');
      setIsExporting(false);
    }
  };

  const EXPORT_OPTIONS = [
    {
      id: 'pptx',
      title: 'Microsoft PowerPoint (.pptx)',
      desc: 'Fully editable native shapes, text boxes, and themes in PowerPoint & Keynote.',
      icon: <FileText className="w-5 h-5 text-indigo-400" />,
      tag: 'Recommended',
    },
    {
      id: 'pdf',
      title: 'PDF Document (.pdf)',
      desc: 'High-fidelity document optimized for printing, sending, and boardroom distribution.',
      icon: <Download className="w-5 h-5 text-rose-400" />,
      tag: 'Standard',
    },
    {
      id: 'png',
      title: 'Slide Image (.png)',
      desc: 'Ultra high-resolution image of the currently selected slide for social & web.',
      icon: <ImageIcon className="w-5 h-5 text-emerald-400" />,
      tag: 'Current Slide',
    },
    {
      id: 'json',
      title: 'SlideGenius Data (.json)',
      desc: 'Full raw representation and schema for backups and automation.',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      tag: 'Developer',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-lg bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0]">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono">
                Export Studio
              </div>
              <h3 className="text-base font-bold text-white">Export Presentation</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isExporting}
            className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-30"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <label className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
            Select Output Format
          </label>

          <div className="space-y-2.5">
            {EXPORT_OPTIONS.map((opt) => {
              const isSelected = exportFormat === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => !isExporting && setExportFormat(opt.id as any)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-indigo-600/10 border-indigo-500 shadow-md'
                      : 'bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10 shrink-0 mt-0.5">
                      {opt.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white">{opt.title}</h4>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-white/50 border border-white/5">
                          {opt.tag}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/50 mt-1 leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-600'
                        : 'border-white/20 bg-transparent'
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress / Status feedback */}
          {isExporting && (
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold text-white block truncate">
                  {exportStage}
                </span>
                <span className="text-[10px] text-indigo-300 font-mono">
                  Compiling typography & vector elements...
                </span>
              </div>
            </div>
          )}

          {isDone && (
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-emerald-300">
                Fayl muvaffaqiyatli yuklab olindi!
              </span>
            </div>
          )}

          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 flex items-center gap-3 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
          <span className="text-[11px] font-mono text-white/40">
            {presentation.slides.length} slides ready
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              disabled={isExporting}
              className="px-4 py-2 rounded-xl text-white/50 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleRunExport}
              disabled={isExporting}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-40"
            >
              {isExporting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Export {exportFormat.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

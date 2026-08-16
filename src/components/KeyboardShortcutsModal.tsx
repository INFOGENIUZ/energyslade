import React from 'react';
import { X, Command, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const SHORTCUT_GROUPS = [
    {
      group: 'General & Navigation',
      items: [
        { label: 'Global Search', keys: ['⌘', 'K'] },
        { label: 'Save Presentation', keys: ['⌘', 'S'] },
        { label: 'Keyboard Shortcuts', keys: ['?'] },
        { label: 'Close Modals / Views', keys: ['Esc'] },
      ],
    },
    {
      group: 'Canvas & Slide Editor',
      items: [
        { label: 'Undo', keys: ['⌘', 'Z'] },
        { label: 'Redo', keys: ['⌘', '⇧', 'Z'] },
        { label: 'Next Slide', keys: ['↓'] },
        { label: 'Previous Slide', keys: ['↑'] },
        { label: 'Duplicate Slide', keys: ['⌘', 'D'] },
        { label: 'Delete Slide', keys: ['⌫'] },
      ],
    },
    {
      group: 'Presentation Mode',
      items: [
        { label: 'Next Slide', keys: ['→', 'Space'] },
        { label: 'Previous Slide', keys: ['←'] },
        { label: 'Toggle Speaker Notes', keys: ['N'] },
        { label: 'Exit Fullscreen', keys: ['Esc'] },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0]">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono">
                Speed & Productivity
              </div>
              <h3 className="text-base font-bold text-white">Keyboard Shortcuts</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          {SHORTCUT_GROUPS.map((grp, gIdx) => (
            <div key={gIdx} className="space-y-2.5">
              <h4 className="text-[10px] font-bold uppercase font-mono tracking-wider text-white/40">
                {grp.group}
              </h4>
              <div className="space-y-1.5">
                {grp.items.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
                  >
                    <span className="text-xs text-white/70">{item.label}</span>
                    <div className="flex items-center gap-1">
                      {item.keys.map((k, kIdx) => (
                        <kbd
                          key={kIdx}
                          className="px-2 py-1 rounded bg-white/[0.06] border border-white/10 text-[10px] font-mono font-bold text-white shadow-xs"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex items-center justify-between text-xs">
          <span className="text-white/30 font-mono text-[11px]">
            Press <strong>Esc</strong> anytime to dismiss
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

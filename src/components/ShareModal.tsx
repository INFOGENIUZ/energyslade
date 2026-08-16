import React, { useState } from 'react';
import { X, Copy, Check, Globe, Lock, Users, Link, Shield } from 'lucide-react';
import { Presentation } from '../types/presentation';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  presentation: Presentation;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  presentation,
}) => {
  const [copied, setCopied] = useState(false);
  const [permission, setPermission] = useState<'viewer' | 'editor' | 'commenter'>('viewer');

  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}/#presentation-${presentation.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-lg bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0]">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono">
                Access & Collaboration
              </div>
              <h3 className="text-base font-bold text-white">Share Presentation</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Deck Preview */}
          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
            <div className="min-w-0 flex-1 pr-3">
              <h4 className="text-xs font-bold text-white truncate">{presentation.title}</h4>
              <p className="text-[11px] text-white/40 font-mono mt-0.5">
                {presentation.slides.length} slides • Theme: {presentation.theme}
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
              Live Ready
            </span>
          </div>

          {/* Link Sharing */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
              Public / Team Presentation Link
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Link className="w-3.5 h-3.5 text-white/30 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="w-full pl-9 pr-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-xs text-white font-mono select-all focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                onClick={handleCopy}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Permissions selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
              Audience Permission Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'viewer', label: 'Viewer', desc: 'Can view only' },
                { id: 'commenter', label: 'Commenter', desc: 'Can leave notes' },
                { id: 'editor', label: 'Editor', desc: 'Can edit content' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPermission(p.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    permission === p.id
                      ? 'bg-indigo-600/10 border-indigo-500/50 text-white'
                      : 'bg-white/[0.02] border-white/5 text-white/40 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="text-xs font-bold capitalize">{p.label}</div>
                  <div className="text-[10px] text-white/40 mt-0.5 font-mono">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-white/30 text-[11px] font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>End-to-end encrypted sharing</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

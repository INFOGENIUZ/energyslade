import React, { useState } from 'react';
import { X, User, Sliders, Moon, Shield, CreditCard, Bell, Key, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'appearance' | 'security' | 'billing'>('profile');
  const [themeMode, setThemeMode] = useState<'dark' | 'light' | 'system'>('dark');
  const [autoSave, setAutoSave] = useState(true);
  const [defaultSlideCount, setDefaultSlideCount] = useState(10);
  const [aiCreativity, setAiCreativity] = useState('balanced');
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 1000);
  };

  const TABS = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'preferences', label: 'Preferences', icon: <Sliders className="w-4 h-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Moon className="w-4 h-4" /> },
    { id: 'security', label: 'Security & API', icon: <Shield className="w-4 h-4" /> },
    { id: 'billing', label: 'Billing & Quotas', icon: <CreditCard className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0] flex flex-col md:flex-row min-h-[500px]">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-60 bg-white/[0.01] border-b md:border-b-0 md:border-r border-white/5 p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono mb-4 px-2">
              Workspace Settings
            </div>
            <div className="space-y-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-white/10 text-white font-bold shadow-sm'
                      : 'text-white/40 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 text-[10px] font-mono text-white/30 px-2 hidden md:block">
            PRZNT.AI Studio v2.4
          </div>
        </div>

        {/* Tab Content Panel */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white capitalize">
                {activeTab} Settings
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-1.5">
                    User Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Muhiddin Shamsiddinov"
                    className="w-full text-xs p-3 bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="shamsiddinovmuhiddin763@gmail.com"
                    readOnly
                    className="w-full text-xs p-3 bg-white/[0.01] border border-white/5 rounded-xl text-white/50 focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-1.5">
                    Primary Language for Generated Decks
                  </label>
                  <select className="w-full text-xs p-3 bg-[#080808] border border-white/10 rounded-xl text-white focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="uz">Uzbek (O‘zbekcha)</option>
                    <option value="en">English (US/UK)</option>
                    <option value="ru">Russian (Русский)</option>
                  </select>
                </div>
              </div>
            )}

            {/* PREFERENCES TAB */}
            {activeTab === 'preferences' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between p-3.5 bg-white/[0.02] border border-white/5 rounded-2xl">
                  <div>
                    <h4 className="text-xs font-bold text-white">Continuous Autosave</h4>
                    <p className="text-[11px] text-white/40 mt-0.5">
                      Automatically sync slide changes to local workspace and backend
                    </p>
                  </div>
                  <button
                    onClick={() => setAutoSave(!autoSave)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      autoSave ? 'bg-indigo-600' : 'bg-white/10'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                        autoSave ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-2">
                    Default Slide Count for One-Click Generation
                  </label>
                  <div className="flex gap-2">
                    {[5, 8, 10, 12, 15].map((cnt) => (
                      <button
                        key={cnt}
                        onClick={() => setDefaultSlideCount(cnt)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          defaultSlideCount === cnt
                            ? 'bg-white text-black'
                            : 'bg-white/[0.03] text-white/40 hover:text-white border border-white/5'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-2">
                    AI Content Tone & Structure
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { id: 'concise', label: 'Executive Concise', desc: 'Punchy metrics' },
                      { id: 'balanced', label: 'Balanced', desc: 'Standard narrative' },
                      { id: 'thorough', label: 'Academic Deep', desc: 'Detailed reasoning' },
                    ].map((tone) => (
                      <button
                        key={tone.id}
                        onClick={() => setAiCreativity(tone.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          aiCreativity === tone.id
                            ? 'bg-indigo-600/10 border-indigo-500 text-white'
                            : 'bg-white/[0.02] border-white/5 text-white/40 hover:text-white'
                        }`}
                      >
                        <div className="font-bold">{tone.label}</div>
                        <div className="text-[10px] text-white/40 mt-0.5">{tone.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* APPEARANCE TAB */}
            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <label className="text-xs font-mono uppercase tracking-wider text-white/40 block">
                  Studio Interface Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'dark', label: 'Obsidian Dark', desc: 'High-contrast creative workspace' },
                    { id: 'light', label: 'Editorial Light', desc: 'Crisp day mode canvas' },
                    { id: 'system', label: 'System Sync', desc: 'Match OS preferences' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setThemeMode(mode.id as any)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        themeMode === mode.id
                          ? 'bg-indigo-600/10 border-indigo-500 text-white shadow-md'
                          : 'bg-white/[0.02] border-white/5 text-white/40 hover:text-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{mode.label}</div>
                      <div className="text-[10px] text-white/40 mt-1">{mode.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeTab === 'security' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <Key className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Google Gemini 2.5 API Gateway</h4>
                    <p className="text-[11px] text-white/50 mt-1 leading-relaxed">
                      API inference runs server-side via secured environment credentials. Keys are niemals exposed to client browser runtime.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h4 className="text-xs font-bold text-white mb-1">Session Security</h4>
                  <p className="text-[11px] text-white/50 mb-3">
                    Active session initialized for current workspace container.
                  </p>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    STATUS: SECURE (TLS 1.3)
                  </span>
                </div>
              </div>
            )}

            {/* BILLING TAB */}
            {activeTab === 'billing' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950/40 to-blue-950/20 border border-indigo-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-white">Free Developer Plan</span>
                    <span className="text-[10px] font-mono uppercase bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
                      Active
                    </span>
                  </div>
                  <div className="space-y-2 mt-4 text-xs font-mono">
                    <div className="flex justify-between text-white/70">
                      <span>Monthly Generations Used</span>
                      <strong className="text-white">12 / Unlimited</strong>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[15%]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom actions */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/5">
            {savedToast ? (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Sozlamalar saqlandi</span>
              </span>
            ) : (
              <span className="text-[11px] text-white/30 font-mono">
                Press Save to apply changes
              </span>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-white/50 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-all cursor-pointer shadow-md"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

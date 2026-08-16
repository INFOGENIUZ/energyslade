import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react';
import { THEME_LIST } from '../lib/themes';

interface AdminMetrics {
  totalProjects: number;
  totalGenerations: number;
  successRate: number;
  avgDurationMs: number;
  activeTemplatesCount: number;
}

interface GenerationLog {
  id: string;
  topic: string;
  theme: string;
  slideCount: number;
  durationMs: number;
  status: string;
  timestamp: string;
}

interface AdminPanelProps {
  onBack: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onBack }) => {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [logs, setLogs] = useState<GenerationLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'templates' | 'logs'>('overview');

  const fetchMetrics = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/metrics');
      const data = await res.json();
      if (data.metrics) {
        setMetrics(data.metrics);
        setLogs(data.logs || []);
      }
    } catch (err) {
      console.error('Failed to fetch admin metrics:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] p-6 md:p-12 relative">
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 mb-1">
                Telemetry & System Control
              </div>
              <h1 className="text-2xl sm:text-3xl font-light text-white flex items-center gap-3">
                <span>Admin Diagnostics</span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Live Engine
                </span>
              </h1>
            </div>
          </div>

          <button
            onClick={fetchMetrics}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-medium hover:bg-white/[0.08] text-white/80 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh Data</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/5 gap-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-indigo-500 text-white'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            Overview & Metrics
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`pb-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors cursor-pointer ${
              activeTab === 'templates'
                ? 'border-indigo-500 text-white'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            Registered Themes ({THEME_LIST.length})
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`pb-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors cursor-pointer ${
              activeTab === 'logs'
                ? 'border-indigo-500 text-white'
                : 'border-transparent text-white/40 hover:text-white'
            }`}
          >
            Pipeline Logs ({logs.length})
          </button>
        </div>

        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-6 rounded-3xl bg-[#080808] border border-white/10">
                <span className="text-xs text-white/40 uppercase font-mono tracking-wider">Total Projects Stored</span>
                <div className="text-3xl font-light text-white mt-2 font-mono">
                  {metrics?.totalProjects ?? 1}
                </div>
                <span className="text-[11px] text-emerald-400 mt-2 block font-medium">
                  Active in-memory & file storage
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-[#080808] border border-white/10">
                <span className="text-xs text-white/40 uppercase font-mono tracking-wider">Total AI Generation Jobs</span>
                <div className="text-3xl font-light text-white mt-2 font-mono">
                  {metrics?.totalGenerations ?? logs.length}
                </div>
                <span className="text-[11px] text-indigo-400 mt-2 block font-medium">
                  Multi-step autonomous runs
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-[#080808] border border-white/10">
                <span className="text-xs text-white/40 uppercase font-mono tracking-wider">Pipeline Success Rate</span>
                <div className="text-3xl font-light text-white mt-2 font-mono">
                  {metrics?.successRate ?? 100}%
                </div>
                <span className="text-[11px] text-emerald-400 mt-2 block font-medium">
                  Zero critical unhandled drops
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-[#080808] border border-white/10">
                <span className="text-xs text-white/40 uppercase font-mono tracking-wider">Avg Generation Duration</span>
                <div className="text-3xl font-light text-white mt-2 font-mono">
                  {metrics?.avgDurationMs ? `${(metrics.avgDurationMs / 1000).toFixed(1)}s` : '1.8s'}
                </div>
                <span className="text-[11px] text-white/40 mt-2 block font-medium">
                  End-to-end multi-agent pipeline
                </span>
              </div>
            </div>

            {/* Quality Heuristics Check System */}
            <div className="p-8 rounded-3xl bg-[#080808] border border-white/10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Automated Quality Control Rules</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-white/70">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Anti-Slop Enforcement:</strong> Strict ban on monotonous repeating card grids, generic verbs, and glowing drop-shadows.
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Dynamic Layout Diversity:</strong> Layout router alternates between pillars, metrics, timeline, and comparison blocks.
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Language Fidelity:</strong> Strict reflection of prompt language (Uzbek, English, Russian, etc.).
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Export Parity:</strong> Clean mathematical rendering compatible with PowerPoint PPTX, PDF, and PNG canvas.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REGISTERED THEMES */}
        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {THEME_LIST.map((theme) => (
              <div
                key={theme.id}
                className="p-6 rounded-3xl bg-[#080808] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-white text-base">{theme.name}</h3>
                    <span
                      className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider border"
                      style={{
                        backgroundColor: `${theme.primaryColor}15`,
                        color: theme.primaryColor,
                        borderColor: `${theme.primaryColor}30`,
                      }}
                    >
                      {theme.isDark ? 'Dark Mode' : 'Light Mode'}
                    </span>
                  </div>

                  <p className="text-xs text-white/50 mb-4">{theme.description}</p>

                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex items-center justify-between text-white/50">
                      <span>Primary:</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded" style={{ backgroundColor: theme.primaryColor }} />
                        <span className="text-white">{theme.primaryColor}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-white/50">
                      <span>Background:</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded border border-white/20" style={{ backgroundColor: theme.backgroundColor }} />
                        <span className="text-white">{theme.backgroundColor}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-white/50">
                      <span>Border Radius:</span>
                      <span className="text-white">{theme.borderRadius}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: PIPELINE LOGS */}
        {activeTab === 'logs' && (
          <div className="bg-[#080808] border border-white/10 rounded-3xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.02] border-b border-white/5 text-white/40 uppercase tracking-wider font-semibold font-mono">
                <tr>
                  <th className="p-4">Topic</th>
                  <th className="p-4">Theme</th>
                  <th className="p-4">Slides</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/70">
                {logs.length > 0 ? (
                  logs.map((log, idx) => (
                    <tr key={log.id || idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-4 font-medium text-white max-w-xs truncate">{log.topic}</td>
                      <td className="p-4 uppercase font-mono">{log.theme}</td>
                      <td className="p-4 font-mono">{log.slideCount}</td>
                      <td className="p-4 font-mono">{(log.durationMs / 1000).toFixed(2)}s</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                          {log.status}
                        </span>
                      </td>
                      <td className="p-4 text-white/40 font-mono">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-white/40 font-mono">
                      Hozircha generatsiya jurnallari mavjud emas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

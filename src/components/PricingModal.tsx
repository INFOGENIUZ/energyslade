import React from 'react';
import { X, Check, Sparkles, Zap, Shield, Crown } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan?: (plan: string) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const PLANS = [
    {
      id: 'free',
      name: 'Starter',
      price: '$0',
      period: 'forever free',
      description: 'Ideal for students and rapid single-topic presentations.',
      badge: 'Free Tier',
      highlighted: false,
      features: [
        '5 AI Presentation Generations / month',
        'Standard 30 Production Visual Themes',
        'Direct PPTX & PDF Exports',
        'Real-time Canvas Slide Editor',
        'Speaker Notes Generator',
      ],
      ctaText: 'Current Plan',
      ctaDisabled: true,
    },
    {
      id: 'pro',
      name: 'Professional',
      price: '$18',
      period: 'per month',
      description: 'For executives, consultants, marketers and agency builders.',
      badge: 'Most Popular',
      highlighted: true,
      features: [
        'Unlimited AI Generations',
        'All 30+ Editorial & Academic Themes',
        'Natural Language AI Slide Assistant',
        'High-Resolution 4K PPTX & PDF Export',
        'Custom Brand Color & Font Ingestion',
        'Priority Cloud Inference GPU Queue',
      ],
      ctaText: 'Upgrade to Pro',
      ctaDisabled: false,
    },
    {
      id: 'team',
      name: 'Team & Enterprise',
      price: '$45',
      period: 'per user / month',
      description: 'For organizations needing shared brand libraries and security.',
      badge: 'Enterprise',
      highlighted: false,
      features: [
        'Unlimited Team Workspace Decks',
        'Centralized Brand Asset & Theme Locking',
        'Custom Corporate Blueprint Grids',
        'Dedicated Enterprise Telemetry & SLA',
        'SSO & Granular Permission Controls',
      ],
      ctaText: 'Contact Enterprise',
      ctaDisabled: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#080808] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-6 text-[#E0E0E0] flex flex-col">
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/5 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-indigo-400 font-mono flex items-center gap-1.5 mb-1.5">
              <Crown className="w-3.5 h-3.5" />
              <span>Commercial Plans</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white">
              Predictable, Transparent Pricing
            </h2>
            <p className="text-xs text-white/40 mt-1">
              Choose the plan that fits your presentation and consulting workflow.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plans Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-indigo-950/40 to-neutral-900 border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/10'
                  : 'bg-white/[0.02] border border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-lg">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <span className="text-[10px] font-mono text-white/40 uppercase">
                    {plan.badge}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-black text-white">{plan.price}</span>
                  <span className="text-xs text-white/40 font-mono ml-1.5">
                    / {plan.period}
                  </span>
                </div>

                <p className="text-xs text-white/50 mb-6 leading-relaxed">
                  {plan.description}
                </p>

                <div className="space-y-2.5 pt-4 border-t border-white/5">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-white/70">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  disabled={plan.ctaDisabled}
                  onClick={onClose}
                  className={`w-full py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    plan.highlighted
                      ? 'bg-white hover:bg-neutral-200 text-black shadow-lg'
                      : plan.ctaDisabled
                      ? 'bg-white/5 text-white/30 cursor-default border border-white/5'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

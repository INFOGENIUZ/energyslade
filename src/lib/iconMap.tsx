import React from 'react';
import {
  Cpu,
  Shield,
  Brain,
  TrendingUp,
  Globe,
  BookOpen,
  CheckCircle,
  Zap,
  Target,
  Layers,
  Database,
  Search,
  Award,
  Sparkles,
  BarChart3,
  PieChart,
  Lightbulb,
  Clock,
  Compass,
  FileText,
  HelpCircle,
  Activity,
  LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  cpu: Cpu,
  shield: Shield,
  brain: Brain,
  trendingup: TrendingUp,
  globe: Globe,
  bookopen: BookOpen,
  checkcircle: CheckCircle,
  zap: Zap,
  target: Target,
  layers: Layers,
  database: Database,
  search: Search,
  award: Award,
  sparkles: Sparkles,
  barchart3: BarChart3,
  piechart: PieChart,
  lightbulb: Lightbulb,
  clock: Clock,
  compass: Compass,
  filetext: FileText,
  activity: Activity,
};

export function renderSlideIcon(name?: string, className?: string) {
  if (!name) return <Sparkles className={className || 'w-5 h-5'} />;
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const IconComponent = ICON_MAP[normalized] || Sparkles;
  return <IconComponent className={className || 'w-5 h-5'} />;
}

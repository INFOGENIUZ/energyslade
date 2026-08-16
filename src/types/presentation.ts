export type ThemeId =
  | 'modern'
  | 'academic'
  | 'business'
  | 'minimal'
  | 'creative'
  | 'technology'
  | 'dark'
  | 'corporate'
  | 'education'
  | 'elegant'
  | 'swiss-editorial'
  | 'luxury-black'
  | 'paper-notebook'
  | 'ocean-calm'
  | 'forest-organic'
  | 'fintech-precision'
  | 'medical-precision'
  | 'architectural-mono'
  | 'sunrise-energy'
  | 'corporate-blueprint'
  | 'art-gallery'
  | 'neon-cyber'
  | 'soft-pastel'
  | 'newspaper-daily'
  | 'startup-pitch'
  | 'space-exploration'
  | 'product-showcase'
  | 'data-intelligence'
  | 'japanese-minimal'
  | 'future-office';

export type SlideLayout =
  | 'hero'
  | 'title'
  | 'text'
  | 'image-text'
  | 'text-image'
  | 'three-cards'
  | 'four-cards'
  | 'comparison'
  | 'timeline'
  | 'statistics'
  | 'big-number'
  | 'quote'
  | 'chart'
  | 'diagram'
  | 'architecture'
  | 'code'
  | 'process'
  | 'checklist'
  | 'table'
  | 'section-divider'
  | 'conclusion';

export type ChartType = 'bar' | 'line' | 'pie' | 'donut' | 'area' | 'progress';

export interface ChartDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
  category?: string;
}

export interface SlideCardItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  tag?: string;
  metric?: string;
}

export interface TimelineItem {
  id: string;
  phase: string;
  title: string;
  description: string;
  dateOrOrder?: string;
}

export interface ComparisonItem {
  id: string;
  feature: string;
  optionA: string;
  optionB: string;
  isPositiveA?: boolean;
  isPositiveB?: boolean;
}

export interface DiagramNode {
  id: string;
  label: string;
  description?: string;
  stepNumber?: number;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CodeSnippet {
  code: string;
  language?: string;
  filename?: string;
  terminalOutput?: string;
}

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  protocol?: string;
  description?: string;
}

export interface SlideContent {
  title: string;
  subtitle?: string;
  categoryBadge?: string;
  body?: string;
  bulletPoints?: string[];
  cards?: SlideCardItem[];
  timelineItems?: TimelineItem[];
  comparisonItems?: ComparisonItem[];
  diagramNodes?: DiagramNode[];
  architectureLayers?: ArchitectureLayer[];
  codeSnippet?: CodeSnippet;
  chartType?: ChartType;
  chartData?: ChartDataPoint[];
  tableData?: TableData;
  quote?: {
    text: string;
    author: string;
    role?: string;
  };
  statistic?: {
    value: string;
    label: string;
    context?: string;
    growth?: string;
  };
  checklist?: string[];
  imageUrl?: string;
  imageCaption?: string;
  imagePrompt?: string;
  speakerNotes?: string;
}

export interface SlideDesignOverride {
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  surfaceColor?: string;
}

export interface Slide {
  id: string;
  order: number;
  layout: SlideLayout;
  content: SlideContent;
  designOverride?: SlideDesignOverride;
  aiSuggestedImprovements?: string[];
}

export interface ThemeDesignSystem {
  id: ThemeId;
  name: string;
  description: string;
  tagline: string;
  isDark: boolean;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  surfaceBorderColor: string;
  textColor: string;
  textMutedColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: string;
  badgeStyle: string;
  chartColors: string[];
}

export interface TopicAnalysis {
  subject: string;
  category: string;
  detectedLanguage: string;
  targetAudience: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Executive';
  tone: 'Professional' | 'Inspirational' | 'Academic' | 'Direct' | 'Creative';
  presentationGoal: 'Educational' | 'Persuasive' | 'Informative' | 'Pitch' | 'Strategic';
  visualPriority: 'High' | 'Medium' | 'Balanced';
  keyThemes: string[];
}

export interface Presentation {
  id: string;
  title: string;
  topic: string;
  language: string;
  theme: ThemeId;
  slideCount: number;
  aspectRatio: '16:9';
  analysis?: TopicAnalysis;
  design: ThemeDesignSystem;
  slides: Slide[];
  createdAt: string;
  updatedAt: string;
}

export type GenerationStepId =
  | 'topic_analysis'
  | 'presentation_planning'
  | 'content_generation'
  | 'visual_planning'
  | 'design_generation'
  | 'quality_control'
  | 'final_rendering';

export interface GenerationStepStatus {
  id: GenerationStepId;
  label: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  detail?: string;
}

export interface GenerationJob {
  id: string;
  topic: string;
  slideCount: number;
  theme: ThemeId;
  status: 'initializing' | 'processing' | 'completed' | 'failed';
  currentStepIndex: number;
  steps: GenerationStepStatus[];
  presentation?: Presentation;
  error?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  plan: 'Pro' | 'Enterprise' | 'Starter';
  presentationsCount: number;
}

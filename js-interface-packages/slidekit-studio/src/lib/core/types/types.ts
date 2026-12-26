import type { ComponentType, ReactNode } from 'react';
import type {
  AnimationDirection,
  AnimationEasingId,
  AnimationMotionTargets,
  AnimationName,
  AnimationOrigin,
  AnimationOverlayKind,
  AnimationPhase,
  AnimationPreset,
  AnimationRuntimeConfig,
  AnimationTargetKind,
  AnimationTrigger,
  BuildOrderItemInput,
  BuildStepGroupSummary,
  ComputedBuildTimeline,
  EmphasisAnimationName,
  EntranceAnimationName,
  ExitAnimationName,
  MotionPathAnimationName,
  ParsedNumericDisplay,
  ResolvedAnimationContext,
  ResolvedAnimationDirection,
  ScheduledBuildItem,
  SignatureAnimationName,
} from '../animation/types';
import type { LineRangeBand, Point2D } from '../animation/paths';
import type {
  ResolvedAxisDirection,
  ResolvedTransitionContext,
  SlideStyleTag,
  TransitionAxisDirection,
  TransitionCategory,
  TransitionEasingId,
  TransitionName,
  TransitionOrigin,
  TransitionPreset,
  TransitionRenderMode,
  TransitionRuntimeConfig,
} from '../transitions/types';

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

export type {
  AnimationDirection,
  AnimationEasingId,
  AnimationMotionTargets,
  AnimationName,
  AnimationOrigin,
  AnimationOverlayKind,
  AnimationPhase,
  AnimationPreset,
  AnimationRuntimeConfig,
  AnimationTargetKind,
  AnimationTrigger,
  BuildOrderItemInput,
  BuildStepGroupSummary,
  ComputedBuildTimeline,
  EmphasisAnimationName,
  EntranceAnimationName,
  ExitAnimationName,
  LineRangeBand,
  MotionPathAnimationName,
  ParsedNumericDisplay,
  Point2D,
  ResolvedAnimationContext,
  ResolvedAnimationDirection,
  ResolvedAxisDirection,
  ResolvedTransitionContext,
  ScheduledBuildItem,
  SignatureAnimationName,
  SlideStyleTag,
  TransitionAxisDirection,
  TransitionCategory,
  TransitionEasingId,
  TransitionName,
  TransitionOrigin,
  TransitionPreset,
  TransitionRenderMode,
  TransitionRuntimeConfig,
};

export type SlideTone = 'light' | 'dark';

export type SlideSubjectTag =
  | 'presentation'
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'cs';

export type SlideFlowStage =
  | 'opening'
  | 'theory'
  | 'visual'
  | 'practice'
  | 'closing';

export interface SlideSubjectPreset<TProps extends object = Record<string, unknown>> {
  id: string;
  subject: SlideSubjectTag;
  label: string;
  props: Partial<TProps>;
}

export interface ObjectiveItem {
  id: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  leftValue: string;
  rightValue: string;
}

export interface VisualAnnotation {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export interface DerivationStep {
  id: string;
  label: string;
  formula: string;
  note: string;
}

export interface CodeWalkthroughStep {
  id: string;
  lines: string;
  title: string;
  explanation: string;
}

export interface WorkedExampleStep {
  id: string;
  title: string;
  expression: string;
  explanation: string;
}

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  description: string;
  metric: string;
}

export interface TimelineMilestone {
  id: string;
  marker: string;
  title: string;
  summary: string;
}

export interface AgendaItem {
  id: string;
  index: string;
  title: string;
  description: string;
  duration: string;
}

export interface AnalogyMappingItem {
  id: string;
  intuition: string;
  concept: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
}

// --- New v2 STEM & Presentation Data Contracts ---

export interface DiscussionQuestionItem {
  id: string;
  index: string;
  question: string;
  hint: string;
}

export interface FunctionKeyPoint {
  id: string;
  x: number;
  y: number;
  label: string;
  kind: 'extremum' | 'root' | 'inflection' | 'anchor';
}

export interface FunctionPlotSpec {
  /** Supported built-in safe curve preset or polynomial coefficients. */
  preset: 'cubic-extrema' | 'sine-damped' | 'gaussian-bell' | 'rational-asymptote';
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel?: string;
  yLabel?: string;
  integralRange?: [number, number];
  verticalAsymptoteX?: number;
  keyPoints: FunctionKeyPoint[];
}

export interface PhysicsForceVector {
  id: string;
  symbol: string;
  label: string;
  /** Direction angle in standard mathematical degrees (0 = right, 90 = up, 180 = left, 270 = down). */
  angleDeg: number;
  /** Độ dài tương đối, tỉ lệ với số ghi trong `valueLabel`; hình SVG dựng sẵn kẹp tối thiểu 0,35. */
  magnitude: number;
  valueLabel: string;
  unit: string;
  colorRole?: 'accent' | 'positive' | 'negative' | 'warning' | 'neutral';
}

export interface PhysicsQuantityItem {
  id: string;
  symbol: string;
  name: string;
  value: string;
  unit: string;
  note?: string;
}

export interface ChemEnergyState {
  reactantsLabel: string;
  reactantsEnergy: number;
  transitionLabel: string;
  activationEnergy: number;
  catalyzedActivationEnergy?: number;
  productsLabel: string;
  productsEnergy: number;
  deltaHLabel: string;
  eaLabel: string;
  unit: string;
}

export interface ChemAtomNode {
  id: string;
  element: string;
  /** Normalized SVG coordinates within 440×280 molecular canvas. */
  x: number;
  y: number;
  charge?: string;
  polarity?: 'delta+' | 'delta-';
  highlight?: boolean;
}

export interface ChemBondEdge {
  id: string;
  from: string;
  to: string;
  order: 1 | 2 | 3;
  label?: string;
  dashed?: boolean;
}

export interface AlgorithmTraceFrame {
  id: string;
  stepLabel: string;
  codeLines: string;
  explanation: string;
  values: Array<number | string>;
  pointers: Array<{ index: number; label: string; tone?: 'accent' | 'positive' | 'warning' }>;
  cellStates: Array<'default' | 'active' | 'sorted' | 'eliminated'>;
  invariantNote: string;
}

export type SlidePropFieldType =
  | 'text'
  | 'textarea'
  | 'objectives'
  | 'notations'
  | 'lines'
  | 'comparison-rows'
  | 'annotations'
  | 'pillars'
  | 'milestones'
  | 'agenda-items'
  | 'statistic'
  | 'content-item'
  | 'records'
  | 'analogy-mappings'
  | 'select';

export interface SlidePropFieldOption {
  value: string;
  label: string;
}

export interface SlidePropField {
  key: string;
  label: string;
  type: SlidePropFieldType;
  placeholder?: string;
  maxLength?: number;
  helperText?: string;
  options?: SlidePropFieldOption[];
  /** Các ô chữ của mỗi mục khi `type` là `records`: [khóa, nhãn]. Ô đầu nhận chuỗi viết gọn. */
  itemFields?: readonly (readonly [string, string])[];
  group?: 'header' | 'content' | 'objectives' | 'footer';
}

export interface SlidePurposeStyleSummary {
  id: string;
  style: string;
  styleLabel: string;
  componentName: string;
  tone: SlideTone;
  swatchHex: string;
}

export interface SlidePurposeMeta {
  purpose: string;
  label: string;
  viLabel: string;
  description: string;
  subjects?: SlideSubjectTag[];
  flowStage?: SlideFlowStage;
  styles: SlidePurposeStyleSummary[];
}

export interface SlideRegistryEntry<TProps extends object = Record<string, unknown>> {
  id: string;
  purpose: string;
  purposeLabel: string;
  purposeViLabel: string;
  style: string;
  styleLabel: string;
  componentName: string;
  description: string;
  tone: SlideTone;
  swatchHex: string;
  sourcePath: string;
  tags: string[];
  subjects?: SlideSubjectTag[];
  flowStage?: SlideFlowStage;
  subjectPresets?: SlideSubjectPreset<TProps>[];
  supportsSteps?: boolean;
  component: ComponentType<TProps>;
  defaultProps: TProps;
  propSchema: SlidePropField[];
  buildMdxSnippet: (props: TProps) => string;
  buildJsxSnippet: (props: TProps) => string;
}

export interface SlideDeckProps {
  slides: ReactNode[];
  transition?: TransitionName;
  transitionConfig?: TransitionRuntimeConfig;
  initialSlide?: number;
  syncUrl?: boolean;
  urlParam?: string;
  showControls?: boolean;
  showProgress?: boolean;
  showOverviewButton?: boolean;
  showPrintButton?: boolean;
  printMode?: boolean;
  className?: string;
  onSlideChange?: (slideIndex: number) => void;
  onPrintModeChange?: (enabled: boolean) => void;
}

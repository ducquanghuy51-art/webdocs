import { PRIMITIVE_REGISTRY } from '../../../lib/primitives/shared/registry';
import type {
  PrimitiveCategory,
  PrimitiveOrigin,
  PrimitiveRegistryEntry,
  ResolvedPrimitiveSurface,
} from '../../../lib/primitives/shared/types';

export type PrimitiveOriginFilter = 'all' | PrimitiveOrigin;
export type PrimitiveSurfaceFilter = 'all' | ResolvedPrimitiveSurface;
export type StudioStageMode = 'single' | 'trio' | 'sandbox';
export type StudioDatasetPresetId = 'ml-eval' | 'systems' | 'math';
export type CompositionSandboxId =
  | 'math-lecture'
  | 'product-keynote'
  | 'system-architecture'
  | 'algorithm-eval';

export interface PrimitiveFilterCriteria {
  category: 'all' | PrimitiveCategory;
  origin: PrimitiveOriginFilter;
  surface: PrimitiveSurfaceFilter;
  query: string;
}

export interface CategoryMetaItem {
  id: PrimitiveCategory;
  label: string;
  shortLabel: string;
  count: number;
}

export const PRIMITIVE_CATEGORY_ORDER: PrimitiveCategory[] = [
  'core',
  'data',
  'diagrams',
  'media',
  'signature',
];

export const PRIMITIVE_CATEGORY_LABELS: Record<
  PrimitiveCategory,
  { label: string; shortLabel: string }
> = {
  core: { label: 'Core Academic & Code', shortLabel: 'Core' },
  data: { label: 'Data Visualization', shortLabel: 'Data' },
  diagrams: { label: 'SmartArt Diagrams', shortLabel: 'Diagrams' },
  media: { label: 'Keynote Media & Framing', shortLabel: 'Media' },
  signature: { label: 'Ultra-Aesthetic Signatures', shortLabel: 'Signature' },
};

export const PRIMITIVE_ORIGIN_LABELS: Record<PrimitiveOriginFilter, string> = {
  all: 'Mọi nguồn',
  powerpoint: 'PowerPoint',
  keynote: 'Keynote',
  both: 'PPT + Keynote',
  academic: 'Học thuật',
  signature: 'Signature',
};

export const STUDIO_DATASET_PRESETS: Array<{
  id: StudioDatasetPresetId;
  label: string;
  shortLabel: string;
  domain: string;
}> = [
  { id: 'ml-eval', label: 'Trí tuệ Nhân tạo (ML Eval)', shortLabel: 'ML Eval', domain: 'Đánh giá mô hình & Attention' },
  { id: 'systems', label: 'Hệ thống Phân tán (Systems)', shortLabel: 'Systems', domain: 'Độ trễ, kiến trúc & thông lượng' },
  { id: 'math', label: 'Giải tích & Toán học (Math)', shortLabel: 'Math', domain: 'Định lý, bất biến & hội tụ' },
];

export interface CompositionSandboxMeta {
  id: CompositionSandboxId;
  label: string;
  shortLabel: string;
  recommendedSurface: ResolvedPrimitiveSurface;
  description: string;
  primitiveNames: string[];
  totalSteps: number;
}

export const COMPOSITION_SANDBOX_PRESETS: CompositionSandboxMeta[] = [
  {
    id: 'math-lecture',
    label: 'Bài giảng Toán học',
    shortLabel: 'Bài giảng Toán',
    recommendedSurface: 'editorial',
    description: 'EditorialTheoremCard + SumiInkAnnotation + MarginaliaLayout + LineAreaChart',
    primitiveNames: ['EditorialTheoremCard', 'SumiInkAnnotation', 'MarginaliaLayout', 'LineAreaChart'],
    totalSteps: 3,
  },
  {
    id: 'product-keynote',
    label: 'Báo cáo Sản phẩm',
    shortLabel: 'Báo cáo Sản phẩm',
    recommendedSurface: 'kinetic',
    description: 'BentoShowcaseGrid + KpiMetricTile + DonutGaugeRing + LiquidGlassPanel',
    primitiveNames: ['BentoShowcaseGrid', 'KpiMetricTile', 'DonutGaugeRing', 'LiquidGlassPanel'],
    totalSteps: 3,
  },
  {
    id: 'system-architecture',
    label: 'Kiến trúc Hệ thống',
    shortLabel: 'Kiến trúc Hệ thống',
    recommendedSurface: 'blueprint',
    description: 'BlueprintSpecSheet + ArchitectureNodeCanvas + TerminalBlock',
    primitiveNames: ['BlueprintSpecSheet', 'ArchitectureNodeCanvas', 'TerminalBlock'],
    totalSteps: 4,
  },
  {
    id: 'algorithm-eval',
    label: 'Đánh giá Thuật toán',
    shortLabel: 'Đánh giá Thuật toán',
    recommendedSurface: 'editorial',
    description: 'CodeBlock + ProgressBenchmarkBar + DataTableBlock',
    primitiveNames: ['CodeBlock', 'ProgressBenchmarkBar', 'DataTableBlock'],
    totalSteps: 4,
  },
];

export function getPrimitiveCategoryMeta(
  entries: PrimitiveRegistryEntry<any>[] = PRIMITIVE_REGISTRY,
): CategoryMetaItem[] {
  return PRIMITIVE_CATEGORY_ORDER.map((id) => ({
    id,
    label: PRIMITIVE_CATEGORY_LABELS[id].label,
    shortLabel: PRIMITIVE_CATEGORY_LABELS[id].shortLabel,
    count: entries.filter((item) => item.category === id).length,
  }));
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function filterPrimitives(
  entries: PrimitiveRegistryEntry<any>[],
  criteria: PrimitiveFilterCriteria,
): PrimitiveRegistryEntry<any>[] {
  const normalizedQuery = normalizeSearchText(criteria.query);
  return entries.filter((entry) => {
    if (criteria.category !== 'all' && entry.category !== criteria.category) return false;
    if (criteria.origin !== 'all' && entry.origin !== criteria.origin) return false;
    if (criteria.surface !== 'all' && !entry.recommendedSurfaces.includes(criteria.surface)) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = normalizeSearchText(
      [entry.id, entry.componentName, entry.title, entry.summary, entry.category, entry.origin, ...entry.tags].join(' '),
    );
    return haystack.includes(normalizedQuery);
  });
}

export function resolveRecommendedSurface(
  entry: PrimitiveRegistryEntry<any>,
): ResolvedPrimitiveSurface {
  return entry.recommendedSurfaces[0] ?? 'editorial';
}

export function resolvePrimitiveStepCount(
  entry: PrimitiveRegistryEntry<any>,
  effectiveProps?: Record<string, unknown>,
): number {
  const props = effectiveProps ?? (entry.defaultProps as Record<string, unknown>) ?? {};
  switch (entry.id) {
    case 'equation-derivation':
    case 'process-chevron-flow':
      return Array.isArray(props.steps) ? Math.max(1, props.steps.length) : 3;
    case 'code-block':
    case 'step-item':
    case 'scatter-plot-matrix':
    case 'hierarchy-tree-graph':
    case 'before-after-compare':
      return 3;
    case 'diff-code-block':
      return 2;
    case 'terminal-block':
      return Array.isArray(props.lines) ? Math.max(1, Math.min(4, props.lines.length)) : 3;
    case 'bar-chart-block':
      return Array.isArray(props.categories) ? Math.max(1, props.categories.length) : 4;
    case 'line-area-chart':
      return Array.isArray(props.series) ? Math.max(1, props.series.length) : 3;
    case 'donut-gauge-ring':
      return Array.isArray(props.segments) ? Math.max(1, props.segments.length) : 3;
    case 'data-table-block':
    case 'marginalia-layout':
    case 'blueprint-spec-sheet':
      return Array.isArray(props.rows) ? Math.max(1, props.rows.length) : 4;
    case 'progress-benchmark-bar':
    case 'matrix-quadrant-2x2':
    case 'connector-annotation':
    case 'bento-showcase-grid':
      return Array.isArray(props.items) ? Math.max(1, Math.min(5, props.items.length)) : 4;
    case 'cycle-radial-diagram':
      return Array.isArray(props.nodes) ? Math.max(1, props.nodes.length) : 4;
    case 'venn-overlap-diagram':
      return Array.isArray(props.sets) ? Math.max(2, props.sets.length) : 3;
    case 'timeline-rail':
      return Array.isArray(props.milestones) ? Math.max(1, props.milestones.length) : 4;
    case 'editorial-theorem-card':
      return Array.isArray(props.proofSteps) ? Math.max(1, props.proofSteps.length) : 3;
    case 'focus-spotlight-lens':
      return Array.isArray(props.regions) ? Math.max(1, props.regions.length) : 3;
    case 'architecture-node-canvas':
      return 4;
    case 'live-formula-inspector':
      return Array.isArray(props.terms) ? Math.max(1, props.terms.length) : 4;
    default:
      return 3;
  }
}

function sanitizeJsonProps(props: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || typeof value === 'function') continue;
    if (key === 'children' || key === 'before' || key === 'after') {
      clean[key] = typeof value === 'string' || typeof value === 'number' ? value : '<ReactNode />';
      continue;
    }
    clean[key] = value;
  }
  return clean;
}

export interface PrimitiveExportSnippets {
  jsx: string;
  mdx: string;
  json: string;
  nextjs: string;
}

export function buildPrimitiveExportFormats(
  entry: PrimitiveRegistryEntry<any>,
  effectiveProps: Record<string, unknown>,
  animationName?: string,
): PrimitiveExportSnippets {
  const mergedProps = { ...entry.defaultProps, ...effectiveProps };
  const rawJsx = entry.buildJsxSnippet(mergedProps);
  const rawMdx = entry.buildMdxSnippet(mergedProps);

  const jsx = animationName
    ? `<MotionBlock animation="${animationName}">\n${rawJsx.split('\n').map((l: string) => `  ${l}`).join('\n')}\n</MotionBlock>`
    : rawJsx;

  const mdx = `---\ntitle: "${entry.title}"\n---\n\n${
    animationName ? `<MotionBlock animation="${animationName}">\n  ${rawMdx}\n</MotionBlock>` : rawMdx
  }`;

  const json = JSON.stringify(sanitizeJsonProps(mergedProps), null, 2);
  const importList = animationName ? `${entry.componentName}, MotionBlock` : entry.componentName;

  const nextjs = `'use client';

import { ${importList}, SlideStage } from '@/lib';

export function ${entry.componentName}Slide() {
  return (
    <SlideStage>
      <div className="w-full h-full p-12 flex items-center justify-center">
${jsx.split('\n').map((l: string) => `        ${l}`).join('\n')}
      </div>
    </SlideStage>
  );
}`;

  return { jsx, mdx, json, nextjs };
}

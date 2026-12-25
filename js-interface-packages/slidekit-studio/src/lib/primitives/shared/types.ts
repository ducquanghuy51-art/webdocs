import type { ReactNode } from 'react';

export type PrimitiveCategory =
  | 'core'
  | 'data'
  | 'diagrams'
  | 'media'
  | 'signature';

export type PrimitiveOrigin =
  | 'powerpoint'
  | 'keynote'
  | 'both'
  | 'signature'
  | 'academic';

export type PrimitiveSurface = 'editorial' | 'kinetic' | 'blueprint' | 'inherit';

export type ResolvedPrimitiveSurface = Exclude<PrimitiveSurface, 'inherit'>;

export interface PrimitiveSyntaxPalette {
  plain: string;
  keyword: string;
  string: string;
  number: string;
  comment: string;
  type: string;
  function: string;
  operator: string;
  punctuation: string;
}

export interface PrimitiveSurfaceTokens {
  surface: ResolvedPrimitiveSurface;
  label: string;
  isDark: boolean;
  canvasBg: string;
  panelBg: string;
  panelElevatedBg: string;
  codeBg: string;
  codeHeaderBg: string;
  border: string;
  borderStrong: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentSoft: string;
  accentInk: string;
  positive: string;
  positiveSoft: string;
  negative: string;
  negativeSoft: string;
  warning: string;
  warningSoft: string;
  gridLine: string;
  seriesPalette: readonly [string, string, string, string, string];
  syntax: PrimitiveSyntaxPalette;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radiusPx: number;
}

export type SyntaxTokenType =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'number'
  | 'comment'
  | 'type'
  | 'function'
  | 'operator'
  | 'punctuation';

export interface SyntaxToken {
  type: SyntaxTokenType;
  value: string;
}

export interface DerivationEquationRow {
  /** Optional left-hand side expression (LaTeX). Leave empty to continue aligned under previous operator. */
  lhs?: string;
  /** Relational operator aligned vertically across rows (e.g. `'='`, `'\\le'`, `'\\implies'`, `'\\approx'`). */
  operator?: string;
  /** Right-hand side LaTeX expression. */
  rhs: string;
  /** Optional concise pedagogical explanation shown on the right column. */
  reason?: string;
  /** Marks this row as the concluding or emphasized result. */
  highlight?: boolean;
}

export type CodeDiffLineKind = 'context' | 'added' | 'removed';

export interface CodeDiffLine {
  kind: CodeDiffLineKind;
  oldLineNumber: number | null;
  newLineNumber: number | null;
  text: string;
}

export interface CodeDiffSummary {
  lines: CodeDiffLine[];
  addedCount: number;
  removedCount: number;
  unchangedCount: number;
}

export type TerminalLineKind = 'command' | 'stdout' | 'stderr' | 'success' | 'info';

export interface TerminalLine {
  kind: TerminalLineKind;
  text: string;
  /** Optional prompt override for command lines (defaults to `$`). */
  prompt?: string;
  /** Optional 1-based step index when `stepSync` is enabled. */
  step?: number;
}

export interface PrimitiveDatasetPreset<TProps = Record<string, unknown>> {
  id: string;
  label: string;
  props: Partial<TProps>;
}

export interface PrimitiveCategoryMeta {
  id: PrimitiveCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PrimitiveRegistryEntry<TProps = Record<string, unknown>> {
  id: string;
  componentName: string;
  title: string;
  category: PrimitiveCategory;
  origin: PrimitiveOrigin;
  recommendedSurfaces: ResolvedPrimitiveSurface[];
  supportsStepSync: boolean;
  supportsMotionLineDraw: boolean;
  supportsMagicMove: boolean;
  summary: string;
  tags: string[];
  defaultProps: TProps;
  datasetPresets?: PrimitiveDatasetPreset<TProps>[];
  buildJsxSnippet: (props: TProps) => string;
  buildMdxSnippet: (props: TProps) => string;
  /** Optional extra hint for catalog previews. */
  previewNote?: ReactNode;
}

// ============================================================================
// P2 Data Visualization Contracts (Charts, Tables, KPI, Benchmarks)
// ============================================================================

export interface NiceScaleTicks {
  min: number;
  max: number;
  step: number;
  ticks: number[];
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r2: number;
}

export interface BarChartSeries {
  id: string;
  label: string;
  values: number[];
  /** Optional color override; defaults to `tokens.seriesPalette[index]`. */
  color?: string;
}

export interface LineChartSeries {
  id: string;
  label: string;
  values: number[];
  /** Optional color override; defaults to `tokens.seriesPalette[index]`. */
  color?: string;
  /** Optional dashed stroke style for reference/baseline series. */
  dashed?: boolean;
}

export interface DonutSegment {
  id: string;
  label: string;
  value: number;
  /** Optional short descriptor (e.g., `"42.5 ms"` or `"1.8 GB"`). */
  detail?: string;
  color?: string;
}

export interface ScatterPoint {
  id: string;
  label?: string;
  x: number;
  y: number;
  /** Optional bubble radius weight (mapped smoothly within [4, 14]px). */
  size?: number;
  /** Optional group name for multi-series color coding. */
  group?: string;
  /** Marks point for direct label callout and emphasis. */
  highlight?: boolean;
}

export interface DataTableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  /** Enables monospace `tabular-nums` alignment for numeric metrics. */
  numeric?: boolean;
  /** Optional inline micro-bar rendered behind numeric values when set to positive max value. */
  inlineBarMax?: number;
  /** Optional unit suffix appended to numeric values (e.g. `"%"`, `"ms"`). */
  unit?: string;
  /** Optional width hint (CSS value such as `"28%"` or `"110px"`). */
  width?: string;
}

export interface DataTableRow {
  id: string;
  cells: Record<string, string | number>;
  /** Marks row as visually emphasized (e.g., proposed method or summary). */
  emphasis?: boolean;
}

export interface KpiMetricItem {
  id: string;
  label: string;
  /** Numeric or pre-formatted value (e.g. `94.6`, `"12.4 ms"`, `"99.98%"`). */
  value: number | string;
  /** Optional unit shown beside value if `value` is numeric. */
  unit?: string;
  /** Explicit delta label (e.g. `"+18.4%"`, `"-42 ms"`). */
  delta?: string;
  /** Semantic direction paired with explicit triangle glyph (never hue-only). */
  trend?: 'up' | 'down' | 'neutral';
  /** Optional context caption (e.g. `"so với baseline v1"`). */
  caption?: string;
  /** Optional sparkline numeric samples for inline mini trend curve. */
  sparkline?: number[];
  /** Emphasizes this tile with accent numeral tint. */
  highlight?: boolean;
}

export interface BenchmarkBarItem {
  id: string;
  label: string;
  value: number;
  /** Optional subtitle or hardware/parameter note (e.g. `"7B · FP16"`). */
  meta?: string;
  /** Optional formatted value override; defaults to `formatMetricValue`. */
  displayValue?: string;
  /** Emphasizes this method as the primary/leading result. */
  highlight?: boolean;
  /** Optional bar color override. */
  color?: string;
}

// ============================================================================
// P3 SmartArt Diagrams & Keynote Media Contracts (13 primitives)
// ============================================================================

export interface ProcessFlowStep {
  id: string;
  label: string;
  description?: string;
  meta?: string;
}

export interface HierarchyTreeNode {
  id: string;
  label: string;
  subtitle?: string;
  accent?: boolean;
  children?: HierarchyTreeNode[];
}

export interface PositionedTreeNode {
  id: string;
  label: string;
  subtitle?: string;
  accent?: boolean;
  depth: number;
  x: number;
  y: number;
}

export interface PositionedTreeEdge {
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface HierarchyTreeLayout {
  nodes: PositionedTreeNode[];
  edges: PositionedTreeEdge[];
  maxDepth: number;
}

export interface CycleStageItem {
  id: string;
  label: string;
  detail?: string;
}

export interface RadialPositionedNode {
  index: number;
  x: number;
  y: number;
  angleDeg: number;
}

export interface QuadrantPointItem {
  id: string;
  label: string;
  /** Horizontal coordinate in [0, 100] (left to right). */
  x: number;
  /** Vertical coordinate in [0, 100] (bottom to top). */
  y: number;
  detail?: string;
  highlight?: boolean;
}

export interface VennSetItem {
  id: string;
  label: string;
  items?: string[];
  color?: string;
}

export interface TimelineMilestoneItem {
  id: string;
  date: string;
  title: string;
  detail?: string;
  phase?: string;
  highlight?: boolean;
}

export type ConnectorAnnotationKind = 'straight' | 'curved' | 'elbow' | 'brace';

export interface ConnectorAnnotationItem {
  id: string;
  kind?: ConnectorAnnotationKind;
  from: { x: number; y: number };
  to: { x: number; y: number };
  label?: string;
  labelPosition?: 'start' | 'mid' | 'end';
  arrowEnd?: boolean;
  dotStart?: boolean;
  color?: string;
  step?: number;
}

export type MediaMaskShape = 'rounded' | 'arch' | 'diagonal' | 'circle' | 'chamfer';

export type DeviceFrameType = 'browser' | 'laptop' | 'phone' | 'tablet';

export type CalloutSemanticKind = 'definition' | 'intuition' | 'warning' | 'insight' | 'note';

export interface FootnoteReferenceItem {
  id: string;
  marker?: string;
  text: string;
}

// ============================================================================
// P4 Ultra-Aesthetic Signature Primitive Contracts (9 primitives)
// ============================================================================

export interface MarginaliaRowItem {
  id: string;
  /** Main 68% editorial body prose or formula description. */
  body: string;
  /** Optional KaTeX inline/display expression rendered inside the main column. */
  latex?: string;
  /** Optional short marker index (e.g. `"1"`, `"2"` or `"§2.1"`). */
  marker?: string;
  /** Synchronized margin note aligned directly beside the main column row. */
  noteTitle?: string;
  note: string;
}

export type SumiInkVariant = 'underline' | 'circle' | 'bracket' | 'highlight';

export type BentoLayoutPreset = 'hero-left' | 'top-banner' | 'four-quad' | 'asymmetric-5';

export interface BentoShowcaseItem {
  id: string;
  eyebrow?: string;
  title: string;
  metric?: string;
  subtitle?: string;
  accent?: boolean;
  /** Optional custom React content rendered inside the Bento tile. */
  content?: ReactNode;
}

export interface BentoCellGeometry {
  colSpan: number;
  rowSpan: number;
}

export interface SpotlightRegion {
  id: string;
  /** Left edge percentage in [0, 100]. */
  x: number;
  /** Top edge percentage in [0, 100]. */
  y: number;
  /** Width percentage in [4, 100]. */
  width: number;
  /** Height percentage in [4, 100]. */
  height: number;
  label: string;
  detail?: string;
  labelSide?: 'top' | 'bottom' | 'left' | 'right';
}

export interface SpecSheetRow {
  id: string;
  code?: string;
  parameter: string;
  value: string;
  tolerance?: string;
  unit?: string;
  highlight?: boolean;
}

export interface ArchNodeItem {
  id: string;
  label: string;
  subtitle?: string;
  /** Zero-based architectural tier (0 = Client, 1 = Edge, 2 = Compute, 3 = Storage). */
  layer: number;
  accent?: boolean;
}

export interface ArchEdgeItem {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  step?: number;
}

export interface PositionedArchNode extends ArchNodeItem {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PositionedArchEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  step?: number;
  path: string;
  waypoints: Array<{ x: number; y: number }>;
  labelPos: { x: number; y: number };
}

export interface ArchitectureDagLayout {
  nodes: PositionedArchNode[];
  edges: PositionedArchEdge[];
  layerHeaders: Array<{ layer: number; x: number }>;
}

export interface FormulaExpressionPart {
  /** LaTeX fragment rendered inline as part of the full equation. */
  latex: string;
  /** Optional term ID linking this fragment to an interactive intuition card. */
  termId?: string;
}

export interface FormulaTokenTerm {
  id: string;
  /** Short KaTeX symbol preview shown inside the intuition card header. */
  symbolLatex: string;
  label: string;
  description: string;
  /** Optional explicit palette index (0..4) into `tokens.seriesPalette`. */
  colorIndex?: number;
}




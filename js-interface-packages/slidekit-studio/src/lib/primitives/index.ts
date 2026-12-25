// Animation UI Primitives (5 components)
export {
  AnimationOverlayLayer,
  OdometerRollContent,
  type AnimationOverlayLayerProps,
  type OdometerRollContentProps,
  MotionBlock,
  type MotionBlockProps,
  KineticText,
  type KineticTextMode,
  type KineticTextProps,
  SvgPathDraw,
  type SvgPathDrawProps,
  MotionPathTrack,
  type MotionPathTrackMode,
  type MotionPathTrackProps,
} from './animation';

// 5 Core Primitive Groups (Typography, Code, Surfaces, Overlays, Media) + Effects
export {
  MathBlock,
  type MathBlockProps,
  EquationDerivation,
  type EquationDerivationProps,
} from './typography';
export {
  CodeBlock,
  type CodeBlockProps,
} from './code';
export {
  DiagramFrame,
  type DiagramFrameProps,
  LiquidGlassPanel,
  type LiquidGlassPanelProps,
  BlueprintSpecSheet,
  type BlueprintSpecSheetProps,
  EditorialTheoremCard,
  type EditorialTheoremCardProps,
} from './surfaces';
export {
  CalloutBox,
  type CalloutBoxProps,
  QuotePullBlock,
  type QuotePullBlockProps,
  FootnoteReferenceBar,
  type FootnoteReferenceBarProps,
  StepItem,
  type StepItemMode,
  type StepItemProps,
  SumiInkAnnotation,
  type SumiInkAnnotationProps,
} from './overlays';
export {
  MediaMaskFrame,
  type MediaMaskFrameProps,
  DeviceMockupFrame,
  type DeviceMockupFrameProps,
  BeforeAfterCompare,
  type BeforeAfterCompareProps,
} from './media';
export {
  FocusSpotlightLens,
  type FocusSpotlightLensProps,
} from './effects';

// Extended Slide Primitives (Diagrams, Signatures)
export {
  ProcessChevronFlow,
  type ProcessChevronFlowProps,
  HierarchyTreeGraph,
  type HierarchyTreeGraphProps,
  CycleRadialDiagram,
  type CycleRadialDiagramProps,
  MatrixQuadrant2x2,
  type MatrixQuadrant2x2Props,
  VennOverlapDiagram,
  type VennOverlapDiagramProps,
  TimelineRail,
  type TimelineRailProps,
  ConnectorAnnotation,
  type ConnectorAnnotationProps,
} from './diagrams';
export {
  MarginaliaLayout,
  type MarginaliaLayoutProps,
  BentoShowcaseGrid,
  type BentoShowcaseGridProps,
  ArchitectureNodeCanvas,
  type ArchitectureNodeCanvasProps,
  LiveFormulaInspector,
  type LiveFormulaInspectorProps,
} from './signatures';

// Shared Metadata, Tokens, Registry, Types & Utilities
export {
  resolvePrimitiveTokens,
  getEffectivePrimitiveTokens,
  buildPrimitiveSurfaceCssVars,
  PRIMITIVE_CATEGORY_META,
  PRIMITIVE_SURFACE_TOKENS,
  PRIMITIVE_SURFACE_LIST,
} from './shared/tokens';
export {
  getPrimitiveById,
  getPrimitivesByCategory,
  getPrimitiveCategoryCounts,
  PRIMITIVE_REGISTRY,
} from './shared/registry';
export {
  type PrimitiveCategory,
  type PrimitiveOrigin,
  type PrimitiveSurface,
  type ResolvedPrimitiveSurface,
  type PrimitiveSyntaxPalette,
  type PrimitiveSurfaceTokens,
  type PrimitiveDatasetPreset,
  type PrimitiveCategoryMeta,
  type PrimitiveRegistryEntry,
} from './shared/types';
export {
  type SyntaxTokenType,
  type SyntaxToken,
  type CodeDiffLineKind,
  type CodeDiffLine,
  type CodeDiffSummary,
  type TerminalLineKind,
  type TerminalLine,
} from './code/types';
export {
  type DerivationEquationRow,
} from './typography/types';
export {
  type NiceScaleTicks,
  type LinearRegressionResult,
  type BarChartSeries,
  type LineChartSeries,
  type DonutSegment,
  type ScatterPoint,
  type DataTableColumn,
  type DataTableRow,
  type KpiMetricItem,
  type BenchmarkBarItem,
} from './shared/charts/types';
export {
  type ProcessFlowStep,
  type HierarchyTreeNode,
  type PositionedTreeNode,
  type PositionedTreeEdge,
  type HierarchyTreeLayout,
  type CycleStageItem,
  type RadialPositionedNode,
  type QuadrantPointItem,
  type VennSetItem,
  type TimelineMilestoneItem,
  type ConnectorAnnotationKind,
  type ConnectorAnnotationItem,
} from './diagrams/types';
export {
  type MediaMaskShape,
  type DeviceFrameType,
} from './media/types';
export {
  type CalloutSemanticKind,
  type FootnoteReferenceItem,
  type SumiInkVariant,
} from './overlays/types';
export {
  type MarginaliaRowItem,
  type BentoLayoutPreset,
  type BentoShowcaseItem,
  type BentoCellGeometry,
  type ArchNodeItem,
  type ArchEdgeItem,
  type PositionedArchNode,
  type PositionedArchEdge,
  type ArchitectureDagLayout,
  type FormulaExpressionPart,
  type FormulaTokenTerm,
} from './signatures/types';
export {
  type SpotlightRegion,
} from './effects/types';
export {
  type SpecSheetRow,
} from './surfaces/types';
export {
  parseHighlightLines,
  resolveStepHighlightLines,
  tokenizeCodeLine,
  computeCodeDiffLines,
  type LineHighlightSpec,
} from './code/utils';
export {
  renderKatexToHtml,
  resolveAspectRatioValue,
  polarToCartesian,
  describeSvgArc,
  type DiagramAspectRatio,
  type RenderedKatexResult,
  type ChartPoint2D,
} from './shared/utils';
export {
  computeNiceTicks,
  buildLinearPath,
  buildMonotoneSplinePath,
  buildAreaPath,
  computeLinearRegression,
  formatMetricValue,
} from './shared/charts/utils';
export {
  layoutHierarchyTree,
  computeRadialNodes,
  buildConnectorCurve,
  buildBracePath,
  computeVennLayout,
  type VennCircleGeometry,
} from './diagrams/utils';
export {
  buildSumiInkPath,
} from './overlays/utils';
export {
  resolveBentoCellSpans,
  layoutArchitectureDag,
} from './signatures/utils';
export {
  resolveSpotlightCallout,
} from './effects/utils';

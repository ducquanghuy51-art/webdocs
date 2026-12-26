// Animation UI Primitives (5 components)
export {
  AnimationOverlayLayer,
  OdometerRollContent,
  type AnimationOverlayLayerProps,
  type OdometerRollContentProps,
  SlideMotionBlock,
  type SlideMotionBlockProps,
  SlideKineticText,
  type SlideKineticTextMode,
  type SlideKineticTextProps,
  SlideSvgPathDraw,
  type SlideSvgPathDrawProps,
  SlideMotionPathTrack,
  type SlideMotionPathTrackMode,
  type SlideMotionPathTrackProps,
} from './animation';

// 5 Core Primitive Groups (Typography, Code, Surfaces, Overlays, Media) + Effects
export {
  SlideMathBlock,
  type SlideMathBlockProps,
  SlideRichMathText,
  type SlideRichMathTextProps,
  SlideScientificNumber,
  type SlideScientificNumberProps,
  SlideAnnotatedEquation,
  type SlideAnnotatedEquationProps,
  SlideEquationDerivation,
  type SlideEquationDerivationProps,
} from './typography';
export {
  SlideCodeBlock,
  type SlideCodeBlockProps,
} from './code';
export {
  SlideDiagramFrame,
  type SlideDiagramFrameProps,
  SlideSurfaceCard,
  type SlideSurfaceCardProps,
  SlideSpecSheet,
  type SlideSpecSheetProps,
  SlideTheoremCard,
  type SlideTheoremCardProps,
} from './surfaces';
export {
  SlideCallout,
  type SlideCalloutProps,
  SlideQuoteBlock,
  type SlideQuoteBlockProps,
  SlideSectionHeader,
  type SlideSectionHeaderProps,
  SlideFootnoteReferenceBar,
  type SlideFootnoteReferenceBarProps,
  SlideStepItem,
  type SlideStepItemMode,
  type SlideStepItemProps,
  SlideSumiInkAnnotation,
  type SlideSumiInkAnnotationProps,
} from './overlays';
export {
  SlideMediaFrame,
  type SlideMediaFrameProps,
  SlideDeviceMockupFrame,
  type SlideDeviceMockupFrameProps,
  SlideBeforeAfterCompare,
  type SlideBeforeAfterCompareProps,
} from './media';
export {
  SlideFocusSpotlightLens,
  type SlideFocusSpotlightLensProps,
} from './effects';

// Extended Slide Primitives (Diagrams, Signatures)
export {
  SlideProcessChevronFlow,
  type SlideProcessChevronFlowProps,
  SlideHierarchyTreeGraph,
  type SlideHierarchyTreeGraphProps,
  SlideCycleRadialDiagram,
  type SlideCycleRadialDiagramProps,
  SlideMatrixQuadrant2x2,
  type SlideMatrixQuadrant2x2Props,
  SlideVennOverlapDiagram,
  type SlideVennOverlapDiagramProps,
  SlideTimelineRail,
  type SlideTimelineRailProps,
  SlideConnectorAnnotation,
  type SlideConnectorAnnotationProps,
} from './diagrams';
export {
  SlideMarginaliaLayout,
  type SlideMarginaliaLayoutProps,
  SlideBentoShowcaseGrid,
  type SlideBentoShowcaseGridProps,
  SlideArchitectureNodeCanvas,
  type SlideArchitectureNodeCanvasProps,
  SlideLiveFormulaInspector,
  type SlideLiveFormulaInspectorProps,
} from './signatures';

// Shared Metadata, Tokens, Registry, Types & Utilities
export {
  PRIMITIVE_CATEGORY_META,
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
  type PositionedTreeNode,
  type PositionedTreeEdge,
  type HierarchyTreeLayout,
  type RadialPositionedNode,
} from './diagrams/types';
export {
  type MediaMaskShape,
  type DeviceFrameType,
} from './media/types';
export {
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

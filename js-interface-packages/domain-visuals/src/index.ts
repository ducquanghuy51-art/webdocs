export * from './theme.js';
export * from './math/index.js';
export * from './physics/index.js';
export * from './chemistry/index.js';
export * from './charts/index.js';
export * from './code/index.js';
export * from './adapters/index.js';
export * from './schemas/index.js';
export {
  estimateMathBox,
  renderKatexHtml,
  SvgMathLabel,
  type EstimatedMathBox,
  type SvgMathLabelProps,
} from './math-label.js';
export * from './geometry-utils.js';
export * from './label-layout.js';
export * from './figure-colors.js';
export { ArrowMarker, SvgFrame, fmtNum, niceTicks, useSvgId, type SvgFrameProps } from './svg-frame.js';
export { FigureNotice, type FigureNoticeProps } from './figure-notice.js';
export { FigureErrorBoundary, type FigureErrorBoundaryProps } from './figure-error-boundary.js';
export { defineDomainVisualView, type DomainVisualDrawProps } from './domain-visual-view.js';
export {
  CORE_RENDERER_REGISTRY,
  getCoreRenderer,
  type CoreRendererDomain,
  type CoreRendererEntry,
} from './renderers/index.js';
export {
  CANONICAL_UNIFIED_LESSONS,
  compileLessonForMedium,
  validateUnifiedLesson,
  type CompileMediumOptions,
  type CompiledLessonBlock,
  type CompiledMediumLesson,
  type UnifiedLessonSpec,
  type UnifiedLessonVisualBlock,
} from './lessons/index.js';
export {
  DOMAIN_CATALOG_METADATA,
  getDomainCatalogItem,
  getDomainCatalogByDomain,
  type DomainCatalogItem,
  type DomainCatalogPropDoc,
} from './catalog.js';

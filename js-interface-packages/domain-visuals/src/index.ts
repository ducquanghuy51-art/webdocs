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
export {
  CoreSvgCanvas,
  resolveRendererContext,
  CORE_RENDERER_REGISTRY,
  getCoreRenderer,
  type CoreRendererContext,
  type CoreRendererDomain,
  type CoreRendererEntry,
  type CoreSvgCanvasProps,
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

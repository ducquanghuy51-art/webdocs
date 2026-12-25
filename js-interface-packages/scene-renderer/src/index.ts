export const SCENE_RENDERER_CONTRACT_VERSION = '0.1.0';

export type {
  CanonicalThemeId,
  CanonicalThemeSpec,
  FastComputeDomain,
  FastComputePackageId,
  FastComputePackageMeta,
  HitTestResult,
  InterfaceMedium,
  InterfaceThemeName,
  LatexLabel,
  Point2D,
  SceneIR,
  SceneLatexOverlayConfig,
  SceneLayer,
  ScenePlaybackState,
  SceneViewportConfig,
  SceneViewportMetrics,
  ThemeId,
  ThemeSpec,
  UnifiedLatexOverlayItem,
  UnifiedSceneRendererProps,
  UnifiedThemeResolution,
  Viewport,
} from './types.js';

export {
  FAST_COMPUTE_PACKAGE_IDS,
  FAST_COMPUTE_PACKAGES,
  isFastComputePackageId,
} from './types.js';

export {
  computeAspectLockedScale,
  projectScenePoint,
  resolveSceneViewportMetrics,
} from './viewport.js';

export {
  CANONICAL_THEMES,
  INTERFACE_TO_FAST_THEME,
  assertThemeWcagAa,
  isCanonicalThemeId,
  isInterfaceThemeName,
  resolveCanonicalTheme,
  resolveUnifiedTheme,
} from './theme-bridge.js';
export { CANONICAL_THEME_IDS } from './types.js';

export {
  computePrimitiveReveal,
  resolveScenePlayback,
  sliceSceneByStep,
} from './playback.js';
export type { PrimitiveRevealState } from './playback.js';

export { extractLatexOverlays } from './latex-overlay.js';
export { hitTestUnifiedScene } from './hit-test.js';
export { UnifiedSceneView } from './UnifiedSceneView.js';
export {
  isAnyFastError,
  formatFastErrorMessage,
  FastComputeErrorBox,
  type FastComputeErrorBoxProps,
} from './error-box.js';
export {
  FastTableView,
  type FastTableAlign,
  type FastTableCell,
  type FastTableData,
  type FastTableViewProps,
} from './fast-table-view.js';
export {
  safeRunFastCompute,
  type ComputeResultEnvelope,
  type SafeComputeResult,
} from './compute-runner.js';

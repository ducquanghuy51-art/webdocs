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
} from './types';

export {
  FAST_COMPUTE_PACKAGE_IDS,
  FAST_COMPUTE_PACKAGES,
  isFastComputePackageId,
} from './types';

export {
  computeAspectLockedScale,
  projectScenePoint,
  resolveSceneViewportMetrics,
} from './viewport';

export {
  CANONICAL_THEMES,
  INTERFACE_TO_FAST_THEME,
  assertThemeWcagAa,
  isCanonicalThemeId,
  isInterfaceThemeName,
  resolveCanonicalTheme,
  resolveUnifiedTheme,
} from './theme-bridge';
export { CANONICAL_THEME_IDS } from './types';

export {
  computePrimitiveReveal,
  resolveScenePlayback,
  sliceSceneByStep,
} from './playback';
export type { PrimitiveRevealState } from './playback';

export { extractLatexOverlays } from './latex-overlay';
export { hitTestUnifiedScene } from './hit-test';
export { UnifiedSceneView } from './UnifiedSceneView';
export {
  isAnyFastError,
  formatFastErrorMessage,
  FastComputeErrorBox,
  type FastComputeErrorBoxProps,
} from './error-box';
export {
  FastTableView,
  type FastTableAlign,
  type FastTableCell,
  type FastTableData,
  type FastTableViewProps,
} from './fast-table-view';
export {
  safeRunFastCompute,
  type ComputeResultEnvelope,
  type SafeComputeResult,
} from './compute-runner';

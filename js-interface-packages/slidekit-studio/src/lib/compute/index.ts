export {
  SLIDE_TO_FAST_THEME_ID,
  resolveFastThemeId,
  getSlideFastThemeSpec,
  checkSlideFastThemeContrast,
  type FastThemeId,
  type FastThemeSpec,
  type SlideComputeStyleId,
} from './theme/theme-mapper';

export {
  FastSceneView,
  type FastSceneViewProps,
} from './views/fast-scene-view';
export {
  FastTableView,
  type FastTableViewProps,
} from './views/fast-table-view';

export {
  COMPUTE_STYLE_TO_SURFACE,
  extractInteractiveSceneMetadata,
  convertFastTableToBlockData,
  parseFastStatsCsv,
  SLIDE_DOMAIN_ADAPTERS,
  buildSlideDomainProps,
  type SlideDomainAdapterKey,
} from './runtime/scene-helpers';

export {
  computeFastCalcPlot,
  computeFastCalcIntegralVisual,
  computeFastGeoFigure,
  computeFastGeo3dCube,
  computeFastGraphTrace,
  computeFastStatsSummary,
  type FastCalcPlotOptions,
  type FastCalcPlotOutput,
  type IntegralVisualPreset,
  type FastGeoTheoremOptions,
  type FastGeoTheoremOutput,
  type FastGraphDijkstraOptions,
  type FastGraphTraceOutput,
  type FastStatsChartOptions,
  type FastStatsChartOutput,
} from './engines/math';
export {
  computeFastMechanicsProjectile,
  computeFastThermoCarnot,
  computeFastEmWave,
  computeFastNuclearBohr,
  type FastMechanicsProjectileOptions,
  type FastMechanicsProjectileOutput,
  type FastThermoCarnotOptions,
  type FastThermoCarnotOutput,
  type FastEmWaveOptions,
  type FastEmWaveOutput,
  type FastNuclearBohrOptions,
  type FastNuclearBohrOutput,
} from './engines/physics';
export {
  computeFastGeneralBohr,
  computeFastInorganicComplex,
  computeFastOrganicMolecule,
  computeFastAppliedCft,
  type FastGeneralBohrOptions,
  type FastGeneralBohrOutput,
  type FastInorganicComplexOptions,
  type FastInorganicComplexOutput,
  type FastOrganicMoleculeOptions,
  type FastOrganicMoleculeOutput,
  type FastAppliedCftOptions,
  type FastAppliedCftOutput,
} from './engines/chemistry';

export type ShowcaseAudience = 'end-user' | 'author-advanced' | 'dev-backend';

export type ShowcaseRole =
  | 'template'
  | 'widget'
  | 'layout'
  | 'stage'
  | 'layer'
  | 'effect'
  | 'motion'
  | 'runtime'
  | 'bridge';

export type FastPackageId =
  | 'fastcalc'
  | 'fastgeo'
  | 'fastgraph'
  | 'faststats'
  | 'fastmechanicdynamics'
  | 'fastthermodynamics'
  | 'fastelectromagnetics'
  | 'fastnuclearquantum'
  | 'fastgeneralchemistry'
  | 'fastinorganicchemistry'
  | 'fastorganicchemistry'
  | 'fastappliedchemistry'
  | 'standalone';

export type SourceSlotId =
  | 'core'
  | 'layouts'
  | 'primitives'
  | 'domains'
  | 'compute'
  | 'video'
  | 'examples';

export type CompatibilityTier =
  | 'canonical-cross-studio'
  | 'native-remotion'
  | 'backend-infra';

export interface ShowcaseClassification {
  audience: ShowcaseAudience;
  role: ShowcaseRole;
  compatiblePackages: readonly FastPackageId[];
  compatibleCommands: readonly string[];
  sourceSlot: SourceSlotId;
  compatibilityTier: CompatibilityTier;
  selectionHint?: string;
}

export const COMPATIBILITY_TIER_LABELS: Record<CompatibilityTier, string> = {
  'canonical-cross-studio': 'Đa Studio',
  'native-remotion': 'Native Remotion',
  'backend-infra': 'Dev / Backend',
};

const COMPATIBLE_COMMANDS_MAP: Record<string, readonly string[]> = {
  // Compute views
  'compute-fast-scene-view': ['buildScene'],
  'compute-fast-table-view': ['exportTable'],

  // FastGeo
  'math-geometry-canvas': ['createPoint', 'createLine', 'createCircle', 'buildScene'],
  'math-domain-geometry': ['createPoint', 'createLine', 'createCircle', 'buildScene'],
  'math-geo-point': ['createPoint', 'createMidpoint', 'createMiquelPoint', 'intersectLines'],
  'math-geo-segment': ['createLine', 'createMedian', 'createAltitude'],
  'math-geo-line': ['createLine', 'createParallelLine', 'createPerpendicularLine', 'createTheoremLine'],
  'math-geo-circle': ['createCircle', 'createCircleFromPoints', 'createSpecialCircle'],
  'math-geo-arc': ['createArc', 'createArcMidpoint'],
  'math-geo-sector': ['createSector'],
  'math-geo-segment-mark': ['markLayer'],
  'math-theorem-assertion-badge': ['assertRelation', 'isCollinear', 'isConcyclic', 'isConcurrent'],
  'math-geo-conic': ['createConic', 'computeConicFoci', 'computeConicDirectrices'],
  'math-geo-transform-morph': ['transformGeo', 'rotate', 'reflect', 'homothety', 'translate'],
  'math-geo-locus': ['computeLocusSamples'],
  'math-geo-sweep': ['computeSweep'],
  'math-space-sphere': ['createSphere', 'intersectSpherePlane'],
  'math-space-plane': ['createPlane', 'intersectLinePlane', 'intersectPlanes'],
  'math-space-vector-3d': ['createVector', 'computeCrossProduct', 'computeDotProduct'],
  'math-geo-polygon': ['createTriangle', 'computeRegularPolygon', 'computePolygonArea'],
  'math-geo-angle': ['computeAngle', 'createAngleBisector'],
  'math-vector-arrow': ['computeCoord2D'],

  // FastCalc
  'math-coordinate-plane': ['createFunction', 'computeCoord2D', 'buildScene'],
  'math-domain-coordinate': ['createFunction', 'computeCoord2D', 'buildScene'],
  'math-animated-curve': ['createFunction', 'computeCurvePath', 'createParametric'],
  'math-asymptote-line': ['computeAsymptotes'],
  'math-shaded-area': ['computeIntegral', 'computeArea'],
  'math-riemann-sum': ['computeRiemann', 'computeRiemannLimit'],
  'math-tangent-line': ['solveTangentLines', 'computeTangents', 'computeDerivative'],
  'math-point-marker': ['computeSpecialPoints', 'computeCurveIntersections'],
  'math-half-plane-region': ['computeLinearFeasibleRegion', 'solveInequality'],
  'math-cobweb-plot': ['createSequence', 'computeIterativeSequence'],
  'math-solid-of-revolution': ['computeSolid', 'computeCrossSectionVolume', 'computeSurfaceArea'],
  'math-variation-table': ['buildVariationModel', 'computeVariationTable'],
  'math-domain-variation': ['buildVariationModel', 'computeVariationTable'],
  'math-sign-table': ['buildSignTable', 'computeQuadraticSignCondition'],
  'math-domain-sign': ['buildSignTable'],
  'math-number-line': ['createIntervalSet', 'computeIntervalOp'],
  'math-domain-numberline': ['createIntervalSet', 'computeIntervalOp'],
  'math-interval-set-visualizer': ['createIntervalSet', 'computeIntervalOp'],
  'math-linear-program-sweep': ['computeLinearFeasibleRegion', 'solveLinearProgram2D'],
  'math-sequence-plot': ['createSequence', 'computeSequenceAnalysis', 'computeInfiniteSeries'],
  'math-complex-plane': ['computeComplex', 'computeComplexLocus'],
  'math-complex-vector': ['computeComplex'],
  'math-polar-grid': ['createPolar', 'computePolarAnalysis'],
  'math-polar-curve': ['createPolar', 'computePolarAnalysis'],
  'math-taylor-approximation': ['computeTaylor', 'computeTaylorRemainder'],
  'math-slope-field': ['solveOde', 'solveOdeRk4'],
  'math-distribution-curve': ['computeContinuousDistribution'],
  'math-algebraic-transform-board': ['simplifyExpression', 'expandExpression', 'solveEquation'],
  'math-unit-circle': ['convertAngle', 'solveTrigEquation', 'transformTrig'],

  // FastGraph
  'math-graph-canvas': ['createGraph', 'buildScene'],
  'math-domain-graph': ['createGraph', 'buildScene'],
  'math-graph-node': ['createGraph', 'analyzeGraph'],
  'math-graph-edge': ['createGraph', 'analyzeGraph'],
  'math-graph-algorithm-player': ['dijkstra', 'bellmanFord', 'floydWarshall', 'traverseGraph', 'solveMST'],
  'math-min-heap-queue-view': ['MinHeap'],
  'math-flow-network-view': ['computeMaxFlow'],
  'math-bipartite-graph-view': ['solveBipartiteMatching'],
  'math-tree-hierarchy-view': ['analyzeTree'],
  'math-disjoint-set-visualizer': ['DisjointSet'],
  'math-two-sat-implication-view': ['solveTwoSat'],
  'math-grid-tiling-board': ['solveGridTiling'],

  // FastStats
  'math-probability-tree': ['statProbabilityTree'],
  'math-venn-diagram': ['statProb', 'statClassicalProb', 'statConditionalProb'],
  'math-combinatorial-grid': ['statCombinatorics'],
  'charts-stat-summary-panel': ['statSummary', 'statSkewness', 'statKurtosis'],
  'charts-histogram': ['createGrouped'],
  'charts-box-plot': ['statSummary', 'statOutliers'],
  'charts-domain-boxplot': ['statSummary', 'statOutliers'],
  'charts-scatter-regression': ['statRegression', 'statCorrelation'],
  'charts-contingency-table-view': ['createContingency', 'statChiSquare'],
  'charts-discrete-pmf-chart': ['createRV', 'statExpected'],
  'charts-hypothesis-test-stage': ['statHypothesisTest'],
  'charts-confidence-interval-plot': ['statInference'],
  'charts-markov-chain-view': ['statMarkovChain', 'statStochastic'],
  'charts-monte-carlo-convergence': ['statMonteCarlo'],
  'charts-growth-rate-chart': ['statGrowth'],
  'charts-symbolic-steps-card': ['formatSymbolicSteps'],
  'charts-joint-rv-matrix': ['statJointRV'],
  'charts-continuous-dist-explorer': ['statContinuousDist'],
  'charts-outlier-fence-plot': ['statOutliers', 'statSummary'],
  'charts-empirical-convergence': ['statEmpiricalProb', 'statProbBound'],
  'charts-domain-confidence-interval': ['statInference'],
  'charts-domain-hypothesis-test': ['statHypothesisTest'],
  'charts-domain-pmf': ['createRV', 'statExpected'],
  'charts-domain-summary-stats': ['statSummary'],
  'charts-domain-contingency': ['createContingency', 'statChiSquare'],
  'math-domain-unit-circle': ['convertAngle', 'transformTrig'],
  'math-domain-riemann-sum': ['computeRiemann'],
  'math-domain-step-derivation': ['simplifyExpression', 'solveEquation'],
  'math-domain-vector-field': ['computeCoord2D'],
};

const SELECTION_HINTS: Record<string, string> = {
  'math-variation-table':
    'Bản Native Remotion (nhiều prop animation chi tiết). Nếu viết nội dung đa studio, ưu tiên dùng VideoVariationTable (math-domain-variation).',
  'math-domain-variation':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), tương thích đồng bộ SlideKit / Remotion / MDX Book.',
  'physics-energy-level-diagram':
    'Bản Native Remotion (nhiều hiệu ứng photon/transition). Bản chuẩn đa studio là VideoEnergyLevel (physics-domain-energy).',
  'physics-domain-energy':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), tương thích đồng bộ SlideKit / Remotion / MDX Book.',
  'chemistry-bohr-atom':
    'Bản Native Remotion (animation quỹ đạo electron chi tiết). Bản chuẩn đa studio là VideoBohrAtom (chemistry-domain-bohr).',
  'chemistry-domain-bohr':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), tương thích đồng bộ SlideKit / Remotion / MDX Book.',
  'charts-box-plot':
    'Bản Native Remotion (hỗ trợ chi tiết outlier & chú thích LaTeX). Bản chuẩn đa studio là VideoBoxPlot (charts-domain-boxplot).',
  'charts-domain-boxplot':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), tương thích đồng bộ SlideKit / Remotion / MDX Book.',
  'math-distribution-curve':
    'Layer PDF đặt bên trong <CalcCoordinatePlane />. Nếu cần widget biểu đồ phân phối độc lập của FastStats, dùng StatContinuousDistExplorer.',
  'charts-continuous-dist-explorer':
    'Widget biểu đồ phân phối liên tục độc lập dùng trực tiếp đầu ra statContinuousDist của FastStats.',
  'general-slide-frame':
    'Khung bố cục thuần (layouts/shell). Nếu cần safe-area & stage context cho video, dùng VideoSceneShell hoặc VideoStageLayout.',
  'core-stage-layout':
    'Vỏ sân khấu video theo tỷ lệ (video/stage/shell). Để chia bố cục nội dung bên trong, dùng SplitFrame / BentoGridFrame.',
  'core-glass-surface':
    'Vật liệu kính mờ nền (primitives/surfaces) đồng bộ VideoTheme.',
  'charts-domain-confidence-interval':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideConfidenceIntervalPlot / VideoConfidenceIntervalPlot / BookConfidenceIntervalPlot.',
  'charts-domain-hypothesis-test':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideHypothesisTestStage / VideoHypothesisTestStage / BookHypothesisTestStage.',
  'charts-domain-pmf':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideDiscretePMFChart / VideoDiscretePMFChart / BookDiscretePMFChart.',
  'charts-domain-summary-stats':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideSummaryStatsPanel / VideoSummaryStatsPanel / BookSummaryStatsPanel.',
  'charts-domain-contingency':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideContingencyTable / VideoContingencyTable / BookContingencyTable.',
  'math-domain-unit-circle':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideUnitCircle / VideoUnitCircle / BookUnitCircle.',
  'math-domain-riemann-sum':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideRiemannSum / VideoRiemannSum / BookRiemannSum.',
  'math-domain-step-derivation':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideStepDerivationBoard / VideoStepDerivationBoard / BookStepDerivationBoard.',
  'math-domain-vector-field':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideVectorField2D / VideoVectorField2D / BookVectorField2D.',
  'physics-domain-wave-interference':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideWaveInterference / VideoWaveInterference / BookWaveInterference.',
  'physics-domain-spring-oscillator':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideSpringOscillator / VideoSpringOscillator / BookSpringOscillator.',
  'physics-domain-collision-track':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideCollisionTrack / VideoCollisionTrack / BookCollisionTrack.',
  'chemistry-domain-phase-diagram':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlidePhaseDiagramPT / VideoPhaseDiagramPT / BookPhaseDiagramPT.',
  'chemistry-domain-kinetics':
    'Bản Canonical Đa Studio (@webdocs/domain-visuals), đồng bộ SlideReactionKineticsPlot / VideoReactionKineticsPlot / BookReactionKineticsPlot.',
  'general-callout-box':
    'Hộp chú thích ngữ nghĩa (primitives/overlays) hỗ trợ 6 tone, icon SVG và ClipWipe.',
  'code-window':
    'Cửa sổ mã nguồn Native Remotion (nhiều hiệu ứng từng frame). Bản chuẩn đa studio là VideoCodeWindow.',
  'charts-confidence-interval-plot':
    'Đã dùng chung lõi ConfidenceIntervalPlotRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'charts-discrete-pmf-chart':
    'Đã dùng chung lõi DiscretePMFChartRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'charts-stat-summary-panel':
    'Đã dùng chung lõi SummaryStatsPanelRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'charts-contingency-table-view':
    'Đã dùng chung lõi ContingencyTableRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'charts-hypothesis-test-stage':
    'Đã dùng chung lõi HypothesisTestStageRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'math-unit-circle':
    'Đã dùng chung lõi UnitCircleRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
  'physics-collision-track':
    'Đã dùng chung lõi CollisionTrackRenderer (@webdocs/domain-visuals/renderers) — 0 trùng lặp logic vẽ SVG, giữ 100% tương thích ngược props Native.',
};

export const AUDIENCE_LABELS: Record<ShowcaseAudience, string> = {
  'end-user': 'Người dùng cuối',
  'author-advanced': 'Tác giả nâng cao',
  'dev-backend': 'Dev / Backend',
};

export const ROLE_LABELS: Record<ShowcaseRole, string> = {
  template: 'Template',
  widget: 'Widget',
  layout: 'Layout',
  stage: 'Stage / Canvas',
  layer: 'Layer',
  effect: 'Effect / Overlay',
  motion: 'Motion',
  runtime: 'Dev Runtime',
  bridge: 'Compute Bridge',
};

export const FAST_PACKAGE_LABELS: Record<FastPackageId, string> = {
  fastcalc: 'FastCalc',
  fastgeo: 'FastGeo',
  fastgraph: 'FastGraph',
  faststats: 'FastStats',
  fastmechanicdynamics: 'FastMech',
  fastthermodynamics: 'FastThermo',
  fastelectromagnetics: 'FastEM',
  fastnuclearquantum: 'FastQuantum',
  fastgeneralchemistry: 'FastGenChem',
  fastinorganicchemistry: 'FastInorgChem',
  fastorganicchemistry: 'FastOrgChem',
  fastappliedchemistry: 'FastAppChem',
  standalone: 'Standalone',
};

const CANVAS_STAGE_IDS = new Set<string>([
  'math-geometry-canvas',
  'math-coordinate-plane',
  'math-space-3d-canvas',
  'math-graph-canvas',
  'physics-stage',
  'general-youtube-landscape-stage',
  'general-vertical-short-stage',
  'general-social-feed-stage',
  'core-stage-layout',
  'core-safe-area-box',
]);

const LAYER_IDS = new Set<string>([
  // fastgeo layers
  'math-geo-point',
  'math-geo-segment',
  'math-geo-line',
  'math-geo-circle',
  'math-geo-arc',
  'math-geo-sector',
  'math-geo-segment-mark',
  'math-geo-conic',
  'math-geo-transform-morph',
  'math-geo-locus',
  'math-geo-sweep',
  'math-geo-polygon',
  'math-geo-angle',
  'math-space-sphere',
  'math-space-plane',
  'math-space-vector-3d',
  // fastcalc layers
  'math-animated-curve',
  'math-asymptote-line',
  'math-shaded-area',
  'math-riemann-sum',
  'math-tangent-line',
  'math-point-marker',
  'math-half-plane-region',
  'math-complex-vector',
  'math-polar-grid',
  'math-polar-curve',
  // fastgraph layers
  'math-graph-node',
  'math-graph-edge',
  // space3d / unclassified layers
  'math-vector-arrow',
  'math-oxyz-axes',
  'math-polyhedron-3d',
  'math-space-segment',
  'math-space-plane-slice',
  'math-dihedral-angle-marker',
  // physics layers
  'physics-force-vector',
]);

const PHYSICS_PACKAGE_MAP: Record<string, FastPackageId> = {
  'physics-trajectory-motion': 'fastmechanicdynamics',
  'physics-inclined-plane-rig': 'fastmechanicdynamics',
  'physics-pulley-system': 'fastmechanicdynamics',
  'physics-collision-track': 'fastmechanicdynamics',
  'physics-circular-motion-rig': 'fastmechanicdynamics',
  'physics-rigid-body-pivot': 'fastmechanicdynamics',
  'physics-kepler-orbit': 'fastmechanicdynamics',
  'physics-spring-oscillator': 'fastmechanicdynamics',
  'physics-pendulum-rig': 'fastmechanicdynamics',
  'physics-gas-piston-chamber': 'fastthermodynamics',
  'physics-thermo-cycle-diagram': 'fastthermodynamics',
  'physics-electric-circuit': 'fastelectromagnetics',
  'physics-field-lines-2d': 'fastelectromagnetics',
  'physics-electromagnetic-induction': 'fastelectromagnetics',
  'physics-rlc-phasor': 'fastelectromagnetics',
  'physics-energy-level-diagram': 'fastnuclearquantum',
  'physics-domain-energy': 'fastnuclearquantum',
  'physics-nuclear-decay-view': 'fastnuclearquantum',
  'physics-domain-spring-oscillator': 'fastmechanicdynamics',
  'physics-domain-collision-track': 'fastmechanicdynamics',
};

const CHEMISTRY_PACKAGE_MAP: Record<string, FastPackageId> = {
  'chemistry-bohr-atom': 'fastgeneralchemistry',
  'chemistry-domain-bohr': 'fastgeneralchemistry',
  'chemistry-orbital-diagram': 'fastgeneralchemistry',
  'chemistry-periodic-table-highlight': 'fastgeneralchemistry',
  'chemistry-molecule-diagram': 'fastorganicchemistry',
  'chemistry-organic-structure-builder': 'fastorganicchemistry',
  'chemistry-crystal-lattice-3d': 'fastinorganicchemistry',
  'chemistry-electrochemical-cell': 'fastappliedchemistry',
  'chemistry-domain-phase-diagram': 'fastgeneralchemistry',
  'chemistry-domain-kinetics': 'fastappliedchemistry',
};

function inferSourceSlot(filePath: string, libraryId: string): SourceSlotId {
  if (libraryId === 'examples' || filePath.startsWith('examples/')) {
    return 'examples';
  }
  if (filePath.includes('src/lib/core/')) return 'core';
  if (filePath.includes('src/lib/layouts/')) return 'layouts';
  if (filePath.includes('src/lib/primitives/')) return 'primitives';
  if (filePath.includes('src/lib/domains/')) return 'domains';
  if (filePath.includes('src/lib/compute/')) return 'compute';
  if (filePath.includes('src/lib/video/')) return 'video';
  return 'domains';
}

function inferCompatiblePackages(input: {
  id: string;
  libraryId: string;
  subgroupId: string;
  filePath: string;
}): readonly FastPackageId[] {
  const {id, libraryId, subgroupId, filePath} = input;

  if (libraryId === 'examples') {
    const pkgs: FastPackageId[] = [];
    if (subgroupId.startsWith('examples-fastcalc') || filePath.includes('FastCalc')) {
      pkgs.push('fastcalc');
    }
    if (subgroupId.startsWith('examples-fastgeo') || filePath.includes('FastGeo')) {
      pkgs.push('fastgeo');
    }
    if (filePath.includes('FastGraph')) pkgs.push('fastgraph');
    if (filePath.includes('FastStats')) pkgs.push('faststats');
    if (filePath.includes('FastAppliedChemistry')) pkgs.push('fastappliedchemistry');
    if (filePath.includes('FastGeneralChemistry')) pkgs.push('fastgeneralchemistry');
    if (filePath.includes('FastInorganicChemistry')) pkgs.push('fastinorganicchemistry');
    if (filePath.includes('FastOrganicChemistry')) pkgs.push('fastorganicchemistry');
    if (filePath.includes('FastElectromagnetics')) pkgs.push('fastelectromagnetics');
    if (filePath.includes('FastMechanicDynamics')) pkgs.push('fastmechanicdynamics');
    if (filePath.includes('FastThermodynamics')) pkgs.push('fastthermodynamics');
    if (filePath.includes('FastNuclearQuantum')) pkgs.push('fastnuclearquantum');
    return pkgs.length > 0 ? pkgs : ['standalone'];
  }

  if (id === 'compute-fast-scene-view') {
    return ['fastcalc', 'fastgeo', 'fastgraph', 'faststats'];
  }
  if (id === 'compute-fast-table-view') {
    return ['faststats'];
  }

  if (subgroupId === 'math-fastgeo') return ['fastgeo'];
  if (subgroupId === 'math-fastcalc') return ['fastcalc'];
  if (subgroupId === 'math-fastgraph') return ['fastgraph'];
  if (subgroupId === 'math-faststats') return ['faststats'];
  if (subgroupId.startsWith('charts-faststats')) return ['faststats'];
  if (
    id === 'charts-histogram' ||
    id === 'charts-box-plot' ||
    id === 'charts-scatter-regression'
  ) {
    return ['faststats'];
  }

  if (PHYSICS_PACKAGE_MAP[id]) return [PHYSICS_PACKAGE_MAP[id]];
  if (CHEMISTRY_PACKAGE_MAP[id]) return [CHEMISTRY_PACKAGE_MAP[id]];

  return ['standalone'];
}

export function resolveShowcaseClassification(input: {
  id: string;
  libraryId: string;
  subgroupId: string;
  filePath: string;
}): ShowcaseClassification {
  const {id, libraryId, subgroupId, filePath} = input;
  const sourceSlot = inferSourceSlot(filePath, libraryId);
  const compatiblePackages = inferCompatiblePackages(input);
  const compatibleCommands = COMPATIBLE_COMMANDS_MAP[id] ?? [];
  const selectionHint = SELECTION_HINTS[id];
  const isCanonicalDomain =
    id.includes('-domain-') || /\/Video[A-Z][^/]+\.tsx$/.test(filePath);

  // 1. Examples
  if (libraryId === 'examples') {
    return {
      audience: 'end-user',
      role: 'template',
      compatiblePackages,
      compatibleCommands,
      sourceSlot: 'examples',
      compatibilityTier: 'native-remotion',
      selectionHint,
    };
  }

  // 2. Dev / Backend runtime & providers
  if (subgroupId === 'core-runtime') {
    return {
      audience: 'dev-backend',
      role: 'runtime',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: 'backend-infra',
      selectionHint,
    };
  }

  // 3. Video Templates
  if (libraryId === 'templates' || id.startsWith('video-template-')) {
    return {
      audience: 'end-user',
      role: 'template',
      compatiblePackages,
      compatibleCommands,
      sourceSlot: 'video',
      compatibilityTier: 'canonical-cross-studio',
      selectionHint,
    };
  }

  // 4. Primitives (Typography, Surfaces, Overlays, Attention, Camera, Backdrops)
  if (libraryId === 'primitives') {
    return {
      audience: subgroupId === 'primitives-overlays' || subgroupId === 'primitives-diagrams' ? 'end-user' : 'author-advanced',
      role: 'effect',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: 'native-remotion',
      selectionHint,
    };
  }

  // 5. Layouts & Stages (General)
  if (libraryId === 'general') {
    if (subgroupId === 'general-layouts') {
      return {
        audience: 'end-user',
        role: 'layout',
        compatiblePackages,
        compatibleCommands,
        sourceSlot,
        compatibilityTier: 'canonical-cross-studio',
        selectionHint,
      };
    }
    if (subgroupId === 'general-platforms') {
      return {
        audience: 'end-user',
        role: 'stage',
        compatiblePackages,
        compatibleCommands,
        sourceSlot,
        compatibilityTier: 'canonical-cross-studio',
        selectionHint,
      };
    }
    return {
      audience: 'end-user',
      role: subgroupId === 'general-compute' ? 'widget' : 'effect',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: 'canonical-cross-studio',
      selectionHint,
    };
  }

  // 6. Core (Runtime & Motion)
  if (libraryId === 'core') {
    if (CANVAS_STAGE_IDS.has(id)) {
      return {
        audience: 'author-advanced',
        role: 'stage',
        compatiblePackages,
        compatibleCommands,
        sourceSlot,
        compatibilityTier: 'native-remotion',
        selectionHint,
      };
    }
    if (subgroupId === 'core-transitions' || subgroupId === 'core-orchestration-svg') {
      return {
        audience: 'author-advanced',
        role: 'motion',
        compatiblePackages,
        compatibleCommands,
        sourceSlot,
        compatibilityTier: 'native-remotion',
        selectionHint,
      };
    }
    return {
      audience: 'author-advanced',
      role: 'effect',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: 'native-remotion',
      selectionHint,
    };
  }

  // 6. Domain components (math, physics, chemistry, charts, code)
  if (CANVAS_STAGE_IDS.has(id)) {
    return {
      audience: 'author-advanced',
      role: 'stage',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: isCanonicalDomain
        ? 'canonical-cross-studio'
        : 'native-remotion',
      selectionHint,
    };
  }

  if (LAYER_IDS.has(id)) {
    return {
      audience: 'author-advanced',
      role: 'layer',
      compatiblePackages,
      compatibleCommands,
      sourceSlot,
      compatibilityTier: 'native-remotion',
      selectionHint,
    };
  }

  return {
    audience: 'end-user',
    role: 'widget',
    compatiblePackages,
    compatibleCommands,
    sourceSlot,
    compatibilityTier: isCanonicalDomain
      ? 'canonical-cross-studio'
      : 'native-remotion',
    selectionHint,
  };
}

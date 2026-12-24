import React from 'react';
import {
  AbsoluteFill} from 'remotion';
import {
  StatContinuousDistExplorer,
  StatEmpiricalConvergencePlot,
  StatJointRVMatrixView,
  StatOutlierFencePlot,
  StatSymbolicStepsCard,
} from '../../lib/domains/charts';
import {
  FastSceneView,
  FastTableView,
  buildFastGraphDijkstraScene,
} from '../../lib/compute';
import { VIDEO_TEMPLATE_REGISTRY } from '../../lib/video/templates/registry';
import {
  resolveShowcaseClassification,
  type CompatibilityTier,
  type FastPackageId,
  type ShowcaseAudience,
  type ShowcaseRole,
  type SourceSlotId,
} from './classification';
import {
  CalculusFastCalc,
  CALCULUS_FASTCALC_DURATION_FRAMES,
  DefiniteIntegral,
  FOURIER_FASTCALC_DURATION_FRAMES,
  FourierFastCalc,
  RATIONAL_SURVEY_DURATION_FRAMES,
  RationalSurveyFastCalc,
  VARIATION_POLY_DURATION_FRAMES,
  VARIATION_RADICAL_LOG_DURATION_FRAMES,
  VARIATION_RATIONAL_DURATION_FRAMES,
  VariationTablePolyFastCalc,
  VariationTableRadicalLogFastCalc,
  VariationTableRationalFastCalc,
  SIGN_QUADRATIC_DURATION_FRAMES,
  SIGN_RADICAL_DURATION_FRAMES,
  SIGN_RATIONAL_DURATION_FRAMES,
  SignTableQuadraticFastCalc,
  SignTableRadicalFastCalc,
  SignTableRationalFastCalc,
  TANGENT_AT_POINT_DURATION_FRAMES,
  TANGENT_SLOPE_DURATION_FRAMES,
  TANGENT_THROUGH_DURATION_FRAMES,
  TangentAtPointFastCalc,
  TangentSlopeFastCalc,
  TangentThroughPointFastCalc,
  EULER_LINE_DURATION_FRAMES,
  EulerLine,
  IMO2025_GEOMETRY_DURATION_FRAMES,
  IMO2025Geometry,
  IMO2024_GEOMETRY_DURATION_FRAMES,
  IMO2024Geometry,
  JsComputeShowcase,
  MIQUEL_POINT_DURATION_FRAMES,
  MiquelPoint,
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
  FASTSTATS_HYPOTHESIS_DURATION_FRAMES,
  FastStatsHypothesisTestVideo,
  FASTSTATS_JOINT_RV_DURATION_FRAMES,
  FastStatsJointRVVideo,
  SIMSON_LINE_DURATION_FRAMES,
  SimsonLine,
  THCS_ANGLE_BISECTOR_DURATION_FRAMES,
  THCS_ANGLE_SUM_DURATION_FRAMES,
  THCS_CENTERS_DURATION_FRAMES,
  THCS_CIRCLE_DURATION_FRAMES,
  THCS_CYCLIC_QUAD_DURATION_FRAMES,
  THCS_DIAMETER_CHORD_DURATION_FRAMES,
  THCS_INEQUALITY_DURATION_FRAMES,
  THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES,
  THCS_MIDSEGMENT_DURATION_FRAMES,
  THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES,
  THCS_SECANT_TANGENT_DURATION_FRAMES,
  THCS_SIMILAR_DURATION_FRAMES,
  THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES,
  THCS_THALES_DURATION_FRAMES,
  THCS_TRIANGLE_DURATION_FRAMES,
  THCS_TWO_TANGENTS_DURATION_FRAMES,
  THPT_AREA_HERON_DURATION_FRAMES,
  THPT_CENTROID_VECTOR_DURATION_FRAMES,
  THPT_CONICS_DURATION_FRAMES,
  THPT_COSINE_LAW_DURATION_FRAMES,
  THPT_DOT_PRODUCT_DURATION_FRAMES,
  THPT_EULER_VECTOR_DURATION_FRAMES,
  THPT_LEIBNIZ_DURATION_FRAMES,
  THPT_MEDIAN_FORMULA_DURATION_FRAMES,
  THPT_OXYZ_GEOMETRY_DURATION_FRAMES,
  THPT_PARALLEL_INTERSECTION_DURATION_FRAMES,
  THPT_SINE_LAW_DURATION_FRAMES,
  THPT_SPACE_THALES_DURATION_FRAMES,
  THPT_THREE_PERPENDICULARS_DURATION_FRAMES,
  THPT_THREE_PLANES_DURATION_FRAMES,
  THPT_TRANSFORMATIONS_DURATION_FRAMES,
  THPT_VOLUME_RATIO_DURATION_FRAMES,
  HSG_CARNOT_DURATION_FRAMES,
  HSG_CASEY_DURATION_FRAMES,
  HSG_CEVA_DURATION_FRAMES,
  HSG_EULER_OI_DURATION_FRAMES,
  HSG_EXTENDED_PTOLEMY_DURATION_FRAMES,
  HSG_FEUERBACH_DURATION_FRAMES,
  HSG_GERGONNE_DURATION_FRAMES,
  HSG_HARUKI_DURATION_FRAMES,
  HSG_LEMOINE_DURATION_FRAMES,
  HSG_MENELAUS_DURATION_FRAMES,
  HSG_NINE_POINT_DURATION_FRAMES,
  HSG_POWER_RADICAL_AXIS_DURATION_FRAMES,
  HSG_PTOLEMY_DURATION_FRAMES,
  HSG_RADICAL_CENTER_DURATION_FRAMES,
  HSG_SAWAYAMA_THEBAULT_DURATION_FRAMES,
  HSG_STEINER_LINE_DURATION_FRAMES,
  HSG_TRAPEZOID_LEMMA_DURATION_FRAMES,
  HSG_VAN_AUBEL_DURATION_FRAMES,
  HSGCevaGeometry,
  HsgCarnot,
  HsgCasey,
  HsgEulerOI,
  HsgExtendedPtolemy,
  HsgFeuerbach,
  HsgGergonne,
  HsgHaruki,
  HsgMenelaus,
  HsgNinePointCircle,
  HsgPowerRadicalAxis,
  HsgPtolemy,
  HsgRadicalCenter,
  HsgSawayamaThebault,
  HsgSteinerLine,
  HsgSymmedianLemoine,
  HsgTrapezoidLemma,
  HsgVanAubel,
  OLY_ARCHIMEDES_DURATION_FRAMES,
  OLY_BRIANCHON_DURATION_FRAMES,
  OLY_BROCARD_DURATION_FRAMES,
  OLY_BUTTERFLY_DURATION_FRAMES,
  OLY_DESARGUES_DURATION_FRAMES,
  OLY_DROZ_FARNY_DURATION_FRAMES,
  OLY_HARMONIC_QUAD_DURATION_FRAMES,
  OLY_HARMONIC_RANGE_DURATION_FRAMES,
  OLY_HUMPTY_DUMPTY_DURATION_FRAMES,
  OLY_INVERSION_DURATION_FRAMES,
  OLY_JACOBI_DURATION_FRAMES,
  OLY_MANNHEIM_SONDAT_DURATION_FRAMES,
  OLY_MIXTILINEAR_DURATION_FRAMES,
  OLY_MONGE_DALEMBERT_DURATION_FRAMES,
  OLY_MORLEY_DURATION_FRAMES,
  OLY_NAPOLEON_DURATION_FRAMES,
  OLY_NEWTON_GAUSS_DURATION_FRAMES,
  OLY_ORTHOPOLE_DURATION_FRAMES,
  OLY_PAPPUS_DURATION_FRAMES,
  OLY_PASCAL_DURATION_FRAMES,
  OLY_POLE_POLAR_DURATION_FRAMES,
  OLY_SPIRAL_SIMILARITY_DURATION_FRAMES,
  OLY_SQRT_BC_INVERSION_DURATION_FRAMES,
  OLY_STEINER_QUAD_DURATION_FRAMES,
  OlyArchimedesLemma,
  OlyBrianchon,
  OlyBrocard,
  OlyButterfly,
  OlyDesargues,
  OlyDrozFarny,
  OlyHarmonicQuad,
  OlyHarmonicRange,
  OlyHumptyDumpty,
  OlyInversion,
  OlyJacobi,
  OlyMannheimSondat,
  OlyMixtilinear,
  OlyMongeDAlembert,
  OlyMorley,
  OlyNapoleon,
  OlyNewtonGauss,
  OlyOrthopole,
  OlyPappus,
  OlyPascal,
  OlyPolePolarLaHire,
  OlySpiralSimilarity,
  OlySqrtBcInversion,
  OlySteinerCompleteQuad,
  VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES,
  VerticalPythagoreShorts,
  ThcsAngleBisector,
  ThcsCircleTheorems,
  ThcsCyclicQuadrilateral,
  ThcsDiameterChord,
  ThcsFourCenters,
  ThcsInteriorExteriorAngles,
  ThcsMidsegment,
  ThcsRightTriangleMetrics,
  ThcsSecantTangentPower,
  ThcsSimilarTriangles,
  ThcsTangentChordAngle,
  ThcsThalesTheorem,
  ThcsTriangleAngleSum,
  ThcsTriangleInequality,
  ThcsTriangleQuadrilateral,
  ThcsTwoTangents,
  ThptAreaHeron,
  ThptCentroidVector,
  ThptConicSections,
  ThptCosineLaw,
  ThptDotProductProjection,
  ThptEulerVector,
  ThptLeibnizTheorem,
  ThptMedianFormula,
  ThptOxyzGeometry,
  ThptParallelIntersection,
  ThptPlaneTransformations,
  ThptSineLaw,
  ThptSpaceThales,
  ThptThreePerpendiculars,
  ThptThreePlanesIntersection,
  ThptVolumeRatio,
  } from '../../../examples';
import {
  ACADEMIC_PAPER_THEME,
  ArcMotion,
  BlurFocusReveal,
  ClipWipe,
  DARK_THEME,
  EmphasisImpulse,
  Fade,
  FlipCard3D,
  getThemeFontSpecs,
  HIGH_CONTRAST_THEME,
  KATEX_DOM_BACKEND,
  LIGHT_THEME,
  MaskedRise,
  MathBackendProvider,
  type MathRenderBackend,
  MorphContainer,
  MotionBeat,
  MotionChoreography,
  pickReadableTextColor,
  PrismSplitReveal,
  RenderCapabilitiesProvider,
  ScalePop,
  SeedProvider,
  SpringSlide,
  StaggerGroup,
  StaticFrameProvider,
  StrokeDraw,
  SvgMotionGroup,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeTime,
  useSafeVideoConfig,
  useVideoTheme,
  VideoThemeProvider,
} from '@lib/core';
import {
  AnimatedNumber,
  AtmosphericVignette,
  AuroraMeshBackdrop,
  CompositeBackdrop,
  type BackdropStagePreset,
  BlueprintGridBackdrop,
  CameraRig,
  ConstellationBackdrop,
  ContourWaveBackdrop,
  DepthParallaxStack,
  DotGridBackdrop,
  EquationSweep,
  FilmGrainOverlay,
  GlassSurface,
  HighlighterSweep,
  KineticText,
  Latex,
  LeaderCallout,
  LeaderCalloutGroup,
  MotionBlurTrail,
  ParallaxLayer,
  ParticleField,
  PulseWave,
  ShimmerSheen,
  SpotlightMask,
  SvgLatex,
  SvgLeaderCallout,
  SvgPulseWave,
  TiltCard3D,
  VideoHeading,
  VideoKicker,
  VideoBody,
  VideoCaption,
  RichMathText,
  ScientificNumber,
  BulletRevealList,
  AnnotatedEquation,
  KaraokeCaption,
  InlineEmphasisText,
  RotatingText,
  TimecodeCounter,
} from '@lib/primitives';
import {
  VideoSafeAreaBox,
  STAGE_Z_LAYERS,
  VideoStageLayout,
  useStageContext,
  type PlatformProfileId,
} from '@lib/video';
import {
  BentoGridFrame,
  ComparisonFrame,
  FocusInsetFrame,
  VideoFrame,
  SplitFrame,
} from '@lib/general';
import {
  CalloutBox,
  TitleCard,
  SectionHeader,
  FloatingNotice,
  SpeechBubble,
  TopicPillBar,
} from '@lib/primitives';
import {
  VideoLowerThird,
  VideoSocialFeedStage,
  VideoStepBadge,
  VideoVerticalShortStage,
  VideoYoutubeStage,
} from '@lib/video';
import {
  CalcAnimatedCurve,
  CalcAlgebraicTransformBoard,
  CalcAsymptoteLine,
  GraphBipartiteView,
  CalcCobwebPlot,
  StatCombinatorialGrid,
  CalcCoordinatePlane,
  CalcComplexPlane,
  CalcComplexVector,
  GraphDisjointSetView,
  CalcDistributionCurve,
  GraphFlowNetworkView,
  SpaceDihedralAngleMarker,
  AlgFormulaReveal,
  GeoAngle,
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  GeoPolygon,
  GeoSegment,
  CalcHalfPlaneRegion,
  AlgModularCircle,
  CalcNumberLine,
  SpaceOxyzAxes,
  CalcPointMarker,
  CalcPolarCurve,
  CalcPolarGrid,
  SpacePolyhedron3D,
  StatProbabilityTree,
  CalcRiemannSum,
  CalcSequencePlot,
  CalcShadedArea,
  CalcSignTable,
  CalcSlopeField,
  CalcSolidOfRevolution,
  Space3DCanvas,
  SpacePlane,
  SpacePlaneSlice,
  SpaceSegment,
  SpaceSphere,
  SpaceVector3D,
  AlgStepDerivation,
  CalcTangentLine,
  CalcTaylorApproximation,
  AlgTermGrouping,
  GeoTheoremBadge,
  GraphTreeHierarchyView,
  GraphTwoSatView,
  CalcUnitCircle,
  CalcVariationTable,
  CalcVector,
  StatVennDiagram,
  GeoArc,
  GeoConic,
  GeoLocus,
  GeoSector,
  GeoSegmentMark,
  GeoSweep,
  GeoTransformMorph,
  GraphAlgorithmView,
  GraphCanvas,
  GraphEdge,
  GraphNode,
  GraphGridTilingView,
  CalcIntervalSetVisualizer,
  CalcLinearProgramSweep,
  GraphMinHeapView,
  } from '@lib/math';
import {
  MechCircularMotionRig,
  MechCollisionTrack,
  EmElectricCircuit,
  EmInduction,
  ThermoEnergyBarGauge,
  QuantumEnergyLevelDiagram,
  EmFieldLines2D,
  MechForceVector,
  ThermoGasPistonChamber,
  MechInclinedPlaneRig,
  MechKeplerOrbit,
  QuantumNuclearDecayView,
  MechPendulumRig,
  WavePhasorDiagram,
  PhysicsStage,
  MechPulleySystem,
  OpticsRayBench,
  MechRigidBodyPivot,
  EmRlcPhasor,
  MechSpringOscillator,
  WaveStanding,
  ThermoCycleDiagram,
  MechTrajectoryMotion,
  MechVectorSumDiagram,
  WaveInterference2D,
  WaveVisualizer,
  WaveYoungSlitPattern,
  } from '@lib/physics';
import {
  ChemBeakerVessel,
  GenChemBohrAtom,
  InorgChemCrystalLattice3D,
  AppChemElectrochemicalCell,
  ChemEnergyProfile,
  ChemEquilibriumShiftLab,
  ChemHessCycleDiagram,
  ChemLabApparatus,
  OrgChemMoleculeDiagram,
  GenChemOrbitalDiagram,
  OrgChemStructureBuilder,
  GenChemPeriodicTable,
  ChemPhaseDiagramPT,
  ChemReactionEquation,
  ChemReactionKineticsView,
  ChemSpectrumAnalyzer,
  ChemTitrationBench,
  } from '@lib/chemistry';
import {
  BarChart,
  StatBoxPlot,
  ComboChart,
  ComparisonMatrix,
  StatConfidenceIntervalPlot,
  StatContingencyTableView,
  DataTable,
  StatDiscretePMFChart,
  FunnelChart,
  StatGrowthRatePlot,
  HeatmapMatrix,
  StatHistogram,
  StatHypothesisTestStage,
  KpiStatCard,
  LineChart,
  StatMarkovChainView,
  StatMonteCarloPlot,
  PieDonutChart,
  RadarChart,
  StatScatterRegression,
  StatSummaryPanel,
  TraceTruthTable,
  WaterfallChart,
  } from '@lib/charts';
import {
  CodeAnnotation,
  CodeDiff,
  CodeReveal,
  CodeStepPlayer,
  CodeWindow,
  CodeExecutionWatchPanel,
  CodeFileTreeExplorer,
  CodeHttpApiPlayground,
  CodeLineHighlighter,
  CodeNotebookCell,
  CodePseudocodeBlock,
  CodeTerminalConsole,
  } from '@lib/code';
import {
  LIBRARY_SUBGROUPS,
  resolveItemSubgroup,
  type LibrarySubgroup,
  type ShowcaseLibraryId,
  } from './subgroups';

export {LIBRARY_SUBGROUPS,
  type LibrarySubgroup,
  type ShowcaseLibraryId};

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ShowcaseScene {
  label: string;
  frame: number;
}

export interface CustomBackendHelperDoc {
  name: string;
  purpose: string;
  reasonNotInFast: string;
}

export interface ShowcaseItem {
  id: string;
  libraryId: ShowcaseLibraryId;
  libraryLabel: string;
  subgroupId: string;
  subgroupLabel: string;
  packageName: string;
  name: string;
  filePath: string;
  summary: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  demoComponent: React.FC;
  usageCode: string;
  props: PropDoc[];
  scenes?: ShowcaseScene[];
  /** Custom math/geometry helpers defined locally because no equivalent exists in fastcalc/fastgeo/fastgraph/faststats. */
  customBackendHelpers?: CustomBackendHelperDoc[];
  /** Target platform profiles supported by this item. */
  platformTags?: PlatformProfileId[];
  /** Enables live 16:9 / 9:16 / 1:1 viewport switching in the Showcase preview bar. */
  supportsMultiAspect?: boolean;
  /** Target user tier: end-user, author-advanced, or dev-backend. */
  audience: ShowcaseAudience;
  /** Functional role of the item in the component architecture. */
  role: ShowcaseRole;
  /** Compatible js-compute-packages (or 'standalone' if pure UI). */
  compatiblePackages: readonly FastPackageId[];
  /** Specific functions/commands in js-compute-packages whose output feeds this item. */
  compatibleCommands: readonly string[];
  /** Canonical 6-slot source directory under src/lib/ (or 'examples'). */
  sourceSlot: SourceSlotId;
  /** Cross-studio canonical vs Remotion-native vs backend-infra tier. */
  compatibilityTier: CompatibilityTier;
  /** Optional guidance to disambiguate similar/overlapping components. */
  selectionHint?: string;
}

type RawShowcaseItem = Omit<
  ShowcaseItem,
  | 'subgroupId'
  | 'subgroupLabel'
  | 'audience'
  | 'role'
  | 'compatiblePackages'
  | 'compatibleCommands'
  | 'sourceSlot'
  | 'compatibilityTier'
  | 'selectionHint'
>;

const LatexDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  width: '100%'}}>
        <Fade inFrames={16}>
          <Latex
            latex="\int_0^2 x^2 \,
  dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={66}
            color={theme.colors.textPrimary}
            colorMap={{
              'x^2': 0,
  'dx': 1,
  '\\frac{x^3}{3}': 'accent',
  '\\frac{8}{3}': 'success',
  }}
            spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
          />
        </Fade>
        <Fade delayFrames={14} inFrames={16}>
          <Latex
            latex="E = m c^2, \quad \vec{F} = m\vec{a}, \quad \Delta H^\circ = -285.8\text{ kJ/mol}"
            fontSize={38}
            color={theme.colors.textSecondary}
            colorMap={{
              E: 0,
  m: 1,
  'c^2': 'warning',
  '\\vec{F}': 0,
  '\\vec{a}': 2,
  '-285.8': 'danger',
  }}
            spokenLabel="Công thức năng lượng Einstein, định luật II Newton và biến thiên enthalpy chuẩn"
          />
        </Fade>
        <Fade delayFrames={26} inFrames={16}>
          <div
            style={{
              display: 'flex',
  gap: 18,
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'center',
  padding: '14px 24px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 22,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.textMuted,
  }}
          >
            <span>colorMap synced to theme.colors.seriesPalette</span>
            <span style={{color: theme.colors.seriesPalette[0],
  fontWeight: 700}}>series:0</span>
            <span style={{color: theme.colors.seriesPalette[1],
  fontWeight: 700}}>series:1</span>
            <span style={{color: theme.colors.success,
  fontWeight: 700}}>success</span>
            <span style={{color: theme.colors.warning,
  fontWeight: 700}}>warning</span>
            <span style={{color: theme.colors.accent,
  fontWeight: 700}}>role=&quot;math&quot; + spokenLabel</span>
          </div>
        </Fade>
      </div>
    </VideoStageLayout>
  );
};

const DEMO_PURE_SVG_MATH_BACKEND: MathRenderBackend = {
  id: 'demo-vector-svg',
  supportsPureSvg: true,
  render: ({latex,
  color,
  theme}) => {
    const cleanText = latex
      .replace(/\\textcolor\{[^}]*\}\{([^}]*)\}/g,
  '$1')
      .replace(/\\vec\{([^}]*)\}/g,
  '$1⃗')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,
  '$1 / $2');
    return {
      kind: 'svg',
  viewBox: '0 0 420 96',
  widthPx: 420,
  heightPx: 96,
  svgMarkup: `<g>
        <rect x="6" y="8" width="408" height="80" rx="14" fill="${theme.colors.surfaceElevated}" stroke="${color}" stroke-width="2" />
        <text x="210" y="56" text-anchor="middle" fill="${color}" font-size="30" font-weight="700" font-family="serif">${cleanText}</text>
      </g>`,
  };
  },
  };

const MathBackendProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const fontSpecs = getThemeFontSpecs(theme,
  true);
  const uniqueFamilies = Array.from(new Set(fontSpecs.map((s) => s.family)));

  return (
    <VideoStageLayout padding={56}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%'}}>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  }}
        >
          <div
            style={{
              backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.layout.radiusLg,
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  }}
          >
            <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent,
  fontFamily: theme.typography.monoFamily}}>
              1. Default: KATEX_DOM_BACKEND (&lt;foreignObject&gt;)
            </div>
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>
              Backend ID: <strong style={{color: theme.colors.textPrimary}}>{KATEX_DOM_BACKEND.id}</strong> · supportsPureSvg: false
            </div>
            <svg viewBox="0 0 560 150" style={{width: '100%',
  height: 'auto',
  display: 'block'}}>
              <rect
                x={8}
                y={8}
                width={544}
                height={134}
                rx={theme.layout.radiusMd}
                fill={theme.colors.background}
                stroke={theme.colors.border}
              />
              <SvgLatex
                latex="\vec{F} = m\vec{a} \implies a = \frac{F}{m}"
                x={280}
                y={75}
                boxWidth={500}
                boxHeight={100}
                fontSize={38}
                colorMap={{'\\vec{F}': 0,
  'm': 1,
  '\\vec{a}': 2}}
                spokenLabel="Lực bằng khối lượng nhân gia tốc"
              />
            </svg>
          </div>

          <MathBackendProvider backend={DEMO_PURE_SVG_MATH_BACKEND}>
            <div
              style={{
                backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.accent}`,
  borderRadius: theme.layout.radiusLg,
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  }}
            >
              <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.success,
  fontFamily: theme.typography.monoFamily}}>
                2. Custom Pure-SVG Backend (Zero &lt;foreignObject&gt;)
              </div>
              <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>
                Backend ID: <strong style={{color: theme.colors.textPrimary}}>{DEMO_PURE_SVG_MATH_BACKEND.id}</strong> · supportsPureSvg: true
              </div>
              <svg viewBox="0 0 560 150" style={{width: '100%',
  height: 'auto',
  display: 'block'}}>
                <rect
                  x={8}
                  y={8}
                  width={544}
                  height={134}
                  rx={theme.layout.radiusMd}
                  fill={theme.colors.background}
                  stroke={theme.colors.border}
                />
                <SvgLatex
                  latex="a = \frac{F}{m}"
                  x={280}
                  y={75}
                  fontSize={34}
                  color={theme.colors.success}
                  spokenLabel="Gia tốc bằng lực chia khối lượng dạng vector SVG thuần"
                />
              </svg>
            </div>
          </MathBackendProvider>
        </div>

        <div
          style={{
            backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.layout.radiusLg,
  padding: '22px 28px',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  }}
        >
          <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.warning,
  fontFamily: theme.typography.monoFamily}}>
            Headless Font Readiness Guard · waitForCoreFonts() &amp; useWaitForCoreFonts()
          </div>
          <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
            Auto-tracks <strong>{fontSpecs.length}</strong> font faces (Vietnamese UI + Mono + KaTeX) via Remotion{' '}
            <code style={{fontFamily: theme.typography.monoFamily}}>delayRender()</code> to prevent FOUT on frame 0:
          </div>
          <div style={{display: 'flex',
  gap: 12,
  flexWrap: 'wrap'}}>
            {uniqueFamilies.map((family) => (
              <span
                key={family}
                style={{
                  padding: '6px 14px',
  borderRadius: theme.layout.radiusSm,
  backgroundColor: theme.colors.background,
  border: `1px solid ${theme.colors.border}`,
  color: theme.colors.textPrimary,
  fontSize: 18,
  fontFamily: theme.typography.monoFamily,
  }}
              >
                {family}
              </span>
            ))}
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const FadeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center'}}>
        <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
          <div
            style={{
              fontSize: 72,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  letterSpacing: '-0.02em',
  }}
          >
            Editorial Fade + Optical Blur
          </div>
        </Fade>
        <Fade delayFrames={14} inFrames={20} fromOpacity={0.22} toOpacity={1} easing="emphasizedDecelerate">
          <div
            style={{
              padding: '16px 32px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 30,
  color: theme.colors.accent,
  fontFamily: theme.typography.monoFamily,
  }}
          >
            fromOpacity: 0.22 → 1.00 · exit=&quot;emphasizedAccelerate&quot;
          </div>
        </Fade>
      </div>
    </VideoStageLayout>
  );
};

const SpringSlideDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  alignItems: 'center'}}>
        <SpringSlide fromY={64} fromOpacity={0} springPreset="editorial" totalFrames={90} exit="auto">
          <div style={{fontSize: 64,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
            Perceptual Spring &amp; Auto Exit
          </div>
        </SpringSlide>
        <SpringSlide fromX={-160} fromY={24} arcHeight={-54} delayFrames={10} springPreset="bouncy" fromOpacity={0}>
          <div
            style={{
              padding: '16px 28px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  fontSize: 32,
  fontWeight: 600,
  color: theme.colors.accent,
  }}
          >
            springPreset=&quot;bouncy&quot; · Disney arcHeight=&#123;-54&#125; · fromOpacity=&#123;0&#125;
          </div>
        </SpringSlide>
      </div>
    </VideoStageLayout>
  );
};

const ClipWipeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  maxWidth: 1320}}>
        {[
          {dir: 'ltr' as const,
  label: 'ltr · editorialOut · featherPx=28',
  feather: 28,
  delay: 0,
  color: theme.colors.accent},
  {dir: 'center-x' as const,
  label: 'center-x · Symmetrical Open',
  feather: 0,
  delay: 10,
  color: theme.colors.success},
  {dir: 'circle' as const,
  label: 'circle · Radial Iris Clip',
  feather: 0,
  delay: 20,
  color: theme.colors.warning},
  {dir: 'diagonal' as const,
  label: 'diagonal · Polygon Sweep',
  feather: 0,
  delay: 30,
  color: theme.colors.seriesPalette[1]},
  ].map((item) => (
          <ClipWipe
            key={item.dir}
            direction={item.dir}
            delayFrames={item.delay}
            durationFrames={34}
            featherPx={item.feather}
          >
            <div
              style={{
                padding: '32px 28px',
  backgroundColor: theme.colors.surface,
  border: `2px solid ${item.color}`,
  borderRadius: theme.layout.radiusLg,
  fontSize: 30,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  textAlign: 'center',
  }}
            >
              {item.label}
            </div>
          </ClipWipe>
        ))}
      </div>
    </VideoStageLayout>
  );
};

const StageInfoBadge: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  return (
    <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16,
  paddingTop: 52,
  paddingLeft: 12}}>
      <div style={{fontSize: 48,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
        VideoStageLayout &amp; Safe-Area Context
      </div>
      <div style={{fontSize: 28,
  color: theme.colors.textMuted}}>
        orientation: {stage.orientation} · aspect: {stage.aspectRatio.toFixed(2)} · safeArea:{' '}
        {stage.safeArea} ({stage.safeInsets.left}px H / {stage.safeInsets.top}px V)
      </div>
    </div>
  );
};

const StageLayoutDemo: React.FC = () => {
  const {width,
  height} = useSafeVideoConfig();
  const preset = height > width ? 'social-vertical' : 'broadcast-title';
  return (
    <VideoStageLayout safeArea={preset} applySafeInsets showSafeGuides align="start">
      <StageInfoBadge />
    </VideoStageLayout>
  );
};

const SafeAreaBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  const landscapeScale = 0.56;
  const portraitScale = 0.45;
  return (
    <VideoStageLayout padding={48}>
      <div
        style={{
          display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 48,
  width: '100%',
  height: '100%',
  }}
      >
        <div
          style={{
            position: 'relative',
  width: Math.round(1920 * landscapeScale),
  height: Math.round(1080 * landscapeScale),
  borderRadius: theme.layout.radiusLg,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  flexShrink: 0,
  }}
        >
          <div
            style={{
              width: 1920,
  height: 1080,
  transform: `scale(${landscapeScale})`,
  transformOrigin: 'top left',
  }}
          >
            <StaticFrameProvider frame={120} width={1920} height={1080} fps={30}>
              <VideoStageLayout safeArea="broadcast-title" showSafeGuides>
                <AuroraMeshBackdrop intensity={0.7} />
                <VideoSafeAreaBox>
                  <CalloutBox label="16:9 Broadcast Title Safe">
                    Full-bleed backdrop stays edge-to-edge while VideoSafeAreaBox pads foreground copy cleanly inside TV/Player safe margins.
                  </CalloutBox>
                </VideoSafeAreaBox>
              </VideoStageLayout>
            </StaticFrameProvider>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
  width: Math.round(1080 * portraitScale),
  height: Math.round(1920 * portraitScale),
  borderRadius: theme.layout.radiusLg + 4,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  flexShrink: 0,
  }}
        >
          <div
            style={{
              width: 1080,
  height: 1920,
  transform: `scale(${portraitScale})`,
  transformOrigin: 'top left',
  }}
          >
            <StaticFrameProvider frame={120} width={1080} height={1920} fps={30}>
              <VideoStageLayout safeArea="social-vertical" showSafeGuides>
                <DotGridBackdrop variant="pattern" />
                <VideoSafeAreaBox justify="center">
                  <SplitFrame
                    padding={24}
                    gap={28}
                    left={
                      <VideoStepBadge
                        step="9:16"
                        label="Auto Portrait Stack"
                        description="Avoids Shorts/Reels HUD"
                      />
                    }
                    right={
                      <CalloutBox label="Vertical Safe">
                        <Latex latex="\int_a^b f(x)\,
  dx = F(b) - F(a)" fontSize={36} />
                      </CalloutBox>
                    }
                  />
                </VideoSafeAreaBox>
              </VideoStageLayout>
            </StaticFrameProvider>
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const SeedProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={56}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%',
  height: '100%'}}>
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          SeedProvider — Hierarchical Deterministic Entropy (Zero Duplicate Siblings)
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 32,
  flex: 1}}>
          {['slide-optics',
  'slide-thermo'].map((scopeSeed,
  idx) => (
            <div
              key={scopeSeed}
              style={{
                position: 'relative',
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surface,
  overflow: 'hidden',
  padding: 28,
  }}
            >
              <SeedProvider seed={scopeSeed}>
                <ParticleField preset="electrons" count={18} />
                <div style={{position: 'relative',
  zIndex: STAGE_Z_LAYERS.content}}>
                  <VideoStepBadge
                    step={idx + 1}
                    label={`SeedProvider("${scopeSeed}")`}
                    description="Children omit manual seed prop yet generate unique trajectories"
                  />
                </div>
              </SeedProvider>
            </div>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

const VideoThemeProviderDemo: React.FC = () => (
  <VideoStageLayout padding={44}>
    <div
      style={{
        display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  height: '100%',
  }}
    >
      {[
        {label: 'DARK_THEME',
  desc: 'Default studio dark',
  preset: DARK_THEME,
  latex: 'E = mc^2'},
  {label: 'LIGHT_THEME',
  desc: 'Crisp editorial light',
  preset: LIGHT_THEME,
  latex: 'a^2 + b^2 = c^2'},
  {label: 'ACADEMIC_PAPER_THEME',
  desc: 'Warm textbook ivory',
  preset: ACADEMIC_PAPER_THEME,
  latex: '\\int_0^1 x^2\\, dx = \\frac{1}{3}'},
  {label: 'HIGH_CONTRAST_THEME',
  desc: 'WCAG AAA projector contrast',
  preset: HIGH_CONTRAST_THEME,
  latex: 'F = G\\frac{m_1 m_2}{r^2}'},
  ].map((card,
  i) => (
        <VideoThemeProvider key={card.label} theme={card.preset}>
          <div
            style={{
              width: '100%',
  height: '100%',
  padding: card.preset.layout.panelPadding,
  borderRadius: card.preset.layout.radiusLg,
  backgroundColor: card.preset.colors.background,
  border: `1px solid ${card.preset.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 18,
  boxSizing: 'border-box',
  }}
          >
            <VideoStepBadge step={i + 1} label={card.label} description={card.desc} size={52} />
            <CalloutBox label={`radiusMd: ${card.preset.layout.radiusMd}px · strokeBold: ${card.preset.layout.strokeBold}px`}>
              <Latex latex={card.latex} fontSize={30} />
            </CalloutBox>
          </div>
        </VideoThemeProvider>
      ))}
    </div>
  </VideoStageLayout>
);

const SubTimelineReadout: React.FC<{label: string; accent: string}> = ({label,
  accent}) => {
  const theme = useVideoTheme();
  const localFrame = useSafeFrame();
  const progress = Math.min(1,
  Math.max(0,
  localFrame / 45));

  return (
    <div
      style={{
        backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.layout.radiusMd,
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  }}
    >
      <div style={{display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'}}>
        <span style={{fontSize: 20,
  fontWeight: 700,
  color: accent,
  fontFamily: theme.typography.monoFamily}}>
          {label}
        </span>
        <span style={{fontSize: 20,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  fontFamily: theme.typography.monoFamily}}>
          f = {localFrame.toFixed(1)}
        </span>
      </div>
      <div
        style={{
          height: 16,
  width: '100%',
  borderRadius: 999,
  backgroundColor: theme.colors.background,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  }}
      >
        <div
          style={{
            height: '100%',
  width: `${Math.round(progress * 100)}%`,
  backgroundColor: accent,
  }}
        />
      </div>
    </div>
  );
};

const StaticFrameProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const sampleBars = [
    {label: 'Q1',
  value: 42},
  {label: 'Q2',
  value: 78},
  {label: 'Q3',
  value: 64},
  {label: 'Q4',
  value: 95},
  ];
  return (
    <VideoStageLayout padding={44}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%'}}>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  }}
        >
          {[
            {frame: 6,
  label: 'Pinned: frame={6}'},
  {frame: 22,
  label: 'Pinned: frame={22}'},
  {frame: 120,
  label: 'Pinned: frame={120}'},
  ].map((snap) => (
            <div
              key={snap.frame}
              style={{
                backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.layout.radiusMd,
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
            >
              <div
                style={{
                  fontSize: 20,
  fontWeight: 700,
  color: theme.colors.accent,
  fontFamily: theme.typography.monoFamily,
  }}
              >
                {snap.label}
              </div>
              <StaticFrameProvider frame={snap.frame} fps={30}>
                <BarChart data={sampleBars} width={520} height={300} showValues />
              </StaticFrameProvider>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  }}
        >
          <SubTimelineReadout label="Root timeline (1.0x)" accent={theme.colors.accent} />
          <StaticFrameProvider playbackRate={0.5}>
            <SubTimelineReadout label="Sub-timeline: playbackRate={0.5}" accent={theme.colors.warning} />
          </StaticFrameProvider>
          <StaticFrameProvider offsetFrames={12} loopFrames={45}>
            <SubTimelineReadout label="Sub-timeline: offset=12 loop=45" accent={theme.colors.success} />
          </StaticFrameProvider>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const RenderCapabilitiesTile: React.FC<{title: string; badgeBg: string}> = ({
  title,
  badgeBg,
  }) => {
  const theme = useVideoTheme();
  const caps = useRenderCapabilities();
  const time = useSafeTime();
  const badgeText = pickReadableTextColor(badgeBg);

  return (
    <TiltCard3D padding={28} borderRadius={18} style={{height: '100%'}}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 18,
  height: '100%'}}>
        <div
          style={{
            display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  }}
        >
          <span
            style={{
              fontSize: 28,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  }}
          >
            {title}
          </span>
          <span
            style={{
              padding: '6px 14px',
  borderRadius: 999,
  backgroundColor: badgeBg,
  color: badgeText,
  fontFamily: theme.typography.monoFamily,
  fontSize: 18,
  fontWeight: 700,
  }}
          >
            {caps.quality}
          </span>
        </div>

        <div
          style={{
            fontFamily: theme.typography.monoFamily,
  fontSize: 20,
  color: theme.colors.textSecondary,
  lineHeight: 1.5,
  }}
        >
          <div>reducedMotion: {String(caps.reducedMotion)}</div>
          <div>environment: {caps.environment}</div>
          <div>
            t = {time.seconds.toFixed(2)}s (frame {time.frame} @ {time.fps}fps)
          </div>
        </div>

        <div
          style={{
            marginTop: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingTop: 12,
  }}
        >
          <ScalePop durationSec={0.8} fromScale={0.8}>
            <Latex latex="F = m \cdot a" fontSize={32} />
          </ScalePop>
          <PulseWave size={96} maxRadius={42} periodSec={1.5} />
        </div>
      </div>
    </TiltCard3D>
  );
};

const RenderCapabilitiesProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%'}}>
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          RenderCapabilitiesProvider — Global Quality,
  Reduced Motion &amp; Dual-Unit Time
        </div>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  height: 460,
  }}
        >
          <RenderCapabilitiesProvider quality="balanced" environment="player">
            <RenderCapabilitiesTile title="Balanced Player" badgeBg={theme.colors.accent} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="fast" environment="player">
            <RenderCapabilitiesTile title="Fast Draft Tier" badgeBg={theme.colors.warning} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="balanced" reducedMotion environment="static">
            <RenderCapabilitiesTile title="Reduced Motion" badgeBg={theme.colors.success} />
          </RenderCapabilitiesProvider>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const UseMotionProgressDemo: React.FC = () => {
  const theme = useVideoTheme();
  const tracks = [
    {label: 'editorialOut (Bezier)',
  easing: 'editorialOut' as const,
  color: theme.colors.accent},
  {label: 'emphasizedDecelerate',
  easing: 'emphasizedDecelerate' as const,
  color: theme.colors.success},
  {label: 'anticipate (Pullback)',
  easing: 'anticipate' as const,
  color: theme.colors.warning},
  {label: 'springPreset="bouncy"',
  springPreset: 'bouncy' as const,
  easing: 'spring' as const,
  color: theme.colors.seriesPalette[1]},
  {label: 'rate: thereAndBack',
  rateFunction: 'thereAndBack' as const,
  color: theme.colors.danger},
  ];

  const TrackRow: React.FC<{item: (typeof tracks)[number]}> = ({item}) => {
    const {progress,
  velocity,
  phase} = useMotionProgress({
      delayFrames: 6,
  durationFrames: 45,
  easing: item.easing ?? 'linear',
  springPreset: item.springPreset,
  rateFunction: item.rateFunction,
  outFrames: 12,
  totalFrames: 90,
  });
    const clamped = Math.max(0,
  Math.min(1,
  progress));

    return (
      <div style={{display: 'flex',
  alignItems: 'center',
  gap: 20,
  width: '100%'}}>
        <div
          style={{
            width: 320,
  fontFamily: theme.typography.monoFamily,
  fontSize: 21,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
        >
          {item.label}
        </div>
        <div
          style={{
            flex: 1,
  height: 22,
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  position: 'relative',
  overflow: 'hidden',
  }}
        >
          <div
            style={{
              width: `${(clamped * 100).toFixed(2)}%`,
  height: '100%',
  borderRadius: 999,
  backgroundColor: item.color,
  }}
          />
        </div>
        <div
          style={{
            width: 240,
  textAlign: 'right',
  fontFamily: theme.typography.monoFamily,
  fontSize: 19,
  color: theme.colors.textMuted,
  fontVariantNumeric: 'tabular-nums',
  }}
        >
          {(progress * 100).toFixed(0)}% · v={velocity.toFixed(1)} · {phase}
        </div>
      </div>
    );
  };

  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          useMotionProgress v2: Cubic-Bezier,
  Perceptual Springs,
  Rate Functions &amp; Dual-Phase Exit
        </div>
        {tracks.map((t) => (
          <TrackRow key={t.label} item={t} />
        ))}
      </div>
    </VideoStageLayout>
  );
};

const ScalePopDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  gap: 36,
  alignItems: 'center',
  justifyContent: 'center'}}>
        {[
          {title: 'Squash & Stretch',
  sub: 'springPreset="bouncy" · alpha=0.14',
  delay: 0,
  preset: 'bouncy' as const,
  squash: 0.14,
  color: theme.colors.accent},
  {title: 'Snappy Pop',
  sub: 'springPreset="snappy" · zero overshoot',
  delay: 12,
  preset: 'snappy' as const,
  squash: 0.06,
  color: theme.colors.success},
  {title: 'Editorial Settled',
  sub: 'springPreset="editorial" · exit="auto"',
  delay: 24,
  preset: 'editorial' as const,
  squash: 0,
  color: theme.colors.warning},
  ].map((card) => (
          <ScalePop
            key={card.title}
            delayFrames={card.delay}
            springPreset={card.preset}
            squashStretch={card.squash}
            totalFrames={90}
            exit="auto"
            fromScale={0.68}
          >
            <div
              style={{
                width: 400,
  padding: '44px 32px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${card.color}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  alignItems: 'center',
  }}
            >
              <div style={{fontSize: 32,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 19,
  fontFamily: theme.typography.monoFamily,
  color: card.color,
  textAlign: 'center',
  }}
              >
                {card.sub}
              </div>
            </div>
          </ScalePop>
        ))}
      </div>
    </VideoStageLayout>
  );
};

const StaggerGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1180}}>
        <div style={{fontSize: 36,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          StaggerGroup v2 (order=&quot;grid-radial&quot; · totalStaggerFrames=45 · lagRatio=0.25 · distribution=&quot;easeOut&quot;)
        </div>
        <StaggerGroup
          layout="grid"
          columns={3}
          effect="scale-pop"
          order="grid-radial"
          gridOrigin="center"
          distribution="easeOut"
          totalStaggerFrames={45}
          lagRatio={0.25}
          initialDelayFrames={4}
          springPreset="snappy"
          gap={22}
        >
          {[
            '1. MotionMath',
  '2. Perceptual',
  '3. Dual-Phase',
  '4. Grid Radial',
  '5. LaggedStart',
  '6. Velocity ODE',
  '7. Editorial Out',
  '8. Squash/Stretch',
  '9. Reduced Motion',
  ].map((label,
  idx) => (
            <div
              key={label}
              style={{
                padding: '24px 20px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  }}
            >
              <div style={{fontSize: 25,
  fontWeight: 700,
  color: theme.colors.accent}}>
                {label}
              </div>
              <div style={{fontSize: 18,
  color: theme.colors.textMuted}}>
                Cell #{idx + 1} bounded radial wave
              </div>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </VideoStageLayout>
  );
};

const MaskedRiseDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  width: '100%',
  maxWidth: 1420}}>
        <MaskedRise
          direction="up"
          durationFrames={26}
          tiltDeg={2.2}
          overflowPadding="0.2em"
          totalFrames={105}
          exit="auto"
        >
          <div style={{fontSize: 64,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  lineHeight: 1.2}}>
            Đạo hàm &amp; Tích phân xác định — Định lý Cơ bản
          </div>
        </MaskedRise>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 28}}>
          {[
            {dir: 'up' as const,
  delay: 10,
  label: 'direction="up" · tiltDeg=1.8',
  title: 'Trồi từ đường cắt đáy'},
  {dir: 'left' as const,
  delay: 18,
  label: 'direction="left" · editorialOut',
  title: 'Trượt ngang qua khe cắt'},
  {dir: 'down' as const,
  delay: 26,
  label: 'direction="down" · exit="auto"',
  title: 'Hạ xuống & rút êm'},
  ].map((item) => (
            <MaskedRise
              key={item.dir}
              direction={item.dir}
              delayFrames={item.delay}
              durationFrames={24}
              tiltDeg={item.dir === 'up' ? 1.8 : 0}
              totalFrames={105}
              exit="auto"
            >
              <div
                style={{
                  padding: 32,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
              >
                <div style={{fontSize: 28,
  fontWeight: 700,
  color: theme.colors.accent}}>{item.title}</div>
                <div style={{fontSize: 20,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.textMuted}}>
                  {item.label}
                </div>
              </div>
            </MaskedRise>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

const BlurFocusRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  width: '100%'}}>
        <BlurFocusReveal fromBlurPx={16} fromScale={0.93} fromY={14} durationFrames={28} totalFrames={105} exit="auto">
          <div
            style={{
              padding: '44px 64px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  textAlign: 'center',
  }}
          >
            <Latex
              latex="\int_a^b f'(x)\,
  dx = f(b) - f(a)"
              displayMode
              fontSize={58}
              colorMap={{'f\'(x)': 0,
  'f(b)': 'accent',
  'f(a)': 'success'}}
            />
          </div>
        </BlurFocusReveal>
        <div style={{display: 'flex',
  gap: 28}}>
          <BlurFocusReveal delayFrames={14} fromBlurPx={12} fromScale={1.06} fromY={-8} durationFrames={24}>
            <div style={{padding: '22px 32px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 24,
  color: theme.colors.textSecondary}}>
              Foreground Focus-In (fromScale=1.06)
            </div>
          </BlurFocusReveal>
          <BlurFocusReveal delayFrames={24} quality="fast" durationFrames={24}>
            <div style={{padding: '22px 32px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 24,
  color: theme.colors.textSecondary}}>
              Auto-Degrades Blur on quality=&quot;fast&quot;
            </div>
          </BlurFocusReveal>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const ArcMotionDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{position: 'relative',
  width: 1440,
  height: 780,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`}}>
        <div style={{position: 'absolute',
  left: 160,
  top: 560,
  transform: 'translate(-50%, -50%)',
  padding: '14px 24px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.background,
  border: `2px solid ${theme.colors.border}`,
  fontSize: 24,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          A (Origin)
        </div>
        <div style={{position: 'absolute',
  left: 1260,
  top: 240,
  transform: 'translate(-50%, -50%)',
  padding: '14px 24px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.background,
  border: `2px solid ${theme.colors.success}`,
  fontSize: 24,
  fontWeight: 700,
  color: theme.colors.success}}>
          B (Target)
        </div>
        <ArcMotion
          from={{x: 160,
  y: 560}}
          to={{x: 1260,
  y: 240}}
          curvature={0.34}
          autoOrient
          showGhostPath
          ghostPathColor={theme.colors.accent}
          delayFrames={8}
          durationFrames={56}
          easing="editorialOut"
        >
          <div
            style={{
              padding: '14px 22px',
  borderRadius: 999,
  backgroundColor: theme.colors.accent,
  color: theme.colors.textOnAccent,
  fontSize: 24,
  fontWeight: 700,
  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  }}
          >
            <span>Arc Packet</span>
            <span>→</span>
          </div>
        </ArcMotion>
        <ArcMotion
          from={{x: 160,
  y: 560}}
          to={{x: 1260,
  y: 240}}
          curvature={-0.25}
          showGhostPath
          ghostPathColor={theme.colors.warning}
          delayFrames={22}
          durationFrames={56}
          springPreset="gentle"
        >
          <div
            style={{
              padding: '12px 20px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.warning,
  color: '#0f172a',
  fontSize: 22,
  fontWeight: 700,
  }}
          >
            <Latex latex="\Delta E = h\nu" fontSize={26} color="#0f172a" />
          </div>
        </ArcMotion>
      </div>
    </VideoStageLayout>
  );
};

const FlipCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  gap: 48,
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%'}}>
        <FlipCard3D
          delayFrames={28}
          durationFrames={34}
          springPreset="gentle"
          dynamicShading
          style={{width: 560,
  height: 340}}
          front={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 18,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.accent}}>
                ĐỀ BÀI (FRONT FACE · 0°)
              </div>
              <Latex latex="\int_0^2 x^2\,
  dx = \;?" displayMode fontSize={48} />
            </div>
          }
          back={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surfaceElevated,
  border: `2px solid ${theme.colors.success}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 18,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.success}}>
                LỜI GIẢI (BACK FACE · 180°)
              </div>
              <Latex latex="\left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" displayMode fontSize={48} color={theme.colors.success} />
            </div>
          }
        />

        <FlipCard3D
          delayFrames={10}
          durationFrames={30}
          fromAngleDeg={-78}
          axis="x"
          style={{width: 480,
  height: 340}}
          front={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.warning}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 16,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.warning}}>
                UNFOLD MODE (axis=&quot;x&quot;)
              </div>
              <div style={{fontSize: 30,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                Mở gập bản vẽ từ -78° → 0°
              </div>
              <div style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
                Tự chuyển sang cross-fade phẳng khi reducedMotion = true.
              </div>
            </div>
          }
        />
      </div>
    </VideoStageLayout>
  );
};

const EmphasisImpulseDemo: React.FC = () => {
  const theme = useVideoTheme();
  const impulses: Array<{type: 'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'; delay: number; color: string; desc: string}> = [
    {type: 'pop',
  delay: 8,
  color: theme.colors.accent,
  desc: 'thereAndBack scale'},
  {type: 'shake-x',
  delay: 22,
  color: theme.colors.danger,
  desc: 'damped error shake'},
  {type: 'nod-y',
  delay: 36,
  color: theme.colors.success,
  desc: 'vertical confirm nod'},
  {type: 'wiggle',
  delay: 50,
  color: theme.colors.warning,
  desc: 'Manim Wiggle ±5.5°'},
  {type: 'jello-squash',
  delay: 64,
  color: theme.colors.seriesPalette[1],
  desc: 'sx * sy = 1 squash'},
  {type: 'heartbeat',
  delay: 78,
  color: theme.colors.seriesPalette[2],
  desc: 'double pulse beat'},
  {type: 'float-ambient',
  delay: 0,
  color: theme.colors.seriesPalette[3],
  desc: 'continuous float'},
  ];

  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1400}}>
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          EmphasisImpulse — 7 Manim-Inspired Closed-Form Micro-Impulses
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 24}}>
          {impulses.map((item) => (
            <EmphasisImpulse
              key={item.type}
              type={item.type}
              atFrame={item.delay}
              durationFrames={item.type === 'float-ambient' ? 60 : 26}
              repeatEveryFrames={item.type === 'float-ambient' ? 0 : 90}
              intensity={1.15}
            >
              <div
                style={{
                  padding: '28px 22px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${item.color}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
              >
                <div style={{fontSize: 26,
  fontWeight: 700,
  fontFamily: theme.typography.monoFamily,
  color: item.color}}>
                  {item.type}
                </div>
                <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>{item.desc}</div>
              </div>
            </EmphasisImpulse>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

const SvgMotionGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 20,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          SvgMotionGroup — Exact User-Space Anchor Matrix inside &lt;svg&gt;
        </div>
        <svg viewBox="0 0 1200 520" style={{width: '100%',
  height: 'auto',
  display: 'block',
  backgroundColor: theme.colors.surface,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.border}`}}>
          <circle cx={320} cy={260} r={8} fill={theme.colors.danger} />
          <text x={320} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[320,
  260] · rotate -45° → 0° &amp; scale
          </text>
          <SvgMotionGroup origin={[320,
  260]} fromScale={0.45} fromRotateDeg={-45} fromOpacity={0} springPreset="bouncy" delayFrames={8}>
            <polygon points="320, 130 432, 325 208, 325" fill="none" stroke={theme.colors.accent} strokeWidth={5} />
            <circle cx={320} cy={260} r={42} fill={theme.colors.accentSoft} stroke={theme.colors.accent} strokeWidth={3} />
          </SvgMotionGroup>

          <circle cx={860} cy={260} r={8} fill={theme.colors.success} />
          <text x={860} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[860,
  260] · squashStretch=0.18
          </text>
          <SvgMotionGroup origin={[860,
  260]} fromX={140} fromScale={0.5} squashStretch={0.18} springPreset="snappy" delayFrames={16} totalFrames={100} exit="auto">
            <rect x={750} y={170} width={220} height={180} rx={20} fill={theme.colors.surfaceElevated} stroke={theme.colors.success} strokeWidth={4} />
            <SvgLatex latex="\vec{v}_0" x={860} y={260} fontSize={44} color={theme.colors.success} />
          </SvgMotionGroup>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

const StrokeDrawDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 20,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          StrokeDraw — SSR-Safe pathLength=1 (Manim Write &amp; DrawBorderThenFill)
        </div>
        <svg viewBox="0 0 1200 500" style={{width: '100%',
  height: 'auto',
  display: 'block',
  backgroundColor: theme.colors.surface,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.border}`}}>
          <StrokeDraw direction="forward" durationFrames={38} delayFrames={4} fillFadeRatio={0.3} targetFillOpacity={0.22}>
            <polygon
              points="210, 110 340, 330 80, 330"
              fill={theme.colors.accent}
              stroke={theme.colors.accent}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          </StrokeDraw>
          <text x={210} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            forward + fillFadeRatio=0.3
          </text>

          <StrokeDraw direction="center-out" durationFrames={42} delayFrames={16}>
            <path
              d="M 430 240 Q 515 90 600 240 T 770 240"
              fill="none"
              stroke={theme.colors.warning}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </StrokeDraw>
          <text x={600} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            center-out (symmetric write)
          </text>

          <StrokeDraw direction="reverse" durationFrames={40} delayFrames={28} fillFadeRatio={0.28} targetFillOpacity={0.25}>
            <circle
              cx={990}
              cy={220}
              r={105}
              fill={theme.colors.success}
              stroke={theme.colors.success}
              strokeWidth={5}
            />
          </StrokeDraw>
          <text x={990} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            reverse + fillFadeRatio=0.28
          </text>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

const KineticTextDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={76}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1460}}>
        <KineticText
          text="Đạo hàm & Tích phân xác định — Chuẩn dấu tiếng Việt"
          splitBy="word"
          preset="mask-up"
          totalRevealFrames={28}
          overflowPadding="0.18em"
          style={{fontSize: 54,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  lineHeight: 1.25}}
        />
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 24}}>
          {[
            {label: 'blur-fade (splitBy="word")',
  preset: 'blur-fade' as const,
  splitBy: 'word' as const,
  delay: 14,
  text: 'Biến đổi liên tục không làm mất dấu tiếng Việt'},
  {label: 'spring-pop (splitBy="grapheme")',
  preset: 'spring-pop' as const,
  splitBy: 'grapheme' as const,
  delay: 22,
  text: 'Định lý Lagrange: Ước lượng tối ưu'},
  {label: 'wave-rise (order="center-out")',
  preset: 'wave-rise' as const,
  splitBy: 'word' as const,
  delay: 30,
  text: 'Phổ quang học & Bước sóng ánh sáng'},
  {label: 'typewriter (showCursor=true)',
  preset: 'typewriter' as const,
  splitBy: 'grapheme' as const,
  delay: 36,
  text: 'Kết quả hội tụ: I = 8/3 ≈ 2.667'},
  ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: '24px 28px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
            >
              <div style={{fontSize: 19,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.accent}}>
                {item.label}
              </div>
              <KineticText
                text={item.text}
                preset={item.preset}
                splitBy={item.splitBy}
                order={item.preset === 'wave-rise' ? 'center-out' : 'forward'}
                delayFrames={item.delay}
                totalRevealFrames={34}
                style={{fontSize: 30,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  lineHeight: 1.35}}
              />
            </div>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

const VideoTypographyDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1120}}>
      <VideoKicker animate>Bài giảng Giải tích 12</VideoKicker>
      <VideoHeading animate delayFrames={6}>
        Định lý Giá trị Trung bình Lagrange
      </VideoHeading>
      <VideoBody animate delayFrames={12}>
        Phân cấp chữ chuẩn 16:9 tự động đồng bộ bảng màu sáng/tối từ VideoThemeProvider.
      </VideoBody>
      <VideoCaption animate delayFrames={18}>
        Chú thích hình minh họa — VideoHeading / VideoKicker / VideoBody / VideoCaption
      </VideoCaption>
    </div>
  </VideoStageLayout>
);

const RichMathTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{maxWidth: 1200}}>
      <RichMathText
        fontSize={38}
        content="Nếu hàm số $f(x)$ liên tục trên $[a,b]$ và khả vi trên $(a,b)$, khi đó tồn tại ==ít nhất một điểm== $c \\in (a,b)$ sao cho **đạo hàm** thỏa mãn: $$f'(c) = \\frac{f(b) - f(a)}{b - a}$$"
      />
    </div>
  </VideoStageLayout>
);

const ScientificNumberDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center'}}>
      <ScientificNumber from={1.0e23} to={6.022e23} mode="scientific" decimals={3} unit="mol^{-1}" fontSize={54} />
      <ScientificNumber from={9.5} to={9.81} uncertaintyFrom={0.12} uncertaintyTo={0.02} mode="uncertainty" decimals={2} unit="m/s^2" fontSize={44} />
      <ScientificNumber to={2.45} rangeEnd={7.85} mode="range" decimals={2} unit="V" fontSize={40} />
    </div>
  </VideoStageLayout>
);

const BulletRevealListDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <BulletRevealList
      activeIndex={1}
      style={{maxWidth: 1100, width: '100%'}}
      items={[
        {id: '1', title: 'Bước 1: Xác định tập xác định $D$ của hàm số', detail: 'Kiểm tra mẫu số khác $0$ và biểu thức dưới căn không âm.'},
        {id: '2', title: 'Bước 2: Tính đạo hàm $f\'(x)$ và tìm điểm tới hạn', detail: 'Giải $f\'(x) = 0$ hoặc tìm điểm không khả vi.'},
        {id: '3', title: 'Bước 3: Lập bảng biến thiên & kết luận cực trị'},
      ]}
    />
  </VideoStageLayout>
);

const AnnotatedEquationDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <AnnotatedEquation
      latex="F = G \\frac{m_1 m_2}{r^2}"
      fontSize={64}
      annotations={[
        {id: 'f', label: 'Lực hấp dẫn', sublabel: 'Đơn vị: Newton (N)', offsetPercent: 8, position: 'top'},
        {id: 'g', label: 'Hằng số hấp dẫn', offsetPercent: 32, position: 'bottom'},
        {id: 'm', label: 'Khối lượng 2 vật', offsetPercent: 68, position: 'top'},
        {id: 'r', label: 'Khoảng cách tâm', offsetPercent: 72, position: 'bottom'},
      ]}
    />
  </VideoStageLayout>
);

const KaraokeCaptionDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
      <KaraokeCaption
        text="Mỗi từ trên phụ đề sẽ tự động phát sáng đúng nhịp giọng đọc trong video."
        durationFrames={85}
        fontSize={42}
      />
    </div>
  </VideoStageLayout>
);

const InlineEmphasisTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 1160}}>
      <InlineEmphasisText variant="marker" text="Nhấn mạnh [[từ khóa trọng tâm]] bằng vệt bút dạ tự động." fontSize={38} />
      <InlineEmphasisText variant="underline" text="Hoặc [[gạch chân động]] dưới định lý cốt lõi đúng thời điểm." fontSize={38} delayFrames={12} />
      <InlineEmphasisText variant="glow" text="Và [[phát sáng nổi bật]] khi cần thu hút chú ý." fontSize={38} delayFrames={24} />
    </div>
  </VideoStageLayout>
);

const RotatingTextDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <RotatingText
      prefix="FastGeo trực quan hóa"
      words={['Đường tròn Ngoại tiếp', 'Đường thẳng Euler', 'Tứ giác Nội tiếp', 'Quỹ tích Hình học']}
      suffix="trong vài dòng code."
      holdFrames={28}
      fontSize={44}
    />
  </VideoStageLayout>
);

const TimecodeCounterDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', gap: 36}}>
      <TimecodeCounter mode="stopwatch" label="Thời gian thí nghiệm" durationFrames={90} />
      <TimecodeCounter mode="countdown" startSeconds={15} label="Đếm ngược" durationFrames={90} />
      <TimecodeCounter mode="step" totalSteps={8} label="Tiến độ bài học" durationFrames={90} />
    </div>
  </VideoStageLayout>
);

const AnimatedNumberDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={84}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  width: '100%',
  maxWidth: 1440}}>
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          AnimatedNumber — Tabular Precision,
  Scientific LaTeX &amp; Mechanical Odometer
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 28}}>
          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.accent}}>
              mode=&quot;odometer&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={2847}
              mode="odometer"
              delayFrames={6}
              durationFrames={48}
              style={{fontSize: 74,
  fontWeight: 700,
  color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Rolling digit drums with tabular-nums</div>
          </div>

          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.success}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.success}}>
              mode=&quot;interpolate&quot; · locale=&quot;vi-VN&quot;
            </div>
            <AnimatedNumber
              from={0}
              to={98.45}
              decimals={2}
              suffix="%"
              locale="vi-VN"
              delayFrames={12}
              durationFrames={44}
              style={{fontSize: 70,
  fontWeight: 700,
  color: theme.colors.success}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Zero horizontal jitter across digits</div>
          </div>

          <div style={{padding: 36,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.warning}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 21,
  fontFamily: theme.typography.monoFamily,
  color: theme.colors.warning}}>
              formatLatex (Riemann → 8/3)
            </div>
            <AnimatedNumber
              from={1.85}
              to={2.667}
              delayFrames={16}
              durationFrames={50}
              latexFontSize={48}
              formatLatex={(v) => `S \\approx ${v.toFixed(3)}`}
              style={{color: theme.colors.textPrimary}}
            />
            <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>Seamless KaTeX math rendering</div>
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const MorphContainerDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{position: 'relative',
  width: 1440,
  height: 780,
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.background,
  border: `1px solid ${theme.colors.border}`,
  overflow: 'hidden'}}>
        <MorphContainer
          transitionFrames={28}
          springPreset="gentle"
          states={[
            {
              atFrame: 0,
  x: 72,
  y: 64,
  width: 340,
  height: 110,
  borderRadius: 18,
  backgroundColor: theme.colors.surface,
  borderColor: theme.colors.accent,
  borderWidth: 2,
  },
  {
              atFrame: 42,
  x: 260,
  y: 190,
  width: 920,
  height: 400,
  borderRadius: 28,
  backgroundColor: theme.colors.surfaceElevated,
  borderColor: theme.colors.success,
  borderWidth: 3,
  },
  {
              atFrame: 96,
  x: 880,
  y: 540,
  width: 480,
  height: 150,
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  borderColor: theme.colors.warning,
  borderWidth: 3,
  },
  ]}
        >
          {(curr) => (
            <div
              style={{
                width: '100%',
  height: '100%',
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  textAlign: 'center',
  }}
            >
              <div style={{fontSize: 20,
  fontFamily: theme.typography.monoFamily,
  color: curr.borderColor}}>
                State #{curr.stateIndex + 1} · {Math.round(curr.width)}×{Math.round(curr.height)}px · r={Math.round(curr.borderRadius)}
              </div>
              {curr.stateIndex === 1 ? (
                <Latex latex="\Delta E = h\nu = \frac{hc}{\lambda}" displayMode fontSize={48} />
              ) : (
                <div style={{fontSize: 28,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                  {curr.stateIndex === 0 ? 'Magic Move Card' : 'Docked Summary Pill'}
                </div>
              )}
            </div>
          )}
        </MorphContainer>
      </div>
    </VideoStageLayout>
  );
};

const MotionChoreographyDemo: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const isCompact = stage.isPortrait || stage.aspectRatio < 1.15;

  return (
    <VideoStageLayout padding={0}>
      <VideoSafeAreaBox style={{display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  height: '100%'}}>
        <MotionChoreography defaultOverlapRatio={0.3} gap={isCompact ? 24 : 32}>
          <MotionBeat durationFrames={26}>
            <KineticText
              text="Định lý Cơ bản của Giải tích"
              preset="mask-up"
              splitBy="word"
              totalRevealFrames={22}
              style={{fontSize: isCompact ? 50 : 62,
  fontWeight: 700,
  color: theme.colors.textPrimary}}
            />
          </MotionBeat>

          <MotionBeat durationFrames={28} overlapRatio={0.25}>
            <BlurFocusReveal fromBlurPx={14} fromScale={0.95} durationFrames={24}>
              <div
                style={{
                  padding: isCompact ? '24px 28px' : '28px 44px',
  borderRadius: theme.layout.radiusLg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: isCompact ? 'column' : 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 24,
  }}
              >
                <Latex latex="\int_0^2 x^2\,
  dx = \frac{8}{3}" displayMode fontSize={isCompact ? 42 : 50} />
                <div style={{display: 'flex',
  alignItems: 'center',
  gap: 16}}>
                  <span style={{fontSize: 24,
  color: theme.colors.textMuted}}>Giá trị số:</span>
                  <AnimatedNumber
                    from={0}
                    to={2.667}
                    decimals={3}
                    durationFrames={28}
                    style={{fontSize: 46,
  fontWeight: 700,
  color: theme.colors.success}}
                  />
                </div>
              </div>
            </BlurFocusReveal>
          </MotionBeat>

          <MotionBeat durationFrames={32}>
            <StaggerGroup
              layout="grid"
              columns={isCompact ? 1 : 3}
              effect="masked-rise"
              order="center-out"
              totalStaggerFrames={28}
              lagRatio={0.25}
              gap={18}
            >
              {[
                {step: '1. Nguyên hàm',
  desc: 'F(x) = x³/3'},
  {step: '2. Thế cận',
  desc: 'F(2) - F(0)'},
  {step: '3. Kết luận',
  desc: 'Diện tích = 8/3'},
  ].map((card) => (
                <div
                  key={card.step}
                  style={{
                    padding: '20px 24px',
  borderRadius: theme.layout.radiusMd,
  backgroundColor: theme.colors.surfaceElevated,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  }}
                >
                  <div style={{fontSize: 24,
  fontWeight: 700,
  color: theme.colors.accent}}>{card.step}</div>
                  <div style={{fontSize: 21,
  color: theme.colors.textSecondary}}>{card.desc}</div>
                </div>
              ))}
            </StaggerGroup>
          </MotionBeat>
        </MotionChoreography>
      </VideoSafeAreaBox>
    </VideoStageLayout>
  );
};

const SpotlightMaskDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div
        style={{
          display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 36,
  width: 1520,
  }}
      >
        {[
          {title: 'Bước 1: Giả thiết',
  latex: 'X \\sim \\mathcal{N}(\\mu, \\sigma^2)'},
  {title: 'Bước 2: Chuẩn hóa',
  latex: 'Z = \\frac{X - \\mu}{\\sigma}'},
  {title: 'Bước 3: Kết luận',
  latex: 'P(|Z| \\le 1.96) = 95\\%'},
  ].map((card) => (
          <div
            key={card.title}
            style={{
              height: 360,
  padding: 36,
  borderRadius: 20,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 24,
  }}
          >
            <div style={{fontSize: 28,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              {card.title}
            </div>
            <Latex latex={card.latex} fontSize={36} color={theme.colors.accent} />
          </div>
        ))}
      </div>

      <SpotlightMask
        unit="px"
        transitionFrames={22}
        featherPx={14}
        targets={[
          {
            atFrame: 0,
  group: 'step1',
  x: 432,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {text: 'Phân phối gốc',
  placement: 'top'},
  },
  {
            atFrame: 48,
  group: 'compare',
  x: 432,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {latex: 'X',
  placement: 'bottom'},
  },
  {
            atFrame: 48,
  group: 'compare',
  x: 1488,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {text: 'Đối chiếu 95%',
  placement: 'bottom'},
  },
  {
            atFrame: 96,
  group: 'step3',
  x: 960,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {latex: 'Z',
  placement: 'top'},
  },
  ]}
      />
    </VideoStageLayout>
  );
};

const HighlighterSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={90}>
      <div
        style={{
          display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '32px 64px',
  width: 1540,
  fontSize: 36,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
      >
        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Marker:</span>
          <HighlighterSweep variant="marker" delayFrames={4} durationFrames={20}>
            <span>Xác suất Bayes</span>
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Box:</span>
          <HighlighterSweep variant="box" delayFrames={12} durationFrames={22} padding={10} color={theme.colors.accent}>
            <Latex latex="F'(x) = f(x)" fontSize={36} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Underline:</span>
          <HighlighterSweep variant="underline" delayFrames={20} durationFrames={22} color={theme.colors.accent}>
            <Latex latex="\int_a^b f(x)\,
  dx" fontSize={36} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Double Underline:</span>
          <HighlighterSweep variant="double-underline" delayFrames={30} durationFrames={22} color={theme.colors.success}>
            <Latex latex="E = mc^2" fontSize={38} color={theme.colors.success} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Cross (Triệt tiêu):</span>
          <HighlighterSweep variant="cross" delayFrames={42} durationFrames={22} padding={8}>
            <Latex latex="2x" fontSize={38} />
          </HighlighterSweep>
          <HighlighterSweep variant="strikethrough" delayFrames={52} durationFrames={18} padding={6}>
            <Latex latex="+ 0" fontSize={38} />
          </HighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 20}}>
          <span>Circle &amp; Wave:</span>
          <HighlighterSweep variant="circle" delayFrames={60} durationFrames={22} padding={10} color={theme.colors.warning}>
            <Latex latex="\Delta > 0" fontSize={36} />
          </HighlighterSweep>
          <HighlighterSweep variant="underline-wave" delayFrames={70} durationFrames={20} padding={8} color={theme.colors.danger}>
            <span>Lưu ý dấu</span>
          </HighlighterSweep>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const PulseWaveDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  alignItems: 'center',
  gap: 76}}>
        <PulseWave maxRadius={92} minRadius={18} rings={3} color={theme.colors.accent}>
          <div
            style={{
              padding: '20px 34px',
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  fontSize: 28,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  }}
          >
            Circle Beacon
          </div>
        </PulseWave>

        <PulseWave
          shape="rect"
          boxWidth={230}
          boxHeight={86}
          maxRadius={58}
          minRadius={16}
          borderRadius={16}
          rings={3}
          color={theme.colors.success}
        >
          <div
            style={{
              width: 230,
  height: 86,
  borderRadius: 16,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.success}`,
  fontSize: 26,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            Rect Border Ripple
          </div>
        </PulseWave>

        <svg
          width={420}
          height={320}
          viewBox="0 0 420 320"
          style={{
            backgroundColor: theme.colors.surface,
  borderRadius: 20,
  border: `1px solid ${theme.colors.border}`,
  }}
        >
          <line x1={30} y1={260} x2={390} y2={260} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={60} y1={30} x2={60} y2={290} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 60 240 Q 210 40 360 220"
            fill="none"
            stroke={theme.colors.success}
            strokeWidth={4}
          />
          <SvgPulseWave
            cx={210}
            cy={135}
            shape="crosshair"
            rings={3}
            minRadius={10}
            maxRadius={58}
            color={theme.colors.warning}
            mode="loop"
            periodFrames={48}
          />
          <text
            x={210}
            y={46}
            textAnchor="middle"
            fill={theme.colors.textPrimary}
            fontSize={20}
            fontWeight={600}
            fontFamily={theme.typography.fontFamily}
          >
            SvgPulseWave (Crosshair)
          </text>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

const LeaderCalloutDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div
        style={{
          position: 'relative',
  width: 1520,
  height: 680,
  borderRadius: 24,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  overflow: 'hidden',
  }}
      >
        <svg
          width={1520}
          height={680}
          viewBox="0 0 1520 680"
          style={{display: 'block'}}
        >
          <line x1={120} y1={560} x2={1380} y2={560} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={220} y1={70} x2={220} y2={600} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 220 520 C 440 500 540 160 720 160 C 900 160 1000 440 1280 280"
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={5}
          />
          <SvgLeaderCallout
            anchorX={720}
            anchorY={160}
            placement="top-left"
            distancePx={125}
            routing="elbow-45"
            marker="ring"
            latex="f'(x_0) = 0"
            badgeWidth={195}
            badgeHeight={54}
            color={theme.colors.warning}
            delayFrames={6}
            durationFrames={26}
          />
        </svg>

        <LeaderCalloutGroup
          width={1520}
          height={680}
          minGapPx={96}
          delayFrames={24}
          staggerFrames={14}
          items={[
            {
              id: 'c1',
  anchorX: 890,
  anchorY: 295,
  labelX: 1120,
  labelY: 270,
  routing: 'elbow-45',
  marker: 'dot',
  title: 'Điểm uốn đồ thị',
  latex: "f''(x_1) = 0",
  color: theme.colors.success,
  badgeVariant: 'glass',
  },
  {
              id: 'c2',
  anchorX: 1015,
  anchorY: 345,
  labelX: 1120,
  labelY: 290,
  routing: 'orthogonal',
  marker: 'arrow',
  title: 'Chống đè nhãn tự động',
  subtitle: 'LeaderCalloutGroup tách dọc',
  color: theme.colors.accent,
  badgeVariant: 'solid',
  },
  ]}
        />
      </div>
    </VideoStageLayout>
  );
};

const EquationSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={90}>
      <div
        style={{
          display: 'flex',
  flexDirection: 'column',
  gap: 54,
  alignItems: 'center',
  }}
      >
        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22,
  color: theme.colors.textMuted,
  marginBottom: 14}}>
            mode=&quot;reveal&quot; (Tia sáng bộc lộ công thức KaTeX)
          </div>
          <EquationSweep
            latex="\int_0^2 x^2 \,
  dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}"
            displayMode
            fontSize={56}
            mode="reveal"
            delayFrames={4}
            durationFrames={42}
            beamColor={theme.colors.accent}
          />
        </div>

        <div style={{textAlign: 'center'}}>
          <div style={{fontSize: 22,
  color: theme.colors.textMuted,
  marginBottom: 14}}>
            mode=&quot;sweep-highlight&quot; (Dẫn mắt đọc theo từng hạng tử)
          </div>
          <EquationSweep
            latex="e^{i\pi} + 1 = 0 \quad \Longleftrightarrow \quad \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}"
            displayMode
            fontSize={48}
            mode="sweep-highlight"
            dimBaseOpacity={0.28}
            delayFrames={36}
            durationFrames={50}
            beamColor={theme.colors.warning}
          />
        </div>
      </div>
    </VideoStageLayout>
  );
};

const AuroraMeshBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop
        variant="ribbons"
        angleDeg={-22}
        quietCenter={0.6}
        periodFrames={180}
        intensity={1}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={24}
        padding={40}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '40px 60px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          AuroraMeshBackdrop v2
        </div>
        <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>
          variant=&quot;ribbons&quot; · GPU translate3d · quietCenter=0.6 · 5-stop luminance ramp
        </div>
        <Latex
          latex="\mathcal{F}\{f(t)\}(\omega) = \int_{-\infty}^{\infty} f(t)\,
  e^{-i\omega t}\,
  dt"
          fontSize={36}
          color={theme.colors.accent}
        />
      </GlassSurface>
    </VideoStageLayout>
  );
};

const DotGridBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <DotGridBackdrop
        variant="ripple"
        shape="hex"
        spacing={48}
        dotRadius={3.2}
        edgeFadePct={18}
        quietCenter={0.55}
        periodFrames={90}
        bandWidth={210}
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '24px 42px',
  borderRadius: 18,
  backgroundColor: theme.colors.surfaceOverlay,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  }}
      >
        <div style={{fontSize: 34,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          DotGridBackdrop v2 (variant=&quot;ripple&quot; · shape=&quot;hex&quot;)
        </div>
        <div style={{fontSize: 20,
  color: theme.colors.textMuted}}>
          GPU &lt;mask&gt; wave engine · ≤ 12 SVG nodes · edgeFadePct + quietCenter
        </div>
      </div>
    </VideoStageLayout>
  );
};

const ParticleFieldDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <ParticleField
        preset="flow"
        shape="streak"
        count={48}
        depthStrata={3}
        edgeFadePx={72}
        avoidCenterPct={0.6}
        seamlessLoop
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '28px 48px',
  borderRadius: 20,
  backgroundColor: theme.colors.surfaceOverlay,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  }}
      >
        <div style={{fontSize: 32,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          ParticleField v2 (preset=&quot;flow&quot; · shape=&quot;streak&quot;)
        </div>
        <div style={{fontSize: 21,
  color: theme.colors.textMuted}}>
          3 depth strata · seamlessLoop · edgeFadePx=72 · avoidCenterPct=0.6
        </div>
      </div>
    </VideoStageLayout>
  );
};

const FilmGrainOverlayDemo: React.FC = () => {
  const theme = useVideoTheme();
  const grainVariant = theme.mode === 'light' ? 'paper-fibers' : 'silver-halide';
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop
        variant="spotlight-wash"
        quietCenter={0.45}
        intensity={0.95}
        periodFrames={160}
      />
      <FilmGrainOverlay
        variant={grainVariant}
        opacity={0.1}
        quality="balanced"
        tiled
        tileSizePx={256}
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 52,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          FilmGrainOverlay v2
        </div>
        <div style={{fontSize: 24,
  color: theme.colors.textSecondary}}>
          {grainVariant} · 256×256 tiled &lt;pattern&gt; cache · adaptive blendMode
        </div>
      </div>
    </VideoStageLayout>
  );
};

const BlueprintGridBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const variant: 'polar' | 'horizon-3d' | 'graph-paper' =
    frame < 60 ? 'polar' : frame < 120 ? 'horizon-3d' : 'graph-paper';
  const activeTheme =
    variant === 'graph-paper' ? ACADEMIC_PAPER_THEME : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <VideoStageLayout padding={80}>
        <BlueprintGridBackdrop
          variant={variant}
          majorStepPx={120}
          subdivisions={5}
          radialDivisions={12}
          showCrosshairs
          periodFrames={120}
          radialFade={0.62}
        />
        <GlassSurface
          elevation="lg"
          rimLight
          borderRadius={22}
          padding={36}
          style={{
            position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
        >
          <div
            style={{
              fontSize: 38,
  fontWeight: 700,
  color: activeTheme.colors.textPrimary,
  }}
          >
            BlueprintGridBackdrop · variant=&quot;{variant}&quot;
          </div>
          <Latex
            latex={
              variant === 'polar'
                ? 'z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)'
                : variant === 'horizon-3d'
                  ? 'y_{\\text{screen}}(z) = y_h + \\frac{f H_0}{z}'
                  : '\\Delta x = 24\\text{px}, \\quad 5\\times 5\\text{ millimeter drafting grid}'
            }
            fontSize={34}
            color={activeTheme.colors.accent}
          />
          <div style={{fontSize: 19,
  color: activeTheme.colors.textMuted}}>
            Cycles polar (0–59) · horizon-3d (60–119) · graph-paper on ACADEMIC_PAPER_THEME (120–179)
          </div>
        </GlassSurface>
      </VideoStageLayout>
    </VideoThemeProvider>
  );
};

const ContourWaveBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 90 ? 'topographic' : 'silks';

  return (
    <VideoStageLayout padding={80}>
      <ContourWaveBackdrop
        variant={variant}
        levels={7}
        frequency={1}
        amplitude={variant === 'silks' ? 54 : 1.05}
        filledBands
        quietCenter={0.55}
        periodFrames={180}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={22}
        padding={36}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          ContourWaveBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'topographic'
              ? '\\Phi(x, y, \\theta) = c_k \\;\\text{(Marching Squares + Segment Stitching)}'
              : 'y_k(x, t) = y_{0, k} + A\\big(\\sin(\\omega x + \\theta) + 0.48\\cos(2\\omega x - \\theta)\\big)'
          }
          fontSize={30}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19,
  color: theme.colors.textMuted}}>
          Cycles topographic isolines (0–89) · layered harmonic silks (90–179) · quietCenter=0.55
        </div>
      </GlassSurface>
    </VideoStageLayout>
  );
};

const ConstellationBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 105 ? 'network' : 'flow-streams';

  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop variant="spotlight-wash" intensity={0.55} quietCenter={0.5} />
      <ConstellationBackdrop
        variant={variant}
        count={variant === 'network' ? 28 : 22}
        connectRadiusPx={220}
        quietCenter={0.5}
        showPulse
        periodFrames={210}
      />
      <GlassSurface
        elevation="lg"
        rimLight
        sheen
        borderRadius={22}
        padding={36}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          ConstellationBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'network'
              ? '\\alpha_{ij} = \\max\\!\\left(0, \\, 1 - \\frac{\\|\\mathbf{p}_j - \\mathbf{p}_i\\|}{R}\\right)^2'
              : '\\nabla \\cdot \\mathbf{v} = 0, \\quad \\mathbf{v} = \\left(\\frac{\\partial \\Psi}{\\partial y}, -\\frac{\\partial \\Psi}{\\partial x}\\right)'
          }
          fontSize={32}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19,
  color: theme.colors.textMuted}}>
          Cycles network proximity graph (0–104) · RK2 curl flow-streams (105–209)
        </div>
      </GlassSurface>
    </VideoStageLayout>
  );
};

const BACKDROP_STAGE_PRESET_CYCLE: BackdropStagePreset[] = [
  'studio-aurora',
  'engineering-blueprint',
  'academic-notebook',
  'quantum-mesh',
  'topographic-zen',
  'cyber-constellation',
  'horizon-stage',
  ];

const BackdropStageDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const presetIndex =
    Math.floor(Math.max(0,
  frame) / 30) % BACKDROP_STAGE_PRESET_CYCLE.length;
  const preset = BACKDROP_STAGE_PRESET_CYCLE[presetIndex];
  const activeTheme =
    preset === 'academic-notebook' ? ACADEMIC_PAPER_THEME : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <VideoStageLayout padding={80}>
        <CompositeBackdrop
          preset={preset}
          quietCenter="strong"
          withVignette
          withGrain
        >
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            <GlassSurface
              elevation="lg"
              rimLight
              sheen={preset !== 'academic-notebook'}
              borderRadius={24}
              padding={40}
              style={{
                padding: '40px 60px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  }}
            >
              <div
                style={{
                  fontSize: 38,
  fontWeight: 700,
  color: activeTheme.colors.textPrimary,
  }}
              >
                CompositeBackdrop · preset=&quot;{preset}&quot;
              </div>
              <Latex
                latex="\text{CR}(\text{text}, \text{bg}) \ge 7.0:1 \quad (\text{quietCenter}=\text{strong})"
                fontSize={32}
                color={activeTheme.colors.accent}
              />
              <div style={{fontSize: 19,
  color: activeTheme.colors.textMuted}}>
                7 curated WCAG-balanced STEM backdrop stacks · automatic vignette,
  grain &amp; theme calibration
              </div>
            </GlassSurface>
          </div>
        </CompositeBackdrop>
      </VideoStageLayout>
    </VideoThemeProvider>
  );
};

const GlassSurfaceDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <AuroraMeshBackdrop intensity={1} periodFrames={180} />
      <DotGridBackdrop variant="pattern" intensity={0.45} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 32,
  width: '100%',
  maxWidth: 1620,
  }}
      >
        <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
          GlassSurface — Liquid Glass Elevations &amp; 45° Rim Bevel
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 28}}>
          {(['sm',
  'md',
  'lg',
  'floating'] as const).map((level,
  idx) => (
            <GlassSurface
              key={level}
              elevation={level}
              rimLight
              sheen={idx === 2 || idx === 3}
              sheenMode="loop"
              delayFrames={idx * 10}
              borderRadius={22}
              padding={30}
            >
              <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                <div
                  style={{
                    fontSize: 20,
  fontWeight: 700,
  color: theme.colors.accent,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  }}
                >
                  elevation=&quot;{level}&quot;
                </div>
                <Latex
                  latex={
                    idx === 0
                      ? 'E = mc^2'
                      : idx === 1
                        ? '\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}'
                        : idx === 2
                          ? 'i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H}\\psi'
                          : 'e^{i\\pi} + 1 = 0'
                  }
                  fontSize={28}
                />
                <div style={{fontSize: 19,
  color: theme.colors.textSecondary,
  lineHeight: 1.45}}>
                  Theme-aware elevation shadow + contrast-safe fast fallback.
                </div>
              </div>
            </GlassSurface>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

const ShimmerSheenDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.85} periodFrames={180} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 44,
  width: '100%',
  maxWidth: 1500,
  }}
      >
        <ShimmerSheen mode="loop" periodSec={2.4} pauseRatio={0.35} borderRadius={24}>
          <GlassSurface elevation="lg" padding={42} borderRadius={24}>
            <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
              <div style={{fontSize: 24,
  fontWeight: 700,
  color: theme.colors.accent}}>
                mode=&quot;loop&quot; · pauseRatio=0.35
              </div>
              <div style={{fontSize: 34,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                Keynote Specular Pass
              </div>
              <Latex latex="\\int_{-\\infty}^{\\infty} e^{-x^2}\\, dx = \\sqrt{\\pi}" fontSize={36} />
            </div>
          </GlassSurface>
        </ShimmerSheen>

        <ShimmerSheen mode="impulse" delayFrames={18} durationFrames={32} borderRadius={24}>
          <GlassSurface elevation="lg" padding={42} borderRadius={24}>
            <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
              <div style={{fontSize: 24,
  fontWeight: 700,
  color: theme.colors.success}}>
                mode=&quot;impulse&quot; · delayFrames=18
              </div>
              <div style={{fontSize: 34,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                Single Keyframe Glint
              </div>
              <Latex latex="\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ" fontSize={36} />
            </div>
          </GlassSurface>
        </ShimmerSheen>
      </div>
    </VideoStageLayout>
  );
};

const TiltCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.95} periodFrames={180} />
      <div style={{position: 'relative',
  zIndex: 1,
  display: 'flex',
  gap: 48,
  alignItems: 'center'}}>
        <TiltCard3D
          mode="entrance"
          delayFrames={4}
          padding={40}
          borderRadius={22}
          elevation="lg"
          rimLight
          shimmer
          shimmerMode="impulse"
        >
          <div style={{width: 440,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 32,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              Entrance Tilt + Rim Light
            </div>
            <div style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
              Powered by GlassSurface,
  Fresnel specular tracking,
  and theme elevationShadows.
            </div>
          </div>
        </TiltCard3D>
        <TiltCard3D
          mode="float"
          maxRotateX={7}
          maxRotateY={9}
          periodFrames={110}
          padding={40}
          borderRadius={22}
          elevation="floating"
          rimLight
        >
          <div style={{width: 440,
  display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
            <div style={{fontSize: 32,
  fontWeight: 700,
  color: theme.colors.accent}}>
              Ambient Float + Fresnel
            </div>
            <Latex latex="|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle" fontSize={32} />
          </div>
        </TiltCard3D>
      </div>
    </VideoStageLayout>
  );
};

const DepthParallaxStackDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={0}>
      <DepthParallaxStack
        perspectivePx={1200}
        driftPx={{x: 56,
  y: 28}}
        driftPeriodSec={4}
        focusZ={0}
        dofBlurMaxPx={3}
        quality="high"
      >
        <ParallaxLayer z={-420} atmosphericFade={0.28}>
          <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
            <AuroraMeshBackdrop intensity={0.9} periodFrames={180} />
            <DotGridBackdrop variant="pattern" spacing={48} intensity={0.7} />
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={0}>
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            <GlassSurface elevation="lg" padding={48} borderRadius={26} sheen sheenMode="loop">
              <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16,
  width: 760}}>
                <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent}}>
                  Focal Plane · z = 0px
                </div>
                <div style={{fontSize: 42,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                  DepthParallaxStack &amp; ParallaxLayer
                </div>
                <Latex
                  latex="\\Delta x(z) = \\Delta x_{\\text{cam}} \\cdot \\frac{f}{f - z}"
                  fontSize={36}
                />
              </div>
            </GlassSurface>
          </div>
        </ParallaxLayer>

        <ParallaxLayer z={190}>
          <div
            style={{
              width: '100%',
  height: '100%',
  position: 'relative',
  pointerEvents: 'none',
  }}
          >
            <div style={{position: 'absolute',
  top: 148,
  right: 165}}>
              <GlassSurface
                elevation="floating"
                padding={20}
                borderRadius={16}
                borderColor={theme.colors.accent}
              >
                <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                  Foreground Layer · z = +190px
                </div>
              </GlassSurface>
            </div>
            <div style={{position: 'absolute',
  bottom: 156,
  left: 160}}>
              <GlassSurface elevation="md" padding={18} borderRadius={14}>
                <div style={{fontSize: 20,
  fontWeight: 600,
  color: theme.colors.success}}>
                  preserveSize=true · 0px static distortion
                </div>
              </GlassSurface>
            </div>
          </div>
        </ParallaxLayer>
      </DepthParallaxStack>
    </VideoStageLayout>
  );
};

const AtmosphericVignetteDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop intensity={1} periodFrames={180} />
      <DotGridBackdrop variant="pattern" spacing={44} intensity={0.55} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '1.1fr 0.9fr',
  gap: 48,
  width: '100%',
  maxWidth: 1480,
  alignItems: 'center',
  }}
      >
        <GlassSurface elevation="lg" padding={42} borderRadius={24}>
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
            <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent}}>
              focusCenter=[32,
  50]
            </div>
            <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              AtmosphericVignette
            </div>
            <div style={{fontSize: 24,
  color: theme.colors.textSecondary,
  lineHeight: 1.5}}>
              Tier-1 GPU radial framing spotlighting the primary left panel while softly tinting outer corners.
            </div>
          </div>
        </GlassSurface>
        <GlassSurface elevation="sm" padding={34} borderRadius={20}>
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
            <div style={{fontSize: 24,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              Theme-Adapted Edge Falloff
            </div>
            <Latex latex="I(r) = I_0 \\cdot \\left(1 - \\text{smoothstep}(r_{\\text{in}}, r_{\\text{out}}, r)\\right)" fontSize={28} />
          </div>
        </GlassSurface>
      </div>
      <AtmosphericVignette
        focusCenter={[32,
  50]}
        innerRadiusPct={38}
        outerRadiusPct={95}
        cornerGlowColor={theme.colors.accent}
        cornerGlowPosition={[16,
  20]}
      />
    </VideoStageLayout>
  );
};

const CameraRigDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={0}>
      <CameraRig
        unit="percent"
        keyframes={[
          {atSec: 0,
  x: 50,
  y: 50,
  zoom: 1},
  {atSec: 1.5,
  x: 70,
  y: 36,
  zoom: 1.75},
  {atSec: 3.5,
  x: 30,
  y: 66,
  zoom: 1.55},
  {atSec: 5.0,
  x: 50,
  y: 50,
  zoom: 1},
  ]}
        shakes={[
          {atSec: 1.5,
  durationSec: 0.35,
  amplitudePx: 9,
  direction: [1,
  0]},
  ]}
      >
        <DepthParallaxStack linkCamera perspectivePx={1200}>
          <ParallaxLayer z={-380} atmosphericFade={0.22}>
            <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
              <AuroraMeshBackdrop intensity={0.95} periodFrames={240} />
              <DotGridBackdrop variant="pattern" spacing={48} intensity={0.6} />
            </div>
          </ParallaxLayer>
          <ParallaxLayer z={0}>
            <div style={{width: '100%',
  height: '100%',
  position: 'relative'}}>
              <div style={{position: 'absolute',
  left: 160,
  top: 140}}>
                <GlassSurface elevation="md" padding={28} borderRadius={18}>
                  <div style={{fontSize: 30,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
                    CameraRig · Pan,
  Zoom &amp; Impact Shake
                  </div>
                </GlassSurface>
              </div>
              <div style={{position: 'absolute',
  left: 1120,
  top: 240}}>
                <GlassSurface
                  elevation="lg"
                  padding={32}
                  borderRadius={20}
                  borderColor={theme.colors.accent}
                >
                  <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 10}}>
                    <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent}}>
                      Focus Target A · t = 1.5s (1.75×)
                    </div>
                    <Latex latex="F = m\\frac{dv}{dt}" fontSize={38} />
                  </div>
                </GlassSurface>
              </div>
              <div style={{position: 'absolute',
  left: 320,
  top: 610}}>
                <GlassSurface
                  elevation="lg"
                  padding={32}
                  borderRadius={20}
                  borderColor={theme.colors.success}
                >
                  <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 10}}>
                    <div style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.success}}>
                      Focus Target B · t = 3.5s (1.55×)
                    </div>
                    <Latex latex="\\Delta p = \\int_{t_1}^{t_2} F(t)\\, dt" fontSize={36} />
                  </div>
                </GlassSurface>
              </div>
            </div>
          </ParallaxLayer>
        </DepthParallaxStack>
      </CameraRig>
      <AtmosphericVignette focusCenter={[50,
  50]} innerRadiusPct={48} outerRadiusPct={98} />
    </VideoStageLayout>
  );
};

const PrismSplitRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <AuroraMeshBackdrop intensity={0.9} periodFrames={180} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  }}
      >
        <PrismSplitReveal spreadPx={28} durationFrames={30} springPreset="snappy">
          <div style={{fontSize: 64,
  fontWeight: 800,
  color: theme.colors.textPrimary}}>
            PrismSplitReveal
          </div>
        </PrismSplitReveal>
        <PrismSplitReveal delayFrames={14} spreadPx={24} durationFrames={28}>
          <GlassSurface elevation="lg" padding={36} borderRadius={22}>
            <Latex latex="n(\\lambda) = A + \\frac{B}{\\lambda^2}" fontSize={44} />
          </GlassSurface>
        </PrismSplitReveal>
      </div>
    </VideoStageLayout>
  );
};

const OrbitingOrb: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const angle = (frame / 75) * Math.PI * 2;
  const x = Math.cos(angle) * 290;
  const y = Math.sin(angle * 2) * 120;

  return (
    <div
      style={{
        width: 1920,
  height: 1080,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
    >
      <div
        style={{
          width: 72,
  height: 72,
  borderRadius: 999,
  backgroundColor: theme.colors.accent,
  border: `3px solid ${theme.colors.textPrimary}`,
  transform: `translate3d(${x.toFixed(2)}px,
  ${y.toFixed(2)}px,
  0)`,
  }}
      />
    </div>
  );
};

const MotionBlurTrailDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout>
      <div
        style={{
          position: 'absolute',
  top: 72,
  fontSize: 34,
  fontWeight: 700,
  color: theme.colors.textPrimary,
  zIndex: 5,
  }}
      >
        MotionBlurTrail v2 (chromatic tintMode · activeStart/End gating)
      </div>
      <MotionBlurTrail
        ghostCount={4}
        stepFrames={2}
        maxOpacity={0.44}
        tintMode="chromatic"
        activeStartFrame={0}
        activeEndFrame={110}
        style={{position: 'absolute',
  inset: 0}}
      >
        <OrbitingOrb />
      </MotionBlurTrail>
    </VideoStageLayout>
  );
};

const TitleCardDemo: React.FC = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <TitleCard
      variant="glass-card"
      motionPreset="masked-rise"
      backdropPreset="studio-aurora"
      backdropQuietCenter="strong"
      eyebrow="CHƯƠNG 01 · GIẢI TÍCH HIỆN ĐẠI"
      title={
        <span>
          Tích phân xác định <Latex latex="\int_a^b f(x)\,
  dx" fontSize={72} />
        </span>
      }
      subtitle="Trực quan hóa diện tích hình thang cong bằng tổng Riemann & GlassSurface"
      meta="30 fps · Hỗ trợ đa tỷ lệ 16:9 / 9:16"
      showAccentRule
      fadeInFrames={18}
      outFrames={12}
      totalFrames={90}
    />
  </VideoStageLayout>
);

const SplitFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <SplitFrame
        ratio={[1.2,
  1]}
        respectSafeArea={isPortrait}
        divider="gradient"
        paneSurface="glass"
        verticalAlign="stretch"
        animatePanes
        staggerFrames={8}
        header={
          <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'}}>
            <VideoStepBadge step={1} label="Khung chia ngăn SplitFrame v2" />
            <span style={{fontSize: 22,
  color: theme.colors.textMuted}}>
              {isPortrait ? 'Xếp dọc 9:16 (intrinsic)' : 'Chia đôi ngang 16:9'}
            </span>
          </div>
        }
        left={
          <div
            style={{
              width: '100%',
  height: isPortrait ? 320 : 380,
  borderRadius: theme.layout.radiusMd,
  border: `${theme.layout.strokeThin}px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surfaceElevated,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: 12,
  fontSize: 32,
  fontWeight: 700,
  color: theme.colors.accent,
  }}
          >
            <span>Visual Pane (ratio 1.2)</span>
            <Latex latex="y = x^2 \implies \int_0^2 x^2\,
  dx = \frac{8}{3}" fontSize={28} />
          </div>
        }
        right={
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
            <div style={{fontSize: 40,
  fontWeight: 700,
  color: theme.colors.textPrimary}}>
              Adaptive SplitFrame v2
            </div>
            <div style={{fontSize: 26,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeightRatio}}>
              Hỗ trợ header/footer,
  đường chia gradient,
  bề mặt glass/card,
  swapOnPortrait và tự co ôm chiều cao nội dung trên 9:16.
            </div>
          </div>
        }
      />
    </VideoStageLayout>
  );
};

const SlideFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="PHẦN 2 · GIẢI TÍCH HÀM SỐ"
        title={
          <span>
            Định lý Cơ bản của Giải tích <Latex latex="\int_a^b f(x)\,
  dx" fontSize={isPortrait ? 32 : 42} />
          </span>
        }
        subtitle="Master presentation container kết hợp CompositeBackdrop, VideoSafeAreaBox và progress bar"
        step={2}
        slideNumber={2}
        totalSlides={6}
        showProgressBar
        backdropPreset="topographic-zen"
        backdropQuietCenter="strong"
        footerLeft="Khóa học Toán 12 · Chương Nguyên hàm & Tích phân"
        footerRight="30 fps · Studio Layout"
      >
        <div
          style={{
            flex: 1,
  display: 'flex',
  flexDirection: isPortrait ? 'column' : 'row',
  gap: isPortrait ? 20 : 32,
  alignItems: 'stretch',
  justifyContent: 'center',
  minHeight: 0,
  }}
        >
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1.2,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surfaceOverlay,
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 14,
  }}
          >
            <span style={{fontSize: 22,
  fontWeight: 700,
  color: theme.colors.accent}}>
              CÔNG THỨC NEWTON – LEIBNIZ
            </span>
            <Latex latex="\int_a^b f(x)\,
  dx = F(b) - F(a)" fontSize={isPortrait ? 36 : 48} />
          </div>
          <div
            style={{
              flex: isPortrait ? '0 0 auto' : 1,
  borderRadius: theme.layout.radiusLg,
  border: `1px solid ${theme.colors.borderSubtle}`,
  backgroundColor: theme.colors.surfaceElevated,
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 12,
  fontSize: isPortrait ? 22 : 26,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeightRatio,
  }}
          >
            <strong style={{color: theme.colors.textPrimary}}>Tự động lo trọn bộ khung slide:</strong>
            <span>• Header có VideoStepBadge,
  kicker,
  tiêu đề và bộ đếm 02 / 06</span>
            <span>• VideoSafeAreaBox bảo vệ lề trên 16:9 và 9:16</span>
            <span>• Thanh tiến độ ở đáy khớp slideNumber / totalSlides</span>
          </div>
        </div>
      </VideoFrame>
    </VideoStageLayout>
  );
};

const BentoGridFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="TỔNG HỢP KIẾN THỨC"
        title="Các hằng đẳng thức & Đạo hàm Trọng tâm"
        slideNumber={4}
        totalSlides={6}
        showProgressBar
      >
        <BentoGridFrame
          columns={3}
          portraitColumns={1}
          defaultSurface="glass"
          animateItems
          staggerFrames={6}
          items={[
            {
              id: 'bento-main',
  colSpan: 2,
  eyebrow: 'ĐỊNH LÝ CHÍNH',
  title: 'Tổng Riemann giới hạn',
  accentColor: theme.colors.accent,
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
                  <Latex
                    latex="\lim_{n \to \infty} \sum_{i=1}^n f(x_i^*)\,
  \Delta x = \int_a^b f(x)\,
  dx"
                    fontSize={isPortrait ? 28 : 40}
                  />
                  <span style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
                    Chiếm colSpan = 2 trên màn hình ngang,
  tự thu về 1 cột trên 9:16.
                  </span>
                </div>
              ),
  footer: 'Định nghĩa giải tích cổ điển',
  },
  {
              id: 'bento-power',
  eyebrow: 'LŨY THỪA',
  title: 'Hàm đa thức',
  accentColor: theme.colors.success,
  surface: 'card',
  content: <Latex latex="\int x^n\,
  dx = \frac{x^{n+1}}{n+1} + C" fontSize={30} />, footer: 'Điều kiện: n ≠ -1', }, {
              id: 'bento-exp',
  eyebrow: 'MŨ TỰ NHIÊN',
  title: 'Bất biến đạo hàm',
  accentColor: theme.colors.warning,
  surface: 'muted',
  content: <Latex latex="\int e^x\,
  dx = e^x + C" fontSize={30} />, }, {
              id: 'bento-trig',
  eyebrow: 'LƯỢNG GIÁC',
  title: 'Dao động điều hòa',
  accentColor: theme.colors.danger,
  surface: 'outline',
  content: <Latex latex="\int \sin x\,
  dx = -\cos x + C" fontSize={28} />, }, {
              id: 'bento-area',
  eyebrow: 'ỨNG DỤNG',
  title: 'Thể tích tròn xoay',
  content: <Latex latex="V = \pi \int_a^b [f(x)]^2\,
  dx" fontSize={28} />, }, ]}
        />
      </VideoFrame>
    </VideoStageLayout>
  );
};

const ComparisonFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <VideoFrame
        kicker="SO SÁNH PHƯƠNG PHÁP GIẢI"
        title="Tìm Diện tích Giới hạn bởi Hai Đường cong"
        slideNumber={5}
        totalSlides={6}
        showProgressBar
      >
        <ComparisonFrame
          connector="vs"
          surface="glass"
          animateColumns
          staggerFrames={10}
          columns={[
            {
              id: 'method-classic',
  badge: 'CÁCH 1 · HÌNH HỌC CỔ ĐIỂN',
  title: 'Chia nhỏ Tam giác & Hình thang',
  tone: 'warning',
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                  <Latex latex="S \approx \sum_{i=1}^n f(x_i^*)\,
  \Delta x" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeightRatio}}>
                    Cần dựng đường phụ và chỉ xấp xỉ được với đường cong phi tuyến.
                  </span>
                </div>
              ),
  summary: 'Phức tạp khi đường biên cong bậc cao',
  },
  {
              id: 'method-calculus',
  badge: 'CÁCH 2 · TÍCH PHÂN XÁC ĐỊNH',
  title: 'Áp dụng Newton – Leibniz',
  tone: 'positive',
  content: (
                <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 14}}>
                  <Latex latex="S = \int_a^b \big|f(x) - g(x)\big|\,
  dx" fontSize={isPortrait ? 26 : 34} />
                  <span style={{fontSize: isPortrait ? 20 : 24,
  color: theme.colors.textSecondary,
  lineHeight: theme.typography.lineHeightRatio}}>
                    Tính chính xác tuyệt đối chỉ qua hai giá trị nguyên hàm tại cận.
                  </span>
                </div>
              ),
  summary: 'Tối ưu · Chính xác · Mở rộng lên 3D',
  },
  ]}
        />
      </VideoFrame>
    </VideoStageLayout>
  );
};

const FocusInsetFrameDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-action'} showSafeGuides={isPortrait}>
      <FocusInsetFrame
        mode={isPortrait ? 'marginalia' : 'pip'}
        pipCorner="bottom-right"
        pipWidthPct={32}
        insetSurface="glass"
        insetTitle="Công thức Trọng tâm"
        respectSafeArea
        primary={
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: isPortrait ? 12 : 36,
  boxSizing: 'border-box',
  }}
          >
            <CalcCoordinatePlane
              xDomain={[-0.4,
  2.5]}
              yDomain={[-0.4,
  4.6]}
              width={isPortrait ? 920 : 1480}
              height={isPortrait ? 640 : 880}
            >
              <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={16} durationFrames={32} />
              <CalcAnimatedCurve
                fn={(x) => x * x}
                fromX={-0.3}
                toX={2.3}
                delayFrames={4}
                durationFrames={28}
                label="f(x) = x^2"
                labelOffset={{x: -20,
  y: -24}}
              />
            </CalcCoordinatePlane>
          </div>
        }
        inset={
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
            <Latex latex="\int_0^2 x^2\,
  dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" fontSize={isPortrait ? 28 : 30} />
            <span style={{fontSize: isPortrait ? 20 : 22,
  color: theme.colors.textSecondary,
  lineHeight: 1.4}}>
              Chế độ PiP giữ đồ thị 100% sân khấu và neo góc tôn trọng safeInsets; chuyển sang marginalia gọn trên 9:16.
            </span>
          </div>
        }
      />
    </VideoStageLayout>
  );
};

const SectionHeaderDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <SectionHeader
      stepBadge="01"
      kicker="Khảo sát hàm số"
      title="Tính đơn điệu và cực trị"
      subtitle="Xác định khoảng đồng biến, nghịch biến qua dấu của đạo hàm bậc nhất."
    />
  </VideoStageLayout>
);

const FloatingNoticeDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{position: 'relative', width: '100%', height: '100%'}}>
      <FloatingNotice
        tone="tip"
        title="Mẹo giải nhanh"
        message="Ưu tiên đạo hàm tử số trước khi quy đồng."
        position="top-right"
        delayFrames={4}
        holdFrames={70}
      />
    </div>
  </VideoStageLayout>
);

const SpeechBubbleDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <div style={{display: 'flex', gap: 36, alignItems: 'center'}}>
      <SpeechBubble speaker="Giảng viên" tail="bottom">
        Chú ý hệ số $a &gt; 0$ nên bề lõm parabol hướng lên trên!
      </SpeechBubble>
      <SpeechBubble speaker="Gợi ý" tail="left" delayFrames={12}>
        Thử thay $x = 0$ để tìm tung độ giao điểm với trục $Oy$.
      </SpeechBubble>
    </div>
  </VideoStageLayout>
);

const TopicPillBarDemo: React.FC = () => (
  <VideoStageLayout padding={84}>
    <TopicPillBar
      items={[
        {label: 'Giải tích 12'},
        {label: 'Chương I · Đạo hàm'},
        {label: 'Bài 2: Cực trị', highlighted: true},
      ]}
      metaBadge="THPT · 10 phút"
    />
  </VideoStageLayout>
);

const CalloutBoxDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={140}>
      <CalloutBox label="Key Definition" delayFrames={8} width={960}>
        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 10,
  flexWrap: 'wrap'}}>
          <span>The definite integral</span>
          <Latex latex="\int_a^b f(x)\,
  dx" fontSize={32} color={theme.colors.accent} />
          <span>measures the signed area bounded by the curve on</span>
          <Latex latex="[a, b]" fontSize={32} color={theme.colors.accent} />
          <span>.</span>
        </div>
      </CalloutBox>
    </VideoStageLayout>
  );
};

const LowerThirdDemo: React.FC = () => {
  const theme = useVideoTheme();
  const {width,
  height} = useSafeVideoConfig();
  const isPortrait = height > width;
  return (
    <VideoStageLayout safeArea={isPortrait ? 'social-vertical' : 'broadcast-title'} showSafeGuides={isPortrait}>
      <div style={{fontSize: 42,
  fontWeight: 600,
  color: theme.colors.textMuted}}>
        Main Video Canvas
      </div>
      <VideoLowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem of Calculus"
        position="bottom-left"
        delayFrames={8}
        outFrames={12}
        totalFrames={90}
      />
    </VideoStageLayout>
  );
};

const StepBadgeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout align="start" padding={160}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 40}}>
        <VideoStepBadge
          step={1}
          label="Define the interval"
          description="Set integration bounds from x = 0 to x = 2."
          delayFrames={4}
        />
        <VideoStepBadge
          step={2}
          label="Compute the antiderivative"
          description="Apply the power rule to find F(x) = x³/3."
          delayFrames={24}
          accentColor={theme.colors.warning}
        />
        <VideoStepBadge
          step={3}
          label="Evaluate the bounds"
          description="Subtract F(0) from F(2) to obtain 8/3."
          delayFrames={44}
          accentColor={theme.colors.success}
        />
      </div>
    </VideoStageLayout>
  );
};

const CoordinatePlaneDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-1,
  4]}
      yDomain={[-1,
  4]}
      width={980}
      height={700}
      xLabel="x"
      yLabel="y"
    />
  </VideoStageLayout>
);

const AnimatedCurveDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-0.4,
  2.5]} yDomain={[-0.4,
  4.5]} width={980} height={700}>
      <CalcAnimatedCurve
        fn={(x) => x * x}
        fromX={-0.2}
        toX={2.1}
        durationFrames={45}
        label="f(x) = x^2"
        labelOffset={{x: 16,
  y: -12}}
      />
      <CalcAnimatedCurve
        fn={(x) => 2 * x}
        fromX={-0.2}
        toX={2.1}
        delayFrames={24}
        durationFrames={36}
        stroke="#fbbf24"
        label="g(x) = 2x"
        labelOffset={{x: 16,
  y: 18}}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const ShadedAreaDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-0.3,
  2.4]} yDomain={[-0.3,
  4.5]} width={980} height={700}>
      <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={18} durationFrames={42} />
      <CalcAnimatedCurve
        fn={(x) => x * x}
        fromX={-0.2}
        toX={2.2}
        durationFrames={24}
        label="y = x^2"
        labelOffset={{x: -24,
  y: -22}}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const VectorArrowDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-1,
  4]} yDomain={[-1,
  4]} width={980} height={700}>
      <CalcVector
        from={[0,
  0]}
        to={[3,
  1]}
        color="#38bdf8"
        label="\vec{u} = (3, 1)"
        delayFrames={6}
      />
      <CalcVector
        from={[0,
  0]}
        to={[1,
  3]}
        color="#fbbf24"
        label="\vec{v} = (1, 3)"
        delayFrames={22}
      />
      <CalcVector
        from={[3,
  1]}
        to={[4,
  4]}
        color="#34d399"
        label="\vec{u} + \vec{v}"
        delayFrames={40}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const FormulaRevealDemo: React.FC = () => (
  <VideoStageLayout>
    <AbsoluteFill style={{justifyContent: 'center',
  alignItems: 'center'}}>
      <AlgFormulaReveal
        caption="Fundamental Theorem of Calculus"
        latex="\int_a^b f(x)\,
  dx = F(b) - F(a)"
        captionDelayFrames={0}
        delayFrames={14}
        fontSize={68}
      />
    </AbsoluteFill>
  </VideoStageLayout>
);

const PointMarkerDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-1.5,
  3.5]}
      yDomain={[-1.5,
  5.5]}
      width={980}
      height={700}
      originLabel="O"
    >
      <CalcAnimatedCurve
        fn={(x) => x ** 3 - 3 * x ** 2 + 4}
        fromX={-0.8}
        toX={3.1}
        durationFrames={32}
        label="y = x^3 - 3x^2 + 4"
        labelOffset={{x: -160,
  y: -24}}
      />
      <CalcPointMarker
        x={0}
        y={4}
        label="A(0; 4)"
        labelPosition="top-right"
        delayFrames={32}
      />
      <CalcPointMarker
        x={2}
        y={0}
        label="B(2; 0)"
        labelPosition="bottom"
        delayFrames={44}
      />
      <CalcPointMarker
        x={3}
        y={4}
        label="M(3; 4)"
        labelPosition="top-left"
        color="#34d399"
        projectToAxes
        xTickLabel="3"
        yTickLabel="4"
        delayFrames={56}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const VariationTableDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  alignItems: 'center'}}>
        <Latex
          latex="y = \frac{x^2 - 2x + 2}{x - 1}"
          mathStyle="display"
          fontSize={40}
          color={theme.colors.accent}
        />
        <CalcVariationTable
          width={1140}
          revealMode="sequential"
          stepFrames={14}
          highlightColumn={1}
          nodes={[
            {x: '-\\infty',
  yPosition: 'bottom',
  yValue: '-\\infty'},
  {x: '0',
  derivativeMark: '0',
  yPosition: 'top',
  yValue: '-2'},
  {
              x: '1',
  derivativeMark: 'double-bar',
  yDoubleBar: true,
  yLeft: '-\\infty',
  yLeftPosition: 'bottom',
  yRight: '+\\infty',
  yRightPosition: 'top',
  },
  {x: '2',
  derivativeMark: '0',
  yPosition: 'bottom',
  yValue: '2'},
  {x: '+\\infty',
  yPosition: 'top',
  yValue: '+\\infty'},
  ]}
          intervals={[
            {sign: '+',
  trend: 'up'},
  {sign: '-',
  trend: 'down'},
  {sign: '-',
  trend: 'down'},
  {sign: '+',
  trend: 'up'},
  ]}
        />
      </div>
    </VideoStageLayout>
  );
};

const SignTableDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  alignItems: 'center'}}>
        <Latex
          latex="f(x) = \frac{x^2 - 4}{x - 1} \ge 0"
          mathStyle="display"
          fontSize={38}
          color={theme.colors.accent}
        />
        <CalcSignTable
          width={1120}
          xValues={['-\\infty',
  '-2',
  '1',
  '2',
  '+\\infty']}
          highlightSigns="+"
          staggerFrames={14}
          rows={[
            {label: 'x^2 - 4',
  marks: ['0',
  '|',
  '0'],
  signs: ['+',
  '-',
  '-',
  '+']},
  {label: 'x - 1',
  marks: ['|',
  '0',
  '|'],
  signs: ['-',
  '-',
  '+',
  '+']},
  {label: 'f(x)',
  marks: ['0',
  'double-bar',
  '0'],
  signs: ['-',
  '+',
  '-',
  '+']},
  ]}
        />
      </div>
    </VideoStageLayout>
  );
};

const NumberLineDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 32,
  alignItems: 'center'}}>
        <Latex
          latex="S = [-2;\,
  1) \cup [3;\,
  +\infty)"
          fontSize={38}
          color={theme.colors.accent}
        />
        <CalcNumberLine
          width={1120}
          domain={[-4,
  5]}
          axisLabel="x"
          bracketStyle="vn"
          ticks={[
            {value: -2,
  latex: '-2'},
  {value: 1,
  latex: '1'},
  {value: 3,
  latex: '3'},
  ]}
          intervals={[
            {from: '-inf',
  to: -2,
  rightBracket: ')',
  mode: 'exclude'},
  {from: -2,
  to: 1,
  leftBracket: '[',
  rightBracket: ')',
  mode: 'keep'},
  {from: 1,
  to: 3,
  leftBracket: '[',
  rightBracket: ')',
  mode: 'exclude'},
  {from: 3,
  to: '+inf',
  leftBracket: '[',
  mode: 'keep'},
  ]}
        />
      </div>
    </VideoStageLayout>
  );
};

const StepDerivationDemo: React.FC = () => (
  <VideoStageLayout padding={80}>
    <div style={{width: '100%',
  maxWidth: 1320}}>
      <AlgStepDerivation
        focusMode="active-bright"
        staggerFrames={24}
        fontSize={34}
        steps={[
          {
            id: 's1',
  left: 'P',
  relation: '=',
  right: 'x + \\frac{4}{x - 1}',
  note: 'Với điều kiện',
  noteMath: 'x > 1',
  },
  {
            id: 's2',
  relation: '=',
  right: '(x - 1) + \\frac{4}{x - 1} + 1',
  note: 'Tách hạng tử để xuất hiện cặp nghịch đảo',
  },
  {
            id: 's3',
  relation: '\\ge',
  right: '2\\sqrt{(x - 1) \\cdot \\frac{4}{x - 1}} + 1',
  note: 'Áp dụng BĐT Cô-si cho 2 số dương',
  },
  {
            id: 's4',
  relation: '=',
  right: '5',
  accent: 'result',
  note: 'Dấu bằng xảy ra khi',
  noteMath: 'x = 3',
  },
  ]}
      />
    </div>
  </VideoStageLayout>
);

const AsymptoteLineDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-3,
  5]}
      yDomain={[-5,
  7]}
      width={980}
      height={700}
      originLabel="O"
    >
      <CalcAsymptoteLine type="vertical" value={1} label="x = 1" delayFrames={8} />
      <CalcAsymptoteLine
        type="oblique"
        slope={1}
        intercept={-1}
        label="y = x - 1"
        color="#fbbf24"
        delayFrames={20}
      />
      <CalcAnimatedCurve
        fn={(x) => (x * x - 2 * x + 2) / (x - 1)}
        asymptotes={[1]}
        fromX={-2.8}
        toX={4.8}
        samples={180}
        delayFrames={30}
        durationFrames={45}
        label="y = \frac{x^2-2x+2}{x-1}"
        labelOffset={{x: -220,
  y: 34}}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const TangentLineDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-2.4,
  2.8]}
      yDomain={[-1.5,
  4.5]}
      width={980}
      height={700}
      originLabel="O"
    >
      <CalcAnimatedCurve
        fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2}
        fromX={-2.1}
        toX={2.4}
        durationFrames={28}
        label="f(x)"
        labelOffset={{x: -56,
  y: -12}}
      />
      <CalcTangentLine
        fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2}
        x0={(p) => -1.4 + 2.8 * p}
        span={1.5}
        showSlopeTriangle
        label="y = f'(x_0)(x - x_0) + y_0"
        delayFrames={24}
        durationFrames={72}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const HalfPlaneRegionDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-1,
  6]}
      yDomain={[-1,
  7]}
      width={980}
      height={700}
      originLabel="O"
    >
      <CalcHalfPlaneRegion a={1} b={0} c={0} operator=">=" shadeTarget="excluded" delayFrames={0} />
      <CalcHalfPlaneRegion a={0} b={1} c={0} operator=">=" shadeTarget="excluded" delayFrames={14} />
      <CalcHalfPlaneRegion
        a={1}
        b={1}
        c={4}
        operator="<="
        shadeTarget="excluded"
        label="x + y = 4"
        delayFrames={28}
      />
      <CalcHalfPlaneRegion
        a={2}
        b={1}
        c={6}
        operator="<="
        shadeTarget="excluded"
        label="2x + y = 6"
        delayFrames={44}
      />
      <CalcPointMarker x={2} y={2} label="(2; 2)" color="#34d399" delayFrames={72} />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const UnitCircleDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcUnitCircle
      fromAngle={0}
      toAngle={(2 * Math.PI) / 3}
      showSpecialAngles
      showProjections
      showTanAxis
      angleLabel="\alpha"
      pointLabel="M"
      durationFrames={64}
    />
  </VideoStageLayout>
);

const GeometryCanvasDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-1.5,
  7.5]} yDomain={[-1.5,
  5.5]} width={920} height={700}>
      <GeoPolygon points={[[0,
  0],
  [6,
  0],
  [2,
  4]]} delayFrames={0} durationFrames={32} />
      <GeoSegment from={[2,
  4]} to={[2,
  0]} dashed color="#fbbf24" label="h" delayFrames={34} />
      <GeoAngle vertex={[2,
  0]} rayA={[6,
  0]} rayB={[2,
  4]} isRightAngle color="#fbbf24" delayFrames={46} />
      <GeoAngle vertex={[0,
  0]} rayA={[6,
  0]} rayB={[2,
  4]} label="\alpha" delayFrames={52} />
      <GeoPoint at={[0,
  0]} label="B" labelAngleDeg={-135} delayFrames={8} />
      <GeoPoint at={[6,
  0]} label="C" labelAngleDeg={-45} delayFrames={14} />
      <GeoPoint at={[2,
  4]} label="A" labelAngleDeg={90} delayFrames={20} />
      <GeoPoint at={[2,
  0]} label="H" labelAngleDeg={-90} color="#fbbf24" delayFrames={42} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoCircleDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-4.5,
  4.5]} yDomain={[-3.5,
  3.5]} width={880} height={680}>
      <GeoCircle center={[0,
  0]} radius={2.6} showCenter label="(O; R)" durationFrames={40} />
      <GeoSegment from={[-2.6,
  0]} to={[2.6,
  0]} color="#cbd5e1" equalMarks={1} delayFrames={36} />
      <GeoSegment from={[0,
  0]} to={[1.56,
  2.08]} color="#34d399" label="R" delayFrames={46} />
      <GeoLine through={[[1.56,
  2.08],
  [3.64,
  0.52]]} color="#fbbf24" label="d" delayFrames={58} />
      <GeoAngle vertex={[1.56,
  2.08]} rayA={[0,
  0]} rayB={[3.64,
  0.52]} isRightAngle color="#fbbf24" delayFrames={68} />
      <GeoPoint at={[0,
  0]} label="O" labelAngleDeg={-135} delayFrames={4} />
      <GeoPoint at={[1.56,
  2.08]} label="M" labelAngleDeg={60} color="#34d399" delayFrames={48} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoArcDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-4,
  4]} yDomain={[-3.5,
  3.5]} width={880} height={680}>
      <GeoCircle center={[0,
  0]} radius={2.5} dashed stroke="#475569" showCenter durationFrames={20} />
      <GeoArc center={[0,
  0]} radius={2.5} startAngleDeg={25} endAngleDeg={145} showMidpoint arrowEnd label="\widehat{AB}" delayFrames={16} durationFrames={36} />
      <GeoPoint at={[0,
  0]} label="O" labelAngleDeg={-90} delayFrames={4} />
      <GeoPoint at={[2.266,
  1.057]} label="A" labelAngleDeg={25} delayFrames={18} />
      <GeoPoint at={[-2.048,
  1.434]} label="B" labelAngleDeg={145} delayFrames={50} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoSectorDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-4.5,
  4.5]} yDomain={[-3.5,
  3.5]} width={880} height={680}>
      <GeoSector center={[-1.8,
  0]} radius={2.2} startAngleDeg={15} endAngleDeg={105} variant="sector" label="S_{q}" durationFrames={32} />
      <GeoSector center={[2.0,
  0]} radius={2.2} innerRadius={1.25} startAngleDeg={-20} endAngleDeg={130} variant="annulus" stroke="#34d399" label="S_{vk}" delayFrames={24} durationFrames={36} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoSegmentMarkDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-1,
  6]} yDomain={[-1,
  5]} width={860} height={660}>
      <GeoPolygon points={[[0,
  0],
  [5,
  0],
  [4,
  3.6],
  [1,
  3.6]]} durationFrames={28} />
      <GeoSegmentMark from={[0,
  0]} to={[1,
  3.6]} tickCount={1} delayFrames={30} />
      <GeoSegmentMark from={[5,
  0]} to={[4,
  3.6]} tickCount={1} delayFrames={34} />
      <GeoSegmentMark from={[1,
  3.6]} to={[4,
  3.6]} tickCount={0} parallelCount={1} stroke="#34d399" delayFrames={42} />
      <GeoSegmentMark from={[0,
  0]} to={[5,
  0]} tickCount={0} parallelCount={1} stroke="#34d399" delayFrames={46} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const TheoremAssertionBadgeDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 20,
  width: '100%',
  height: '100%'}}>
      <GeoTheoremBadge passed labelLatex="\text{4 điểm } A, B, C, D \text{ đồng viên}" detailLatex="\widehat{BAC} = \widehat{BDC} = 45^\circ" delayFrames={6} />
      <GeoTheoremBadge passed={false} labelLatex="\text{Ba điểm } M, N, P \text{ thẳng hàng}" detailLatex="S_{\triangle MNP} = 1.42 \neq 0" delayFrames={24} />
    </div>
  </VideoStageLayout>
);

const GeoConicDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-5.5,
  5.5]} yDomain={[-3.8,
  3.8]} width={880} height={680}>
      <GeoConic kind="ellipse" center={[0,
  0]} a={3.8} b={2.2} showFoci showDirectrices focalPoint={[1.9,
  1.905]} durationFrames={42} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoTransformMorphDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-4.5,
  4.5]} yDomain={[-3.5,
  3.5]} width={880} height={680}>
      <GeoTransformMorph
        sourcePoints={[[0.8,
  0.5],
  [2.8,
  0.5],
  [1.4,
  2.2]]}
        mode="rotate"
        center={[0,
  0]}
        angleDeg={110}
        durationFrames={45}
      />
    </GeometryCanvas>
  </VideoStageLayout>
);

const GeoLocusDemo: React.FC = () => {
  const drivers = Array.from({length: 49},
  (_,
  i) => {
    const t = (i / 48) * Math.PI * 2;
    return [2.2 * Math.cos(t),
  2.2 * Math.sin(t)] as [number,
  number];
  });
  const samples = drivers.map(([x,
  y]) => [x * 0.5 + 1.2,
  y * 0.5] as [number,
  number]);
  return (
    <VideoStageLayout>
      <GeometryCanvas xDomain={[-4,
  4.5]} yDomain={[-3.2,
  3.2]} width={880} height={680}>
        <GeoCircle center={[0,
  0]} radius={2.2} dashed stroke="#475569" durationFrames={15} />
        <GeoLocus samples={samples} driverSamples={drivers} pointLabel="N" driverLabel="M" delayFrames={10} durationFrames={55} />
      </GeometryCanvas>
    </VideoStageLayout>
  );
};

const GeoSweepDemo: React.FC = () => {
  const segments = Array.from({length: 13},
  (_,
  i) => {
    const x = -3 + i * 0.5;
    return {from: [0,
  2.4] as [number,
  number],
  to: [x,
  -1.2] as [number,
  number]};
  });
  return (
    <VideoStageLayout>
      <GeometryCanvas xDomain={[-4,
  4]} yDomain={[-2.5,
  3.2]} width={880} height={680}>
        <GeoLine through={[[-3.5,
  -1.2],
  [3.5,
  -1.2]]} color="#64748b" durationFrames={14} />
        <GeoSweep segments={segments} extremumIndex={6} delayFrames={12} durationFrames={46} />
        <GeoPoint at={[0,
  2.4]} label="A" labelAngleDeg={90} delayFrames={4} />
      </GeometryCanvas>
    </VideoStageLayout>
  );
};

const SpaceSphereDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={880} height={680} scale={88}>
      <SpaceSphere
        center={[0,
  0,
  0]}
        radius={1.9}
        showEquator
        showMeridian
        sectionCenter={[0,
  0,
  0.85]}
        sectionRadius={1.7}
        sectionNormal={[0,
  0,
  1]}
        label="(S)"
        durationFrames={40}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const SpacePlaneDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={880} height={680} scale={84}>
      <SpaceOxyzAxes axisLength={2.4} durationFrames={20} />
      <SpacePlane
        point={[0,
  0,
  0.6]}
        normal={[0.3,
  -0.2,
  1]}
        halfSize={2.0}
        showNormal
        label="(P)"
        delayFrames={16}
        durationFrames={32}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const SpaceVector3DDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={880} height={680} scale={84}>
      <SpaceOxyzAxes axisLength={2.5} durationFrames={18} />
      <SpaceVector3D
        from={[0,
  0,
  0]}
        to={[1.8,
  1.5,
  1.7]}
        showProjections
        label="\vec{u}"
        delayFrames={16}
        durationFrames={30}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const IntervalSetVisualizerDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 32}}>
      <CalcIntervalSetVisualizer
        domain={[-5,
  6]}
        operation="intersection"
        intervalsA={[{from: -3,
  to: 4,
  leftBracket: '[',
  rightBracket: ')'}]}
        intervalsB={[{from: -1,
  to: 5,
  leftBracket: '(',
  rightBracket: ']'}]}
        resultIntervals={[{from: -1,
  to: 4,
  leftBracket: '(',
  rightBracket: ')'}]}
        durationFrames={45}
      />
    </div>
  </VideoStageLayout>
);

const LinearProgramSweepDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-0.5,
  6.5]} yDomain={[-0.5,
  5.5]} width={880} height={660}>
      <CalcLinearProgramSweep
        vertices={[[0,
  0],
  [5,
  0],
  [4,
  3],
  [1,
  4],
  [0,
  3]]}
        objective={{a: 2,
  b: 3}}
        goal="max"
        durationFrames={50}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const SequencePlotDemo: React.FC = () => {
  const values = Array.from({length: 12},
  (_,
  i) => Number((2 + 2.2 / (i + 1)).toFixed(3)));
  return (
    <VideoStageLayout>
      <CalcCoordinatePlane xDomain={[0,
  13]} yDomain={[-0.5,
  5]} width={880} height={660}>
        <CalcSequencePlot
          values={values}
          limit={2}
          epsilon={0.35}
          showStems
          connectLine
          durationFrames={52}
        />
      </CalcCoordinatePlane>
    </VideoStageLayout>
  );
};

const ComplexPlaneDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcComplexPlane reDomain={[-3.5,
  4.5]} imDomain={[-2.5,
  3.5]} width={880} height={660}>
      <CalcComplexVector z={{re: 2.5,
  im: 1.8}} showArgument label="z_1" durationFrames={28} />
      <CalcComplexVector z={{re: -1.4,
  im: 2.1}} color="#34d399" label="z_2" delayFrames={18} durationFrames={28} />
    </CalcComplexPlane>
  </VideoStageLayout>
);

const PolarCurveDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-3.2,
  3.2]} yDomain={[-2.6,
  2.6]} aspectRatio="equal" width={880} height={660}>
      <CalcPolarGrid radii={[1,
  2]} spokes={12} />
      <CalcPolarCurve fn={(th) => 2 * Math.cos(2 * th)} fillArea durationFrames={54} />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const TaylorApproximationDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-4.5,
  4.5]} yDomain={[-2.5,
  2.5]} width={880} height={660}>
      <CalcTaylorApproximation
        targetFn={(x) => Math.sin(x)}
        approximations={[
          {label: 'P_1(x) = x',
  fn: (x) => x},
  {label: 'P_3(x)',
  fn: (x) => x - (x ** 3) / 6},
  {label: 'P_5(x)',
  fn: (x) => x - (x ** 3) / 6 + (x ** 5) / 120},
  ]}
        durationFrames={60}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const SlopeFieldDemo: React.FC = () => {
  const sol = Array.from({length: 41},
  (_,
  i) => {
    const x = -2 + (i / 40) * 4;
    return [x,
  0.5 * Math.exp(0.45 * x)] as [number,
  number];
  });
  return (
    <VideoStageLayout>
      <CalcCoordinatePlane xDomain={[-2.5,
  2.5]} yDomain={[-2,
  3.5]} width={880} height={660}>
        <CalcSlopeField derivativeFn={(_x,
  y) => 0.45 * y} solutionPoints={sol} durationFrames={48} />
      </CalcCoordinatePlane>
    </VideoStageLayout>
  );
};

const DistributionCurveDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-3.5,
  3.5]} yDomain={[-0.08,
  0.5]} width={880} height={660}>
      <CalcDistributionCurve mean={0} stdDev={1} shadeRange={[-1,
  1.5]} showSigmaMarkers durationFrames={46} />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const AlgebraicTransformBoardDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 32}}>
      <CalcAlgebraicTransformBoard
        steps={[
          {expressionLatex: 'x^2 - 5x + 6 = 0'},
  {expressionLatex: '(x - 2)(x - 3) = 0',
  ruleLabel: 'Phân tích nhân tử'},
  {expressionLatex: 'x = 2 \\;\\lor\\; x = 3',
  ruleLabel: 'Kết luận nghiệm'},
  ]}
      />
    </div>
  </VideoStageLayout>
);

const GraphCanvasDemo: React.FC = () => {
  const nodes = [
    {id: 'A',
  x: -2.4,
  y: 1.2,
  state: 'visited' as const,
  badge: '0'},
  {id: 'B',
  x: 0,
  y: 2.0,
  state: 'active' as const,
  badge: '3'},
  {id: 'C',
  x: 0,
  y: -1.4,
  state: 'queued' as const,
  badge: '5'},
  {id: 'D',
  x: 2.5,
  y: 0.4,
  state: 'default' as const,
  badge: '\\infty'},
  ];
  const edges = [
    {from: 'A',
  to: 'B',
  weight: 3,
  state: 'selected' as const},
  {from: 'A',
  to: 'C',
  weight: 5,
  state: 'active' as const},
  {from: 'B',
  to: 'C',
  weight: 1},
  {from: 'B',
  to: 'D',
  weight: 4},
  {from: 'C',
  to: 'D',
  weight: 2},
  ];
  return (
    <VideoStageLayout>
      <GraphAlgorithmView
        nodes={nodes}
        edges={edges}
        directed
        steps={[
          {activeNodeIds: ['A'],
  queuedNodeIds: ['B',
  'C'],
  activeEdgeIds: ['A-B',
  'A-C'],
  nodeBadges: {A: '0',
  B: '3',
  C: '5',
  D: '\\infty'},
  caption: 'Bước 1: Xét đỉnh nguồn A (d[A] = 0)'},
  {visitedNodeIds: ['A'],
  activeNodeIds: ['B'],
  selectedEdgeIds: ['A-B'],
  activeEdgeIds: ['B-D'],
  nodeBadges: {A: '0',
  B: '3',
  C: '4',
  D: '7'},
  caption: 'Bước 2: Chọn B (d = 3), cập nhật d[C]=4, d[D]=7'},
  {visitedNodeIds: ['A',
  'B',
  'C',
  'D'],
  selectedEdgeIds: ['A-B',
  'B-C',
  'C-D'],
  nodeBadges: {A: '0',
  B: '3',
  C: '4',
  D: '6'},
  caption: 'Hoàn tất: Đường đi ngắn nhất A → B → C → D = 6'},
  ]}
        stepFrames={30}
      />
    </VideoStageLayout>
  );
};

const MinHeapQueueViewDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 40}}>
      <GraphMinHeapView
        title="Dijkstra Priority Queue"
        mode="min-heap"
        items={[
          {id: 'A',
  label: 'A',
  priority: 0,
  state: 'popped'},
  {id: 'B',
  label: 'B',
  priority: 3,
  state: 'active'},
  {id: 'C',
  label: 'C',
  priority: 4,
  state: 'queued'},
  {id: 'D',
  label: 'D',
  priority: 7,
  state: 'queued'},
  ]}
      />
    </div>
  </VideoStageLayout>
);

const FlowNetworkViewDemo: React.FC = () => (
  <VideoStageLayout>
    <GraphFlowNetworkView
      nodes={[
        {id: 'S',
  x: -3,
  y: 0},
  {id: 'A',
  x: -0.8,
  y: 1.6},
  {id: 'B',
  x: -0.8,
  y: -1.6},
  {id: 'C',
  x: 1.2,
  y: 1.6},
  {id: 'T',
  x: 3.2,
  y: 0},
  ]}
      edges={[
        {from: 'S',
  to: 'A',
  flow: 6,
  capacity: 6},
  {from: 'S',
  to: 'B',
  flow: 4,
  capacity: 8},
  {from: 'A',
  to: 'C',
  flow: 6,
  capacity: 6},
  {from: 'B',
  to: 'T',
  flow: 4,
  capacity: 5},
  {from: 'C',
  to: 'T',
  flow: 6,
  capacity: 10},
  ]}
      augmentingEdgeIds={['S-A',
  'A-C',
  'C-T']}
      sourceCutIds={['S']}
      sinkCutIds={['A',
  'B',
  'C',
  'T']}
    />
  </VideoStageLayout>
);

const BipartiteGraphViewDemo: React.FC = () => (
  <VideoStageLayout>
    <GraphBipartiteView
      leftNodes={[{id: 'U1',
  label: 'u_1'},
  {id: 'U2',
  label: 'u_2'},
  {id: 'U3',
  label: 'u_3'}]}
      rightNodes={[{id: 'V1',
  label: 'v_1'},
  {id: 'V2',
  label: 'v_2'},
  {id: 'V3',
  label: 'v_3'}]}
      edges={[
        {from: 'U1',
  to: 'V1'},
  {from: 'U1',
  to: 'V2'},
  {from: 'U2',
  to: 'V2'},
  {from: 'U3',
  to: 'V1'},
  {from: 'U3',
  to: 'V3'},
  ]}
      matchedEdgeIds={['U1-V1',
  'U2-V2',
  'U3-V3']}
    />
  </VideoStageLayout>
);

const TreeHierarchyViewDemo: React.FC = () => (
  <VideoStageLayout>
    <GraphTreeHierarchyView
      rootId="1"
      nodes={[{id: '1'},
  {id: '2'},
  {id: '3'},
  {id: '4'},
  {id: '5'},
  {id: '6'}]}
      edges={[
        {from: '1',
  to: '2'},
  {from: '1',
  to: '3'},
  {from: '2',
  to: '4'},
  {from: '2',
  to: '5'},
  {from: '3',
  to: '6'},
  ]}
      highlightNodeIds={['2']}
      highlightEdgeIds={['4-2',
  '2-1',
  '1-3',
  '3-6']}
      pruferCode={[2,
  2,
  1,
  3]}
    />
  </VideoStageLayout>
);

const DisjointSetVisualizerDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 40}}>
      <GraphDisjointSetView
        groups={[
          {root: '1',
  members: ['1',
  '2',
  '4']},
  {root: '3',
  members: ['3',
  '5']},
  {root: '6',
  members: ['6']},
  ]}
        activePair={['2',
  '5']}
      />
    </div>
  </VideoStageLayout>
);

const TwoSatImplicationViewDemo: React.FC = () => (
  <VideoStageLayout>
    <GraphTwoSatView
      variables={['x_1',
  'x_2',
  'x_3']}
      edges={[
        {from: '!x_1',
  to: 'x_2'},
  {from: '!x_2',
  to: 'x_1'},
  {from: 'x_2',
  to: 'x_3'},
  {from: '!x_3',
  to: '!x_2'},
  ]}
      assignment={{x_1: true,
  x_2: true,
  x_3: true}}
    />
  </VideoStageLayout>
);

const GridTilingBoardDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  padding: 40}}>
      <GraphGridTilingView
        rows={4}
        cols={4}
        blockedCells={[[0,
  0],
  [3,
  3]]}
        tiles={[
          {id: 't1',
  cells: [[0,
  1],
  [0,
  2]]},
  {id: 't2',
  cells: [[0,
  3],
  [1,
  3]]},
  {id: 't3',
  cells: [[1,
  0],
  [2,
  0]]},
  {id: 't4',
  cells: [[1,
  1],
  [1,
  2]]},
  {id: 't5',
  cells: [[2,
  1],
  [3,
  1]]},
  {id: 't6',
  cells: [[2,
  2],
  [2,
  3]]},
  {id: 't7',
  cells: [[3,
  0],
  [3,
  2]]},
  ]}
      />
    </div>
  </VideoStageLayout>
);

const GeoAngleDemo: React.FC = () => (
  <VideoStageLayout>
    <GeometryCanvas xDomain={[-1,
  6]} yDomain={[-1,
  5]} width={860} height={680}>
      <GeoPolygon points={[[0,
  0],
  [5,
  0],
  [2.5,
  3.8]]} durationFrames={28} />
      <GeoSegment from={[0,
  0]} to={[2.5,
  3.8]} equalMarks={2} delayFrames={28} />
      <GeoSegment from={[5,
  0]} to={[2.5,
  3.8]} equalMarks={2} delayFrames={28} />
      <GeoAngle vertex={[0,
  0]} rayA={[5,
  0]} rayB={[2.5,
  3.8]} arcs={1} label="\widehat{B}" delayFrames={36} />
      <GeoAngle vertex={[5,
  0]} rayA={[0,
  0]} rayB={[2.5,
  3.8]} arcs={1} label="\widehat{C}" delayFrames={44} />
      <GeoAngle vertex={[2.5,
  3.8]} rayA={[0,
  0]} rayB={[5,
  0]} arcs={2} color="#38bdf8" label="\widehat{A}" delayFrames={52} />
      <GeoPoint at={[2.5,
  3.8]} label="A" labelAngleDeg={90} delayFrames={12} />
      <GeoPoint at={[0,
  0]} label="B" labelAngleDeg={-135} delayFrames={12} />
      <GeoPoint at={[5,
  0]} label="C" labelAngleDeg={-45} delayFrames={12} />
    </GeometryCanvas>
  </VideoStageLayout>
);

const ProbabilityTreeDemo: React.FC = () => (
  <VideoStageLayout>
    <StatProbabilityTree
      rootLabel="\Omega"
      width={1220}
      height={680}
      staggerFrames={24}
      branches={[
        {
          id: 'A',
  label: 'A',
  edgeLabel: '0{, }6',
  highlight: true,
  children: [
            {
              id: 'AB',
  label: 'B',
  edgeLabel: '0{, }8',
  terminalLabel: 'P(A\\cap B) = 0{, }48',
  highlight: true,
  },
  {
              id: 'ABc',
  label: '\\overline{B}',
  edgeLabel: '0{, }2',
  terminalLabel: 'P(A\\cap \\overline{B}) = 0{, }12',
  },
  ],
  },
  {
          id: 'Ac',
  label: '\\overline{A}',
  edgeLabel: '0{, }4',
  children: [
            {
              id: 'AcB',
  label: 'B',
  edgeLabel: '0{, }3',
  terminalLabel: 'P(\\overline{A}\\cap B) = 0{, }12',
  highlight: true,
  },
  {
              id: 'AcBc',
  label: '\\overline{B}',
  edgeLabel: '0{, }7',
  terminalLabel: 'P(\\overline{A}\\cap \\overline{B}) = 0{, }28',
  },
  ],
  },
  ]}
    />
  </VideoStageLayout>
);

const Space3DCanvasDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <SpacePolyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8,
  b: 3.4,
  h: 3.4,
  apexAt: 'A'}}
        durationFrames={32}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const Polyhedron3DDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <SpacePolyhedron3D
        preset="prism-tri"
        params={{a: 2.8,
  b: 3.4,
  h: 3.2}}
        durationFrames={34}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const SpaceSegmentDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <SpacePolyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8,
  b: 3.4,
  h: 3.4,
  apexAt: 'A'}}
        durationFrames={24}
      />
      <SpaceSegment
        from={[1.4,
  -1.7,
  3.4]}
        to={[1.4,
  -1.7,
  0]}
        kind="altitude"
        showRightAngle
        rightAngleRef={[1.4,
  1.7,
  0]}
        label="SA \perp (ABCD)"
        delayFrames={24}
      />
      <SpaceSegment
        from={[-1.4,
  -1.7,
  0]}
        to={[1.4,
  1.7,
  0]}
        kind="dashed"
        delayFrames={32}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const SpacePlaneSliceDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <SpacePolyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8,
  b: 3.4,
  h: 3.5,
  apexAt: 'center'}}
        durationFrames={24}
      />
      <SpacePlaneSlice
        points={[
          [0.7,
  -0.85,
  1.75],
  [0.7,
  0.85,
  1.75],
  [-0.7,
  0.85,
  1.75],
  [-0.7,
  -0.85,
  1.75],
  ]}
        label="(P)"
        delayFrames={28}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const DihedralAngleMarkerDemo: React.FC = () => (
  <VideoStageLayout>
    <Space3DCanvas width={1080} height={740} scale={96}>
      <SpacePolyhedron3D
        preset="pyramid-quad"
        params={{a: 2.8,
  b: 3.4,
  h: 3.4,
  apexAt: 'A'}}
        durationFrames={22}
      />
      <SpaceDihedralAngleMarker
        apex={[1.4,
  1.7,
  0]}
        ray1={[1.4,
  -1.7,
  0]}
        ray2={[1.4,
  -1.7,
  3.4]}
        radius={1.1}
        label="\varphi = \widehat{SBA}"
        delayFrames={26}
      />
    </Space3DCanvas>
  </VideoStageLayout>
);

const OxyzAxesDemo: React.FC = () => {
  const frame = useSafeFrame();
  return (
    <VideoStageLayout>
      <Space3DCanvas
        projection="orbit"
        yawDeg={26 + frame * 0.45}
        pitchDeg={22}
        focalLength={12}
        width={1080}
        height={740}
        scale={96}
      >
        <SpaceOxyzAxes axisLength={3.1} showUnitVectors showNegativeAxes />
        <SpacePolyhedron3D
          preset="box"
          params={{a: 2.2,
  b: 2.2,
  h: 2.0}}
          delayFrames={12}
          durationFrames={28}
        />
      </Space3DCanvas>
    </VideoStageLayout>
  );
};

const RiemannSumDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-0.4,
  2.6]}
      yDomain={[-0.5,
  4.8]}
      width={1080}
      height={700}
    >
      <CalcRiemannSum
        fn={(x) => x * x}
        fromX={0}
        toX={2}
        subdivisions={[4,
  8,
  16,
  32]}
        method="midpoint"
        durationFrames={88}
      />
      <CalcAnimatedCurve fn={(x) => x * x} fromX={0} toX={2.3} label="y = x^2" durationFrames={24} />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const CobwebPlotDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-0.4,
  3.2]}
      yDomain={[-0.4,
  3.2]}
      aspectRatio="equal"
      width={1080}
      height={720}
    >
      <CalcAnimatedCurve
        fn={(x) => Math.sqrt(Math.max(0,
  2 + x))}
        fromX={-1.5}
        toX={3.1}
        label="f(x) = \sqrt{2+x}"
        durationFrames={20}
      />
      <CalcCobwebPlot
        fn={(x) => Math.sqrt(2 + x)}
        u0={0.3}
        steps={5}
        delayFrames={18}
        framesPerStep={16}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const VennDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <StatVennDiagram
      sets={[
        {id: 'A',
  label: 'A'},
  {id: 'B',
  label: 'B'},
  {id: 'C',
  label: 'C'},
  ]}
      highlightRegion="A_AND_B_AND_C"
      regionLabels={{
        onlyA: '12',
  onlyB: '15',
  onlyC: '10',
  AandB: '6',
  BandC: '5',
  CandA: '4',
  center: '3',
  outside: '5',
  }}
      width={1040}
      height={680}
    />
  </VideoStageLayout>
);

const TermGroupingDemo: React.FC = () => (
  <VideoStageLayout>
    <AlgTermGrouping
      fontSize={44}
      staggerFrames={24}
      groups={[
        {
          id: 'pair',
  latex: '(x - 1) + \\frac{4}{x - 1}',
  annotation: 'Cô-si:',
  annotationMath: '\\ge 2\\sqrt{4} = 4',
  highlight: true,
  },
  {
          id: 'rest',
  operatorBefore: '+',
  latex: '1',
  annotation: 'Hằng số:',
  annotationMath: '= 1',
  position: 'top',
  color: '#10b981',
  },
  ]}
    />
  </VideoStageLayout>
);

const SolidOfRevolutionDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane
      xDomain={[-0.3,
  2.5]}
      yDomain={[-2.2,
  2.2]}
      aspectRatio="equal"
      width={1080}
      height={700}
    >
      <CalcSolidOfRevolution
        fn={(x) => 0.4 + 0.55 * Math.sqrt(Math.max(0,
  x))}
        fromX={0}
        toX={2.1}
        ringCount={6}
        sliceAtX={(p) => 0.35 + p * 1.4}
        sliceLabel="R = f(x)"
        durationFrames={72}
      />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

const CombinatorialGridDemo: React.FC = () => (
  <VideoStageLayout>
    <StatCombinatorialGrid
      rows={4}
      cols={6}
      checkerboard
      highlightedCells={[
        {row: 0,
  col: 0,
  label: 'S'},
  {row: 3,
  col: 5,
  label: 'T',
  color: '#10b981'},
  {row: 1,
  col: 3,
  color: '#ef4444',
  label: '\\times'},
  ]}
      paths={[
        {
          id: 'p1',
  points: [
            [0,
  0],
  [2,
  0],
  [2,
  2],
  [4,
  2],
  [4,
  4],
  [6,
  4],
  ],
  label: '\\binom{10}{4}',
  },
  ]}
      width={1040}
      height={700}
    />
  </VideoStageLayout>
);

const ModularCircleDemo: React.FC = () => (
  <VideoStageLayout>
    <AlgModularCircle
      modulus={7}
      stepMode="power"
      multiplier={3}
      startValue={1}
      centerLabel="\mathrm{ord}_7(3) = 6"
      highlightResidues={[1]}
      width={760}
      height={760}
    />
  </VideoStageLayout>
);

const PhysicsStageDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={110}
      origin={[220,
  520]}
      showTicks
      groundY={0}
    />
  </VideoStageLayout>
);

const ForceVectorDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220,
  520]}>
      <MechForceVector
        origin={[0,
  0]}
        fx={4.4}
        fy={2.8}
        showComponents
        showAngleArc
        angleLabel="\theta"
        label="\vec{F}"
        fxLabel="F_x = F\cos\theta"
        fyLabel="F_y = F\sin\theta"
        delayFrames={8}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const VectorSumDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220,
  520]}>
      <MechVectorSumDiagram
        origin={[0,
  0]}
        vectors={[
          {id: 'f1',
  fx: 4.2,
  fy: 0.9,
  label: '\\vec{F}_1'},
  {id: 'f2',
  fx: 1.5,
  fy: 2.8,
  label: '\\vec{F}_2'},
  ]}
        resultantLabel="\vec{F}_{hl}"
        mode="parallelogram"
        delayFrames={6}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const TrajectoryMotionDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={130}
      origin={[140,
  560]}
      timeScale={0.5}
      groundY={0}
    >
      <MechTrajectoryMotion
        positionAt={(t) => [3.4 * t,
  6.2 * t - 0.5 * 9.81 * t * t]}
        maxTimeSec={1.26}
        showVelocity
        showAcceleration
        strobeInterval={0.22}
        showProjections
        label="\vec{r}(t)"
        delayFrames={6}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const InclinedPlaneRigDemo: React.FC = () => (
  <VideoStageLayout>
    <MechInclinedPlaneRig
      angleDeg={30}
      baseLength={5.4}
      massPosition={0.55}
      blockLabel="m_1"
      frictionCoeff={0.22}
      pulleyAtTop
      hangingMassLabel="m_2"
      showForceDiagram
    />
  </VideoStageLayout>
);

const SpringOscillatorDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={110}
      origin={[180,
  320]}
      showAxes={false}
    >
      <MechSpringOscillator
        anchor={[0,
  0]}
        restLength={3.8}
        amplitude={1.2}
        omega={4.2}
        showVectors
        massLabel="m"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const PendulumRigDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={125}
      origin={[540,
  110]}
      showAxes={false}
    >
      <MechPendulumRig
        pivot={[0,
  0]}
        length={3.3}
        pegDistanceBelowPivot={1.75}
        maxAngleRad={0.44}
        omega={3.4}
        showForces
        angleLabel="\theta(t)"
        lengthLabel="L"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const PhasorDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <WavePhasorDiagram
      width={900}
      height={660}
      radiusPx={210}
      showResultant
      resultantLabel="A"
      highlightSector={[0,
  Math.PI / 3]}
      phasors={[
        {id: 'x1',
  amplitude: 3,
  omega: Math.PI * 0.7,
  phase0: Math.PI / 6,
  label: 'x_1'},
  {id: 'x2',
  amplitude: 2.2,
  omega: Math.PI * 0.7,
  phase0: -Math.PI / 3,
  label: 'x_2'},
  ]}
    />
  </VideoStageLayout>
);

const EnergyBarGaugeDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={640}
      pixelsPerMeter={105}
      origin={[120,
  320]}
      showAxes={false}
    >
      <MechSpringOscillator
        anchor={[0,
  0]}
        restLength={3.2}
        amplitude={1.1}
        omega={Math.PI}
        showVectors
        massLabel="m"
      />
      <ThermoEnergyBarGauge
        omega={Math.PI}
        amplitude={1.1}
        x={760}
        y={190}
        width={250}
        height={270}
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const WaveVisualizerDemo: React.FC = () => (
  <VideoStageLayout>
    <PhysicsStage
      width={1080}
      height={680}
      pixelsPerMeter={100}
      origin={[120,
  340]}
      showAxes={false}
    >
      <WaveVisualizer
        amplitude={1.35}
        wavelength={3.2}
        frequency={0.8}
        xRange={[0,
  8.4]}
        label="y(x, t) = A\sin(kx - \omega t)"
      />
    </PhysicsStage>
  </VideoStageLayout>
);

const StandingWaveDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveStanding
      boundary="fixed-fixed"
      harmonics={3}
      amplitude={1.25}
      omega={4.2}
      length={8.4}
      label="\ell = 3\frac{\lambda}{2}"
    />
  </VideoStageLayout>
);

const WaveInterference2DDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveInterference2D
      sourceDistance={4.4}
      wavelength={1.0}
      frequency={0.75}
      probePoint={[1.05,
  1.9]}
      probeLabel="M"
    />
  </VideoStageLayout>
);

const ElectricCircuitDemo: React.FC = () => (
  <VideoStageLayout>
    <EmElectricCircuit
      branches={[
        {id: 'src',
  from: [0,
  0],
  to: [0,
  2],
  type: 'battery',
  label: '(E, r)',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'sw',
  from: [0,
  2],
  to: [2,
  2],
  type: 'switch',
  label: 'K',
  switchClosed: (t) => t > 0.6,
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'amp',
  from: [2,
  2],
  to: [4,
  2],
  type: 'ammeter',
  meterReading: '1.2 A',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'bulb',
  from: [4,
  2],
  to: [4,
  0],
  type: 'bulb',
  label: '\\text{Đ}',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'res',
  from: [4,
  0],
  to: [0,
  0],
  type: 'resistor',
  label: 'R',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'vm',
  from: [4,
  2],
  to: [6,
  2],
  type: 'wire'},
  {id: 'vm-body',
  from: [6,
  2],
  to: [6,
  0],
  type: 'voltmeter',
  label: 'V',
  meterReading: '6.0 V'},
  {id: 'vm-ret',
  from: [6,
  0],
  to: [4,
  0],
  type: 'wire'},
  ]}
    />
  </VideoStageLayout>
);

const RlcPhasorDemo: React.FC = () => (
  <VideoStageLayout>
    <EmRlcPhasor
      ur={110}
      ul={95}
      uc={(t) => Math.max(40,
  165 - 35 * t)}
      mode="origin"
      scalePxPerUnit={1.75}
    />
  </VideoStageLayout>
);

const FieldLines2DDemo: React.FC = () => (
  <VideoStageLayout>
    <EmFieldLines2D
      mode="magnetic-uniform"
      magneticDirection="cross"
      magneticStrengthB={1.4}
      particles={[{id: 'q1',
  x0: 0,
  y0: -1.4,
  vx0: 2.2,
  vy0: 0,
  q: 1,
  m: 1,
  label: 'q > 0'}]}
    />
  </VideoStageLayout>
);

const GasPistonChamberDemo: React.FC = () => (
  <VideoStageLayout>
    <ThermoGasPistonChamber
      volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
      temperatureAt={(t) => 300 + 180 * Math.max(0,
  Math.sin(1.4 * t))}
      heatFlux="heating"
    />
  </VideoStageLayout>
);

const ThermoCycleDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <ThermoCycleDiagram
      diagramType="pV"
      states={[
        {id: '1',
  label: '1',
  x: 2.0,
  y: 4.5},
  {id: '2',
  label: '2',
  x: 5.0,
  y: 1.8},
  {id: '3',
  label: '3',
  x: 6.5,
  y: 1.2},
  {id: '4',
  label: '4',
  x: 2.6,
  y: 3.1},
  ]}
      processes={[
        {from: '1',
  to: '2',
  kind: 'isothermal',
  label: 'T_1 = \\text{const}'},
  {from: '2',
  to: '3',
  kind: 'adiabatic',
  label: 'Q = 0'},
  {from: '3',
  to: '4',
  kind: 'isothermal',
  label: 'T_2 = \\text{const}'},
  {from: '4',
  to: '1',
  kind: 'adiabatic'},
  ]}
      workLabel="A = \\oint p\\, dV"
    />
  </VideoStageLayout>
);

const RayOpticsBenchDemo: React.FC = () => (
  <VideoStageLayout>
    <OpticsRayBench
      lensType="converging"
      focalLength={2.0}
      objectDistance={(t) => 3.6 - 0.55 * t}
      objectHeight={1.3}
    />
  </VideoStageLayout>
);

const YoungSlitPatternDemo: React.FC = () => (
  <VideoStageLayout>
    <WaveYoungSlitPattern
      mode="monochromatic"
      wavelengthNm={532}
      slitSeparationMm={1.0}
      screenDistanceM={2.0}
      probeFringeOrder={(t) => 0.8 + 0.55 * t}
    />
  </VideoStageLayout>
);

const ElectromagneticInductionDemo: React.FC = () => (
  <VideoStageLayout>
    <EmInduction
      magneticDirection="cross"
      magneticStrengthB={0.85}
      railSeparationL={0.5}
      resistanceR={2.0}
      rodVelocity={1.5}
    />
  </VideoStageLayout>
);

const PulleySystemDemo: React.FC = () => (
  <VideoStageLayout>
    <MechPulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
  </VideoStageLayout>
);

const CollisionTrackDemo: React.FC = () => (
  <VideoStageLayout>
    <MechCollisionTrack
      collisionType="elastic"
      m1={2.0}
      m2={1.2}
      v1={2.4}
      v2={-1.2}
      showMomentumBar
    />
  </VideoStageLayout>
);

const RigidBodyPivotDemo: React.FC = () => (
  <VideoStageLayout>
    <MechRigidBodyPivot
      beamLength={6.2}
      forces={[
        {id: 'f1',
  r: -2.3,
  angleDeg: -90,
  magnitude: 2.2,
  label: '\\vec{F}_1'},
  {id: 'f2',
  r: 2.1,
  angleDeg: -52,
  magnitude: 2.8,
  label: '\\vec{F}_2'},
  ]}
      showLeverArms
      showTorqueReadout
    />
  </VideoStageLayout>
);

const CircularMotionRigDemo: React.FC = () => (
  <VideoStageLayout>
    <MechCircularMotionRig
      radiusPx={195}
      omega0={1.6}
      angularAccel={0.25}
      showSweptArc
      showVectors
    />
  </VideoStageLayout>
);

const KeplerOrbitDemo: React.FC = () => (
  <VideoStageLayout>
    <MechKeplerOrbit
      eccentricity={0.52}
      orbitalPeriodSec={6}
      showEqualAreaSectors
      showVelocity
      showSecondFocus
    />
  </VideoStageLayout>
);

const EnergyLevelDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <QuantumEnergyLevelDiagram useVisualSpacing />
  </VideoStageLayout>
);

const NuclearDecayViewDemo: React.FC = () => (
  <VideoStageLayout>
    <QuantumNuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
  </VideoStageLayout>
);

const MoleculeDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <OrgChemMoleculeDiagram
      width={900}
      height={600}
      atomRadius={42}
      atoms={[
        {id: 'c1',
  symbol: 'H_3C',
  rawLatex: true,
  x: 210,
  y: 300},
  {id: 'c2',
  symbol: 'CH',
  rawLatex: true,
  x: 450,
  y: 300,
  color: '#38bdf8',
  highlight: true},
  {id: 'c3',
  symbol: 'CH_2',
  rawLatex: true,
  x: 690,
  y: 300,
  color: '#38bdf8',
  highlight: true},
  ]}
      bonds={[
        {from: 'c1',
  to: 'c2',
  order: 1},
  {from: 'c2',
  to: 'c3',
  order: 2},
  ]}
    />
  </VideoStageLayout>
);

const BohrAtomDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemBohrAtom
      symbol="Na"
      protons={11}
      shells={[2,
  8,
  1]}
      highlightValenceShell
      ionCharge={1}
      size={640}
    />
  </VideoStageLayout>
);

const ReactionEquationDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemReactionEquation
      reactants={[
        {coeff: '2',
  latex: '\\text{H}_2',
  state: 'g'},
  {latex: '\\text{O}_2',
  state: 'g'},
  ]}
      products={[{coeff: '2',
  latex: '\\text{H}_2\\text{O}',
  state: 'l'}]}
      conditionLatex="t^\circ"
      enthalpyLatex="\Delta_r H^\circ_{298} = -571.6\text{ kJ}"
      showBalancing
      fontSize={58}
    />
  </VideoStageLayout>
);

const EnergyProfileDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemEnergyProfile
      reactantEnergy={65}
      activationPeak={145}
      catalystActivationPeak={112}
      productEnergy={28}
      width={960}
      height={640}
    />
  </VideoStageLayout>
);

const BeakerVesselDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemBeakerVessel
      fillLevel={0.68}
      startColor="#38bdf8"
      endColor="#10b981"
      colorTransitionFrames={[20,
  70]}
      effervescence
      electrodeStrip={{label: '\\text{Fe}',
  color: '#94a3b8',
  coatingColor: '#d97706'}}
      labelLatex="\text{Fe} + \text{CuSO}_4 \rightarrow \text{FeSO}_4 + \text{Cu}"
      width={420}
      height={460}
    />
  </VideoStageLayout>
);

const OrganicStructureBuilderDemo: React.FC = () => (
  <VideoStageLayout>
    <OrgChemStructureBuilder
      template="benzene"
      showNumbering
      substituents={[
        {position: 1,
  groupLatex: 'OH',
  highlight: true},
  {position: 2,
  groupLatex: 'NO_2'},
  {position: 4,
  groupLatex: 'NO_2'},
  {position: 6,
  groupLatex: 'NO_2'},
  ]}
    />
  </VideoStageLayout>
);

const OrbitalDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemOrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
  </VideoStageLayout>
);

const PeriodicTableHighlightDemo: React.FC = () => (
  <VideoStageLayout>
    <GenChemPeriodicTable
      mode="compact"
      zoomAtomicNumber={11}
      trendOverlay="electronegativity"
      highlightElements={[
        {z: 11,
  badge: 'IA'},
  {z: 17,
  badge: 'VIIA'},
  ]}
    />
  </VideoStageLayout>
);

const TitrationBenchDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemTitrationBench
      mode="weak-acid-strong-base"
      analyteFormula="\text{CH}_3\text{COOH}"
      indicator="phenolphthalein"
      pKa={4.76}
    />
  </VideoStageLayout>
);

const ElectrochemicalCellDemo: React.FC = () => (
  <VideoStageLayout>
    <AppChemElectrochemicalCell
      cellType="galvanic"
      anode={{metal: 'Zn',
  ion: 'Zn^{2+}',
  standardPotential: -0.76}}
      cathode={{metal: 'Cu',
  ion: 'Cu^{2+}',
  standardPotential: 0.34}}
      showElectronFlow
      showVoltmeter
    />
  </VideoStageLayout>
);

const PhaseDiagramPTDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemPhaseDiagramPT
      substance="H2O"
      showRegions
      showSpecialPoints
      stateTrajectory={[
        {p: 0.004,
  t: 260,
  label: 'A'},
  {p: 1.0,
  t: 273,
  label: 'B'},
  {p: 1.0,
  t: 373,
  label: 'C'},
  ]}
      animateTracer
    />
  </VideoStageLayout>
);

const ReactionKineticsViewDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemReactionKineticsView
      temperatureK={480}
      compareTemperatureK={300}
      activationEnergyKJ={50}
      catalystActivationKJ={36}
    />
  </VideoStageLayout>
);

const EquilibriumShiftLabDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemEquilibriumShiftLab
      enthalpySign="exothermic"
      disturbance="add-reactant"
      disturbanceTimeSec={2.0}
    />
  </VideoStageLayout>
);

const SpectrumAnalyzerDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemSpectrumAnalyzer
      mode="ir"
      titleLatex="\text{Phổ IR: Ethanol (CH}_3\text{CH}_2\text{OH)}"
      peaks={[
        {position: 3340,
  intensity: 78,
  width: 240,
  labelLatex: '\text{O-H}\, (3340)', highlight: true}, {position: 2970, intensity: 64, width: 70, labelLatex: '\text{C-H}\, (2970)'}, {position: 1055, intensity: 82, width: 55, labelLatex: '\text{C-O}\, (1055)'}, ]}
    />
  </VideoStageLayout>
);

const CrystalLattice3DDemo: React.FC = () => (
  <VideoStageLayout>
    <InorgChemCrystalLattice3D
      latticeType="nacl"
      highlightUnitSlice
      showPackingInfo
      atomRadiiMode="ball-and-stick"
    />
  </VideoStageLayout>
);

const HessCycleDiagramDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemHessCycleDiagram variant="born-haber" highlightRoute="auto" />
  </VideoStageLayout>
);

const LabApparatusDemo: React.FC = () => (
  <VideoStageLayout>
    <ChemLabApparatus preset="distillation" showFlowArrows />
  </VideoStageLayout>
);

const DataTableDemo: React.FC = () => (
  <VideoStageLayout>
    <DataTable
      highlightRow={1}
      highlightCol="integral"
      columns={[
        {key: 'fn',
  label: 'Function'},
  {key: 'interval',
  label: 'Interval',
  align: 'center'},
  {key: 'integral',
  label: 'Exact Integral',
  align: 'right'},
  {key: 'decimal',
  label: 'Approx.',
  align: 'right'},
  ]}
      rows={[
        {
          fn: <Latex latex="f(x) = x" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="2" fontSize={22} color="#38bdf8" />,
  decimal: '2.000',
  },
  {
          fn: <Latex latex="f(x) = x^2" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="\frac{8}{3}" fontSize={22} color="#38bdf8" />,
  decimal: '2.667',
  },
  {
          fn: <Latex latex="f(x) = x^3" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="4" fontSize={22} color="#38bdf8" />,
  decimal: '4.000',
  },
  ]}
    />
  </VideoStageLayout>
);

const BarChartDemo: React.FC = () => (
  <VideoStageLayout>
    <BarChart
      width={1060}
      height={620}
      unit="%"
      data={[
        {label: 'Q1',
  value: 42,
  color: '#38bdf8'},
  {label: 'Q2',
  value: 68,
  color: '#38bdf8'},
  {label: 'Q3',
  value: 54,
  color: '#fbbf24'},
  {label: 'Q4',
  value: 91,
  color: '#34d399'},
  ]}
    />
  </VideoStageLayout>
);

const LineChartDemo: React.FC = () => (
  <VideoStageLayout>
    <LineChart
      width={1060}
      height={620}
      series={[
        {
          id: 'model-a',
  label: 'Baseline',
  color: '#94a3b8',
  points: [
            {x: 0,
  y: 18},
  {x: 1,
  y: 28},
  {x: 2,
  y: 34},
  {x: 3,
  y: 45},
  {x: 4,
  y: 52},
  ],
  },
  {
          id: 'model-b',
  label: 'Optimized',
  color: '#38bdf8',
  points: [
            {x: 0,
  y: 20},
  {x: 1,
  y: 41},
  {x: 2,
  y: 63},
  {x: 3,
  y: 78},
  {x: 4,
  y: 94},
  ],
  },
  ]}
    />
  </VideoStageLayout>
);

const PieDonutChartDemo: React.FC = () => (
  <VideoStageLayout>
    <PieDonutChart
      radius={220}
      innerRadius={130}
      centerLabel="100%"
      slices={[
        {label: 'Physics',
  value: 38,
  color: '#38bdf8'},
  {label: 'Mathematics',
  value: 32,
  color: '#fbbf24'},
  {label: 'Chemistry',
  value: 18,
  color: '#34d399'},
  {label: 'Code',
  value: 12,
  color: '#a78bfa'},
  ]}
    />
  </VideoStageLayout>
);

const ComparisonMatrixDemo: React.FC = () => (
  <VideoStageLayout>
    <ComparisonMatrix
      headers={['Standard CSS',
  'Remotion Inline SVG']}
      highlightColumn={1}
      items={[
        {feature: 'Frame-accurate deterministic render',
  values: [false,
  true]},
  {feature: 'Zero external stylesheet conflicts',
  values: [false,
  true]},
  {feature: 'Vector scaling at 1080p / 4K',
  values: ['Partial',
  true]},
  {feature: 'Native KaTeX LaTeX integration',
  values: [false,
  true]},
  ]}
    />
  </VideoStageLayout>
);

const HistogramChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatHistogram
      width={1100}
      height={650}
      title="Phân bố điểm thi thử Toán THPT (Mẫu ghép nhóm)"
      xLabel="Điểm số [a; b)"
      yLabel="Số học sinh (n)"
      showPolygon
      showOgive
      highlightBins={[3]}
      bins={[
        {from: 4,
  to: 5,
  count: 4},
  {from: 5,
  to: 6,
  count: 9},
  {from: 6,
  to: 7,
  count: 16},
  {from: 7,
  to: 8,
  count: 22},
  {from: 8,
  to: 9,
  count: 13},
  {from: 9,
  to: 10,
  count: 6},
  ]}
    />
  </VideoStageLayout>
);

const BoxPlotChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatBoxPlot
      width={1080}
      height={640}
      title="So sánh phân bố điểm kiểm tra theo Tứ phân vị"
      valueLabel="Điểm số"
      showIqrBracket
      referenceLine={{value: 5,
  label: 'Ngưỡng đạt (5.0)'}}
      groups={[
        {
          id: '12a1',
  label: 'Lớp 12A1',
  values: [3.2,
  5.4,
  6.0,
  6.5,
  6.8,
  7.1,
  7.4,
  7.8,
  8.2,
  8.5,
  9.6],
  color: '#38bdf8',
  },
  {
          id: '12a2',
  label: 'Lớp 12A2',
  values: [4.5,
  5.0,
  5.3,
  5.8,
  6.1,
  6.4,
  6.9,
  7.2,
  7.5,
  8.8],
  color: '#34d399',
  },
  ]}
    />
  </VideoStageLayout>
);

const ScatterRegressionChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatScatterRegression
      width={1100}
      height={660}
      title="Thí nghiệm con lắc đơn: Khảo sát T² theo chiều dài ℓ"
      xLabelLatex="\\ell\\;(\\text{m})"
      yLabelLatex="T^2\\;(\\text{s}^2)"
      regression="linear"
      showConfidenceBand
      showResiduals
      points={[
        {x: 0.2,
  y: 0.82,
  xErr: 0.015,
  yErr: 0.08},
  {x: 0.4,
  y: 1.59,
  xErr: 0.015,
  yErr: 0.1},
  {x: 0.6,
  y: 2.45,
  xErr: 0.015,
  yErr: 0.11},
  {x: 0.8,
  y: 3.18,
  xErr: 0.015,
  yErr: 0.12},
  {x: 1.0,
  y: 4.06,
  xErr: 0.015,
  yErr: 0.14},
  ]}
    />
  </VideoStageLayout>
);

const TraceTruthTableDemo: React.FC = () => (
  <VideoStageLayout>
    <TraceTruthTable
      mode="trace"
      width={1160}
      title="Truy vết Tìm kiếm nhị phân — Tìm target = 23 trong [2, 8, 14, 19, 23, 31, 45]"
      framesPerStep={25}
      columns={[
        {key: 'low',
  label: 'low',
  role: 'pointer'},
  {key: 'high',
  label: 'high',
  role: 'pointer'},
  {key: 'mid',
  label: 'mid',
  role: 'pointer'},
  {key: 'amid',
  label: 'A[mid]',
  role: 'state'},
  {key: 'decision',
  label: 'Nhánh điều kiện',
  align: 'left'},
  ]}
      rows={[
        {
          stepLabel: 'Lần 1',
  values: {low: 0,
  high: 6,
  mid: 3,
  amid: 19,
  decision: '19 < 23 → thu hẹp nửa phải'},
  cellStates: {mid: 'write',
  amid: 'read',
  decision: 'compare'},
  note: 'mid = (0 + 6) // 2 = 3; A[3] = 19 < 23 nên cập nhật low = mid + 1 = 4.',
  },
  {
          stepLabel: 'Lần 2',
  values: {low: 4,
  high: 6,
  mid: 5,
  amid: 31,
  decision: '31 > 23 → thu hẹp nửa trái'},
  cellStates: {low: 'write',
  mid: 'write',
  amid: 'read',
  decision: 'compare'},
  note: 'mid = (4 + 6) // 2 = 5; A[5] = 31 > 23 nên cập nhật high = mid - 1 = 4.',
  },
  {
          stepLabel: 'Lần 3',
  values: {low: 4,
  high: 4,
  mid: 4,
  amid: 23,
  decision: '23 == 23 → Tìm thấy tại index 4'},
  cellStates: {high: 'write',
  mid: 'match',
  amid: 'match',
  decision: 'match'},
  rowState: 'match',
  note: 'A[4] = 23 khớp target! Thuật toán dừng và trả về chỉ số 4.',
  },
  ]}
    />
  </VideoStageLayout>
);

const HeatmapMatrixDemo: React.FC = () => (
  <VideoStageLayout>
    <HeatmapMatrix
      width={1020}
      height={650}
      title="Ma trận nhầm lẫn (Confusion Matrix — Phân loại 3 lớp AI THPT)"
      xAxisTitle="Nhãn dự đoán (Predicted)"
      yAxisTitle="Nhãn thực tế (Actual)"
      colorScale="confusion"
      rowLabels={['Chữ số 0',
  'Chữ số 1',
  'Chữ số 2']}
      colLabels={['Chữ số 0',
  'Chữ số 1',
  'Chữ số 2']}
      values={[
        [46,
  2,
  1],
  [1,
  51,
  3],
  [0,
  2,
  44],
  ]}
      highlightCells={[{row: 1,
  col: 1}]}
    />
  </VideoStageLayout>
);

const ComboChartDemo: React.FC = () => (
  <VideoStageLayout>
    <ComboChart
      width={1100}
      height={660}
      title="Biểu đồ khí hậu & tăng trưởng: Lượng mưa (mm) và Nhiệt độ (°C)"
      categories={['T1',
  'T3',
  'T5',
  'T7',
  'T9',
  'T11']}
      leftAxis={{label: 'Lượng mưa (mm)',
  unit: '',
  decimalPlaces: 0}}
      rightAxis={{label: 'Nhiệt độ (°C)',
  unit: '°C',
  decimalPlaces: 1}}
      barSeries={[
        {id: 'rain',
  label: 'Lượng mưa (mm)',
  values: [22,
  48,
  185,
  295,
  240,
  64]},
  ]}
      lineSeries={[
        {
          id: 'temp',
  label: 'Nhiệt độ TB (°C)',
  values: [16.5,
  20.8,
  27.6,
  29.4,
  27.1,
  21.3],
  smooth: true,
  },
  ]}
    />
  </VideoStageLayout>
);

const RadarChartDemo: React.FC = () => (
  <VideoStageLayout>
    <RadarChart
      width={980}
      height={660}
      title="Đánh giá năng lực thuật toán & mô hình"
      levels={4}
      maxValue={100}
      showValues
      axes={[
        {key: 'speed',
  label: 'Tốc độ'},
  {key: 'accuracy',
  label: 'Độ chính xác'},
  {key: 'memory',
  label: 'Tiết kiệm RAM'},
  {key: 'stability',
  label: 'Tính ổn định'},
  {key: 'interpret',
  label: 'Dễ giải thích'},
  ]}
      series={[
        {
          id: 'alg-a',
  label: 'Thuật toán A',
  values: {speed: 92,
  accuracy: 86,
  memory: 78,
  stability: 72,
  interpret: 88},
  },
  {
          id: 'alg-b',
  label: 'Thuật toán B',
  values: {speed: 74,
  accuracy: 96,
  memory: 64,
  stability: 90,
  interpret: 65},
  dashed: true,
  },
  ]}
    />
  </VideoStageLayout>
);

const WaterfallChartDemo: React.FC = () => (
  <VideoStageLayout>
    <WaterfallChart
      width={1100}
      height={650}
      title="Phân tích biến động Lợi nhuận / Cân bằng ngân sách (tỷ đồng)"
      yLabel="Giá trị (tỷ VNĐ)"
      items={[
        {id: 'start',
  label: 'Doanh thu Q1',
  value: 120,
  kind: 'start'},
  {id: 'plus1',
  label: 'Mở rộng SP',
  value: 45,
  kind: 'delta'},
  {id: 'minus1',
  label: 'Chi phí vận hành',
  value: -38,
  kind: 'delta'},
  {id: 'minus2',
  label: 'Khấu hao & Thuế',
  value: -22,
  kind: 'delta'},
  {id: 'plus2',
  label: 'Tối ưu hạ tầng',
  value: 18,
  kind: 'delta'},
  {id: 'end',
  label: 'Lợi nhuận ròng',
  kind: 'total'},
  ]}
    />
  </VideoStageLayout>
);

const FunnelChartDemo: React.FC = () => (
  <VideoStageLayout>
    <FunnelChart
      width={1060}
      height={640}
      title="Phễu chuyển đổi khóa học STEM trực tuyến"
      stages={[
        {id: 'visit',
  label: 'Truy cập trang',
  sublabel: 'Tổng lượt xem',
  value: 12000},
  {id: 'trial',
  label: 'Học thử miễn phí',
  sublabel: 'Tạo tài khoản',
  value: 6400},
  {id: 'active',
  label: 'Hoàn thành bài 1',
  sublabel: 'Tương tác sâu',
  value: 3840},
  {id: 'enrolled',
  label: 'Đăng ký chính thức',
  sublabel: 'Học viên trả phí',
  value: 1920},
  ]}
    />
  </VideoStageLayout>
);

const KpiStatCardDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  flexWrap: 'wrap',
  gap: 28,
  justifyContent: 'center'}}>
      <KpiStatCard
        width={440}
        label="Điểm trung bình toàn khóa"
        badge="Toán 12"
        value={8.45}
        decimalPlaces={2}
        delta={6.8}
        deltaLabel="So với học kỳ trước"
        targetLabel="Mục tiêu: 8.20"
        sparkline={[7.4,
  7.6,
  7.55,
  7.85,
  8.1,
  8.28,
  8.45]}
      />
      <KpiStatCard
        width={440}
        label="Thời gian thực thi trung bình"
        badge="Thuật toán"
        value={42}
        suffix=" ms"
        delta={-28.5}
        deltaInvertColor
        deltaLabel="Sau tối ưu bằng Quy hoạch động"
        targetLabel="Ngưỡng: < 50 ms"
        accentColor="#34d399"
        sparkline={[68,
  64,
  59,
  52,
  48,
  44,
  42]}
      />
    </div>
  </VideoStageLayout>
);

const StatSummaryPanelDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 820}}>
      <StatSummaryPanel
        title="Thống kê Mô tả Mẫu Điểm"
        subtitle="n = 40 học sinh · Khoảng biến thiên [4.5, 9.75]"
        metrics={[
          {label: 'Trung bình',
  symbolLatex: '\\bar{x}',
  value: '7.62',
  tone: 'accent'},
  {label: 'Trung vị',
  symbolLatex: 'M_e',
  value: '7.75',
  tone: 'success'},
  {label: 'Độ lệch chuẩn',
  symbolLatex: 's',
  value: '1.18',
  tone: 'warning'},
  {label: 'Phương sai',
  symbolLatex: 's^2',
  value: '1.39'},
  {label: 'Khoảng tứ phân vị',
  symbolLatex: '\\text{IQR}',
  value: '1.50'},
  {label: 'Độ lệch',
  symbolLatex: '\\gamma_1',
  value: '-0.34'},
  ]}
      />
    </div>
  </VideoStageLayout>
);

const DiscretePMFChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatDiscretePMFChart
      outcomes={[
        {x: 0,
  p: 0.125},
  {x: 1,
  p: 0.375},
  {x: 2,
  p: 0.375},
  {x: 3,
  p: 0.125},
  ]}
      expectedValue={1.5}
      highlightIndices={[1,
  2]}
    />
  </VideoStageLayout>
);

const ContingencyTableViewDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 780}}>
      <StatContingencyTableView
        rowLabels={['Nhóm A',
  'Nhóm B']}
        colLabels={['Đạt',
  'Không đạt']}
        observed={[[38,
  12],
  [24,
  26]]}
        expected={[[31,
  19],
  [31,
  19]]}
        highlightCell={[0,
  0]}
      />
    </div>
  </VideoStageLayout>
);

const HypothesisTestStageDemo: React.FC = () => (
  <VideoStageLayout>
    <StatHypothesisTestStage
      tailMode="two-tailed"
      criticalValue={1.96}
      observedStat={2.45}
      pValue={0.014}
      alpha={0.05}
    />
  </VideoStageLayout>
);

const ConfidenceIntervalPlotDemo: React.FC = () => (
  <VideoStageLayout>
    <StatConfidenceIntervalPlot
      referenceValue={7.5}
      intervals={[
        {label: 'Mẫu lớp 12A',
  estimate: 7.8,
  lower: 7.2,
  upper: 8.4},
  {label: 'Mẫu lớp 12B',
  estimate: 8.3,
  lower: 7.7,
  upper: 8.9},
  {label: 'Mẫu lớp 12C',
  estimate: 7.35,
  lower: 6.8,
  upper: 7.9},
  ]}
    />
  </VideoStageLayout>
);

const MarkovChainViewDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 780}}>
      <StatMarkovChainView
        states={['Nắng',
  'Mây',
  'Mưa']}
        matrix={[
          [0.7,
  0.2,
  0.1],
  [0.3,
  0.4,
  0.3],
  [0.2,
  0.3,
  0.5],
  ]}
        initialDistribution={[1,
  0,
  0]}
        maxSteps={6}
        stepFrames={12}
      />
    </div>
  </VideoStageLayout>
);

const MonteCarloConvergenceDemo: React.FC = () => {
  const estimates = Array.from({length: 25},
  (_,
  i) => {
    const n = (i + 1) * 40;
    const osc = Math.sin(i * 1.4) * (0.08 / Math.sqrt(i + 1));
    return {n,
  value: Number((0.5 + osc).toFixed(4))};
  });
  return (
    <VideoStageLayout>
      <StatMonteCarloPlot
        estimates={estimates}
        theoreticalValue={0.5}
        theoreticalLabel="p = 0.5"
      />
    </VideoStageLayout>
  );
};

const GrowthRateChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatGrowthRatePlot
      cagrLabel="CAGR: +14.8%"
      points={[
        {label: '2021',
  value: 100},
  {label: '2022',
  value: 118},
  {label: '2023',
  value: 132},
  {label: '2024',
  value: 158},
  {label: '2025',
  value: 174},
  ]}
    />
  </VideoStageLayout>
);

const SAMPLE_CODE_LINES = [
  '# Tích phân gần đúng hình thang (Tin & Toán THPT)',
  'def trapezoidal_integral(f, a, b, n=100):',
  '    h = (b - a) / n',
  '    total = 0.5 * (f(a) + f(b))',
  '    for i in range(1, n):',
  '        x_i = a + i * h',
  '        total += f(x_i)',
  '    return total * h',
  ];

const CodeWindowDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow
      width={1100}
      showWindowControls
      tabs={[
        {id: 'main',
  filename: 'integral.py',
  languageLabel: 'Python 3.12',
  modified: true},
  {id: 'test',
  filename: 'queries.sql',
  languageLabel: 'SQL'},
  ]}
      activeTabId="main"
      footer={
        <>
          <span>Python • Phương pháp hình thang</span>
          <span>UTF-8 • O(n)</span>
        </>
      }
    >
      <CodeReveal
        lines={SAMPLE_CODE_LINES}
        mode="line"
        framesPerStep={1}
        showCursor={false}
        showIndentGuides
        indentSize={4}
      />
    </CodeWindow>
  </VideoStageLayout>
);

const CodeRevealDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow filename="binary_search.cpp" language="cpp" languageLabel="C++17" width={1100} showWindowControls>
      <CodeReveal
        lines={[
          '#include <vector>',
  'int binarySearch(const std::vector<int>& a, int target) {',
  '  int l = 0, r = (int)a.size() - 1;',
  '  while (l <= r) {',
  '    int mid = l + (r - l) / 2;',
  '    if (a[mid] == target) return mid;',
  '    (a[mid] < target) ? (l = mid + 1) : (r = mid - 1);',
  '  }',
  '  return -1;',
  '}',
  ]}
        mode="typewriter"
        charsPerFrame={3.0}
        delayFrames={8}
        showIndentGuides
        indentSize={2}
      />
    </CodeWindow>
  </VideoStageLayout>
);

const LineHighlighterDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow filename="integral.py" languageLabel="Python" width={1100} showWindowControls>
      <CodeLineHighlighter
        lines={SAMPLE_CODE_LINES}
        showIndentGuides
        indentSize={4}
        steps={[
          {range: [2,
  4],
  startFrame: 0},
  {range: [5,
  7],
  startFrame: 28,
  color: '#fbbf24'},
  {range: [8,
  8],
  startFrame: 56,
  extraRanges: [[3,
  3]],
  color: '#34d399'},
  ]}
        inlineHighlights={[
          {line: 6,
  match: 'a + i * h',
  color: '#fbbf24'},
  {line: 8,
  match: 'total * h',
  color: '#34d399'},
  ]}
      />
    </CodeWindow>
  </VideoStageLayout>
);

const CodeAnnotationDemo: React.FC = () => (
  <VideoStageLayout align="start" padding={120}>
    <CodeWindow filename="integral.py" languageLabel="Python" width={880} showWindowControls>
      <CodeLineHighlighter
        lines={SAMPLE_CODE_LINES}
        focusRange={[5,
  7]}
        dimOpacity={0.36}
        showIndentGuides
        indentSize={4}
      />
      <CodeAnnotation
        targetRange={[5,
  7]}
        side="right"
        maxWidth={430}
        text="Cộng dồn giá trị hàm tại các mốc chia trong đoạn"
        latex="S_n = h\left(\frac{f(a)+f(b)}{2} + \sum_{i=1}^{n-1} f(a + ih)\right)"
        delayFrames={10}
      />
    </CodeWindow>
  </VideoStageLayout>
);

const CodeDiffDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeWindow
      filename="two_sum.py"
      languageLabel="Python • Split Diff"
      width={1420}
      showWindowControls
      footer={
        <>
          <span>Vét cạn O(n²) → Bảng băm O(n)</span>
          <span>Split View + Word Diff</span>
        </>
      }
    >
      <CodeDiff
        layout="split"
        delayFrames={8}
        rows={[
          {type: 'unchanged',
  text: 'def two_sum(nums, target):'},
  {type: 'removed',
  text: '    for i in range(len(nums)):'},
  {type: 'removed',
  text: '        for j in range(i + 1, len(nums)):'},
  {type: 'removed',
  text: '            if nums[i] + nums[j] == target:'},
  {type: 'removed',
  text: '                return [i, j]'},
  {type: 'added',
  text: '    seen = {}'},
  {type: 'added',
  text: '    for i, x in enumerate(nums):'},
  {type: 'added',
  text: '        if target - x in seen:'},
  {type: 'added',
  text: '            return [seen[target - x], i]'},
  {type: 'added',
  text: '        seen[x] = i'},
  ]}
      />
    </CodeWindow>
  </VideoStageLayout>
);

const TerminalConsoleDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeTerminalConsole
      title="Terminal — python3 prime_check.py"
      shellLabel="Python 3.12 • UTF-8"
      width={1140}
      lines={[
        {kind: 'command',
  prompt: '$ ',
  text: 'python3 prime_check.py',
  startFrame: 0},
  {kind: 'stdin',
  prompt: 'Nhập số nguyên dương n = ',
  text: '29',
  startFrame: 20},
  {kind: 'info',
  text: 'Kiểm tra ước từ 2 đến floor(sqrt(29)) = 5...',
  startFrame: 38},
  {kind: 'success',
  text: '✓ Kết quả: 29 là số nguyên tố!',
  startFrame: 56},
  {kind: 'command',
  prompt: '$ ',
  text: 'python3 prime_check.py < bad_input.txt',
  startFrame: 76},
  {kind: 'stderr',
  text: 'ValueError: n phải là số nguyên >= 2',
  startFrame: 98},
  ]}
      footer={
        <>
          <span>Exit Code: 0 → 1</span>
          <span>stdin / stdout / stderr</span>
        </>
      }
    />
  </VideoStageLayout>
);

const PseudocodeBlockDemo: React.FC = () => (
  <VideoStageLayout>
    <CodePseudocodeBlock
      algorithmNumber="Thuật toán 1"
      title="Tìm kiếm nhị phân (Binary Search)"
      inputLatex="\\text{Mảng tăng } A[0..n-1], \\; \\text{giá trị cần tìm } x"
      outputLatex="\\text{Chỉ số } k \\text{ sao cho } A[k] = x \\text{ hoặc } -1"
      width={1200}
      lines={[
        {text: 'Set $l \\leftarrow 0, \\; r \\leftarrow n - 1$',
  indent: 0},
  {text: 'while $l \\le r$ do',
  indent: 0,
  commentLatex: 'O(\\log n)'},
  {text: 'Set $mid \\leftarrow \\lfloor (l + r) / 2 \\rfloor$',
  indent: 1},
  {text: 'if $A[mid] = x$ then',
  indent: 1},
  {text: 'return $mid$',
  indent: 2},
  {text: 'else if $A[mid] < x$ then $l \\leftarrow mid + 1$',
  indent: 1},
  {text: 'else $r \\leftarrow mid - 1$',
  indent: 1},
  {text: 'return $-1$',
  indent: 0},
  ]}
      steps={[
        {range: [1,
  1],
  startFrame: 0},
  {range: [2,
  3],
  startFrame: 24,
  color: '#fbbf24'},
  {range: [4,
  5],
  startFrame: 48,
  color: '#34d399'},
  {range: [6,
  7],
  startFrame: 72},
  ]}
    />
  </VideoStageLayout>
);

const BINARY_SEARCH_PY = [
  'def binary_search(a, target):',
  '    l, r = 0, len(a) - 1',
  '    while l <= r:',
  '        mid = (l + r) // 2',
  '        if a[mid] == target:',
  '            return mid',
  '        l = mid + 1 if a[mid] < target else l',
  '        r = mid - 1 if a[mid] > target else r',
  '    return -1',
  ];

const ExecutionWatchPanelDemo: React.FC = () => (
  <VideoStageLayout padding={56}>
    <SplitFrame
      ratio={[1.15,
  1]}
      gap={36}
      left={
        <CodeWindow filename="binary_search.py" language="python" width="100%" fontSize={21} lineHeight={36} showWindowControls>
          <CodeLineHighlighter
            lines={BINARY_SEARCH_PY}
            showIndentGuides
            indentSize={4}
            steps={[
              {range: [2,
  2],
  startFrame: 0},
  {range: [4,
  7],
  startFrame: 30,
  color: '#fbbf24'},
  {range: [4,
  6],
  startFrame: 65,
  color: '#34d399'},
  ]}
          />
        </CodeWindow>
      }
      right={
        <CodeExecutionWatchPanel
          title="Trace — target = 13"
          width="100%"
          snapshots={[
            {
              startFrame: 0,
  line: 2,
  label: 'Khởi tạo biên',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 0,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: '—',
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  pointers: [
                  {name: 'l',
  index: 0,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'active'}],
  },
  {
              startFrame: 30,
  line: 4,
  label: 'a[2] = 9 < 13',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 3,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: 2,
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  highlightedIndices: [2],
  pointers: [
                  {name: 'mid',
  index: 2,
  color: '#fbbf24'},
  {name: 'l',
  index: 3,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'active'}],
  },
  {
              startFrame: 65,
  line: 6,
  label: 'Tìm thấy tại mid = 3',
  variables: [
                {name: 'l',
  latexName: 'l',
  value: 3,
  type: 'int'},
  {name: 'r',
  latexName: 'r',
  value: 5,
  type: 'int'},
  {name: 'mid',
  latexName: '\\text{mid}',
  value: 3,
  type: 'int'},
  ],
  arrayState: {
                name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  sortedIndices: [3],
  pointers: [
                  {name: 'mid',
  index: 3,
  color: '#34d399'},
  {name: 'l',
  index: 3,
  color: '#38bdf8'},
  {name: 'r',
  index: 5,
  color: '#f87171'},
  ],
  },
  callStack: [{fn: 'binary_search',
  args: 'a, 13',
  state: 'returning',
  returnValue: 3}],
  },
  ]}
        />
      }
    />
  </VideoStageLayout>
);

const FileTreeExplorerDemo: React.FC = () => (
  <VideoStageLayout padding={56}>
    <SplitFrame
      ratio={[1,
  1.35]}
      gap={36}
      left={
        <CodeFileTreeExplorer
          title="WEB-THPT-12"
          width="100%"
          activeSteps={[
            {path: 'index.html',
  startFrame: 0},
  {path: 'styles/theme.css',
  startFrame: 32},
  {path: 'scripts/quiz.js',
  startFrame: 64},
  ]}
          nodes={[
            {name: 'index.html',
  kind: 'file',
  status: 'modified',
  badge: 'HTML'},
  {
              name: 'styles',
  kind: 'folder',
  expanded: true,
  children: [
                {name: 'theme.css',
  kind: 'file',
  status: 'added',
  badge: 'NEW'},
  {name: 'legacy.css',
  kind: 'file',
  status: 'deleted'},
  ],
  },
  {
              name: 'scripts',
  kind: 'folder',
  expandAtFrame: 24,
  children: [
                {name: 'quiz.js',
  kind: 'file',
  status: 'modified',
  description: 'Chấm điểm'},
  {name: 'data.json',
  kind: 'file'},
  ],
  },
  ]}
        />
      }
      right={
        <CodeWindow filename="index.html" language="html" languageLabel="HTML5" width="100%" showWindowControls>
          <CodeReveal
            lines={[
              '<!doctype html>',
  '<html lang="vi">',
  '  <head>',
  '    <link rel="stylesheet" href="styles/theme.css" />',
  '  </head>',
  '  <body>',
  '    <main id="quiz-root"></main>',
  '    <script src="scripts/quiz.js"></script>',
  '  </body>',
  '</html>',
  ]}
            framesPerStep={5}
            showIndentGuides
            indentSize={2}
          />
        </CodeWindow>
      }
    />
  </VideoStageLayout>
);

const NotebookCodeCellDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeNotebookCell
      executionCount={1}
      title="Vật lý tính toán — Con lắc đơn (Euler-Cromer)"
      language="python"
      width={1180}
      codeRevealMode="line"
      framesPerStep={6}
      executionTimeLabel="8.4 ms"
      code={[
        'import math',
  'g, L, theta0 = 9.81, 1.0, 0.20  # rad',
  'T_exact = 2 * math.pi * math.sqrt(L / g)',
  'omega = math.sqrt(g / L)',
  'print(f"T = {T_exact:.4f} s, omega = {omega:.3f} rad/s")',
  ]}
      outputText="T = 2.0061 s, omega = 3.132 rad/s"
      outputLatex="T = 2\\pi\\sqrt{\\frac{L}{g}} \\approx 2.0061\\text{ s}, \\quad \\omega = \\sqrt{\\frac{g}{L}} \\approx 3.132\\text{ rad/s}"
      outputTable={{
        columns: ['t (s)',
  'theta (rad)',
  'v (m/s)',
  'E (J)'],
  rows: [
          ['0.00',
  '0.2000',
  '0.000',
  '0.1956'],
  ['0.50',
  '0.0012',
  '-0.626',
  '0.1956'],
  ['1.00',
  '-0.1999',
  '-0.004',
  '0.1956'],
  ],
  }}
    />
  </VideoStageLayout>
);

const CodeStepPlayerDemo: React.FC = () => (
  <VideoStageLayout padding={44}>
    <CodeStepPlayer
      filename="gcd_euclid.py"
      language="python"
      languageLabel="Python 3.12"
      width={1620}
      watchTitle="Call Stack & Biến"
      terminalTitle="Console — python3 gcd_euclid.py"
      lines={[
        'def gcd(a, b):',
  '    if b == 0:',
  '        return a',
  '    return gcd(b, a % b)',
  '',
  'ans = gcd(48, 18)',
  'print("GCD =", ans)',
  ]}
      walkthroughSteps={[
        {
          startFrame: 0,
  title: 'Gọi gcd(48, 18)',
  focusRange: [6,
  6],
  annotation: {
            targetLine: 6,
  side: 'bottom',
  text: 'Bắt đầu bài toán ước chung lớn nhất',
  latex: '\\gcd(48, 18)',
  },
  variables: [
            {name: 'a',
  value: 48,
  type: 'int'},
  {name: 'b',
  value: 18,
  type: 'int'},
  ],
  callStack: [{fn: 'gcd',
  args: '48, 18',
  state: 'active'}],
  },
  {
          startFrame: 32,
  title: 'Đệ quy bước 1: 48 mod 18 = 12',
  focusRange: [4,
  4],
  color: '#fbbf24',
  inlineHighlights: [{line: 4,
  match: 'a % b',
  color: '#fbbf24'}],
  variables: [
            {name: 'a',
  value: 18,
  type: 'int'},
  {name: 'b',
  value: 12,
  type: 'int'},
  ],
  callStack: [
            {fn: 'gcd',
  args: '48, 18',
  state: 'waiting'},
  {fn: 'gcd',
  args: '18, 12',
  state: 'active'},
  ],
  },
  {
          startFrame: 66,
  title: 'Đạt điều kiện dừng b = 0 tại gcd(6, 0)',
  focusRange: [2,
  3],
  color: '#34d399',
  variables: [
            {name: 'a',
  value: 6,
  type: 'int'},
  {name: 'b',
  value: 0,
  type: 'int'},
  ],
  callStack: [
            {fn: 'gcd',
  args: '48, 18',
  state: 'waiting'},
  {fn: 'gcd',
  args: '18, 12',
  state: 'waiting'},
  {fn: 'gcd',
  args: '6, 0',
  state: 'returning',
  returnValue: 6},
  ],
  },
  {
          startFrame: 98,
  title: 'In kết quả ra Console',
  focusRange: [7,
  7],
  color: '#38bdf8',
  variables: [{name: 'ans',
  value: 6,
  type: 'int'}],
  callStack: [{fn: 'gcd',
  args: '48, 18',
  state: 'returning',
  returnValue: 6}],
  },
  ]}
      terminalLines={[
        {kind: 'command',
  prompt: '$ ',
  text: 'python3 gcd_euclid.py',
  startFrame: 0},
  {kind: 'success',
  text: 'GCD = 6',
  startFrame: 100},
  ]}
    />
  </VideoStageLayout>
);

const HttpApiPlaygroundDemo: React.FC = () => (
  <VideoStageLayout>
    <CodeHttpApiPlayground
      title="REST API — Tính điểm chuẩn & Xếp loại"
      method="POST"
      url="https://api.school.edu.vn/v1/scores/evaluate"
      queryBadge="JSON"
      width={1420}
      statusCode={200}
      statusText="OK"
      latencyMs={24}
      delayFrames={4}
      responseDelayFrames={26}
      requestHeaders={[
        {key: 'Content-Type',
  value: 'application/json'},
  {key: 'Authorization',
  value: 'Bearer eyJhbGciOi...'},
  ]}
      requestBody={{
        studentId: 'HS-12A1-08',
  scores: {math: 9.2,
  physics: 8.75,
  informatics: 9.5},
  }}
      responseHeaders={[
        {key: 'Content-Type',
  value: 'application/json; charset=utf-8'},
  {key: 'X-Cache',
  value: 'MISS'},
  ]}
      responseBody={{
        ok: true,
  average: 9.15,
  rank: 'Gioi',
  eligiblePrograms: ['Khoa hoc May tinh',
  'Toan - Tin'],
  }}
      highlightResponseLines={[3,
  4]}
    />
  </VideoStageLayout>
);

export const LIBRARY_GROUPS: Array<{
  id: ShowcaseItem['libraryId'];
  label: string;
  packageName: string;
}> = [
  {id: 'examples',
  label: 'Examples',
  packageName: 'examples'},
  {id: 'core',
  label: 'Core (Runtime & Motion)',
  packageName: '@lib/core'},
  {id: 'primitives',
  label: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/primitives'},
  {id: 'general',
  label: 'Layouts & Stages',
  packageName: '@lib/general'},
  {id: 'templates',
  label: 'Video Templates',
  packageName: '@lib/video'},
  {id: 'math',
  label: 'Math & Coordinates',
  packageName: '@lib/math'},
  {id: 'physics',
  label: 'Physics Simulation',
  packageName: '@lib/physics'},
  {id: 'chemistry',
  label: 'Chemistry',
  packageName: '@lib/chemistry'},
  {id: 'charts',
  label: 'Charts & Tables',
  packageName: '@lib/charts'},
  {id: 'code',
  label: 'Code Walkthrough',
  packageName: '@lib/code'},
  ];

const RAW_SHOWCASE_ITEMS: RawShowcaseItem[] = [
  {
    id: 'core-latex',
  libraryId: 'primitives',
  libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/core',
  name: 'Latex',
  filePath: 'src/lib/primitives/typography/Latex.tsx',
  summary: 'Deterministic LaTeX renderer for HTML and inline SVG (<SvgLatex>) with colorMap / colorizeLatex() theme-synced coloring, spokenLabel accessibility, and pluggable MathRenderBackend.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: LatexDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <Latex
      latex="\\int_0^2 x^2 \\, dx = \\left[ \\frac{x^3}{3} \\right]_0^2 = \\frac{8}{3}"
      displayMode
      fontSize={64}
      colorMap={{'x^2': 0, dx: 1, '\\\\frac{8}{3}': 'success'}}
      spokenLabel="Tích phân xác định từ 0 đến 2 của x bình phương dx bằng tám phần ba"
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Standard LaTeX math expression.'},
      {name: 'displayMode', type: 'boolean', defaultValue: 'false', description: 'Render block-level display math.'},
      {name: 'fontSize', type: "number | 'inherit'", defaultValue: 'theme.typography.bodySize', description: 'Base math font size in pixels or inherit from parent text.'},
      {name: 'inlineScale', type: 'number', defaultValue: '0.85', description: 'Inline height multiplier compensating KaTeX 1.21em magnification when displayMode is false.'},
      {name: 'color', type: 'string', defaultValue: 'theme.colors.textPrimary', description: 'Default rendered glyph color.'},
      {name: 'colorMap', type: 'Record<string, string | number>', defaultValue: 'undefined', description: 'Maps LaTeX sub-terms to theme seriesPalette indices (0, 1, "series:2"), semantic keys ("accent", "success", "warning", "danger"), or hex/rgb colors via colorizeLatex().'},
      {name: 'spokenLabel', type: 'string', defaultValue: 'latex', description: 'Natural-language aria-label announced by screen readers (paired with role="math" / role="img").'},
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'useMathBackend()', description: 'Optional per-instance math renderer backend override (e.g. pure-SVG MathJax/Typst backend).'},
    ],
  },
  {
    id: 'core-math-backend-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MathBackendProvider & Fonts',
    filePath: 'src/lib/core/runtime/MathBackendContext.tsx',
    summary: 'Pluggable MathRenderBackend context (enabling pure-SVG math without <foreignObject>) paired with waitForCoreFonts() / useWaitForCoreFonts() headless FOUT guard.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MathBackendProviderDemo,
    usageCode: `import {
  MathBackendProvider,
  type MathRenderBackend,
  useWaitForCoreFonts,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

const myVectorBackend: MathRenderBackend = {
  id: 'typst-svg',
  supportsPureSvg: true,
  render: ({latex}) => ({kind: 'svg', viewBox: '0 0 300 60', svgMarkup: \`<text y="40">\${latex}</text>\`}),
};

export const Example = () => {
  useWaitForCoreFonts(); // Holds Remotion delayRender until UI + KaTeX fonts load
  return (
    <MathBackendProvider backend={myVectorBackend}>
      <VideoStageLayout>
        <svg viewBox="0 0 600 120">
          <SvgLatex latex="E = mc^2" x={300} y={60} spokenLabel="E equals m c squared" />
        </svg>
      </VideoStageLayout>
    </MathBackendProvider>
  );
};`,
    props: [
      {name: 'backend', type: 'MathRenderBackend', defaultValue: 'KATEX_DOM_BACKEND', description: 'Renderer implementing {id, supportsPureSvg, render(req)}. Pure-SVG backends bypass <foreignObject> in <SvgLatex>.'},
      {name: 'waitForCoreFonts(opts)', type: 'Promise<CoreFontsReadinessResult>', defaultValue: 'async helper', description: 'Loads UI + Vietnamese diacritics + Mono + KaTeX font faces with timeout safety; resolves immediately in SSR/Node.'},
      {name: 'useWaitForCoreFonts(opts)', type: 'CoreFontsReadinessResult', defaultValue: 'React hook', description: 'Calls Remotion delayRender()/continueRender() automatically inside compositions to eliminate frame-0 FOUT.'},
    ],
  },
  {
    id: 'core-fade',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'Fade',
    filePath: 'src/lib/core/motion/transitions/Fade.tsx',
    summary: 'Asymmetric opacity transition with configurable M3/Keynote easing, fromOpacity/toOpacity partial dimming, optional optical blurPx, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FadeDemo,
    usageCode: `import {Fade} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
      <h1 style={{fontSize: 72, margin: 0}}>Editorial Fade + Blur</h1>
    </Fade>
  </VideoStageLayout>
);`,
    props: [
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Element to fade.'},
      {name: 'inFrames / inSec', type: 'number', defaultValue: '15 frames', description: 'Entrance fade duration in frames or FPS-independent seconds.'},
      {name: 'fromOpacity / toOpacity', type: 'number', defaultValue: '0 / 1', description: 'Initial and settled opacity bounds (useful for partial dimming).'},
      {name: 'easing / exitEasing', type: 'EasingPreset', defaultValue: "'emphasizedDecelerate' / 'emphasizedAccelerate'", description: 'Material 3 / Keynote easing presets for entrance and exit.'},
      {name: 'blurPx', type: 'number', defaultValue: '0', description: 'Optional optical blur fading to 0px (auto-disabled under quality="fast" or reducedMotion).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: '0', description: 'Exit timing or automatic 0.7x asymmetric exit via theme.motion.exitSpeedMultiplier.'},
    ],
  },
  {
    id: 'core-spring-slide',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SpringSlide',
    filePath: 'src/lib/core/motion/transitions/SpringSlide.tsx',
    summary: 'GPU-composited translate3d spring entrance & exit with perceptual springPreset/bounce, integrated fromOpacity, and Disney parabolic arcHeight.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpringSlideDemo,
    usageCode: `import {SpringSlide} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <SpringSlide fromX={-140} fromY={24} arcHeight={-48} springPreset="bouncy" fromOpacity={0} totalFrames={90} exit="auto">
      <div style={{fontSize: 64, fontWeight: 700}}>Spring Arc Motion</div>
    </SpringSlide>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromX / fromY', type: 'number', defaultValue: '0 / 24', description: 'Initial translation offset in pixels.'},
      {name: 'springPreset', type: "'spatial' | 'effects' | 'snappy' | 'gentle' | 'bouncy' | 'editorial'", defaultValue: 'theme.motion.springs.spatial', description: 'Semantic spring personality from the active VideoTheme.'},
      {name: 'bounce', type: 'number', defaultValue: 'undefined', description: 'Perceptual rebound [-0.95, 0.95] (0 = critically damped zero overshoot).'},
      {name: 'fromOpacity', type: 'number', defaultValue: 'undefined', description: 'Optional paired opacity entrance/exit so <Fade> nesting is unnecessary.'},
      {name: 'arcHeight', type: 'number', defaultValue: '0', description: 'Parabolic vertical arc deflection (px) during travel (returns to 0 when settled).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit slide back toward exitX/exitY (defaults to fromX/fromY).'},
    ],
  },
  {
    id: 'core-clip-wipe',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ClipWipe',
    filePath: 'src/lib/core/motion/transitions/ClipWipe.tsx',
    summary: 'Directional & radial CSS clip-path wipe supporting editorialOut easing, symmetrical center/circle/diagonal wipes, soft featherPx edge, and exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ClipWipeDemo,
    usageCode: `import {ClipWipe} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ClipWipe direction="center-x" durationFrames={32} easing="editorialOut">
      <div style={{fontSize: 48, fontWeight: 700}}>Symmetrical Center Wipe</div>
    </ClipWipe>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'ltr' | 'rtl' | 'ttb' | 'btt' | 'center-x' | 'center-y' | 'circle' | 'diagonal'", defaultValue: "'ltr'", description: 'Reveal sweep geometry.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'editorialOut'", description: 'Easing curve driving the wipe progress.'},
      {name: 'featherPx', type: 'number', defaultValue: '0', description: 'Optional soft leading gradient mask edge (px) on linear directions.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '30 frames', description: 'Sweep duration in frames or seconds.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit close-wipe lifecycle.'},
    ],
  },
  {
    id: 'core-stage-layout',
    libraryId: 'general',
    libraryLabel: 'Layouts & Stages',
    packageName: '@lib/core',
    name: 'VideoStageLayout',
    filePath: 'src/lib/video/stage/shell/VideoStageLayout.tsx',
    summary: 'Multi-aspect StageContext provider & AbsoluteFill wrapper delivering orientation, 1080p scale, STAGE_Z_LAYERS, broadcast/social safeInsets, and authoring guides.',
    durationInFrames: 60,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: StageLayoutDemo,
    usageCode: `import {VideoSafeAreaBox, VideoStageLayout, useStageContext} from '@lib/video';

export const Example = () => {
  const {orientation} = useStageContext();
  return (
    <VideoStageLayout safeArea="broadcast-title" showSafeGuides>
      <VideoSafeAreaBox>
        <h1 style={{fontSize: 48, margin: 0}}>Stage ({orientation})</h1>
      </VideoSafeAreaBox>
    </VideoStageLayout>
  );
};`,
    props: [
      {name: 'backgroundColor', type: 'string', defaultValue: 'theme.colors.background', description: 'Canvas fill color.'},
      {name: 'padding', type: 'number', defaultValue: '0', description: 'Extra inner padding in pixels.'},
      {name: 'align', type: "'center' | 'start'", defaultValue: "'center'", description: 'Flex alignment inside AbsoluteFill.'},
      {name: 'safeArea', type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'", defaultValue: "'none'", description: 'Computes safeInsets in StageContext for broadcast or vertical social HUDs.'},
      {name: 'applySafeInsets', type: 'boolean', defaultValue: 'false', description: 'Pads VideoStageLayout itself by safeInsets (leave false when using full-bleed backdrops + VideoSafeAreaBox).'},
      {name: 'showSafeGuides', type: 'boolean', defaultValue: 'false', description: 'Overlays non-interactive dashed safe-area bounds during slide authoring.'},
    ],
  },
  {
    id: 'core-safe-area-box',
    libraryId: 'general',
    libraryLabel: 'Layouts & Stages',
    packageName: '@lib/core',
    name: 'VideoSafeAreaBox',
    filePath: 'src/lib/video/stage/view/VideoSafeAreaBox.tsx',
    summary: 'Foreground safe-zone container inheriting StageContext safeInsets (or custom preset) while keeping background layers edge-to-edge.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SafeAreaBoxDemo,
    usageCode: `import {AuroraMeshBackdrop} from '@lib/primitives';
import {VideoSafeAreaBox, VideoStageLayout} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical" showSafeGuides>
    <AuroraMeshBackdrop />
    <VideoSafeAreaBox>
      <SplitFrame left={<div>Visual</div>} right={<div>Auto portrait stack</div>} />
    </VideoSafeAreaBox>
  </VideoStageLayout>
);`,
  props: [
      {name: 'safeArea',
  type: "'none' | 'broadcast-action' | 'broadcast-title' | 'social-vertical'",
  defaultValue: 'inherited',
  description: 'Optional safe-zone preset override.'},
  {name: 'extraPadding',
  type: 'number',
  defaultValue: '0',
  description: 'Additional uniform padding added on top of safeInsets.'},
  {name: 'align / justify',
  type: 'Flex alignment',
  defaultValue: "'stretch' / 'center'",
  description: 'Child alignment inside safe area.'},
  ],
  },
  {
    id: 'core-seed-provider',
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'SeedProvider',
  filePath: 'src/lib/core/runtime/SeedContext.tsx',
  summary: 'Hierarchical deterministic PRNG scope paired with useSvgId() so multiple sibling ParticleField or HighlighterSweep instances differ cleanly yet reproduce 100%.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SeedProviderDemo,
  usageCode: `import {
  SeedProvider,
} from '@lib/core';
import {
  ParticleField,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => (
  <SeedProvider seed="lesson-gravity">
    <VideoStageLayout>
      <ParticleField preset="electrons" />
      <ParticleField preset="dust" />
    </VideoStageLayout>
  </SeedProvider>
);`,
    props: [
      {name: 'seed', type: 'string', defaultValue: 'required', description: 'Hierarchical scope identifier prepended to nested useDeterministicSeed() keys.'},
      {name: 'children', type: 'ReactNode', defaultValue: 'required', description: 'Subtree sharing the seeded PRNG scope.'},
    ],
  },
  {
    id: 'core-theme-provider',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'VideoThemeProvider',
    filePath: 'src/lib/core/runtime/ThemeContext.tsx',
    summary: 'Context provider supplying DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME, or partial brand overrides across all 7 libraries.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VideoThemeProviderDemo,
    usageCode: `import {ACADEMIC_PAPER_THEME, VideoThemeProvider} from '@lib/core';
import {VideoStageLayout} from '@lib/video';
import {
  CalloutBox,
} from '@lib/primitives';

export const Example = () => (
  <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>
    <VideoStageLayout padding={80}>
      <CalloutBox label="Editorial Paper">Uses ivory background and crisp layout tokens.</CalloutBox>
    </VideoStageLayout>
  </VideoThemeProvider>
);`,
  props: [
      {name: 'theme',
  type: 'PartialVideoTheme | VideoTheme',
  defaultValue: 'DARK_THEME',
  description: 'Preset (DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME) or deep-merged partial override (colors, typography scale, layout radii/strokes, motion, effects).'},
  {name: 'children',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Subtree receiving the active VideoTheme.'},
  ],
  },
  {
    id: 'core-static-frame-provider',
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'StaticFrameProvider',
  filePath: 'src/lib/core/timeline/TimelineContext.tsx',
  summary: 'Timeline abstraction enabling static web rendering (defaults to frame 120) plus composable sub-timeline transforms (offsetFrames, playbackRate, loopFrames) without Remotion <Sequence>.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: StaticFrameProviderDemo,
  usageCode: `import {
  LIGHT_THEME,
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {
  BarChart} from '@lib/charts';

export const SubTimelineExample = () => (
  <VideoThemeProvider theme={LIGHT_THEME}>
    {/* Pinned static snapshot */}
    <StaticFrameProvider frame={120} fps={30}>
      <BarChart data={[{label: 'A',
  value: 40},
  {label: 'B',
  value: 85}]} />
    </StaticFrameProvider>

    {/* Live sub-timeline: 0.5x slow-motion,
  shifted by 12 frames,
  looping every 45 frames */}
    <StaticFrameProvider offsetFrames={12} playbackRate={0.5} loopFrames={45}>
      <BarChart data={[{label: 'A',
  value: 40},
  {label: 'B',
  value: 85}]} />
    </StaticFrameProvider>
  </VideoThemeProvider>
);`,
  props: [
      {name: 'frame',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Explicit frame to pin animations to (overrides Remotion timeline and parent sub-timeline transforms when set).'},
  {name: 'offsetFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Sub-timeline frame shift subtracted from the base frame (equivalent to a lightweight <Sequence from={offsetFrames}>).'},
  {name: 'playbackRate',
  type: 'number',
  defaultValue: '1',
  description: 'Sub-timeline speed multiplier (e.g. 0.5 for slow-motion, 2 for 2x fast-forward).'},
  {name: 'loopFrames',
  type: 'number',
  defaultValue: 'undefined',
  description: 'When > 0, wraps transformed local frame cyclically within [0, loopFrames).'},
  {name: 'defaultFrame',
  type: 'number',
  defaultValue: '120',
  description: 'Settled fallback frame when rendered outside Remotion without explicit frame.'},
  {name: 'fps / width / height / durationInFrames',
  type: 'number',
  defaultValue: '30 / 1920 / 1080 / 180',
  description: 'Fallback video config outside Remotion.'},
  ],
  },
  {
    id: 'core-render-capabilities-provider',
  libraryId: 'core',
  libraryLabel: 'Core Primitives',
  packageName: '@lib/core',
  name: 'RenderCapabilitiesProvider',
  filePath: 'src/lib/core/runtime/RenderCapabilitiesContext.tsx',
  summary: 'Global execution capabilities provider coordinating quality tier, reducedMotion accessibility, staticBehavior, and runtime environment across nested subtrees.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RenderCapabilitiesProviderDemo,
  usageCode: `import {
  pickReadableTextColor,
  RenderCapabilitiesProvider,
  useSafeTime,
} from '@lib/core';
import {
  TiltCard3D,
  VideoHeading,
  VideoKicker,
  VideoBody,
  VideoCaption,
  RichMathText,
  ScientificNumber,
  BulletRevealList,
  AnnotatedEquation,
  KaraokeCaption,
  InlineEmphasisText,
  RotatingText,
  TimecodeCounter,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';

export const Example = () => {
  const {seconds} = useSafeTime();
  return (
    <RenderCapabilitiesProvider quality="balanced" reducedMotion={false}>
      <VideoStageLayout padding={80}>
        <TiltCard3D durationSec={0.8} periodSec={4}>
          <div style={{color: pickReadableTextColor('#0f172a')}}>
            Synced time: {seconds.toFixed(2)}s
          </div>
        </TiltCard3D>
      </VideoStageLayout>
    </RenderCapabilitiesProvider>
  );
};`,
    props: [
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: "'balanced'", description: 'Default rasterization tier inherited by effects (ParticleField, FilmGrainOverlay, MotionBlurTrail, SpotlightMask, TiltCard3D) unless overridden per component.'},
      {name: 'reducedMotion', type: 'boolean', defaultValue: 'false', description: 'Eliminates oscillations, motion blur ghosts, kinetic tilts, and slow entrance transitions, settling content cleanly.'},
      {name: 'staticBehavior', type: "'final' | 'rest' | 'disabled'", defaultValue: "'final'", description: 'Default fallback behavior outside Remotion when no explicit StaticFrameProvider frame is provided.'},
      {name: 'environment', type: "'remotion' | 'player' | 'static'", defaultValue: 'auto-detected', description: 'Explicit runtime tag or auto-detected via useSafeVideoConfig().isStatic.'},
    ],
  },
  {
    id: 'core-use-motion-progress',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'useMotionProgress',
    filePath: 'src/lib/core/timeline/useMotionProgress.ts',
    summary: 'Unified M1 motion kernel hook with dual-unit timing (*Frames/*Sec), cubic-bezier presets, perceptual springs (springPreset/bounce), Manim RATE_FUNCTIONS, dual-phase exit, and analytical velocity.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: UseMotionProgressDemo,
    usageCode: `import {useMotionProgress} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => {
  const {progress, velocity, phase} = useMotionProgress({
    delaySec: 0.2,
    springPreset: 'bouncy',
    totalSec: 3.0,
    exit: 'auto',
  });
  return (
    <VideoStageLayout>
      <div style={{opacity: Math.min(1, progress), transform: \`scale(\${0.85 + 0.15 * progress})\`}}>
        Phase: {phase} · v={velocity.toFixed(2)}
      </div>
    </VideoStageLayout>
  );
};`,
    props: [
      {name: 'delayFrames / delaySec', type: 'number', defaultValue: '0', description: 'Relative 0-based frame delay or FPS-independent delay in seconds.'},
      {name: 'durationFrames / durationSec', type: 'number', defaultValue: '24 frames', description: 'Transition duration in frames or seconds (or spring settling duration when using springPreset/bounce).'},
      {name: 'easing', type: 'EasingPreset | ((t: number) => number)', defaultValue: "'easeOutCubic'", description: 'Supports editorialOut, emphasizedDecelerate, emphasizedAccelerate, easeOutBack, anticipate, custom fn, or spring.'},
      {name: 'springPreset / bounce', type: "SpringPresetName | number", defaultValue: 'undefined', description: 'Perceptual SwiftUI/M3 spring preset (spatial, effects, snappy, gentle, bouncy, editorial) or bounce [-0.95..0.95].'},
      {name: 'rateFunction', type: 'RateFunctionName | ((t: number) => number)', defaultValue: 'undefined', description: 'Non-monotonic Manim-inspired rate function (thereAndBack, wiggle, runningStart, doubleSmooth, lingering).'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Enables dual-phase exit envelope and populates inProgress, outProgress, velocity, and phase.'},
    ],
  },
  {
    id: 'core-scale-pop',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ScalePop',
    filePath: 'src/lib/core/motion/transitions/ScalePop.tsx',
    summary: 'GPU-composited scale & opacity pop with perceptual springPreset/bounce, area-preserving velocity squashStretch, and dual-phase exit.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ScalePopDemo,
    usageCode: `import {ScalePop} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ScalePop fromScale={0.72} springPreset="bouncy" squashStretch={0.14} totalFrames={90} exit="auto">
      <div style={{padding: 32, borderRadius: 16}}>Spring Pop + Squash & Stretch</div>
    </ScalePop>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromScale / toScale', type: 'number', defaultValue: '0.84 / 1', description: 'Initial and settled CSS scale multiplier.'},
      {name: 'springPreset / bounce', type: 'SpringPresetName / number', defaultValue: 'undefined', description: 'Perceptual spring preset or bounce [-0.95, 0.95] (0 = critically damped).'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving deformation intensity (0..0.25) driven by analytical velocity dp/dt.'},
      {name: 'easing', type: 'EasingPreset', defaultValue: "'spring'", description: 'Spring or cubic/bezier easing preset.'},
      {name: 'outFrames / totalFrames / exit', type: "number | 'auto'", defaultValue: 'none', description: 'Optional exit scale-down envelope.'},
    ],
  },
  {
    id: 'core-stagger-group',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StaggerGroup',
    filePath: 'src/lib/core/motion/orchestration/StaggerGroup.tsx',
    summary: 'Rhythmic 1D/2D cascade orchestrator supporting bounded totalStagger* + Manim lagRatio, easeOut/easeIn distributions, 2D grid-radial waves, and 5 effects.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StaggerGroupDemo,
    usageCode: `import {StaggerGroup} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={80}>
    <StaggerGroup
      layout="grid"
      columns={3}
      effect="scale-pop"
      order="grid-radial"
      distribution="easeOut"
      totalStaggerFrames={45}
      lagRatio={0.25}
      springPreset="snappy"
    >
      <div>Item A</div>
      <div>Item B</div>
      <div>Item C</div>
    </StaggerGroup>
  </VideoStageLayout>
);`,
    props: [
      {name: 'staggerFrames / totalStaggerFrames', type: 'number', defaultValue: '8 / undefined', description: 'Fixed per-item delay or bounded Manim LaggedStart total duration window.'},
      {name: 'lagRatio / distribution', type: "number / 'linear' | 'easeOut' | 'easeIn'", defaultValue: "0.25 / 'linear'", description: 'Controls overlap inside totalStaggerFrames and non-linear delay spacing.'},
      {name: 'effect', type: "'fade-slide' | 'scale-pop' | 'fade' | 'clip-ltr' | 'blur-fade'", defaultValue: "'fade-slide'", description: 'Entrance primitive applied to each child.'},
      {name: 'order', type: "'forward' | 'reverse' | 'center-out' | 'edges-in' | 'grid-radial' | 'seeded-random'", defaultValue: "'forward'", description: '1D, 2D Euclidean wave, or deterministic seeded-random cascade order.'},
      {name: 'gridOrigin', type: "[number, number] | 'center' | 'top-left'", defaultValue: "'center'", description: 'Wave epicenter cell when order="grid-radial".'},
    ],
  },
  {
    id: 'core-masked-rise',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MaskedRise',
    filePath: 'src/lib/core/motion/transitions/MaskedRise.tsx',
    summary: 'Editorial mask-window text/block reveal with Vietnamese diacritic-safe overflowPadding, micro tiltDeg, 4 directions, and dual-phase exit.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MaskedRiseDemo,
    usageCode: `import {MaskedRise} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={88}>
    <MaskedRise direction="up" tiltDeg={2.0} overflowPadding="0.18em" durationFrames={26} totalFrames={105} exit="auto">
      <h1 style={{fontSize: 64}}>Đạo hàm & Tích phân xác định</h1>
    </MaskedRise>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'up' | 'down' | 'left' | 'right'", defaultValue: "'up'", description: 'Direction the element enters from behind the overflow mask.'},
      {name: 'distancePct', type: 'number', defaultValue: '108', description: 'Starting translation percentage outside the mask clip.'},
      {name: 'tiltDeg', type: 'number', defaultValue: '0', description: 'Subtle editorial rotation angle that resolves smoothly to 0°.'},
      {name: 'overflowPadding', type: 'string | number', defaultValue: "'0.16em'", description: 'Compensated padding preventing clipping of Vietnamese diacritics and descenders.'},
      {name: 'easing / exit', type: "EasingPreset / 'auto' | 'none'", defaultValue: "'editorialOut' / 'none'", description: 'Entrance curve and optional automatic 0.7x exit.'},
    ],
  },
  {
    id: 'core-blur-focus-reveal',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'BlurFocusReveal',
    filePath: 'src/lib/core/motion/transitions/BlurFocusReveal.tsx',
    summary: 'Optical depth-of-field reveal interpolating blur, scale, vertical offset, and opacity with automatic degradation under quality="fast" or reducedMotion.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BlurFocusRevealDemo,
    usageCode: `import {BlurFocusReveal} from '@lib/core';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={26} totalFrames={105} exit="auto">
      <Latex latex="\\\\int_a^b f'(x)\\\\,dx = f(b) - f(a)" displayMode fontSize={54} />
    </BlurFocusReveal>
  </VideoStageLayout>
);`,
    props: [
      {name: 'fromBlurPx', type: 'number', defaultValue: '12', description: 'Initial Gaussian blur radius in pixels (disabled under quality="fast").'},
      {name: 'fromScale', type: 'number', defaultValue: '0.96', description: 'Initial optical scale (<1 grows into focus; >1 settles down into focus).'},
      {name: 'fromY', type: 'number', defaultValue: '8', description: 'Initial vertical offset in pixels.'},
      {name: 'quality', type: "'fast' | 'balanced' | 'high'", defaultValue: 'from context', description: 'Overrides RenderCapabilities quality tier.'},
    ],
  },
  {
    id: 'core-arc-motion',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'ArcMotion',
    filePath: 'src/lib/core/motion/transitions/ArcMotion.tsx',
    summary: 'Arc-length parameterized quadratic Bezier trajectory following Disney Arcs with tangent autoOrient and optional ghost guide path.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ArcMotionDemo,
    usageCode: `import {ArcMotion} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <ArcMotion from={{x: 150, y: 460}} to={{x: 1050, y: 180}} curvature={0.32} autoOrient showGhostPath>
        <div>→</div>
      </ArcMotion>
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'from / to', type: 'Point2D ({x, y})', defaultValue: 'required', description: 'Start and target pixel coordinates inside the positioned parent.'},
      {name: 'curvature / controlPoint', type: 'number / Point2D', defaultValue: '0.28 / undefined', description: 'Perpendicular sagitta curvature (-1..1) or explicit Bezier control point.'},
      {name: 'autoOrient / orientOffsetDeg', type: 'boolean / number', defaultValue: 'false / 0', description: 'Automatically rotates the child along the instantaneous arc tangent.'},
      {name: 'showGhostPath', type: 'boolean', defaultValue: 'false', description: 'Renders a dashed SVG trajectory path behind the moving element.'},
    ],
  },
  {
    id: 'core-flip-card-3d',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'FlipCard3D',
    filePath: 'src/lib/core/motion/transitions/FlipCard3D.tsx',
    summary: '3D perspective card supporting single-face unfold reveals and two-face 180-degree front/back flips with edge shading and reducedMotion cross-fade.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FlipCard3DDemo,
    usageCode: `import {FlipCard3D} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <FlipCard3D
      delayFrames={28}
      durationFrames={32}
      style={{width: 520, height: 320}}
      front={<div>Question: d/dx(x^3)</div>}
      back={<div>Answer: 3x^2</div>}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'front / back', type: 'ReactNode / ReactNode?', defaultValue: 'required / undefined', description: 'Front face and optional back face (enables 180° flip when back is passed).'},
      {name: 'axis / direction', type: "'y' | 'x' / 1 | -1", defaultValue: "'y' / 1", description: '3D rotation axis and sign.'},
      {name: 'fromAngleDeg / perspectivePx', type: 'number / number', defaultValue: '-78 / 1200', description: 'Starting fold angle in single-face unfold mode and CSS perspective depth.'},
      {name: 'dynamicShading', type: 'boolean', defaultValue: 'true', description: 'Subtle brightness dip near 90° edge-on rotation for depth.'},
    ],
  },
  {
    id: 'core-emphasis-impulse',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'EmphasisImpulse',
    filePath: 'src/lib/core/motion/EmphasisImpulse.tsx',
    summary: '7 seek-safe Manim-inspired in-place micro-impulses (pop, shake-x, nod-y, wiggle, jello-squash, heartbeat, float-ambient) with repeat support.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EmphasisImpulseDemo,
    usageCode: `import {EmphasisImpulse} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <EmphasisImpulse type="wiggle" atFrame={15} durationFrames={24} repeatEveryFrames={75} intensity={1.1}>
      <div style={{padding: 24}}>Check Boundary Condition!</div>
    </EmphasisImpulse>
  </VideoStageLayout>
);`,
    props: [
      {name: 'type', type: "'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'", defaultValue: "'pop'", description: 'Closed-form emphasis profile.'},
      {name: 'atFrame / atSec', type: 'number', defaultValue: '0', description: 'Trigger timestamp for the impulse.'},
      {name: 'durationFrames / repeatEveryFrames', type: 'number', defaultValue: '24 / 0', description: 'Impulse duration and optional periodic cycle interval.'},
      {name: 'intensity', type: 'number', defaultValue: '1', description: 'Normalized amplitude factor in [0, 2].'},
    ],
  },
  {
    id: 'core-svg-motion-group',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'SvgMotionGroup',
    filePath: 'src/lib/core/motion/svg/SvgMotionGroup.tsx',
    summary: 'Pure SVG <g> motion primitive computing matrix-ordered user-space origin transforms without CSS transform-origin browser discrepancies.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SvgMotionGroupDemo,
    usageCode: `import {SvgMotionGroup} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <SvgMotionGroup origin={[400, 225]} fromScale={0.5} fromRotateDeg={-35} springPreset="bouncy">
        <circle cx={400} cy={225} r={80} fill="none" stroke="#38bdf8" strokeWidth={4} />
      </SvgMotionGroup>
    </svg>
  </VideoStageLayout>
);`,
    props: [
      {name: 'origin', type: '[number, number]', defaultValue: '[0, 0]', description: 'User-space SVG anchor [ox, oy] for scale & rotation.'},
      {name: 'fromX / fromY / fromScale / fromRotateDeg', type: 'number', defaultValue: '0 / 0 / 1 / 0', description: 'Initial SVG coordinate offsets, scale, and angle.'},
      {name: 'squashStretch', type: 'number', defaultValue: '0', description: 'Area-preserving velocity deformation in [0, 0.25].'},
      {name: 'springPreset / outFrames / exit', type: "SpringPresetName / number / 'auto' | 'none'", defaultValue: "'none'", description: 'Perceptual springs and dual-phase SVG exit.'},
    ],
  },
  {
    id: 'core-stroke-draw',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'StrokeDraw',
    filePath: 'src/lib/core/motion/svg/StrokeDraw.tsx',
    summary: 'SSR-safe SVG2 pathLength=1 stroke reveal supporting forward, reverse, center-out drawing, DrawBorderThenFill fillFadeRatio, and round-cap dot suppression.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: StrokeDrawDemo,
    usageCode: `import {StrokeDraw} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <svg viewBox="0 0 800 450" style={{width: '100%', height: 'auto'}}>
      <StrokeDraw direction="center-out" durationFrames={36} fillFadeRatio={0.3} targetFillOpacity={0.25}>
        <polygon points="400,90 540,330 260,330" fill="#38bdf8" stroke="#38bdf8" strokeWidth={5} />
      </StrokeDraw>
    </svg>
  </VideoStageLayout>
);`,
    props: [
      {name: 'direction', type: "'forward' | 'reverse' | 'center-out'", defaultValue: "'forward'", description: 'Path stroke progression direction.'},
      {name: 'fillFadeRatio', type: 'number', defaultValue: '0', description: 'Tail fraction [0, 0.85] reserved for fading in fill after stroke finishes (Manim DrawBorderThenFill).'},
      {name: 'targetFillOpacity / targetStrokeOpacity', type: 'number', defaultValue: '1 / 1', description: 'Settled fill and stroke opacities.'},
      {name: 'children', type: 'ReactElement | ((props: StrokeDrawRenderProps) => ReactNode)', defaultValue: 'required', description: 'Direct SVG shape element or render-prop callback.'},
    ],
  },
  {
    id: 'core-kinetic-text',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'KineticText',
    filePath: 'src/lib/primitives/typography/KineticText.tsx',
    summary: 'Vietnamese grapheme-safe (NFC + Intl.Segmenter) kinetic typography with 5 presets (mask-up, blur-fade, spring-pop, wave-rise, typewriter), bounded totalReveal*, and WCAG aria-label.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: KineticTextDemo,
    usageCode: `import {KineticText} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={80}>
    <KineticText
      text="Đạo hàm & Tích phân xác định"
      splitBy="grapheme"
      preset="mask-up"
      totalRevealFrames={28}
      style={{fontSize: 56, fontWeight: 700}}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Input string automatically NFC-normalized to preserve Vietnamese diacritics.'},
      {name: 'splitBy', type: "'word' | 'grapheme' | 'line'", defaultValue: "'word'", description: 'Tokenization granularity using Intl.Segmenter.'},
      {name: 'preset', type: "'mask-up' | 'blur-fade' | 'spring-pop' | 'wave-rise' | 'typewriter'", defaultValue: "'mask-up'", description: 'Per-token reveal choreography preset.'},
      {name: 'totalRevealFrames / totalRevealSec', type: 'number', defaultValue: 'undefined', description: 'Bounded reveal window using Manim lagRatio to prevent timeline overflow.'},
      {name: 'order / overflowPadding', type: "'forward' | 'reverse' | 'center-out' / string", defaultValue: "'forward' / '0.16em'", description: 'Cascade order and diacritic-safe clip window padding.'},
    ],
  },
  {
    id: 'core-animated-number',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'AnimatedNumber',
    filePath: 'src/lib/primitives/typography/AnimatedNumber.tsx',
    summary: 'Tabular-nums numeric counter with NaN guards, mechanical vertical digit odometer drums, locale formatting, and direct KaTeX <Latex /> output via formatLatex.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AnimatedNumberDemo,
    usageCode: `import {AnimatedNumber} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <AnimatedNumber from={0} to={2847} mode="odometer" durationFrames={42} style={{fontSize: 72, fontWeight: 700}} />
    <AnimatedNumber from={0} to={2.667} formatLatex={(v) => \`S \\\\approx \${v.toFixed(3)}\`} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'from / to', type: 'number / number', defaultValue: '0 / required', description: 'Starting and target finite numbers.'},
      {name: 'mode', type: "'interpolate' | 'odometer'", defaultValue: "'interpolate'", description: 'Smooth numeric interpolation or rolling vertical digit drums (auto-degrades under reducedMotion).'},
      {name: 'decimals / locale', type: 'number / string', defaultValue: '0 / undefined', description: 'Decimal precision and Intl.NumberFormat locale.'},
      {name: 'formatValue / formatLatex', type: '(val: number) => string', defaultValue: 'undefined', description: 'Custom plain formatter or KaTeX math expression formatter.'},
    ],
  },
  {
    id: 'primitives-video-typography',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoTypography',
    filePath: 'src/lib/primitives/typography/VideoTypography.tsx',
    summary: 'Theme-aware 16:9 typography scale (VideoHeading, VideoKicker, VideoBody, VideoCaption) with optional entrance animation.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: VideoTypographyDemo,
    usageCode: `import {VideoHeading, VideoKicker, VideoBody, VideoCaption} from '@lib/primitives';`,
    props: [
      {name: 'animate', type: 'boolean', defaultValue: 'false', description: 'Enables subtle fade-up entrance.'},
      {name: 'color / align', type: 'string / textAlign', defaultValue: 'theme token / left', description: 'Overrides theme text token.'},
    ],
  },
  {
    id: 'primitives-rich-math-text',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'RichMathText',
    filePath: 'src/lib/primitives/typography/RichMathText.tsx',
    summary: 'Mixed scientific prose supporting $inline$, $$display$$ LaTeX, **bold**, and ==highlight== spans on a unified baseline.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RichMathTextDemo,
    usageCode: `import {RichMathText} from '@lib/primitives';`,
    props: [
      {name: 'content', type: 'string', defaultValue: 'required', description: 'Mixed prose string with LaTeX and highlight markers.'},
      {name: 'animation', type: "'none' | 'fade' | 'mask-up'", defaultValue: "'fade'", description: 'Entrance motion preset.'},
    ],
  },
  {
    id: 'primitives-scientific-number',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'ScientificNumber',
    filePath: 'src/lib/primitives/typography/ScientificNumber.tsx',
    summary: 'Animated scientific notation (a × 10^n), ± uncertainty measurements, value ranges, and upright SI units.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ScientificNumberDemo,
    usageCode: `import {ScientificNumber} from '@lib/primitives';`,
    props: [
      {name: 'mode', type: "'scientific' | 'uncertainty' | 'range' | 'standard'", defaultValue: "'scientific'", description: 'Formatting mode.'},
      {name: 'unit', type: 'string', defaultValue: 'undefined', description: 'Upright SI unit string.'},
    ],
  },
  {
    id: 'primitives-bullet-reveal-list',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'BulletRevealList',
    filePath: 'src/lib/primitives/typography/BulletRevealList.tsx',
    summary: 'Staggered key-points list with inline LaTeX support and active-item spotlighting.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BulletRevealListDemo,
    usageCode: `import {BulletRevealList} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'BulletListItem[]', defaultValue: 'required', description: 'List items with title, optional detail, and badge.'},
      {name: 'activeIndex', type: 'number', defaultValue: 'undefined', description: 'Focuses one row while dimming others.'},
    ],
  },
  {
    id: 'primitives-annotated-equation',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'AnnotatedEquation',
    filePath: 'src/lib/primitives/typography/AnnotatedEquation.tsx',
    summary: 'Central LaTeX formula with staggered top/bottom anatomical term callouts.',
    durationInFrames: 100,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AnnotatedEquationDemo,
    usageCode: `import {AnnotatedEquation} from '@lib/primitives';`,
    props: [
      {name: 'latex', type: 'string', defaultValue: 'required', description: 'Main formula LaTeX.'},
      {name: 'annotations', type: 'EquationTermAnnotation[]', defaultValue: 'required', description: 'Top/bottom term callout descriptors.'},
    ],
  },
  {
    id: 'primitives-karaoke-caption',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'KaraokeCaption',
    filePath: 'src/lib/primitives/typography/KaraokeCaption.tsx',
    summary: 'Word-by-word synchronized video caption bar with active highlight and contrast backdrop.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: KaraokeCaptionDemo,
    usageCode: `import {KaraokeCaption} from '@lib/primitives';`,
    props: [
      {name: 'text / words', type: 'string / KaraokeWordTiming[]', defaultValue: 'required', description: 'Caption text or explicit per-word frame timings.'},
    ],
  },
  {
    id: 'primitives-inline-emphasis-text',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'InlineEmphasisText',
    filePath: 'src/lib/primitives/typography/InlineEmphasisText.tsx',
    summary: 'Sentence primitive with animated marker, underline, glow, or pop emphasis on [[keyword]] spans.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: InlineEmphasisTextDemo,
    usageCode: `import {InlineEmphasisText} from '@lib/primitives';`,
    props: [
      {name: 'text', type: 'string', defaultValue: 'required', description: 'Text containing [[keyword]] spans.'},
      {name: 'variant', type: "'marker' | 'underline' | 'glow' | 'pop'", defaultValue: "'marker'", description: 'Emphasis animation style.'},
    ],
  },
  {
    id: 'primitives-rotating-text',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'RotatingText',
    filePath: 'src/lib/primitives/typography/RotatingText.tsx',
    summary: 'In-place rotating phrase headline cycling concepts within a fixed sentence.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: RotatingTextDemo,
    usageCode: `import {RotatingText} from '@lib/primitives';`,
    props: [
      {name: 'words', type: 'string[]', defaultValue: 'required', description: 'Phrases to cycle through.'},
      {name: 'transitionPreset', type: "'slide-up' | 'flip' | 'fade-scale'", defaultValue: "'slide-up'", description: 'Transition style.'},
    ],
  },
  {
    id: 'primitives-timecode-counter',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'TimecodeCounter',
    filePath: 'src/lib/primitives/typography/TimecodeCounter.tsx',
    summary: 'Tabular-numeral stopwatch, countdown timer, and step progress counter.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TimecodeCounterDemo,
    usageCode: `import {TimecodeCounter} from '@lib/primitives';`,
    props: [
      {name: 'mode', type: "'stopwatch' | 'countdown' | 'step'", defaultValue: "'stopwatch'", description: 'Counter mode.'},
    ],
  },
  {
    id: 'core-morph-container',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MorphContainer',
    filePath: 'src/lib/core/motion/orchestration/MorphContainer.tsx',
    summary: 'Deterministic Keynote Magic Move / FLIP geometric container interpolating position, size, radius, rotation, opacity, and RGB colors across keyframed states.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MorphContainerDemo,
    usageCode: `import {MorphContainer} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div style={{position: 'relative', width: 1200, height: 600}}>
      <MorphContainer
        transitionFrames={26}
        states={[
          {atFrame: 0, x: 60, y: 60, width: 280, height: 96, borderRadius: 16},
          {atFrame: 40, x: 260, y: 140, width: 680, height: 320, borderRadius: 28},
        ]}
      >
        {(curr) => <div style={{padding: 24}}>Width: {Math.round(curr.width)}px</div>}
      </MorphContainer>
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'states', type: 'MorphGeometryState[]', defaultValue: 'required', description: 'Array of keyframed geometry/color states {atFrame, x, y, width, height, borderRadius, backgroundColor, borderColor}.'},
      {name: 'transitionFrames / transitionSec', type: 'number', defaultValue: 'undefined', description: 'Optional transition duration inside each state segment, holding smoothly afterwards.'},
      {name: 'springPreset / bounce / easing', type: 'SpringPresetName / number / EasingPreset', defaultValue: "'editorialOut'", description: 'Perceptual spring or cubic-bezier curve between states.'},
      {name: 'children', type: 'ReactNode | ((curr: MorphContainerCurrentState) => ReactNode)', defaultValue: 'required', description: 'Static children or adaptive render-prop.'},
    ],
  },
  {
    id: 'core-motion-choreography',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'MotionChoreography',
    filePath: 'src/lib/core/motion/orchestration/MotionChoreography.tsx',
    summary: 'Declarative overlapping beat orchestrator powered by StaticFrameProvider sub-timelines—zero manual delay math, identical frame timing in Remotion & Static React, responsive 16:9 / 9:16.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: MotionChoreographyDemo,
    usageCode: `import {BlurFocusReveal, MotionBeat, MotionChoreography} from '@lib/core';
import {KineticText} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={72}>
    <MotionChoreography defaultOverlapRatio={0.3} gap={24}>
      <MotionBeat durationSec={0.8}>
        <KineticText text="Định lý Cơ bản của Giải tích" preset="mask-up" />
      </MotionBeat>
      <MotionBeat durationSec={0.9}>
        <BlurFocusReveal>
          <div>f(b) - f(a)</div>
        </BlurFocusReveal>
      </MotionBeat>
    </MotionChoreography>
  </VideoStageLayout>
);`,
    props: [
      {name: 'defaultOverlapRatio', type: 'number', defaultValue: '0', description: 'Default fraction [0, 0.95] of each MotionBeat overlapped by the following beat.'},
      {name: 'delayFrames / defaultGapFrames', type: 'number', defaultValue: '0 / 0', description: 'Initial offset and default gap between beats (also accepts *Sec variants).'},
      {name: 'layout / gap', type: "'column' | 'row' | 'stack' | 'contents' / number", defaultValue: "'column' / 20", description: 'Beat container layout arrangement.'},
      {name: 'beforeStart', type: "'hidden' | 'unmount' | 'visible'", defaultValue: "'hidden'", description: 'Visibility strategy before a beat reaches its computed startFrame.'},
    ],
  },
  {
    id: 'core-spotlight-mask',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'SpotlightMask',
    filePath: 'src/lib/primitives/effects/attention/SpotlightMask.tsx',
    summary: 'Keyframed SVG spotlight overlay supporting simultaneous multi-target groups, zero-blur radial gradients, editorial easing, and optional target labels.',
    durationInFrames: 135,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpotlightMaskDemo,
    usageCode: `import {SpotlightMask} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div>Slide Content</div>
    <SpotlightMask
      featherPx={14}
      blurMode="auto"
      transitionFrames={20}
      targets={[
        {atSec: 0, group: 'a', x: 480, y: 540, width: 420, height: 320, label: {text: 'Step A'}},
        {atSec: 1.5, group: 'compare', x: 480, y: 540, width: 420, height: 320},
        {atSec: 1.5, group: 'compare', x: 1440, y: 540, width: 420, height: 320},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'targets', type: 'SpotlightTarget[]', defaultValue: 'required', description: 'Targets {atFrame/atSec, group, x, y, width, height, shape, label}; targets sharing a group illuminate simultaneously.'},
      {name: 'blurMode', type: "'auto' | 'gradient' | 'filter'", defaultValue: "'auto'", description: "Selects zero-blur radial gradients for circles or quality-capped Gaussian blur."},
      {name: 'transitionEasing / rateFunction', type: 'EasingPreset / RateFunctionName', defaultValue: "'editorialOut'", description: 'Motion curve used when gliding and morphing between spotlight steps.'},
      {name: 'featherPx / showRing', type: 'number / boolean', defaultValue: '12 / true', description: 'Soft cutout edge radius and themed spotlight border ring.'},
    ],
  },
  {
    id: 'core-highlighter-sweep',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'HighlighterSweep',
    filePath: 'src/lib/primitives/effects/attention/HighlighterSweep.tsx',
    summary: 'Deterministic highlighter marker, hand-drawn underlines, algebraic cross cancellation, strikethrough, box, and wave strokes with dual-phase exit.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HighlighterSweepDemo,
    usageCode: `import {HighlighterSweep, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <HighlighterSweep variant="cross" delayFrames={12} durationFrames={22} exit="auto" totalFrames={90}>
      <Latex latex="2x" fontSize={48} />
    </HighlighterSweep>
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'marker' | 'underline' | 'double-underline' | 'circle' | 'bracket' | 'strikethrough' | 'cross' | 'box' | 'underline-wave'", defaultValue: "'underline'", description: 'Callout stroke, box, marker, or algebraic cancellation style.'},
      {name: 'organicRoughness', type: 'number', defaultValue: '0.35', description: 'Deterministic Bézier jitter simulating hand-drawn strokes.'},
      {name: 'easing / exit / totalFrames', type: 'EasingPreset / auto|none / number', defaultValue: "'editorialOut'", description: 'Custom draw curve and symmetric or accelerated exit retraction.'},
      {name: 'delayFrames / durationFrames', type: 'number', defaultValue: '0 / 20', description: 'Sweep start delay and draw duration (also accepts *Sec variants).'},
    ],
  },
  {
    id: 'core-pulse-wave',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'PulseWave',
    filePath: 'src/lib/primitives/effects/attention/PulseWave.tsx',
    summary: 'Concentric attention pulse rings supporting circle, rect/pill border ripple, and crosshair radar lock for DOM and SVG (<SvgPulseWave>).',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PulseWaveDemo,
    usageCode: `import {PulseWave} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <PulseWave shape="rect" boxWidth={220} boxHeight={80} maxRadius={56} mode="loop">
      <div>Target Card</div>
    </PulseWave>
  </VideoStageLayout>
);`,
    props: [
      {name: 'shape', type: "'circle' | 'rect' | 'pill' | 'crosshair'", defaultValue: "'circle'", description: 'Wave ring shape (rounded rectangle ripples or crosshair target lock).'},
      {name: 'rings / minRadius / maxRadius', type: 'number', defaultValue: '3 / 8 / 64', description: 'Ring count (1–5) and expansion radii in pixels.'},
      {name: 'mode / easing', type: "'loop' | 'impulse' / EasingPreset", defaultValue: "'loop' / 'easeOutCubic'", description: 'Continuous rhythmic beacon or single impulse wave.'},
      {name: 'boxWidth / boxHeight / borderRadius', type: 'number', defaultValue: 'minRadius*2 / 14', description: 'Base card dimensions when shape is rect or pill.'},
    ],
  },
  {
    id: 'core-leader-callout',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'LeaderCallout',
    filePath: 'src/lib/primitives/effects/attention/LeaderCallout.tsx',
    summary: 'Editorial scientific leader-line callouts (<LeaderCallout>, <SvgLeaderCallout>, <LeaderCalloutGroup>) with 45°/orthogonal elbow routing, optical halo, LaTeX support, and deterministic vertical de-overlap.',
    durationInFrames: 110,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: LeaderCalloutDemo,
    usageCode: `import {LeaderCalloutGroup} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <LeaderCalloutGroup
      minGapPx={72}
      items={[
        {id: 'a', anchorX: 640, anchorY: 320, title: 'Cực đại', latex: "f'(x_0) = 0", routing: 'elbow-45'},
        {id: 'b', anchorX: 820, anchorY: 350, title: 'Điểm uốn', latex: "f''(x_1) = 0", routing: 'orthogonal'},
      ]}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'anchorX / anchorY / placement', type: 'number / CalloutPlacement', defaultValue: "required / 'auto'", description: 'Target anchor coordinate and automatic quadrant placement.'},
      {name: 'routing / marker / halo', type: "'elbow-45' | 'orthogonal' | 'straight' / CalloutAnchorMarker / boolean", defaultValue: "'elbow-45' / 'dot' / true", description: 'Leader line routing geometry, anchor endpoint style, and background stroke halo.'},
      {name: 'latex / title / subtitle / badgeVariant', type: "string / 'glass' | 'solid' | 'minimal'", defaultValue: "'glass'", description: 'LaTeX formula or text badge rendered synchronously after line draw.'},
      {name: 'LeaderCalloutGroup (minGapPx)', type: 'number', defaultValue: '64', description: 'Deterministic 1D vertical label spacing relaxation preventing overlapping badges.'},
    ],
  },
  {
    id: 'core-equation-sweep',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'EquationSweep',
    filePath: 'src/lib/primitives/typography/EquationSweep.tsx',
    summary: 'Directional laser-beam reveal and focus-sweeping highlighter for KaTeX equations preserving trust: false.',
    durationInFrames: 105,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: EquationSweepDemo,
    usageCode: `import {EquationSweep} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <EquationSweep
      latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"
      displayMode
      fontSize={52}
      mode="reveal"
      durationSec={1.2}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'latex / displayMode / fontSize', type: 'string / boolean / number', defaultValue: 'optional / false', description: 'LaTeX expression rendered cleanly via <Latex> (or custom children).'},
      {name: 'mode / direction', type: "'reveal' | 'sweep-highlight' | 'dual-wave' / 'ltr' | 'rtl'", defaultValue: "'reveal' / 'ltr'", description: 'Clipped beam reveal or dim-to-lit term spotlighting sweep.'},
      {name: 'beamWidthPx / beamColor / dimBaseOpacity', type: 'number / string / number', defaultValue: '44 / accent / 0.28', description: 'Scan beam width, tint, and unread opacity for sweep-highlight.'},
      {name: 'delayFrames / durationFrames / exit', type: 'MotionTimingProps', defaultValue: '0 / 28 / auto|none', description: 'Timing in frames or *Sec variants with dual-phase exit.'},
    ],
  },
  {
    id: 'core-aurora-mesh-backdrop',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'AuroraMeshBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/AuroraMeshBackdrop.tsx',
    summary: 'GPU translate3d-only Lissajous radial-gradient aurora backdrop with orbs, tilted ribbons, studio spotlight-wash variants, and central quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AuroraMeshBackdropDemo,
    usageCode: `import {AuroraMeshBackdrop, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <AuroraMeshBackdrop
      variant="ribbons"
      angleDeg={-22}
      quietCenter={0.6}
      periodFrames={240}
      intensity={0.9}
    />
    <div style={{position: 'relative', zIndex: 1}}>
      <Latex latex="e^{i\\pi} + 1 = 0" fontSize={56} />
    </div>
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'orbs' | 'ribbons' | 'spotlight-wash'", defaultValue: "'orbs'", description: 'Visual topology (isotropic orbs, tilted ribbon bands, or overhead spotlight wash).'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates central focal area (0..0.9) so foreground titles remain crisp.'},
      {name: 'angleDeg', type: 'number', defaultValue: '-24', description: 'Tilt angle in degrees for ribbons variant.'},
      {name: 'palette', type: 'string[]', defaultValue: 'theme.effects.auroraPalette', description: 'Array of orb/ribbon colors (hex or rgb).'},
      {name: 'periodFrames / periodSec', type: 'number', defaultValue: '240', description: 'Full ambient Lissajous cycle length.'},
      {name: 'baseOpacity', type: 'number', defaultValue: 'luminance-calibrated', description: 'Peak gradient opacity scaled by intensity.'},
    ],
  },
  {
    id: 'core-dot-grid-backdrop',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'DotGridBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/DotGridBackdrop.tsx',
    summary: 'Technical SVG marker grid supporting GPU <mask> wave engine (ripple/radar/wave-mask in <=12 nodes), 5 marker shapes, edgeFadePct, and quietCenter.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DotGridBackdropDemo,
    usageCode: `import {DotGridBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <DotGridBackdrop
      variant="ripple"
      shape="hex"
      spacing={48}
      edgeFadePct={18}
      quietCenter={0.55}
      periodFrames={90}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'pattern' | 'ripple' | 'radar' | 'wave-mask'", defaultValue: "'pattern'", description: 'Static SVG pattern or animated wave modulation.'},
      {name: 'shape', type: "'dot' | 'cross' | 'plus' | 'diamond' | 'hex'", defaultValue: "'dot'", description: 'Grid marker geometry.'},
      {name: 'renderMode', type: "'auto' | 'mask' | 'nodes'", defaultValue: "'auto'", description: "'mask' uses GPU <pattern>+<mask> (<=12 SVG nodes); 'nodes' scales per-dot radii."},
      {name: 'edgeFadePct', type: 'number', defaultValue: '0', description: 'Soft border fade percentage (0..50) avoiding hard stage edges.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0', description: 'Attenuates grid density inside central title basin (0..0.85).'},
      {name: 'spacing', type: 'number', defaultValue: '64', description: 'Grid cell spacing in composition pixels.'},
    ],
  },
  {
    id: 'core-particle-field',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'ParticleField',
    filePath: 'src/lib/primitives/effects/backdrops/ParticleField.tsx',
    summary: 'Seek-safe closed-form particle generator with 5 presets (including flow curl streams), 5 shapes, depthStrata, edgeFadePx, avoidCenterPct, and exact seamlessLoop.',
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ParticleFieldDemo,
    usageCode: `import {ParticleField} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ParticleField
      preset="flow"
      shape="streak"
      count={48}
      depthStrata={3}
      edgeFadePx={72}
      avoidCenterPct={0.6}
      seamlessLoop
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'preset', type: "'dust' | 'sparks' | 'confetti' | 'electrons' | 'flow'", defaultValue: "'dust'", description: 'Closed-form trajectory model.'},
      {name: 'shape', type: "'circle' | 'rect' | 'streak' | 'star' | 'hexagon'", defaultValue: "'circle' (or 'rect' for confetti)", description: 'Particle vector geometry.'},
      {name: 'depthStrata', type: '1 | 2 | 3', defaultValue: '2', description: 'Depth parallax planes scaling particle speed, size, and opacity.'},
      {name: 'edgeFadePx', type: 'number', defaultValue: '64', description: 'Border fade margin in px eliminating wrap-around pop-in seams.'},
      {name: 'avoidCenterPct', type: 'number', defaultValue: '0', description: 'Attenuates opacity in central focal zone (0..0.9).'},
      {name: 'seamlessLoop', type: 'boolean', defaultValue: 'false', description: 'Locks velocities to integer cycle harmonics across durationInFrames.'},
    ],
  },
  {
    id: 'core-film-grain-overlay',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'FilmGrainOverlay',
    filePath: 'src/lib/primitives/effects/atmosphere/FilmGrainOverlay.tsx',
    summary: 'Micro-texture SVG feTurbulence overlay with tiled 256x256 <pattern> cache for fast Chromium rasterization and silver-halide / paper-fibers variants.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FilmGrainOverlayDemo,
    usageCode: `import {AuroraMeshBackdrop, FilmGrainOverlay} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <AuroraMeshBackdrop variant="spotlight-wash" quietCenter={0.45} />
    <FilmGrainOverlay variant="paper-fibers" tiled tileSizePx={256} opacity={0.08} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'silver-halide' | 'paper-fibers'", defaultValue: "'silver-halide'", description: 'Cinema film grain or woven paper fiber aesthetic (multiply blend on light themes).'},
      {name: 'tiled', type: 'boolean', defaultValue: "true outside 'high'", description: 'Caches turbulence inside a small tiled SVG <pattern> for ~30x faster raster.'},
      {name: 'tileSizePx', type: 'number', defaultValue: '256', description: 'Square pattern tile size in px when tiled=true (64..512).'},
      {name: 'blendMode', type: "CSSProperties['mixBlendMode']", defaultValue: 'auto by variant/theme', description: 'Optional CSS mix-blend-mode override.'},
      {name: 'opacity', type: 'number', defaultValue: 'theme.effects.grainOpacity', description: 'Grain layer opacity.'},
      {name: 'animated', type: 'boolean', defaultValue: 'false', description: 'Steps turbulence seed every holdFrames when enabled.'},
    ],
  },
  {
    id: 'core-blueprint-grid-backdrop',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'BlueprintGridBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/BlueprintGridBackdrop.tsx',
    summary: 'StageContext-responsive technical drafting blueprint backdrop supporting graph-paper (nested patterns < 15 SVG nodes), polar radar sweep, and horizon-3d perspective floor.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BlueprintGridBackdropDemo,
    usageCode: `import {BlueprintGridBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <BlueprintGridBackdrop
      variant="graph-paper"
      majorStepPx={120}
      subdivisions={5}
      showCrosshairs
      radialFade={0.65}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'graph-paper' | 'polar' | 'horizon-3d'", defaultValue: "'graph-paper'", description: 'Technical grid, circular polar radar, or vanishing-point 3D floor grid.'},
      {name: 'majorStepPx', type: 'number', defaultValue: '120', description: 'Major grid spacing scaled automatically across 16:9, 9:16, and 4K stages.'},
      {name: 'subdivisions', type: 'number', defaultValue: '5', description: 'Minor subdivisions per major cell in graph-paper mode.'},
      {name: 'radialDivisions', type: 'number', defaultValue: '12', description: 'Angular spokes in polar mode or converging lines in horizon-3d.'},
      {name: 'radialFade', type: 'number', defaultValue: '0.65', description: 'Radial mask edge attenuation (0..1).'},
      {name: 'animated', type: 'boolean', defaultValue: 'true', description: 'Slow pan / radar sweep / floor travel (frozen under reducedMotion).'},
    ],
  },
  {
    id: 'core-contour-wave-backdrop',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'ContourWaveBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/ContourWaveBackdrop.tsx',
    summary: 'Periodic 2*pi-seamless vector contour waves supporting Marching Squares topographic isolines with stitched paths and layered harmonic silk ribbons with quietCenter protection.',
    durationInFrames: 180,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ContourWaveBackdropDemo,
    usageCode: `import {ContourWaveBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ContourWaveBackdrop
      variant="topographic"
      levels={7}
      quietCenter={0.5}
      periodFrames={180}
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'topographic' | 'silks'", defaultValue: "'topographic'", description: 'Marching Squares topographic isolines or layered harmonic silk ribbons.'},
      {name: 'levels', type: 'number', defaultValue: '7', description: 'Contour level or silk ribbon count (capped by quality tier).'},
      {name: 'frequency', type: 'number', defaultValue: '1', description: 'Spatial frequency multiplier.'},
      {name: 'amplitude', type: 'number', defaultValue: '52 (silks) / 1 (topo)', description: 'Wave amplitude or harmonic field steepness.'},
      {name: 'filledBands', type: 'boolean', defaultValue: 'true', description: 'Adds soft gradient skirts beneath silk curves.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Attenuates central focal area (0..0.9) to preserve text contrast.'},
    ],
  },
  {
    id: 'core-constellation-backdrop',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'ConstellationBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/ConstellationBackdrop.tsx',
    summary: 'Periodic 2*pi knowledge-network graph and divergence-free RK2 curl flow-streams with area-scaled density, quality caps, quietCenter, and traveling pulse highlights.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ConstellationBackdropDemo,
    usageCode: `import {ConstellationBackdrop} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ConstellationBackdrop
      variant="network"
      count={26}
      connectRadiusPx={210}
      quietCenter={0.45}
      showPulse
    />
  </VideoStageLayout>
);`,
    props: [
      {name: 'variant', type: "'network' | 'flow-streams'", defaultValue: "'network'", description: 'Proximity node-link constellation or divergence-free RK2 curl streamlines.'},
      {name: 'count', type: 'number', defaultValue: '24 / 20', description: 'Node or streamline count (capped by quality tier).'},
      {name: 'connectRadiusPx', type: 'number', defaultValue: '210', description: 'Connection distance threshold in px at 1080p reference.'},
      {name: 'quietCenter', type: 'number', defaultValue: '0.45', description: 'Central attenuation strength (0..0.85) protecting title readability.'},
      {name: 'showPulse', type: 'boolean', defaultValue: 'true', description: 'Deterministic hub pulse rings and traveling dash highlights along streamlines.'},
    ],
  },
  {
    id: 'core-backdrop-stage',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'CompositeBackdrop',
    filePath: 'src/lib/primitives/effects/backdrops/CompositeBackdrop.tsx',
    summary: 'Single-tag STEM backdrop orchestrator providing 7 curated multi-layer presets with automatic quietCenter scrim, vignette, film grain, and 4-theme contrast balance.',
    durationInFrames: 210,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: BackdropStageDemo,
    usageCode: `import {CompositeBackdrop, Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <CompositeBackdrop preset="topographic-zen" quietCenter="strong">
      <div style={{display: 'grid', placeItems: 'center', height: '100%'}}>
        <Latex latex="\\nabla^2 \\phi = 0" fontSize={64} />
      </div>
    </CompositeBackdrop>
  </VideoStageLayout>
);`,
    props: [
      {name: 'preset', type: "'studio-aurora' | 'engineering-blueprint' | 'academic-notebook' | 'quantum-mesh' | 'topographic-zen' | 'cyber-constellation' | 'horizon-stage'", defaultValue: "'studio-aurora'", description: 'Curated multi-layer STEM backdrop recipe.'},
      {name: 'quietCenter', type: "'none' | 'subtle' | 'strong'", defaultValue: "'subtle'", description: 'Central figure-ground protection scrim & attenuation level.'},
      {name: 'withVignette', type: 'boolean', defaultValue: 'true', description: 'Overlays AtmosphericVignette edge framing.'},
      {name: 'withGrain', type: 'boolean', defaultValue: 'true', description: 'Adds theme-appropriate silver-halide or paper-fibers micro-texture.'},
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Focal clear coordinates [x%, y%] for SplitFrame layouts.'},
      {name: 'accentColor', type: 'string', defaultValue: 'theme.colors.accent', description: 'Optional accent tint override across composed layers.'},
    ],
  },
  {
    id: 'core-glass-surface',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'GlassSurface',
    filePath: 'src/lib/primitives/surfaces/GlassSurface.tsx',
    summary: 'Composable Apple Liquid Glass material container with 5 elevation shadow levels, 45deg specular rim bevel, contrast-safe fast fallback, and optional frost noise + shimmer.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: GlassSurfaceDemo,
    usageCode: `import {GlassSurface} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <GlassSurface elevation="lg" rimLight sheen padding={32} borderRadius={20}>
      <div>Liquid Glass Card</div>
    </GlassSurface>
  </VideoStageLayout>
);`,
    props: [
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'md'", description: 'Maps directly to theme.effects.elevationShadows.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Renders 45deg top-left highlight and bottom-right shadow bevel.'},
      {name: 'sheen', type: 'boolean', defaultValue: 'false', description: 'Overlays a synchronized ShimmerSheen specular pass.'},
      {name: 'frostNoiseOpacity', type: 'number', defaultValue: '0', description: 'Micro frost texture rendered strictly at quality="high".'},
    ],
  },
  {
    id: 'core-shimmer-sheen',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'ShimmerSheen',
    filePath: 'src/lib/primitives/surfaces/ShimmerSheen.tsx',
    summary: 'Tier-1 GPU diagonal specular highlight sweep with periodic loop/pauseRatio or single-shot impulse mode and automatic reducedMotion suppression.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: ShimmerSheenDemo,
    usageCode: `import {GlassSurface, ShimmerSheen} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <ShimmerSheen mode="loop" periodSec={2.5} pauseRatio={0.4} borderRadius={20}>
      <GlassSurface elevation="lg" padding={36}>Keynote Highlight</GlassSurface>
    </ShimmerSheen>
  </VideoStageLayout>
);`,
    props: [
      {name: 'mode', type: "'loop' | 'impulse'", defaultValue: "'loop'", description: 'Repeats periodically or plays a single sweep impulse.'},
      {name: 'angleDeg', type: 'number', defaultValue: '115', description: 'Diagonal gradient angle in degrees.'},
      {name: 'periodSec', type: 'number', defaultValue: '3', description: 'Cycle duration in seconds when mode="loop".'},
      {name: 'pauseRatio', type: 'number', defaultValue: '0.45', description: 'Fraction of cycle kept resting between sweeps.'},
    ],
  },
  {
    id: 'core-tilt-card-3d',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'TiltCard3D',
    filePath: 'src/lib/primitives/surfaces/TiltCard3D.tsx',
    summary: '2.5D perspective container v2 built on GlassSurface with Fresnel-modulated specular sheen, theme elevationShadows, and optional ShimmerSheen.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TiltCard3DDemo,
    usageCode: `import {TiltCard3D} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <TiltCard3D mode="float" elevation="floating" rimLight shimmer padding={36}>
      <div>2.5D Fresnel Liquid Glass Card</div>
    </TiltCard3D>
  </VideoStageLayout>
);`,
    props: [
      {name: 'mode', type: "'float' | 'entrance'", defaultValue: "'float'", description: 'Continuous gentle breathing tilt or spring entrance settle.'},
      {name: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg' | 'floating'", defaultValue: "'lg'", description: 'Theme elevation shadow level.'},
      {name: 'rimLight', type: 'boolean', defaultValue: 'true', description: 'Applies Fresnel-modulated 45deg Liquid Glass rim bevel.'},
      {name: 'shimmer', type: 'boolean', defaultValue: 'false', description: 'Adds an animated ShimmerSheen sweep across the face.'},
    ],
  },
  {
    id: 'core-depth-parallax-stack',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'DepthParallaxStack',
    filePath: 'src/lib/primitives/effects/camera/DepthParallaxStack.tsx',
    summary: 'Multi-plane 2.5D Z-depth parallax stack preserving rest scale (preserveSize), optical DoF blur capped by quality tier, and seamless CameraContext coupling.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: DepthParallaxStackDemo,
    usageCode: `import {DepthParallaxStack, ParallaxLayer} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <DepthParallaxStack driftPx={{x: 40, y: 20}} focusZ={0} dofBlurMaxPx={3}>
      <ParallaxLayer z={-400} atmosphericFade={0.25}><div>Background</div></ParallaxLayer>
      <ParallaxLayer z={0}><div>Focal Subject</div></ParallaxLayer>
      <ParallaxLayer z={180}><div>Foreground Badge</div></ParallaxLayer>
    </DepthParallaxStack>
  </VideoStageLayout>
);`,
    props: [
      {name: 'perspectivePx', type: 'number', defaultValue: '1200', description: 'Focal distance used to scale f/(f-z) parallax gain.'},
      {name: 'driftPx', type: '{x: number; y: number}', defaultValue: 'undefined', description: 'Deterministic ambient camera drift amplitude.'},
      {name: 'focusZ', type: 'number', defaultValue: '0', description: 'Sharp focal Z-plane for optional DoF blur.'},
      {name: 'dofBlurMaxPx', type: 'number', defaultValue: '0', description: 'Max DoF blur (capped at 3px in balanced, 0 in fast).'},
    ],
  },
  {
    id: 'core-atmospheric-vignette',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'AtmosphericVignette',
    filePath: 'src/lib/primitives/effects/atmosphere/AtmosphericVignette.tsx',
    summary: 'Tier-1 GPU radial-gradient framing overlay with asymmetrical focusCenter, optional studio corner glow, and theme-tuned edge tint for Dark, Light, and Academic Paper.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: AtmosphericVignetteDemo,
    usageCode: `import {AtmosphericVignette} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <div>Main Slide Content</div>
    <AtmosphericVignette focusCenter={[35, 50]} innerRadiusPct={40} outerRadiusPct={95} />
  </VideoStageLayout>
);`,
    props: [
      {name: 'focusCenter', type: '[number, number]', defaultValue: '[50, 50]', description: 'Clear visual focus [x%, y%] allowing asymmetrical framing.'},
      {name: 'innerRadiusPct', type: 'number', defaultValue: '42', description: 'Clear interior radius percentage before falloff begins.'},
      {name: 'outerRadiusPct', type: 'number', defaultValue: '98', description: 'Outer radius percentage reaching full vignetteColor.'},
      {name: 'cornerGlowColor', type: 'string', defaultValue: 'undefined', description: 'Optional subtle ambient corner studio glow tint.'},
    ],
  },
  {
    id: 'core-camera-rig',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'CameraRig',
    filePath: 'src/lib/primitives/effects/camera/CameraRig.tsx',
    summary: 'Deterministic 2D/2.5D virtual camera orchestrating smooth keyframe pan/zoom/rotation, damped directional shakes, automatic DepthParallaxStack coupling, and vestibular-safe reducedMotion cuts.',
    durationInFrames: 165,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: CameraRigDemo,
    usageCode: `import {CameraRig} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout padding={0}>
    <CameraRig
      unit="percent"
      keyframes={[
        {atSec: 0, x: 50, y: 50, zoom: 1},
        {atSec: 1.5, x: 75, y: 30, zoom: 2},
      ]}
      shakes={[{atSec: 1.5, durationSec: 0.35, amplitudePx: 8, direction: [1, 0]}]}
    >
      <div>STEM Diagram Content</div>
    </CameraRig>
  </VideoStageLayout>
);`,
    props: [
      {name: 'keyframes', type: 'CameraKeyframe[]', defaultValue: 'required', description: 'Sorted timeline keyframes with atSec/atFrame, x/y, zoom, rotationDeg, tilt.'},
      {name: 'unit', type: "'px' | 'percent'", defaultValue: "'percent'", description: 'Coordinate unit for focus points x and y.'},
      {name: 'shakes', type: 'CameraShakeEvent[]', defaultValue: 'undefined', description: 'Deterministic damped impact vibrations (disabled under reducedMotion).'},
      {name: 'defaultEasing', type: 'NonSpringEasingPreset', defaultValue: "'editorialOut'", description: 'Default interpolation curve between camera keyframes.'},
    ],
  },
  {
    id: 'core-prism-split-reveal',
    libraryId: 'core',
    libraryLabel: 'Core Primitives',
    packageName: '@lib/core',
    name: 'PrismSplitReveal',
    filePath: 'src/lib/core/motion/transitions/PrismSplitReveal.tsx',
    summary: 'Tier-1 GPU chromatic dispersion entrance converging two theme-calibrated prism color channels into crisp zero-overhead content upon settle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: PrismSplitRevealDemo,
    usageCode: `import {PrismSplitReveal} from '@lib/core';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <PrismSplitReveal spreadPx={24} durationFrames={26}>
      <h1>Chromatic Optical Reveal</h1>
    </PrismSplitReveal>
  </VideoStageLayout>
);`,
    props: [
      {name: 'spreadPx', type: 'number', defaultValue: '22', description: 'Maximum horizontal chromatic split distance at t=0.'},
      {name: 'prismColors', type: '[string, string]', defaultValue: 'theme.effects.prismColors', description: 'Two dispersion channel tints.'},
      {name: 'springPreset / easing', type: "SpringPresetName / EasingPreset", defaultValue: "'snappy' / 'spring'", description: 'Perceptual spring preset or custom easing driving convergence.'},
      {name: 'ghostOpacity', type: 'number', defaultValue: '0.72', description: 'Peak ghost channel opacity mid-transition.'},
    ],
  },
  {
    id: 'core-motion-blur-trail',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/core',
    name: 'MotionBlurTrail',
    filePath: 'src/lib/primitives/effects/temporal/MotionBlurTrail.tsx',
    summary: 'Temporal strobe echo trail v2 with stepSec timing, activeStart/activeEnd ghost gating, and neutral/chromatic/accent tint modes.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MotionBlurTrailDemo,
    usageCode: `import {SpringSlide} from '@lib/core';
import {MotionBlurTrail} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const Example = () => (
  <VideoStageLayout>
    <MotionBlurTrail ghostCount={4} stepFrames={2} tintMode="chromatic" activeEndFrame={30}>
      <SpringSlide fromX={-240} fromY={0}>
        <div>Strobe Motion Trail</div>
      </SpringSlide>
    </MotionBlurTrail>
  </VideoStageLayout>
);`,
    props: [
      {name: 'ghostCount', type: 'number', defaultValue: '4', description: 'Number of trailing historical frames (capped by quality tier).'},
      {name: 'stepFrames / stepSec', type: 'number', defaultValue: '2', description: 'Interval between trailing historical ghosts in frames or seconds.'},
      {name: 'activeStartFrame / activeEndFrame', type: 'number', defaultValue: 'undefined', description: 'Emits 0 ghost clones outside the active motion window.'},
      {name: 'tintMode', type: "'neutral' | 'chromatic' | 'accent'", defaultValue: "'neutral'", description: 'Echo tinting mode across theme prismColors or accent.'},
    ],
  },
  {
    id: 'general-title-card',
    libraryId: 'primitives' as const,
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/general',
    name: 'TitleCard',
    filePath: 'src/lib/primitives/overlays/TitleCard.tsx',
    summary: 'Studio title & chapter card v2 with 5 variants, ReactNode/LaTeX support, aspect-aware computeLayoutScale (sharp >= 60px on 9:16), optical centering, accent rule, and optional CompositeBackdrop.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: TitleCardDemo,
    usageCode: `import {Sequence} from 'remotion';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {
  TitleCard,
} from '@lib/primitives';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <TitleCard
        variant="glass-card"
        motionPreset="masked-rise"
        backdropPreset="studio-aurora"
        eyebrow="CHƯƠNG 01 · GIẢI TÍCH"
        title={<span>Tích phân <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={72} /></span>}
        subtitle="Trực quan hóa diện tích hình thang cong"
        showAccentRule
        fadeInFrames={18}
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </VideoStageLayout>
);`,
  props: [
      {name: 'title',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Main display title (plain string, JSX, or <Latex />).'},
  {name: 'subtitle',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Optional secondary subtitle line.'},
  {name: 'eyebrow',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Uppercase tracked kicker displayed above title.'},
  {name: 'chapterNumber',
  type: 'string | number',
  defaultValue: 'undefined',
  description: 'Section/chapter index shown in chapter & split-hero variants.'},
  {name: 'meta',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Metadata footer line (author, unit, duration).'},
  {name: 'variant',
  type: "'centered' | 'editorial' | 'chapter' | 'split-hero' | 'glass-card'",
  defaultValue: "'centered'",
  description: 'Visual framing archetype.'},
  {name: 'motionPreset',
  type: "'spring-slide' | 'masked-rise' | 'kinetic'",
  defaultValue: "'spring-slide'",
  description: 'Entrance choreography preset for title/subtitle.'},
  {name: 'showAccentRule',
  type: 'boolean',
  defaultValue: 'auto',
  description: 'Draws animated horizontal accent rule below title.'},
  {name: 'backdropPreset',
  type: 'BackdropStagePreset',
  defaultValue: 'undefined',
  description: 'Optional CompositeBackdrop rendered behind the title card.'},
  {name: 'align',
  type: "'center' | 'left'",
  defaultValue: 'auto by variant',
  description: 'Horizontal text alignment override.'},
  {name: 'fadeInFrames',
  type: 'number',
  defaultValue: '20',
  description: 'Fade-in duration in frames.'},
  {name: 'outFrames',
  type: 'number',
  defaultValue: 'fadeOutEndFrames (0)',
  description: 'Exit fade duration before totalFrames.'},
  {name: 'totalFrames',
  type: 'number',
  defaultValue: 'useSafeVideoConfig()',
  description: 'Sequence frame count for fade-out.'},
  ],
  },
  {
    id: 'general-split-frame',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'SplitFrame',
  filePath: 'src/lib/layouts/split/SplitFrame.tsx',
  summary: 'Adaptive two-pane frame v2 with header/footer slots, hairline/gradient dividers, pane surfaces (none/subtle/card/glass), portraitRatio, swapOnPortrait, and intrinsic vertical stacking.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: SplitFrameDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoStepBadge,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical">
    <SplitFrame
      ratio={[1.2,
  1]}
      divider="gradient"
      paneSurface="glass"
      verticalAlign="stretch"
      animatePanes
      respectSafeArea
      header={<VideoStepBadge step={1} label="Trực quan & Công thức" />}
      left={<VisualContent />}
      right={<FormulaContent />}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'left',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Primary visual or graph pane.'},
  {name: 'right',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Explanation or formula pane.'},
  {name: 'header / footer',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Shared header and footer strips spanning both panes.'},
  {name: 'ratio',
  type: '[number, number]',
  defaultValue: '[1.3, 1]',
  description: 'Horizontal flex ratio between left and right panes.'},
  {name: 'portraitRatio',
  type: '[number, number]',
  defaultValue: 'undefined (intrinsic)',
  description: 'Optional height ratio when stacked on 9:16 portrait.'},
  {name: 'swapOnPortrait',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Swaps pane order vertically on portrait stages.'},
  {name: 'divider',
  type: "'none' | 'hairline' | 'gradient'",
  defaultValue: "'none'",
  description: 'Divider rendered between the two panes.'},
  {name: 'paneSurface',
  type: "'none' | 'subtle' | 'card' | 'glass'",
  defaultValue: "'none'",
  description: 'Container surface wrapping each pane.'},
  {name: 'verticalAlign',
  type: "'center' | 'start' | 'stretch'",
  defaultValue: "'center'",
  description: 'Cross-axis alignment across row panes.'},
  {name: 'animatePanes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Staggers MaskedRise + Fade across panes.'},
  {name: 'direction',
  type: "'row' | 'column'",
  defaultValue: 'auto (stage.orientation)',
  description: 'Optional explicit stack direction override.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets around outer padding.'},
  {name: 'gap / padding',
  type: 'number',
  defaultValue: '64 / 80 (36 / 42 portrait)',
  description: 'Pane spacing and outer padding in pixels.'},
  ],
  },
  {
    id: 'general-slide-frame',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoFrame',
  filePath: 'src/lib/layouts/shell/VideoFrame.tsx',
  summary: 'Master presentation slide container integrating CompositeBackdrop, structured header (step badge, kicker, title, slide counter), flexible body, and bottom progress bar.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: SlideFrameDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoSafeAreaBox,
  VideoStageLayout,
} from '@lib/video';
import {
  VideoFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action">
    <VideoFrame
      kicker="PHẦN 2 · GIẢI TÍCH"
      title="Định lý Cơ bản của Giải tích"
      step={2}
      slideNumber={2}
      totalSlides={6}
      showProgressBar
      backdropPreset="topographic-zen"
      footerLeft="Toán 12 · Tích phân"
    >
      <Latex latex="\\int_a^b f(x)\\,
  dx = F(b) - F(a)" fontSize={48} />
    </VideoFrame>
  </VideoStageLayout>
);`,
  props: [
      {name: 'kicker / title / subtitle',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Header eyebrow, main heading, and secondary description.'},
  {name: 'step',
  type: 'string | number',
  defaultValue: 'undefined',
  description: 'Optional step number badge anchored left of the header.'},
  {name: 'slideNumber / totalSlides',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Displays formatted counter pill and computes bottom progress bar.'},
  {name: 'showProgressBar',
  type: 'boolean',
  defaultValue: 'auto (when slideNumber & totalSlides set)',
  description: 'Shows bottom completion progress bar.'},
  {name: 'backdropPreset',
  type: 'BackdropStagePreset',
  defaultValue: 'undefined',
  description: 'Optional CompositeBackdrop preset rendered beneath the slide.'},
  {name: 'contentAlign',
  type: "'center' | 'start' | 'stretch'",
  defaultValue: "'stretch'",
  description: 'Alignment of the flex body zone.'},
  {name: 'footerLeft / footerRight',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Footer metadata slots above the progress bar.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Wraps layout inside VideoSafeAreaBox honoring StageContext safeInsets.'},
  ],
  },
  {
    id: 'general-bento-grid-frame',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'BentoGridFrame',
  filePath: 'src/lib/layouts/grid/BentoGridFrame.tsx',
  summary: 'Asymmetric modular Bento grid supporting colSpan/rowSpan, card/glass/muted/outline surfaces, automatic 3→2→1 portrait reflow, and bounded staggered ScalePop reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: BentoGridFrameDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  BentoGridFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action" padding={48}>
    <BentoGridFrame
      columns={3}
      defaultSurface="glass"
      items={[
        {
          id: 'main',
  colSpan: 2,
  eyebrow: 'ĐỊNH LÝ',
  title: 'Tổng Riemann',
  content: <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={40} />,
  },
  {
          id: 'rule',
  eyebrow: 'LŨY THỪA',
  title: 'Hàm đa thức',
  surface: 'card',
  content: <Latex latex="\\int x^n\\,
  dx = \\frac{x^{n+1}}{n+1}+C" fontSize={28} />,
  },
  ]}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'items',
  type: 'BentoItem[]',
  defaultValue: 'required',
  description: 'Array of Bento cells with id, colSpan, rowSpan, surface, eyebrow, badge, title, content, and footer.'},
  {name: 'columns',
  type: 'number',
  defaultValue: '3',
  description: 'Landscape grid columns (1..4); clamps to <= 2 on square stages.'},
  {name: 'portraitColumns',
  type: '1 | 2',
  defaultValue: '1',
  description: 'Grid columns when automatically reflowed onto 9:16 portrait stages.'},
  {name: 'defaultSurface',
  type: "'card' | 'glass' | 'muted' | 'outline'",
  defaultValue: "'card'",
  description: 'Default surface style for items without explicit surface.'},
  {name: 'animateItems',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Staggers ScalePop entrance cleanly within maxStaggerWindowFrames.'},
  {name: 'staggerFrames / maxStaggerWindowFrames',
  type: 'number',
  defaultValue: '5 / 24',
  description: 'Per-card stagger and bounded total stagger window in frames.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets when rendered standalone outside VideoFrame.'},
  ],
  },
  {
    id: 'general-comparison-frame',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'ComparisonFrame',
  filePath: 'src/lib/layouts/comparison/ComparisonFrame.tsx',
  summary: '2–3 column semantic contrast frame with themed badges (neutral/accent/positive/negative/warning), center connector (VS / arrow / neq) that flips vertically on 9:16, and staggered reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: ComparisonFrameDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  ComparisonFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-action" padding={48}>
    <ComparisonFrame
      connector="vs"
      surface="glass"
      columns={[
        {
          id: 'a',
  badge: 'CÁCH 1',
  title: 'Xấp xỉ Riemann',
  tone: 'warning',
  content: <Latex latex="\\sum f(x_i^*)\\Delta x" fontSize={32} />,
  },
  {
          id: 'b',
  badge: 'CÁCH 2',
  title: 'Newton – Leibniz',
  tone: 'positive',
  content: <Latex latex="F(b) - F(a)" fontSize={32} />,
  },
  ]}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'columns',
  type: 'ComparisonColumn[]',
  defaultValue: 'required',
  description: '2–3 comparison columns with id, badge, title, tone, content, and summary.'},
  {name: 'connector',
  type: "'vs' | 'arrow' | 'neq' | 'line' | 'none'",
  defaultValue: "'vs'",
  description: 'Center motif bridging columns (rotates vertically on 9:16).'},
  {name: 'surface',
  type: "'card' | 'glass' | 'subtle'",
  defaultValue: "'card'",
  description: 'Container surface across columns.'},
  {name: 'header / footer',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Shared header and footer strips above/below columns.'},
  {name: 'animateColumns',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Staggers MaskedRise + Fade and connector ScalePop.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Adds StageContext safeInsets when rendered standalone.'},
  ],
  },
  {
    id: 'general-focus-inset-frame',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'FocusInsetFrame',
  filePath: 'src/lib/layouts/focus/FocusInsetFrame.tsx',
  summary: 'Dual-mode focus layout: Tufte 70/30 marginalia rail (stacks cleanly on 9:16) OR full-bleed 100% primary stage with safe-inset-aware corner PiP GlassSurface overlay.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: FocusInsetFrameDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  FocusInsetFrame,
} from '@lib/general';

export const Example = () => (
  <VideoStageLayout safeArea="social-vertical">
    <FocusInsetFrame
      mode="pip"
      pipCorner="bottom-right"
      insetSurface="glass"
      insetTitle="Công thức"
      primary={<MainDiagram />}
      inset={<Latex latex="\\int_0^2 x^2\\,
  dx = \\frac{8}{3}" fontSize={28} />}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'primary / inset',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Primary full-stage visual and secondary rail / PiP inset content.'},
  {name: 'mode',
  type: "'marginalia' | 'pip'",
  defaultValue: "'marginalia'",
  description: '70/30 Tufte rail or 100% primary + floating corner PiP overlay.'},
  {name: 'marginaliaSide / marginaliaRatio',
  type: "'left' | 'right' / number",
  defaultValue: "'right' / 0.30",
  description: 'Side and width fraction (0.22..0.42) in marginalia mode.'},
  {name: 'pipCorner / pipWidthPct / pipMarginPx',
  type: 'corner / number / number',
  defaultValue: "'bottom-right' / auto / 28",
  description: 'Corner anchor, width %, and margin added to StageContext safeInsets in pip mode.'},
  {name: 'insetSurface',
  type: "'glass' | 'card' | 'subtle'",
  defaultValue: "'glass' (pip) / 'card' (marginalia)",
  description: 'Visual container surface for the inset slot.'},
  {name: 'respectSafeArea',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Keeps PiP and marginalia clear of StageContext safeInsets (e.g. social-vertical bottom 28%).'},
  ],
  },
  {
    id: 'general-callout-box',
  libraryId: 'primitives',
  libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
  packageName: '@lib/general',
  name: 'CalloutBox',
  filePath: 'src/lib/primitives/overlays/CalloutBox.tsx',
  summary: 'Highlighted definition or takeaway box styled by theme.layout tokens and animated with Fade + ClipWipe.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CalloutBoxDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  CalloutBox,
} from '@lib/primitives';

export const Example = () => (
  <VideoStageLayout padding={140}>
    <CalloutBox label="Key Definition" delayFrames={8} width={960}>
      The definite integral <Latex latex="\\int_a^b f(x)\\,
  dx" fontSize={32} /> measures signed area.
    </CalloutBox>
  </VideoStageLayout>
);`,
  props: [
      {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Header label above body.'},
  {name: 'children',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'Body content or inline Latex.'},
  {name: 'accentColor',
  type: 'string',
  defaultValue: 'theme.colors.accent',
  description: 'Left accent bar and label color.'},
  {name: 'delayFrames / delaySec',
  type: 'number',
  defaultValue: '0',
  description: 'Delay before wipe starts (frames or FPS-independent seconds).'},
  {name: 'wipeDurationFrames',
  type: 'number',
  defaultValue: '26',
  description: 'ClipWipe duration in frames.'},
  ],
  },
  {
    id: 'primitives-section-header',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'SectionHeader',
    filePath: 'src/lib/primitives/overlays/SectionHeader.tsx',
    summary: 'Compact scene/section header with step badge, kicker, animated accent rule, and subtitle.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SectionHeaderDemo,
    usageCode: `import {SectionHeader} from '@lib/primitives';`,
    props: [
      {name: 'title', type: 'ReactNode', defaultValue: 'required', description: 'Section title.'},
      {name: 'stepBadge / kicker', type: 'string / ReactNode', defaultValue: 'undefined', description: 'Optional step badge and uppercase kicker.'},
    ],
  },
  {
    id: 'primitives-floating-notice',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'FloatingNotice',
    filePath: 'src/lib/primitives/overlays/FloatingNotice.tsx',
    summary: 'Timed slide-in / auto-dismiss floating notice toast anchored to 6 safe screen positions.',
    durationInFrames: 95,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FloatingNoticeDemo,
    usageCode: `import {FloatingNotice} from '@lib/primitives';`,
    props: [
      {name: 'position', type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", defaultValue: "'top-right'", description: 'Safe anchor corner.'},
      {name: 'holdFrames', type: 'number', defaultValue: '60', description: 'Visible duration before auto-dismiss.'},
    ],
  },
  {
    id: 'primitives-speech-bubble',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'SpeechBubble',
    filePath: 'src/lib/primitives/overlays/SpeechBubble.tsx',
    summary: 'Directional speech/note bubble with a 4-way pointer tail for annotating diagrams or characters.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: SpeechBubbleDemo,
    usageCode: `import {SpeechBubble} from '@lib/primitives';`,
    props: [
      {name: 'tail', type: "'top' | 'bottom' | 'left' | 'right' | 'none'", defaultValue: "'bottom'", description: 'Pointer tail direction.'},
    ],
  },
  {
    id: 'primitives-topic-pill-bar',
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'TopicPillBar',
    filePath: 'src/lib/primitives/overlays/TopicPillBar.tsx',
    summary: 'Compact breadcrumb/context pill bar for keeping multi-scene lessons oriented.',
    durationInFrames: 90,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: TopicPillBarDemo,
    usageCode: `import {TopicPillBar} from '@lib/primitives';`,
    props: [
      {name: 'items', type: 'TopicPillItem[]', defaultValue: 'required', description: 'Breadcrumb items.'},
    ],
  },
  {
    id: 'general-lower-third',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoLowerThird',
  filePath: 'src/lib/video/navigation/overlays/VideoLowerThird.tsx',
  summary: 'Corner overlay label anchored to StageContext safeInsets on STAGE_Z_LAYERS.hud with horizontal SpringSlide.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  supportsMultiAspect: true,
  demoComponent: LowerThirdDemo,
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  VideoLowerThird,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout safeArea="broadcast-title">
    <Sequence from={0} durationInFrames={90}>
      <VideoLowerThird
        heading="Definite Integrals"
        subheading="Section 02 · Fundamental Theorem"
        position="bottom-left"
        outFrames={12}
        totalFrames={90}
      />
    </Sequence>
  </VideoStageLayout>
);`,
  props: [
      {name: 'heading',
  type: 'string',
  defaultValue: 'required',
  description: 'Primary overlay title.'},
  {name: 'subheading',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional subtitle below heading.'},
  {name: 'position',
  type: "'bottom-left' | 'bottom-right'",
  defaultValue: "'bottom-left'",
  description: 'Corner placement inside safe area.'},
  {name: 'outFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Fade-out duration at end of sequence.'},
  {name: 'totalFrames',
  type: 'number',
  defaultValue: 'useSafeVideoConfig()',
  description: 'Sequence frame count for fade-out.'},
  ],
  },
  {
    id: 'general-step-badge',
  libraryId: 'general',
  libraryLabel: 'General Presentation',
  packageName: '@lib/general',
  name: 'VideoStepBadge',
  filePath: 'src/lib/video/navigation/overlays/VideoStepBadge.tsx',
  summary: 'Numbered step indicator with spring-scaled badge and staggered horizontal text reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: StepBadgeDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  VideoStepBadge,
} from '@lib/video';

export const Example = () => (
  <VideoStageLayout align="start" padding={160}>
    <VideoStepBadge
      step={1}
      label="Define the interval"
      description="Set integration bounds from x = 0 to x = 2."
      delayFrames={4}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'step',
  type: 'number | string',
  defaultValue: 'required',
  description: 'Step number or short marker.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'required',
  description: 'Step title text.'},
  {name: 'description',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional explanation below label.'},
  {name: 'accentColor',
  type: 'string',
  defaultValue: 'theme.colors.accent',
  description: 'Circular badge fill color.'},
  {name: 'delayFrames / delaySec',
  type: 'number',
  defaultValue: '0',
  description: 'Local delay before step appears.'},
  ],
  },
  {
    id: 'math-coordinate-plane',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcCoordinatePlane',
  filePath: 'src/lib/domains/math/fastcalc/CalcCoordinatePlane.tsx',
  summary: 'Inline SVG coordinate plane with LaTeX-rendered ticks and axes via SvgLatex.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CoordinatePlaneDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  CalcCoordinatePlane} from '@lib/math';

export const Example = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-1,
  4]} yDomain={[-1,
  4]} xLabel="x" yLabel="y" />
  </VideoStageLayout>
);`,
  props: [
      {name: 'xDomain',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Mathematical [min, max] range for X axis.'},
  {name: 'yDomain',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Mathematical [min, max] range for Y axis.'},
  {name: 'xLabel',
  type: 'string',
  defaultValue: "'x'",
  description: 'LaTeX label for X axis.'},
  {name: 'yLabel',
  type: 'string',
  defaultValue: "'y'",
  description: 'LaTeX label for Y axis.'},
  {name: 'showGrid',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render background grid lines at tick intervals.'},
  ],
  },
  {
    id: 'math-animated-curve',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcAnimatedCurve',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcAnimatedCurve.tsx',
  summary: 'Draws any deterministic y = f(x) curve with LaTeX curve labels rendered via SvgLatex.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: AnimatedCurveDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCoordinatePlane} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-0.4,
  2.5]} yDomain={[-0.4,
  4.5]}>
    <CalcAnimatedCurve
      fn={(x) => x * x}
      fromX={-0.2}
      toX={2.1}
      durationFrames={45}
      label="f(x) = x^2"
    />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn',
  type: '(x: number) => number',
  defaultValue: 'required',
  description: 'Pure mathematical function to plot.'},
  {name: 'fromX',
  type: 'number',
  defaultValue: 'xDomain[0]',
  description: 'Start x value of plotted curve.'},
  {name: 'toX',
  type: 'number',
  defaultValue: 'xDomain[1]',
  description: 'End x value of plotted curve.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX expression label near curve end.'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '32',
  description: 'Stroke reveal duration in frames.'},
  ],
  },
  {
    id: 'math-shaded-area',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcShadedArea',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcShadedArea.tsx',
  summary: 'Shades the region under f(x) or between two curves using a left-to-right SVG clip-path wipe.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ShadedAreaDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcShadedArea} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-0.3,
  2.4]} yDomain={[-0.3,
  4.5]}>
    <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={18} durationFrames={42} />
    <CalcAnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} durationFrames={24} label="y = x^2" />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn',
  type: '(x: number) => number',
  defaultValue: 'required',
  description: 'Upper boundary curve.'},
  {name: 'lowerFn',
  type: '(x: number) => number',
  defaultValue: '() => 0',
  description: 'Optional lower boundary curve.'},
  {name: 'fromX',
  type: 'number',
  defaultValue: 'required',
  description: 'Lower integration bound.'},
  {name: 'toX',
  type: 'number',
  defaultValue: 'required',
  description: 'Upper integration bound.'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '36',
  description: 'Left-to-right wipe duration.'},
  ],
  },
  {
    id: 'math-vector-arrow',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcVector',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcVector.tsx',
  summary: 'Spring-animated vector arrow with LaTeX label inside CalcCoordinatePlane.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VectorArrowDemo,
  usageCode: `import {CalcCoordinatePlane,
  CalcVector} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-1,
  4]} yDomain={[-1,
  4]}>
    <CalcVector from={[0,
  0]} to={[3,
  1]} color="#38bdf8" label="\\vec{u} = (3,
  1)" />
    <CalcVector from={[0,
  0]} to={[1,
  3]} color="#fbbf24" label="\\vec{v} = (1,
  3)" delayFrames={20} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'from',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Tail coordinates in domain units.'},
  {name: 'to',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Head coordinates in domain units.'},
  {name: 'color',
  type: 'string',
  defaultValue: "'#fbbf24'",
  description: 'Stroke and arrowhead fill color.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX vector label placed perpendicular to arrow.'},
  {name: 'delayFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Local frame delay before spring growth.'},
  ],
  },
  {
    id: 'math-formula-reveal',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'AlgFormulaReveal',
  filePath: 'src/lib/domains/math/standalone/AlgFormulaReveal.tsx',
  summary: 'Composes Fade, SpringSlide, and KaTeX Latex rendering to reveal mathematical equations.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FormulaRevealDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  AlgFormulaReveal} from '@lib/math';

export const Example = () => (
  <VideoStageLayout>
    <AlgFormulaReveal
      caption="Fundamental Theorem of Calculus"
      latex="\\int_a^b f(x)\\,
  dx = F(b) - F(a)"
      delayFrames={14}
    />
  </VideoStageLayout>
);`,
  props: [
      {name: 'latex',
  type: 'string',
  defaultValue: 'required',
  description: 'Standard LaTeX formula expression.'},
  {name: 'displayMode',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render block-level display math.'},
  {name: 'caption',
  type: 'ReactNode',
  defaultValue: 'undefined',
  description: 'Text or inline Latex caption above the formula.'},
  {name: 'boxed',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Wrap formula in an accented highlight frame.'},
  {name: 'delayFrames',
  type: 'number',
  defaultValue: '0',
  description: 'Delay before formula animates in.'},
  {name: 'fontSize',
  type: 'number',
  defaultValue: '60',
  description: 'Formula font size in pixels.'},
  ],
  },
  {
    id: 'math-point-marker',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcPointMarker',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcPointMarker.tsx',
  summary: 'Marks coordinates (x, y) inside CalcCoordinatePlane with optional dashed axis projections and 8-way LaTeX labels.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PointMarkerDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcPointMarker} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-1.5,
  3.5]} yDomain={[-1.5,
  5.5]} originLabel="O">
    <CalcAnimatedCurve fn={(x) => x ** 3 - 3 * x ** 2 + 4} fromX={-0.8} toX={3.1} />
    <CalcPointMarker x={3} y={4} label="M(3; 4)" projectToAxes xTickLabel="3" yTickLabel="4" delayFrames={30} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'x',
  type: 'number',
  defaultValue: 'required',
  description: 'X coordinate in domain units.'},
  {name: 'y',
  type: 'number',
  defaultValue: 'required',
  description: 'Y coordinate in domain units.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX point label (e.g. A(0; 4)).'},
  {name: 'labelPosition',
  type: 'PointLabelPosition',
  defaultValue: "'top-right'",
  description: '8-direction compass offset around the point.'},
  {name: 'projectToAxes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw dashed perpendicular projection lines onto Ox and Oy.'},
  {name: 'filled',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Use false for hollow open-circle discontinuities.'},
  ],
  },
  {
    id: 'math-variation-table',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcVariationTable',
  filePath: 'src/lib/domains/math/fastcalc/CalcVariationTable.tsx',
  summary: 'Vietnamese THPT variation table (Bảng biến thiên) with sequential reveal, double-bar discontinuities, limits, and trend arrows.',
  durationInFrames: 135,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VariationTableDemo,
  usageCode: `import {CalcVariationTable} from '@lib/math';

export const Example = () => (
  <CalcVariationTable
    nodes={[
      {x: '-\\\\infty',
  yPosition: 'bottom',
  yValue: '-\\\\infty'},
  {x: '0',
  derivativeMark: '0',
  yPosition: 'top',
  yValue: '-2'},
  {x: '1',
  derivativeMark: 'double-bar',
  yDoubleBar: true,
  yLeft: '-\\\\infty',
  yRight: '+\\\\infty'},
  {x: '2',
  derivativeMark: '0',
  yPosition: 'bottom',
  yValue: '2'},
  {x: '+\\\\infty',
  yPosition: 'top',
  yValue: '+\\\\infty'},
  ]}
    intervals={[
      {sign: '+',
  trend: 'up'},
  {sign: '-',
  trend: 'down'},
  {sign: '-',
  trend: 'down'},
  {sign: '+',
  trend: 'up'},
  ]}
  />
);`,
  props: [
      {name: 'nodes',
  type: 'VariationColumnNode[]',
  defaultValue: 'required',
  description: 'Ordered x-nodes, derivative marks (0 / double-bar), and y limits/values.'},
  {name: 'intervals',
  type: 'VariationInterval[]',
  defaultValue: 'required',
  description: 'Signs (+ / -) and trend directions (up / down / flat) between nodes.'},
  {name: 'revealMode',
  type: "'all' | 'sequential'",
  defaultValue: "'sequential'",
  description: 'Animate phase-by-phase (frame -> x -> marks -> signs -> arrows).'},
  {name: 'highlightColumn',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Highlight column index (e.g., extremum point).'},
  {name: 'stepFrames',
  type: 'number',
  defaultValue: '16',
  description: 'Duration in frames for each reveal phase.'},
  ],
  },
  {
    id: 'math-sign-table',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcSignTable',
  filePath: 'src/lib/domains/math/fastcalc/CalcSignTable.tsx',
  summary: 'Multi-row sign table (Bảng xét dấu) supporting factor rows, double-bar discontinuities, and highlighted solution intervals.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SignTableDemo,
  usageCode: `import {CalcSignTable} from '@lib/math';

export const Example = () => (
  <CalcSignTable
    xValues={['-\\\\infty',
  '-2',
  '1',
  '2',
  '+\\\\infty']}
    highlightSigns="+"
    rows={[
      {label: 'x^2 - 4',
  marks: ['0',
  '|',
  '0'],
  signs: ['+',
  '-',
  '-',
  '+']},
  {label: 'x - 1',
  marks: ['|',
  '0',
  '|'],
  signs: ['-',
  '-',
  '+',
  '+']},
  {label: 'f(x)',
  marks: ['0',
  'double-bar',
  '0'],
  signs: ['-',
  '+',
  '-',
  '+']},
  ]}
  />
);`,
  props: [
      {name: 'xValues',
  type: 'string[]',
  defaultValue: 'required',
  description: 'LaTeX values along the x header row.'},
  {name: 'rows',
  type: 'SignTableRow[]',
  defaultValue: 'required',
  description: 'Factor and result rows with marks and interval signs.'},
  {name: 'highlightSigns',
  type: "'+' | '-'",
  defaultValue: 'undefined',
  description: 'Tint intervals matching the target solution sign on the result row.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '14',
  description: 'Frame stagger between successive rows.'},
  ],
  },
  {
    id: 'math-number-line',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcNumberLine',
  filePath: 'src/lib/domains/math/fastcalc/CalcNumberLine.tsx',
  summary: '1D number line (Trục số) with Vietnamese bracket notation ( ), [ ], open/closed dots, and excluded-region hatching.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: NumberLineDemo,
  usageCode: `import {CalcNumberLine} from '@lib/math';

export const Example = () => (
  <CalcNumberLine
    domain={[-4,
  5]}
    bracketStyle="vn"
    ticks={[{value: -2,
  latex: '-2'},
  {value: 1,
  latex: '1'},
  {value: 3,
  latex: '3'}]}
    intervals={[
      {from: '-inf',
  to: -2,
  rightBracket: ')',
  mode: 'exclude'},
  {from: -2,
  to: 1,
  leftBracket: '[',
  rightBracket: ')',
  mode: 'keep'},
  {from: 3,
  to: '+inf',
  leftBracket: '[',
  mode: 'keep'},
  ]}
  />
);`,
  props: [
      {name: 'domain',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Visible numeric range [min, max].'},
  {name: 'ticks',
  type: 'NumberLineTick[]',
  defaultValue: 'required',
  description: 'Tick values with LaTeX labels.'},
  {name: 'intervals',
  type: 'NumberInterval[]',
  defaultValue: '[]',
  description: 'Keep or exclude intervals along the number line.'},
  {name: 'bracketStyle',
  type: "'vn' | 'dot'",
  defaultValue: "'vn'",
  description: 'Use Vietnamese brackets ( ) [ ] or open/closed dots.'},
  ],
  },
  {
    id: 'math-step-derivation',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'AlgStepDerivation',
  filePath: 'src/lib/domains/math/standalone/AlgStepDerivation.tsx',
  summary: 'Aligned multi-step algebraic derivation with active-step spotlighting and Vietnamese side annotations.',
  durationInFrames: 135,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: StepDerivationDemo,
  usageCode: `import {AlgStepDerivation} from '@lib/math';

export const Example = () => (
  <AlgStepDerivation
    focusMode="active-bright"
    steps={[
      {id: 's1',
  left: 'P',
  relation: '=',
  right: 'x + \\\\frac{4}{x - 1}',
  note: 'Điều kiện',
  noteMath: 'x > 1'},
  {id: 's2',
  relation: '\\\\ge',
  right: '5',
  accent: 'result',
  note: 'Áp dụng BĐT Cô-si'},
  ]}
  />
);`,
  props: [
      {name: 'steps',
  type: 'DerivationStep[]',
  defaultValue: 'required',
  description: 'Ordered derivation lines with optional left, relation, right, and Vietnamese note.'},
  {name: 'alignRelations',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Vertically align relation symbols (=, <=>, =>) across lines.'},
  {name: 'focusMode',
  type: "'all' | 'active-bright'",
  defaultValue: "'active-bright'",
  description: 'Dim earlier lines to keep viewer focus on the active step.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '24',
  description: 'Default frame delay increment per step.'},
  ],
  },
  {
    id: 'math-asymptote-line',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcAsymptoteLine',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcAsymptoteLine.tsx',
  summary: 'Draws vertical, horizontal, or oblique asymptotes with dashed lines and LaTeX labels inside CalcCoordinatePlane.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: AsymptoteLineDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcAsymptoteLine,
  CalcCoordinatePlane} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-3,
  5]} yDomain={[-5,
  7]}>
    <CalcAsymptoteLine type="vertical" value={1} label="x = 1" />
    <CalcAsymptoteLine type="oblique" slope={1} intercept={-1} label="y = x - 1" />
    <CalcAnimatedCurve fn={(x) => (x * x - 2 * x + 2) / (x - 1)} asymptotes={[1]} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'type',
  type: "'vertical' | 'horizontal' | 'oblique'",
  defaultValue: 'required',
  description: 'Asymptote orientation.'},
  {name: 'value',
  type: 'number',
  defaultValue: '0',
  description: 'Constant x or y for vertical/horizontal asymptote.'},
  {name: 'slope',
  type: 'number',
  defaultValue: '1',
  description: 'Slope a for oblique asymptote y = ax + b.'},
  {name: 'intercept',
  type: 'number',
  defaultValue: '0',
  description: 'Intercept b for oblique asymptote y = ax + b.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX equation label.'},
  ],
  },
  {
    id: 'math-tangent-line',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcTangentLine',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcTangentLine.tsx',
  summary: 'Draws a static or smoothly sliding tangent line at x0 with optional slope triangle inside CalcCoordinatePlane.',
  durationInFrames: 110,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TangentLineDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcTangentLine} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-2.4,
  2.8]} yDomain={[-1.5,
  4.5]}>
    <CalcAnimatedCurve fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2} />
    <CalcTangentLine fn={(x) => 0.35 * x ** 3 - 0.9 * x + 2} x0={(p) => -1.4 + 2.8 * p} showSlopeTriangle />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn',
  type: '(x: number) => number',
  defaultValue: 'required',
  description: 'Target curve function.'},
  {name: 'x0',
  type: 'number | ((progress: number) => number)',
  defaultValue: 'required',
  description: 'Fixed tangency point or animated x0(progress).'},
  {name: 'derivativeFn',
  type: '(x: number) => number',
  defaultValue: 'numerical',
  description: 'Optional exact derivative.'},
  {name: 'showSlopeTriangle',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Display dashed slope triangle.'},
  {name: 'span',
  type: 'number',
  defaultValue: '1.8',
  description: 'Half-length of tangent segment in domain units.'},
  ],
  },
  {
    id: 'math-half-plane-region',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcHalfPlaneRegion',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcHalfPlaneRegion.tsx',
  summary: 'Visualizes linear inequalities ax + by <= c by hatching excluded regions or shading solution half-planes.',
  durationInFrames: 105,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HalfPlaneRegionDemo,
  usageCode: `import {CalcCoordinatePlane,
  CalcHalfPlaneRegion} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-1,
  6]} yDomain={[-1,
  7]}>
    <CalcHalfPlaneRegion a={1} b={1} c={4} operator="<=" shadeTarget="excluded" label="x + y = 4" />
    <CalcHalfPlaneRegion a={2} b={1} c={6} operator="<=" shadeTarget="excluded" label="2x + y = 6" delayFrames={20} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'a, b, c',
  type: 'number',
  defaultValue: 'required',
  description: 'Coefficients of ax + by [op] c.'},
  {name: 'operator',
  type: "'<=' | '>=' | '<' | '>'",
  defaultValue: 'required',
  description: 'Inequality operator (strict renders dashed boundary).'},
  {name: 'shadeTarget',
  type: "'solution' | 'excluded'",
  defaultValue: "'excluded'",
  description: 'Hatch non-solution region (Vietnamese SGK style) or shade solution.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX boundary equation label.'},
  ],
  },
  {
    id: 'math-unit-circle',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcUnitCircle',
  filePath: 'src/lib/domains/math/fastcalc/CalcUnitCircle.tsx',
  summary: 'Trigonometric unit circle (Đường tròn lượng giác) with multi-turn angle sweep, sin/cos projections, and tan/cot axes.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: UnitCircleDemo,
  usageCode: `import {CalcUnitCircle} from '@lib/math';

export const Example = () => (
  <CalcUnitCircle toAngle={(2 * Math.PI) / 3} showSpecialAngles showProjections showTanAxis />
);`,
  props: [
      {name: 'fromAngle',
  type: 'number',
  defaultValue: '0',
  description: 'Start angle in radians.'},
  {name: 'toAngle',
  type: 'number',
  defaultValue: 'required',
  description: 'Target angle in radians (supports > 2*pi).'},
  {name: 'showProjections',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dashed projections onto cos and sin axes.'},
  {name: 'showTanAxis',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Show vertical tan tangent axis at (1, 0).'},
  {name: 'showCotAxis',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Show horizontal cot tangent axis at (0, 1).'},
  ],
  },
  {
    id: 'math-geometry-canvas',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeometryCanvas',
  filePath: 'src/lib/domains/math/fastgeo/GeometryCanvas.tsx',
  summary: '1:1 equal-scale 2D Euclidean geometry stage for GeoPoint, GeoSegment, GeoLine, GeoPolygon, GeoCircle, and GeoAngle.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeometryCanvasDemo,
  usageCode: `import {GeoAngle,
  GeoPoint,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas} from '@lib/math';

export const Example = () => (
  <GeometryCanvas xDomain={[-1.5,
  7.5]} yDomain={[-1.5,
  5.5]}>
    <GeoPolygon points={[[0,
  0],
  [6,
  0],
  [2,
  4]]} />
    <GeoSegment from={[2,
  4]} to={[2,
  0]} dashed />
    <GeoAngle vertex={[2,
  0]} rayA={[6,
  0]} rayB={[2,
  4]} isRightAngle />
    <GeoPoint at={[2,
  4]} label="A" labelAngleDeg={90} />
  </GeometryCanvas>
);`,
  props: [
      {name: 'entities',
  type: 'GeoBoundableInput[]',
  defaultValue: 'undefined',
  description: 'Optional fastgeo entities/points for deterministic auto-bounds (supports nested arrays for union bounds).'},
  {name: 'paddingRatio',
  type: 'number',
  defaultValue: '0.15',
  description: 'Margin ratio around auto-computed bounds.'},
  {name: 'xDomain',
  type: '[number, number]',
  defaultValue: 'auto',
  description: 'Horizontal math domain (locked 1:1 with yDomain).'},
  {name: 'yDomain',
  type: '[number, number]',
  defaultValue: 'auto',
  description: 'Vertical math domain.'},
  {name: 'showGrid',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Optional background coordinate grid.'},
  {name: 'showAxes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Optional Ox/Oy axes for Oxy analytic geometry.'},
  ],
  },
  {
    id: 'math-geo-point',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoPoint',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoPoint.tsx',
  summary: 'Euclidean point vertex with polar-angle LaTeX label offset inside GeometryCanvas.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeometryCanvasDemo,
  usageCode: `<GeoPoint at={[2,
  4]} label="A" labelAngleDeg={90} labelDistance={26} />`,
  props: [
      {name: 'at',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Point coordinates inside GeometryCanvas.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX point label.'},
  {name: 'labelAngleDeg',
  type: 'number',
  defaultValue: '45',
  description: 'Polar angle in degrees to offset label away from edges.'},
  {name: 'filled',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Solid or hollow point marker.'},
  ],
  },
  {
    id: 'math-geo-segment',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoSegment',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoSegment.tsx',
  summary: 'Animated line segment supporting dashed construction lines and equal-length tick marks (|, ||, |||).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoAngleDemo,
  usageCode: `<GeoSegment from={[0,
  0]} to={[2.5,
  3.8]} equalMarks={2} dashed={false} />`,
  props: [
      {name: 'from',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Start coordinates.'},
  {name: 'to',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'End coordinates.'},
  {name: 'equalMarks',
  type: '1 | 2 | 3',
  defaultValue: 'undefined',
  description: 'Congruence tick marks at midpoint.'},
  {name: 'dashed',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render dashed auxiliary construction segment.'},
  ],
  },
  {
    id: 'math-geo-line',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoLine',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoLine.tsx',
  summary: 'Infinite line or ray clipped cleanly to GeometryCanvas bounds (altitudes, medians, tangents).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoCircleDemo,
  usageCode: `<GeoLine through={[[1.56,
  2.08],
  [3.64,
  0.52]]} mode="line" label="d" />`,
  props: [
      {name: 'through',
  type: '[[number, number], [number, number]]',
  defaultValue: 'required',
  description: 'Two distinct points defining the line or ray.'},
  {name: 'mode',
  type: "'line' | 'ray'",
  defaultValue: "'line'",
  description: 'Infinite line in both directions or ray starting at through[0].'},
  {name: 'dashed',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Dashed auxiliary line style.'},
  ],
  },
  {
    id: 'math-geo-polygon',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoPolygon',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoPolygon.tsx',
  summary: 'Draws triangles, cyclic quadrilaterals, and arbitrary polygons with stroke reveal and interior shading.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeometryCanvasDemo,
  usageCode: `<GeoPolygon points={[[0,
  0],
  [6,
  0],
  [2,
  4]]} showFill />`,
  props: [
      {name: 'points',
  type: 'Array<[number, number]>',
  defaultValue: 'required',
  description: 'Ordered vertices of the polygon.'},
  {name: 'showFill',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Fade in translucent interior fill.'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '32',
  description: 'Perimeter stroke reveal duration.'},
  ],
  },
  {
    id: 'math-geo-circle',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoCircle',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoCircle.tsx',
  summary: 'Compass-animated circle or circular arc inside GeometryCanvas with optional center dot and label.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoCircleDemo,
  usageCode: `<GeoCircle center={[0,
  0]} radius={2.6} showCenter label="(O; R)" />`,
  props: [
      {name: 'center',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Center coordinates (a, b).'},
  {name: 'radius',
  type: 'number',
  defaultValue: 'required',
  description: 'Radius in math units.'},
  {name: 'startAngleDeg',
  type: 'number',
  defaultValue: '0',
  description: 'Start angle in degrees.'},
  {name: 'endAngleDeg',
  type: 'number',
  defaultValue: '360',
  description: 'End angle in degrees (use < 360 for arcs).'},
  ],
  },
  {
    id: 'math-geo-arc',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoArc',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoArc.tsx',
  summary: 'Animated circular arc with optional midpoint marker, directional arrowhead, and LaTeX label (fastgeo createArc).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoArcDemo,
  usageCode: `<GeoArc center={[0,
  0]} radius={2.5} startAngleDeg={25} endAngleDeg={145} showMidpoint arrowEnd label="\\\\widehat{AB}" />`,
  props: [
      {name: 'center',
  type: 'GeoPointInput',
  defaultValue: '[0, 0]',
  description: 'Center coordinates.'},
  {name: 'radius',
  type: 'number',
  defaultValue: '1',
  description: 'Arc radius in math units.'},
  {name: 'startAngleDeg',
  type: 'number',
  defaultValue: '0',
  description: 'Start angle in degrees.'},
  {name: 'endAngleDeg',
  type: 'number',
  defaultValue: '120',
  description: 'End angle in degrees.'},
  {name: 'showMidpoint',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render arc midpoint dot.'},
  {name: 'arrowEnd',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render directional arrowhead.'},
  ],
  },
  {
    id: 'math-geo-sector',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoSector',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoSector.tsx',
  summary: 'Animated circular sector, circular segment (viên phân), or annulus sector (vành khăn) for fastgeo createSector.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoSectorDemo,
  usageCode: `<GeoSector center={[0,
  0]} radius={2.2} startAngleDeg={15} endAngleDeg={105} variant="sector" label="S_q" />`,
  props: [
      {name: 'center',
  type: 'GeoPointInput',
  defaultValue: '[0, 0]',
  description: 'Center coordinates.'},
  {name: 'radius',
  type: 'number',
  defaultValue: '1',
  description: 'Outer radius in math units.'},
  {name: 'innerRadius',
  type: 'number',
  defaultValue: '0.5',
  description: 'Inner radius for annulus variant.'},
  {name: 'variant',
  type: "'sector' | 'segment' | 'annulus'",
  defaultValue: "'sector'",
  description: 'Region shape mode.'},
  ],
  },
  {
    id: 'math-geo-segment-mark',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoSegmentMark',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoSegmentMark.tsx',
  summary: 'Textbook geometric congruence ticks (1–3), parallel chevron arrows, and tangent contact dots.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoSegmentMarkDemo,
  usageCode: `<GeoSegmentMark from={[0,
  0]} to={[1,
  3.6]} tickCount={1} parallelCount={1} />`,
  props: [
      {name: 'from',
  type: 'GeoPointInput',
  defaultValue: 'required',
  description: 'Segment start point.'},
  {name: 'to',
  type: 'GeoPointInput',
  defaultValue: 'required',
  description: 'Segment end point.'},
  {name: 'tickCount',
  type: '0 | 1 | 2 | 3',
  defaultValue: '1',
  description: 'Equal-length tick marks.'},
  {name: 'parallelCount',
  type: '0 | 1 | 2',
  defaultValue: '0',
  description: 'Parallel chevron arrows.'},
  {name: 'tangentPoint',
  type: 'GeoPointInput',
  defaultValue: 'undefined',
  description: 'Optional tangent contact dot.'},
  ],
  },
  {
    id: 'math-theorem-assertion-badge',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoTheoremBadge',
  filePath: 'src/lib/domains/math/fastgeo/GeoTheoremBadge.tsx',
  summary: 'Visual assertion badge for fastgeo predicates (isCollinear, isConcyclic, isConcurrent, assertRelation) with LaTeX support.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TheoremAssertionBadgeDemo,
  usageCode: `<GeoTheoremBadge passed={true} labelLatex="\\\\text{4 điểm đồng viên}" detailLatex="\\\\widehat{BAC} = \\\\widehat{BDC}" />`,
  props: [
      {name: 'passed',
  type: 'boolean',
  defaultValue: 'required',
  description: 'Predicate verification result.'},
  {name: 'labelLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Primary LaTeX statement.'},
  {name: 'detailLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Secondary LaTeX detail.'},
  ],
  },
  {
    id: 'math-geo-conic',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoConic',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoConic.tsx',
  summary: 'Animated Ellipse, Hyperbola, and Parabola curves with foci, asymptotes, directrices, and focal radii (fastgeo createConic).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoConicDemo,
  usageCode: `<GeoConic kind="ellipse" center={[0,
  0]} a={3.8} b={2.2} showFoci showDirectrices />`,
  props: [
      {name: 'kind',
  type: "'ellipse' | 'hyperbola' | 'parabola'",
  defaultValue: 'required',
  description: 'Conic curve type.'},
  {name: 'a',
  type: 'number',
  defaultValue: '3',
  description: 'Semi-major axis.'},
  {name: 'b',
  type: 'number',
  defaultValue: '2',
  description: 'Semi-minor / conjugate axis.'},
  {name: 'showFoci',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display foci F1, F2 / F.'},
  {name: 'showAsymptotes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Display hyperbola asymptotes.'},
  {name: 'showDirectrices',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Display directrices.'},
  ],
  },
  {
    id: 'math-geo-transform-morph',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoTransformMorph',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoTransformMorph.tsx',
  summary: 'Animated planar transformations (translate, rotate, reflect, homothety, invert) with construction guides.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoTransformMorphDemo,
  usageCode: `<GeoTransformMorph sourcePoints={pts} mode="rotate" center={[0,
  0]} angleDeg={110} />`,
  props: [
      {name: 'sourcePoints',
  type: 'GeoPointInput[]',
  defaultValue: 'required',
  description: 'Source polygon vertices.'},
  {name: 'mode',
  type: "'translate' | 'rotate' | 'reflect-point' | 'reflect-line' | 'homothety' | 'invert'",
  defaultValue: "'translate'",
  description: 'Transformation type.'},
  {name: 'showGuides',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dashed guide rays.'},
  ],
  },
  {
    id: 'math-geo-locus',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoLocus',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoLocus.tsx',
  summary: 'Animated geometric locus trace from computeLocusSamples with synchronized moving driver point.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoLocusDemo,
  usageCode: `<GeoLocus samples={locusPts} driverSamples={driverPts} pointLabel="N" driverLabel="M" />`,
  props: [
      {name: 'samples',
  type: 'GeoPointInput[]',
  defaultValue: 'required',
  description: 'Sampled locus points.'},
  {name: 'driverSamples',
  type: 'GeoPointInput[]',
  defaultValue: 'undefined',
  description: 'Synchronized driver point samples.'},
  {name: 'showLinkSegment',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Link driver to locus point.'},
  ],
  },
  {
    id: 'math-geo-sweep',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoSweep',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoSweep.tsx',
  summary: 'Animated geometric segment sweep & min/max extremum highlighter (fastgeo computeSweep / computeDistanceExtrema).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoSweepDemo,
  usageCode: `<GeoSweep segments={segments} extremumIndex={6} />`,
  props: [
      {name: 'segments',
  type: 'GeoSweepSegment[]',
  defaultValue: 'required',
  description: 'Array of swept segments.'},
  {name: 'extremumIndex',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Highlighted optimal segment index.'},
  ],
  },
  {
    id: 'math-space-sphere',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpaceSphere',
  filePath: 'src/lib/domains/math/space3d/layers/SpaceSphere.tsx',
  summary: '3D sphere inside Space3DCanvas with equator/meridian rings and planar cross-section circle (fastgeo createSphere / intersectSpherePlane).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpaceSphereDemo,
  usageCode: `<Space3DCanvas>\n  <SpaceSphere center={[0,
  0,
  0]} radius={1.9} sectionCenter={[0,
  0,
  0.85]} sectionRadius={1.7} />\n</Space3DCanvas>`,
  props: [
      {name: 'center',
  type: 'SpacePointInput',
  defaultValue: '[0, 0, 0]',
  description: 'Sphere center in 3D.'},
  {name: 'radius',
  type: 'number',
  defaultValue: '1.6',
  description: 'Sphere radius.'},
  {name: 'sectionCenter',
  type: 'SpacePointInput',
  defaultValue: 'undefined',
  description: 'Planar cross-section center.'},
  {name: 'sectionRadius',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Planar cross-section radius.'},
  ],
  },
  {
    id: 'math-space-plane',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpacePlane',
  filePath: 'src/lib/domains/math/space3d/layers/SpacePlane.tsx',
  summary: '3D plane patch with optional grid subdivisions and normal vector arrow (fastgeo createPlane).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpacePlaneDemo,
  usageCode: `<Space3DCanvas>\n  <SpacePlane point={[0,
  0,
  0.6]} normal={[0.3,
  -0.2,
  1]} showNormal label="(P)" />\n</Space3DCanvas>`,
  props: [
      {name: 'point',
  type: 'SpacePointInput',
  defaultValue: '[0, 0, 0]',
  description: 'Point on the plane.'},
  {name: 'normal',
  type: 'SpacePointInput',
  defaultValue: '[0, 0, 1]',
  description: 'Normal vector.'},
  {name: 'showNormal',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render normal vector arrow.'},
  ],
  },
  {
    id: 'math-space-vector-3d',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpaceVector3D',
  filePath: 'src/lib/domains/math/space3d/layers/SpaceVector3D.tsx',
  summary: '3D vector arrow inside Space3DCanvas with optional (Oxy) coordinate drop projections and LaTeX label.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpaceVector3DDemo,
  usageCode: `<Space3DCanvas>\n  <SpaceVector3D from={[0,
  0,
  0]} to={[1.8,
  1.5,
  1.7]} showProjections label="\\\\vec{u}" />\n</Space3DCanvas>`,
  props: [
      {name: 'from',
  type: 'SpacePointInput',
  defaultValue: '[0, 0, 0]',
  description: 'Vector tail.'},
  {name: 'to',
  type: 'SpacePointInput',
  defaultValue: 'undefined',
  description: 'Vector head.'},
  {name: 'showProjections',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw drop projections onto (Oxy).'},
  ],
  },
  {
    id: 'math-interval-set-visualizer',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcIntervalSetVisualizer',
  filePath: 'src/lib/domains/math/fastcalc/CalcIntervalSetVisualizer.tsx',
  summary: 'Stacked number-line visualizer for union, intersection, difference, and complement of interval sets (fastcalc computeIntervalOp).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: IntervalSetVisualizerDemo,
  usageCode: `<CalcIntervalSetVisualizer operation="intersection" intervalsA={[{from: -3,
  to: 4,
  leftBracket: '[',
  rightBracket: ')'}]} intervalsB={[{from: -1,
  to: 5,
  leftBracket: '(',
  rightBracket: ']'}]} resultIntervals={[{from: -1,
  to: 4,
  leftBracket: '(',
  rightBracket: ')'}]} />`,
  props: [
      {name: 'intervalsA',
  type: 'NumberInterval[]',
  defaultValue: 'required',
  description: 'Intervals for set A.'},
  {name: 'intervalsB',
  type: 'NumberInterval[]',
  defaultValue: '[]',
  description: 'Intervals for set B.'},
  {name: 'resultIntervals',
  type: 'NumberInterval[]',
  defaultValue: 'required',
  description: 'Resulting intervals.'},
  {name: 'operation',
  type: "'union' | 'intersection' | 'difference' | 'complement'",
  defaultValue: "'intersection'",
  description: 'Set operation type.'},
  ],
  },
  {
    id: 'math-linear-program-sweep',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcLinearProgramSweep',
  filePath: 'src/lib/domains/math/fastcalc/CalcLinearProgramSweep.tsx',
  summary: '2-variable linear programming feasible polygon with animated objective-line sweep to optimal vertex (fastcalc solveLinearProgram2D).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: LinearProgramSweepDemo,
  usageCode: `<CalcCoordinatePlane xDomain={[-0.5,
  6.5]} yDomain={[-0.5,
  5.5]}>\n  <CalcLinearProgramSweep vertices={[[0,
  0],
  [5,
  0],
  [4,
  3],
  [1,
  4],
  [0,
  3]]} objective={{a: 2,
  b: 3}} goal="max" />\n</CalcCoordinatePlane>`,
  props: [
      {name: 'vertices',
  type: 'Point2DInput[]',
  defaultValue: 'required',
  description: 'Feasible polygon vertices.'},
  {name: 'objective',
  type: '{ a: number; b: number }',
  defaultValue: 'required',
  description: 'Objective F(x, y) = ax + by.'},
  {name: 'goal',
  type: "'max' | 'min'",
  defaultValue: "'max'",
  description: 'Optimization direction.'},
  ],
  },
  {
    id: 'math-sequence-plot',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcSequencePlot',
  filePath: 'src/lib/domains/math/fastcalc/CalcSequencePlot.tsx',
  summary: 'Discrete sequence (n, u_n) stem/point plot with limit line L and epsilon-convergence band (fastcalc computeSequenceAnalysis).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SequencePlotDemo,
  usageCode: `<CalcCoordinatePlane xDomain={[0,
  13]} yDomain={[-0.5,
  5]}>\n  <CalcSequencePlot values={values} limit={2} epsilon={0.35} showStems />\n</CalcCoordinatePlane>`,
  props: [
      {name: 'values',
  type: 'number[]',
  defaultValue: 'undefined',
  description: 'Sequence values starting at startIndex.'},
  {name: 'limit',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Horizontal limit line L.'},
  {name: 'epsilon',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Epsilon neighborhood half-width.'},
  {name: 'showStems',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw vertical stems from y = 0.'},
  ],
  },
  {
    id: 'math-complex-plane',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcComplexPlane',
  filePath: 'src/lib/domains/math/fastcalc/CalcComplexPlane.tsx',
  summary: 'Argand Re/Im coordinate plane with optional unit circle |z| = 1 and CoordinateContext provider.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ComplexPlaneDemo,
  usageCode: `<CalcComplexPlane reDomain={[-3.5,
  4.5]} imDomain={[-2.5,
  3.5]} showUnitCircle>\n  <CalcComplexVector z={{re: 2.5,
  im: 1.8}} showArgument label="z_1" />\n</CalcComplexPlane>`,
  props: [
      {name: 'reDomain',
  type: '[number, number]',
  defaultValue: '[-4, 4]',
  description: 'Real axis range.'},
  {name: 'imDomain',
  type: '[number, number]',
  defaultValue: '[-3, 3]',
  description: 'Imaginary axis range.'},
  {name: 'showUnitCircle',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render |z| = 1 circle.'},
  ],
  },
  {
    id: 'math-complex-vector',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcComplexVector',
  filePath: 'src/lib/domains/math/fastcalc/CalcComplexPlane.tsx',
  summary: 'Animated complex number vector z = a + bi with Re/Im projections and argument arc inside CalcComplexPlane.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ComplexPlaneDemo,
  usageCode: `<CalcComplexVector z={{re: 2.5,
  im: 1.8}} showProjections showArgument label="z" />`,
  props: [
      {name: 'z',
  type: '{ re: number; im: number } | [number, number]',
  defaultValue: 'required',
  description: 'Complex number.'},
  {name: 'showProjections',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dashed Re/Im projections.'},
  {name: 'showArgument',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw argument angle arc.'},
  ],
  },
  {
    id: 'math-polar-grid',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcPolarGrid',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcPolarCurve.tsx',
  summary: 'Concentric polar circles and angular spokes overlay inside CalcCoordinatePlane.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PolarCurveDemo,
  usageCode: `<CalcCoordinatePlane aspectRatio="equal">\n  <CalcPolarGrid radii={[1,
  2]} spokes={12} />\n</CalcCoordinatePlane>`,
  props: [
      {name: 'radii',
  type: 'number[]',
  defaultValue: '[1, 2, 3]',
  description: 'Concentric circle radii.'},
  {name: 'spokes',
  type: 'number',
  defaultValue: '12',
  description: 'Number of angular spokes.'},
  ],
  },
  {
    id: 'math-polar-curve',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcPolarCurve',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcPolarCurve.tsx',
  summary: 'Animated polar curve r(theta) with sweeping radius ray and optional shaded polar area.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PolarCurveDemo,
  usageCode: `<CalcPolarCurve fn={(th) => 2 * Math.cos(2 * th)} fillArea showRadiusRay />`,
  props: [
      {name: 'fn',
  type: '(theta: number) => number',
  defaultValue: 'required',
  description: 'Polar radius function.'},
  {name: 'thetaDomain',
  type: '[number, number]',
  defaultValue: '[0, 2*PI]',
  description: 'Sweep angle domain.'},
  {name: 'fillArea',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Shade swept polar area.'},
  ],
  },
  {
    id: 'math-taylor-approximation',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcTaylorApproximation',
  filePath: 'src/lib/domains/math/fastcalc/CalcTaylorApproximation.tsx',
  summary: 'Sequential Taylor/Fourier polynomial approximation visualizer over a target reference curve.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TaylorApproximationDemo,
  usageCode: `<CalcTaylorApproximation targetFn={Math.sin} approximations={[{label: 'P_1',
  fn: (x) => x}]} />`,
  props: [
      {name: 'targetFn',
  type: '(x: number) => number',
  defaultValue: 'undefined',
  description: 'Reference curve f(x).'},
  {name: 'approximations',
  type: 'TaylorApproximationItem[]',
  defaultValue: 'required',
  description: 'Ordered approximations.'},
  ],
  },
  {
    id: 'math-slope-field',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcSlopeField',
  filePath: 'src/lib/domains/math/fastcalc/CalcSlopeField.tsx',
  summary: 'Direction field y\' = f(x, y) with optional overlaid ODE solution trajectory (fastcalc OdeResult).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SlopeFieldDemo,
  usageCode: `<CalcSlopeField derivativeFn={(_x,
  y) => 0.45 * y} solutionPoints={sol} />`,
  props: [
      {name: 'derivativeFn',
  type: '(x: number, y: number) => number',
  defaultValue: 'required',
  description: 'Slope function f(x, y).'},
  {name: 'solutionPoints',
  type: '[number, number][]',
  defaultValue: 'undefined',
  description: 'ODE trajectory overlay.'},
  ],
  },
  {
    id: 'math-distribution-curve',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcDistributionCurve',
  filePath: 'src/lib/domains/math/fastcalc/CalcDistributionCurve.tsx',
  summary: '[Layer trong CalcCoordinatePlane] Continuous probability density curve with shaded P(a <= X <= b) interval and sigma markers.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DistributionCurveDemo,
  usageCode: `<CalcCoordinatePlane xDomain={[-3.5,
  3.5]} yDomain={[-0.08,
  0.5]}>\n  <CalcDistributionCurve mean={0} stdDev={1} shadeRange={[-1,
  1.5]} />\n</CalcCoordinatePlane>`,
  props: [
      {name: 'mean',
  type: 'number',
  defaultValue: '0',
  description: 'Mean parameter.'},
  {name: 'stdDev',
  type: 'number',
  defaultValue: '1',
  description: 'Standard deviation.'},
  {name: 'shadeRange',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Shaded probability interval.'},
  ],
  },
  {
    id: 'math-algebraic-transform-board',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcAlgebraicTransformBoard',
  filePath: 'src/lib/domains/math/fastcalc/CalcAlgebraicTransformBoard.tsx',
  summary: 'Step-by-step algebraic transformation board with LaTeX expressions and rule transition badges.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: AlgebraicTransformBoardDemo,
  usageCode: `<CalcAlgebraicTransformBoard steps={[{expressionLatex: 'x^2 - 5x + 6 = 0'},
  {expressionLatex: '(x-2)(x-3)=0',
  ruleLabel: 'Phân tích'}]} />`,
  props: [
      {name: 'steps',
  type: 'AlgebraicTransformStep[]',
  defaultValue: 'required',
  description: 'Ordered algebraic steps.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '18',
  description: 'Frames between steps.'},
  ],
  },
  {
    id: 'math-graph-canvas',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphCanvas',
  filePath: 'src/lib/domains/math/fastgraph/GraphCanvas.tsx',
  summary: 'Auto-fitting SVG graph stage with circular layout fallback and GraphContext for GraphNode & GraphEdge.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GraphCanvasDemo,
  usageCode: `<GraphCanvas nodes={nodes}>\n  <GraphEdge from="A" to="B" weight={3} directed />\n  <GraphNode id="A" state="active" badge="0" />\n</GraphCanvas>`,
  props: [
      {name: 'nodes',
  type: 'GraphNodeData[]',
  defaultValue: '[]',
  description: 'Graph vertices.'},
  {name: 'nodeRadius',
  type: 'number',
  defaultValue: '24',
  description: 'Vertex radius in px.'},
  ],
  },
  {
    id: 'math-graph-node',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphNode',
  filePath: 'src/lib/domains/math/fastgraph/GraphCanvas.tsx',
  summary: 'Graph vertex with LaTeX label, algorithm state styling (active/visited/queued), and top distance badge.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GraphCanvasDemo,
  usageCode: `<GraphNode id="A" label="A" badge="0" state="active" />`,
  props: [
      {name: 'id',
  type: 'string',
  defaultValue: 'required',
  description: 'Node identifier.'},
  {name: 'state',
  type: "'default' | 'active' | 'visited' | 'queued' | 'dimmed'",
  defaultValue: "'default'",
  description: 'Visual state.'},
  {name: 'badge',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional top badge (e.g. distance).'},
  ],
  },
  {
    id: 'math-graph-edge',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphEdge',
  filePath: 'src/lib/domains/math/fastgraph/GraphCanvas.tsx',
  summary: 'Directed or undirected graph edge with Bezier curve offset, weight halo label, and algorithm state.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GraphCanvasDemo,
  usageCode: `<GraphEdge from="A" to="B" weight={3} directed state="selected" />`,
  props: [
      {name: 'from',
  type: 'string',
  defaultValue: 'required',
  description: 'Source node id.'},
  {name: 'to',
  type: 'string',
  defaultValue: 'required',
  description: 'Target node id.'},
  {name: 'weight',
  type: 'number | string',
  defaultValue: 'undefined',
  description: 'Edge weight label.'},
  {name: 'directed',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render arrowhead.'},
  ],
  },
  {
    id: 'math-graph-algorithm-player',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphAlgorithmView',
  filePath: 'src/lib/domains/math/fastgraph/GraphAlgorithmView.tsx',
  summary: 'Step-by-step animated graph algorithm player (BFS, DFS, Dijkstra, Bellman-Ford, MST, Euler).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GraphCanvasDemo,
  usageCode: `<GraphAlgorithmView nodes={nodes} edges={edges} steps={steps} directed stepFrames={30} />`,
  props: [
      {name: 'nodes',
  type: 'GraphNodeData[]',
  defaultValue: 'required',
  description: 'Vertices.'},
  {name: 'edges',
  type: 'GraphEdgeData[]',
  defaultValue: 'required',
  description: 'Edges.'},
  {name: 'steps',
  type: 'GraphAlgorithmStep[]',
  defaultValue: 'required',
  description: 'Ordered trace steps.'},
  ],
  },
  {
    id: 'math-min-heap-queue-view',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphMinHeapView',
  filePath: 'src/lib/domains/math/fastgraph/GraphMinHeapView.tsx',
  summary: 'Priority Queue / Min-Heap / BFS Queue / DFS Stack visualizer paired with graph algorithms.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: MinHeapQueueViewDemo,
  usageCode: `<GraphMinHeapView title="MinHeap" mode="min-heap" items={[{id: 'B',
  label: 'B',
  priority: 3,
  state: 'active'}]} />`,
  props: [
      {name: 'items',
  type: 'MinHeapQueueItem[]',
  defaultValue: 'required',
  description: 'Queue items.'},
  {name: 'mode',
  type: "'min-heap' | 'queue' | 'stack'",
  defaultValue: "'min-heap'",
  description: 'Structure label.'},
  ],
  },
  {
    id: 'math-flow-network-view',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphFlowNetworkView',
  filePath: 'src/lib/domains/math/fastgraph/GraphFlowNetworkView.tsx',
  summary: 'Max-flow / min-cut directed network visualizer with flow/capacity labels and augmenting path highlights.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FlowNetworkViewDemo,
  usageCode: `<GraphFlowNetworkView nodes={nodes} edges={edges} augmentingEdgeIds={['S-A',
  'A-C',
  'C-T']} />`,
  props: [
      {name: 'nodes',
  type: 'GraphNodeData[]',
  defaultValue: 'required',
  description: 'Network vertices.'},
  {name: 'edges',
  type: 'FlowEdgeData[]',
  defaultValue: 'required',
  description: 'Flow/capacity edges.'},
  {name: 'augmentingEdgeIds',
  type: 'string[]',
  defaultValue: '[]',
  description: 'Highlighted augmenting path edges.'},
  ],
  },
  {
    id: 'math-bipartite-graph-view',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphBipartiteView',
  filePath: 'src/lib/domains/math/fastgraph/GraphBipartiteView.tsx',
  summary: 'Two-column bipartite graph layout with maximum matching and augmenting path highlights.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: BipartiteGraphViewDemo,
  usageCode: `<GraphBipartiteView leftNodes={left} rightNodes={right} edges={edges} matchedEdgeIds={['U1-V1']} />`,
  props: [
      {name: 'leftNodes',
  type: '{ id: string; label?: string }[]',
  defaultValue: 'required',
  description: 'Left partition.'},
  {name: 'rightNodes',
  type: '{ id: string; label?: string }[]',
  defaultValue: 'required',
  description: 'Right partition.'},
  {name: 'matchedEdgeIds',
  type: 'string[]',
  defaultValue: '[]',
  description: 'Selected matching edges.'},
  ],
  },
  {
    id: 'math-tree-hierarchy-view',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphTreeHierarchyView',
  filePath: 'src/lib/domains/math/fastgraph/GraphTreeHierarchyView.tsx',
  summary: 'Top-down BFS tree layout with diameter/centroid highlights and optional Prüfer code badge.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TreeHierarchyViewDemo,
  usageCode: `<GraphTreeHierarchyView rootId="1" nodes={nodes} edges={edges} pruferCode={[2,
  2,
  1,
  3]} />`,
  props: [
      {name: 'rootId',
  type: 'string',
  defaultValue: 'required',
  description: 'Root node id.'},
  {name: 'nodes',
  type: '{ id: string; label?: string }[]',
  defaultValue: 'required',
  description: 'Tree nodes.'},
  {name: 'pruferCode',
  type: '(string | number)[]',
  defaultValue: 'undefined',
  description: 'Optional Prüfer code.'},
  ],
  },
  {
    id: 'math-disjoint-set-visualizer',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphDisjointSetView',
  filePath: 'src/lib/domains/math/fastgraph/GraphDisjointSetView.tsx',
  summary: 'Disjoint Set Union (DSU) component clusters with active query/union pair highlights.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DisjointSetVisualizerDemo,
  usageCode: `<GraphDisjointSetView groups={[{root: '1',
  members: ['1',
  '2',
  '4']}]} activePair={['2',
  '5']} />`,
  props: [
      {name: 'groups',
  type: 'DisjointSetGroup[]',
  defaultValue: 'required',
  description: 'DSU clusters.'},
  {name: 'activePair',
  type: '[string, string]',
  defaultValue: 'undefined',
  description: 'Active union/find pair.'},
  ],
  },
  {
    id: 'math-two-sat-implication-view',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphTwoSatView',
  filePath: 'src/lib/domains/math/fastgraph/GraphTwoSatView.tsx',
  summary: '2-SAT implication graph with positive/negative literal rows and truth assignment badges.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TwoSatImplicationViewDemo,
  usageCode: `<GraphTwoSatView variables={['x_1',
  'x_2']} edges={[{from: '!x_1',
  to: 'x_2'}]} assignment={{x_1: true,
  x_2: true}} />`,
  props: [
      {name: 'variables',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Base variable names.'},
  {name: 'edges',
  type: 'TwoSatClauseEdge[]',
  defaultValue: 'required',
  description: 'Implication edges.'},
  {name: 'assignment',
  type: 'Record<string, boolean>',
  defaultValue: 'undefined',
  description: 'Truth assignment.'},
  ],
  },
  {
    id: 'math-grid-tiling-board',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GraphGridTilingView',
  filePath: 'src/lib/domains/math/fastgraph/GraphGridTilingView.tsx',
  summary: 'Animated R x C grid tiling board with blocked cells and sequential domino/polyomino placements.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GridTilingBoardDemo,
  usageCode: `<GraphGridTilingView rows={4} cols={4} blockedCells={[[0,
  0]]} tiles={tiles} />`,
  props: [
      {name: 'rows',
  type: 'number',
  defaultValue: 'required',
  description: 'Grid row count.'},
  {name: 'cols',
  type: 'number',
  defaultValue: 'required',
  description: 'Grid column count.'},
  {name: 'tiles',
  type: 'GridTilePlacement[]',
  defaultValue: 'required',
  description: 'Tile placements.'},
  ],
  },
  {
    id: 'math-geo-angle',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'GeoAngle',
  filePath: 'src/lib/domains/math/fastgeo/layers/GeoAngle.tsx',
  summary: 'Draws right-angle squares or single/multi-arc angle markers with bisector LaTeX labels.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GeoAngleDemo,
  usageCode: `<GeoAngle vertex={[0,
  0]} rayA={[5,
  0]} rayB={[2.5,
  3.8]} arcs={1} label="\\widehat{B}" />`,
  props: [
      {name: 'vertex',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Angle vertex coordinates.'},
  {name: 'rayA',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Point on first ray.'},
  {name: 'rayB',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Point on second ray.'},
  {name: 'isRightAngle',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render perpendicular square symbol.'},
  {name: 'arcs',
  type: '1 | 2 | 3',
  defaultValue: '1',
  description: 'Number of concentric congruence arcs.'},
  ],
  },
  {
    id: 'math-probability-tree',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'StatProbabilityTree',
  filePath: 'src/lib/domains/math/standalone/StatProbabilityTree.tsx',
  summary: 'Level-animated probability tree (Cây xác suất) for conditional probability and Bayes theorem lessons.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ProbabilityTreeDemo,
  usageCode: `import {StatProbabilityTree} from '@lib/math';

export const Example = () => (
  <StatProbabilityTree
    branches={[
      {
        id: 'A',
  label: 'A',
  edgeLabel: '0{,
  }6',
  highlight: true,
  children: [
          {id: 'AB',
  label: 'B',
  edgeLabel: '0{,
  }8',
  terminalLabel: 'P(A\\\\cap B) = 0{,
  }48',
  highlight: true},
  {id: 'ABc',
  label: '\\\\overline{B}',
  edgeLabel: '0{,
  }2'},
  ],
  },
  ]}
  />
);`,
  props: [
      {name: 'branches',
  type: 'ProbabilityNode[]',
  defaultValue: 'required',
  description: 'Recursive tree nodes with edgeLabel, terminalLabel, and highlight.'},
  {name: 'rootLabel',
  type: 'string',
  defaultValue: "'\\\\Omega'",
  description: 'LaTeX label inside the root node.'},
  {name: 'orientation',
  type: "'horizontal' | 'vertical'",
  defaultValue: "'horizontal'",
  description: 'Tree growth direction.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '20',
  description: 'Frame stagger between tree depth levels.'},
  ],
  },
  {
    id: 'math-space-3d-canvas',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'Space3DCanvas',
  filePath: 'src/lib/domains/math/space3d/Space3DCanvas.tsx',
  summary: 'Pure inline-SVG 3D projection stage supporting Vietnamese textbook Cavalier oblique and animated Orbit perspective.',
  durationInFrames: 72,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: Space3DCanvasDemo,
  usageCode: `import {SpacePolyhedron3D,
  Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas projection="cavalier" scale={96}>
    <SpacePolyhedron3D preset="pyramid-quad" params={{a: 2.8,
  b: 3.4,
  h: 3.4,
  apexAt: 'A'}} />
  </Space3DCanvas>
);`,
  props: [
      {name: 'projection',
  type: "'cavalier' | 'orbit'",
  defaultValue: "'cavalier'",
  description: 'Textbook oblique or yaw/pitch orbit camera.'},
  {name: 'cavalierAngleDeg',
  type: 'number',
  defaultValue: '135',
  description: 'Receding x-axis angle in Cavalier mode.'},
  {name: 'yawDeg / pitchDeg',
  type: 'number',
  defaultValue: '32 / 22',
  description: 'Camera rotation angles in Orbit mode.'},
  {name: 'scale',
  type: 'number',
  defaultValue: '92',
  description: 'Pixels per 3D unit.'},
  ],
  },
  {
    id: 'math-polyhedron-3d',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpacePolyhedron3D',
  filePath: 'src/lib/domains/math/space3d/layers/SpacePolyhedron3D.tsx',
  summary: '3D polyhedron with textbook presets (pyramid-quad, pyramid-tri, prism-tri, box) and automatic dashed hidden-edge detection.',
  durationInFrames: 72,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: Polyhedron3DDemo,
  usageCode: `import {SpacePolyhedron3D,
  Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <SpacePolyhedron3D preset="prism-tri" params={{a: 2.8,
  b: 3.4,
  h: 3.2}} />
  </Space3DCanvas>
);`,
  props: [
      {name: 'preset',
  type: "'pyramid-quad' | 'pyramid-tri' | 'prism-tri' | 'box'",
  defaultValue: "'pyramid-quad'",
  description: 'Built-in standard Vietnamese 3D solid.'},
  {name: 'params',
  type: '{ a?; b?; h?; apexAt? }',
  defaultValue: 'undefined',
  description: 'Dimensions and apex placement (center or vertex A).'},
  {name: 'hiddenEdges',
  type: 'Array<[string, string]>',
  defaultValue: 'auto',
  description: 'Optional manual override for dashed hidden edges.'},
  {name: 'showLabels',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display LaTeX vertex labels.'},
  ],
  },
  {
    id: 'math-space-segment',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpaceSegment',
  filePath: 'src/lib/domains/math/space3d/layers/SpaceSegment.tsx',
  summary: '3D solid, dashed, or altitude line segment with optional projected parallelogram right-angle symbol.',
  durationInFrames: 80,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpaceSegmentDemo,
  usageCode: `import {SpacePolyhedron3D,
  Space3DCanvas,
  SpaceSegment} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <SpacePolyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
    <SpaceSegment
      from={[1.4,
  -1.7,
  3.4]}
      to={[1.4,
  -1.7,
  0]}
      kind="altitude"
      showRightAngle
      rightAngleRef={[1.4,
  1.7,
  0]}
      label="SA \\perp (ABCD)"
    />
  </Space3DCanvas>
);`,
  props: [
      {name: 'from / to',
  type: 'Point3D | [number, number, number]',
  defaultValue: 'required',
  description: '3D endpoint coordinates.'},
  {name: 'kind',
  type: "'solid' | 'dashed' | 'altitude'",
  defaultValue: "'solid'",
  description: 'Line styling semantic preset.'},
  {name: 'showRightAngle',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw projected 3D right-angle parallelogram at `to`.'},
  {name: 'rightAngleRef',
  type: 'Point3D | [number, number, number]',
  defaultValue: 'undefined',
  description: 'Second direction point defining the perpendicular plane direction.'},
  ],
  },
  {
    id: 'math-space-plane-slice',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpacePlaneSlice',
  filePath: 'src/lib/domains/math/space3d/layers/SpacePlaneSlice.tsx',
  summary: 'Translucent cross-section polygon (Thiết diện) inside Space3DCanvas with boundary outline and LaTeX label.',
  durationInFrames: 78,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpacePlaneSliceDemo,
  usageCode: `import {SpacePolyhedron3D,
  Space3DCanvas,
  SpacePlaneSlice} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <SpacePolyhedron3D preset="pyramid-quad" />
    <SpacePlaneSlice
      points={[[0.7,
  -0.85,
  1.75],
  [0.7,
  0.85,
  1.75],
  [-0.7,
  0.85,
  1.75],
  [-0.7,
  -0.85,
  1.75]]}
      label="(P)"
    />
  </Space3DCanvas>
);`,
  props: [
      {name: 'points',
  type: 'Array<Point3D | [number, number, number]>',
  defaultValue: 'required',
  description: 'Ordered 3D vertices of the cross-section polygon.'},
  {name: 'dashedBorder',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render cross-section boundary dashed.'},
  {name: 'label',
  type: 'string',
  defaultValue: 'undefined',
  description: 'LaTeX plane label placed at centroid.'},
  ],
  },
  {
    id: 'math-dihedral-angle-marker',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpaceDihedralAngleMarker',
  filePath: 'src/lib/domains/math/space3d/layers/SpaceDihedralAngleMarker.tsx',
  summary: '3D spherical-arc angle marker for dihedral plane angles (Góc phẳng nhị diện) and line-plane angles.',
  durationInFrames: 84,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DihedralAngleMarkerDemo,
  usageCode: `import {SpaceDihedralAngleMarker,
  SpacePolyhedron3D,
  Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas>
    <SpacePolyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
    <SpaceDihedralAngleMarker
      apex={[1.4,
  1.7,
  0]}
      ray1={[1.4,
  -1.7,
  0]}
      ray2={[1.4,
  -1.7,
  3.4]}
      label="\\varphi"
    />
  </Space3DCanvas>
);`,
  props: [
      {name: 'apex',
  type: 'Point3D | [number, number, number]',
  defaultValue: 'required',
  description: 'Vertex on the dihedral edge.'},
  {name: 'ray1 / ray2',
  type: 'Point3D | [number, number, number]',
  defaultValue: 'required',
  description: 'Points along the two perpendicular rays.'},
  {name: 'radius',
  type: 'number',
  defaultValue: '0.72',
  description: 'Arc radius in 3D units.'},
  {name: 'label',
  type: 'string',
  defaultValue: "'\\\\varphi'",
  description: 'LaTeX angle label.'},
  ],
  },
  {
    id: 'math-oxyz-axes',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'SpaceOxyzAxes',
  filePath: 'src/lib/domains/math/space3d/layers/SpaceOxyzAxes.tsx',
  summary: 'Cartesian 3D coordinate axes Ox, Oy, Oz with optional unit vectors i, j, k and orbit camera rotation.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: OxyzAxesDemo,
  usageCode: `import {SpaceOxyzAxes,
  Space3DCanvas} from '@lib/math';

export const Example = () => (
  <Space3DCanvas projection="orbit" yawDeg={36} pitchDeg={22}>
    <SpaceOxyzAxes axisLength={3.1} showUnitVectors showNegativeAxes />
  </Space3DCanvas>
);`,
  props: [
      {name: 'axisLength',
  type: 'number',
  defaultValue: '3.2',
  description: 'Length of positive Ox, Oy, Oz axes in 3D units.'},
  {name: 'showUnitVectors',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render unit basis vectors i, j, k.'},
  {name: 'showNegativeAxes',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw dashed negative ray extensions.'},
  ],
  },
  {
    id: 'math-riemann-sum',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcRiemannSum',
  filePath: 'src/lib/domains/math/fastcalc/layers/CalcRiemannSum.tsx',
  summary: 'Left, right, midpoint, and trapezoid Riemann sums with optional multi-stage subdivision convergence.',
  durationInFrames: 110,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RiemannSumDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcRiemannSum} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-0.4,
  2.6]} yDomain={[-0.5,
  4.8]}>
    <CalcRiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4,
  8,
  16,
  32]} method="midpoint" />
    <CalcAnimatedCurve fn={(x) => x * x} fromX={0} toX={2.3} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn',
  type: '(x: number) => number',
  defaultValue: 'required',
  description: 'Integrand function y = f(x).'},
  {name: 'fromX / toX',
  type: 'number',
  defaultValue: 'required',
  description: 'Integration interval endpoints.'},
  {name: 'subdivisions',
  type: 'number | number[]',
  defaultValue: '8',
  description: 'Fixed n or animated progression array e.g. [4, 8, 16, 32].'},
  {name: 'method',
  type: "'left' | 'right' | 'midpoint' | 'trapezoid'",
  defaultValue: "'left'",
  description: 'Quadrature rule.'},
  ],
  },
  {
    id: 'math-cobweb-plot',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcCobwebPlot',
  filePath: 'src/lib/domains/math/fastcalc/CalcCobwebPlot.tsx',
  summary: 'Animated cobweb staircase diagram (Đồ thị mạng nhện) for recursive sequences u_{n+1} = f(u_n) on CalcCoordinatePlane.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CobwebPlotDemo,
  usageCode: `import {CalcAnimatedCurve,
  CalcCobwebPlot,
  CalcCoordinatePlane} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-0.4,
  3.2]} yDomain={[-0.4,
  3.2]} aspectRatio="equal">
    <CalcAnimatedCurve fn={(x) => Math.sqrt(2 + x)} fromX={-1.5} toX={3.1} />
    <CalcCobwebPlot fn={(x) => Math.sqrt(2 + x)} u0={0.3} steps={5} />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn',
  type: '(x: number) => number',
  defaultValue: 'required',
  description: 'Recurrence function f in u_{n+1} = f(u_n).'},
  {name: 'u0',
  type: 'number',
  defaultValue: 'required',
  description: 'Initial sequence term u_0.'},
  {name: 'steps',
  type: 'number',
  defaultValue: '6',
  description: 'Number of cobweb iterations.'},
  {name: 'showDiagonal',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dashed reference line y = x.'},
  ],
  },
  {
    id: 'math-venn-diagram',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'StatVennDiagram',
  filePath: 'src/lib/domains/math/standalone/StatVennDiagram.tsx',
  summary: '2-set or 3-set Venn diagram with exact SVG clip/mask operation highlighting and inclusion-exclusion cardinality labels.',
  durationInFrames: 72,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VennDiagramDemo,
  usageCode: `import {StatVennDiagram} from '@lib/math';

export const Example = () => (
  <StatVennDiagram
    sets={[{id: 'A',
  label: 'A'},
  {id: 'B',
  label: 'B'},
  {id: 'C',
  label: 'C'}]}
    highlightRegion="A_AND_B_AND_C"
    regionLabels={{onlyA: '12',
  onlyB: '15',
  center: '3'}}
  />
);`,
  props: [
      {name: 'sets',
  type: 'VennSetInput[]',
  defaultValue: 'required',
  description: 'Array of 2 or 3 set definitions ({ id, label, color? }).'},
  {name: 'highlightRegion',
  type: "'A' | 'B' | 'C' | 'A_AND_B' | 'A_OR_B' | 'A_MINUS_B' | 'B_MINUS_A' | 'A_AND_B_AND_C' | 'ALL'",
  defaultValue: 'undefined',
  description: 'Set expression region to highlight.'},
  {name: 'regionLabels',
  type: 'Record<string, string>',
  defaultValue: '{}',
  description: 'LaTeX labels for onlyA, onlyB, onlyC, AandB, BandC, CandA, center, outside.'},
  ],
  },
  {
    id: 'math-term-grouping',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'AlgTermGrouping',
  filePath: 'src/lib/domains/math/standalone/AlgTermGrouping.tsx',
  summary: 'Curly-brace algebraic term grouping (Nhóm hạng tử / ghép cặp Cô-si) with Vietnamese explanatory notes and LaTeX bounds.',
  durationInFrames: 80,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TermGroupingDemo,
  usageCode: `import {AlgTermGrouping} from '@lib/math';

export const Example = () => (
  <AlgTermGrouping
    groups={[
      {id: 'g1',
  latex: '(x - 1) + \\\\frac{4}{x - 1}',
  annotation: 'Cô-si:',
  annotationMath: '\\\\ge 4',
  highlight: true},
  {id: 'g2',
  operatorBefore: '+',
  latex: '1',
  annotation: 'Hằng số:',
  annotationMath: '= 1',
  position: 'top'},
  ]}
  />
);`,
  props: [
      {name: 'groups',
  type: 'TermGroupItem[]',
  defaultValue: 'required',
  description: 'Expression chunks with optional curly-brace annotation and annotationMath.'},
  {name: 'fontSize',
  type: 'number',
  defaultValue: '38',
  description: 'Base LaTeX font size.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '20',
  description: 'Delay stagger per term group.'},
  ],
  },
  {
    id: 'math-solid-of-revolution',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'CalcSolidOfRevolution',
  filePath: 'src/lib/domains/math/fastcalc/CalcSolidOfRevolution.tsx',
  summary: '2.5D solid of revolution around the x-axis (Khối tròn xoay) inside CalcCoordinatePlane with cross-section ellipses and sweeping disk slice.',
  durationInFrames: 96,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SolidOfRevolutionDemo,
  usageCode: `import {CalcCoordinatePlane,
  CalcSolidOfRevolution} from '@lib/math';

export const Example = () => (
  <CalcCoordinatePlane xDomain={[-0.3,
  2.5]} yDomain={[-2.2,
  2.2]} aspectRatio="equal">
    <CalcSolidOfRevolution
      fn={(x) => 0.4 + 0.55 * Math.sqrt(Math.max(0,
  x))}
      fromX={0}
      toX={2.1}
      sliceAtX={(p) => 0.35 + p * 1.4}
    />
  </CalcCoordinatePlane>
);`,
  props: [
      {name: 'fn / lowerFn',
  type: '(x: number) => number',
  defaultValue: 'required / undefined',
  description: 'Outer and optional inner radius profile curves revolved around Ox.'},
  {name: 'fromX / toX',
  type: 'number',
  defaultValue: 'required',
  description: 'Interval bounds along Ox.'},
  {name: 'ringCount',
  type: 'number',
  defaultValue: '5',
  description: 'Number of 2.5D elliptical cross-section rings.'},
  {name: 'sliceAtX',
  type: 'number | ((p: number) => number)',
  defaultValue: 'undefined',
  description: 'Static or animated disk/washer slice coordinate.'},
  ],
  },
  {
    id: 'math-combinatorial-grid',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'StatCombinatorialGrid',
  filePath: 'src/lib/domains/math/standalone/StatCombinatorialGrid.tsx',
  summary: 'Olympiad m×n combinatorial grid (Lưới tổ hợp / Bàn cờ) with checkerboard shading, cell highlights, and animated lattice paths.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CombinatorialGridDemo,
  usageCode: `import {StatCombinatorialGrid} from '@lib/math';

export const Example = () => (
  <StatCombinatorialGrid
    rows={4}
    cols={6}
    checkerboard
    highlightedCells={[{row: 0,
  col: 0,
  label: 'S'},
  {row: 3,
  col: 5,
  label: 'T'}]}
    paths={[{points: [[0,
  0],
  [2,
  0],
  [2,
  2],
  [6,
  4]],
  label: '\\\\binom{10}{4}'}]}
  />
);`,
  props: [
      {name: 'rows / cols',
  type: 'number',
  defaultValue: 'required',
  description: 'Grid dimensions.'},
  {name: 'checkerboard',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Alternate chessboard cell shading.'},
  {name: 'highlightedCells',
  type: 'GridCellHighlight[]',
  defaultValue: '[]',
  description: 'Cells to highlight with color and LaTeX labels.'},
  {name: 'paths',
  type: 'GridLatticePath[]',
  defaultValue: '[]',
  description: 'Animated lattice paths along [col, row] grid vertices.'},
  ],
  },
  {
    id: 'math-modular-circle',
  libraryId: 'math',
  libraryLabel: 'Math & Coordinates',
  packageName: '@lib/math',
  name: 'AlgModularCircle',
  filePath: 'src/lib/domains/math/standalone/AlgModularCircle.tsx',
  summary: 'Modular arithmetic residue circle (Vòng tròn đồng dư) animating additive steps, multiplication tables, or multiplicative power cycles.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ModularCircleDemo,
  usageCode: `import {AlgModularCircle} from '@lib/math';

export const Example = () => (
  <AlgModularCircle
    modulus={7}
    stepMode="power"
    multiplier={3}
    startValue={1}
    centerLabel="\\\\mathrm{ord}_7(3) = 6"
    highlightResidues={[1]}
  />
);`,
  props: [
      {name: 'modulus',
  type: 'number',
  defaultValue: 'required',
  description: 'Number of residue classes 0..m-1.'},
  {name: 'stepMode',
  type: "'add' | 'multiply' | 'power' | 'custom'",
  defaultValue: "'power'",
  description: 'Rule generating transitions around the circle.'},
  {name: 'multiplier',
  type: 'number',
  defaultValue: '3',
  description: 'Step addend or base multiplier.'},
  {name: 'highlightResidues',
  type: 'number[]',
  defaultValue: '[]',
  description: 'Residue nodes highlighted on the ring.'},
  ],
  },
  {
    id: 'physics-stage',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'PhysicsStage',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/PhysicsStage.tsx',
  summary: 'Meter-to-pixel simulation stage providing origin, nice-scaled grid, arrows, ground/wall hatching, and stage clipping.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PhysicsStageDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <VideoStageLayout>
    <PhysicsStage width={1080} height={680} pixelsPerMeter={110} origin={[220,
  520]} showTicks groundY={0} />
  </VideoStageLayout>
);`,
  props: [
      {name: 'pixelsPerMeter',
  type: 'number',
  defaultValue: '100',
  description: 'Conversion scale from meters to SVG pixels.'},
  {name: 'origin',
  type: '[number, number]',
  defaultValue: '[0.2w, 0.78h]',
  description: 'Origin pixel coordinates inside SVG.'},
  {name: 'showTicks / showArrows',
  type: 'boolean',
  defaultValue: 'false / true',
  description: 'Display niceTickValues axis tick numbers and axis arrowheads.'},
  {name: 'groundY / wallX',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Render hatched textbook ground or vertical wall surface at coordinate.'},
  {name: 'clipStage',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Clip child physics simulations to stage viewport bounds.'},
  ],
  },
  {
    id: 'physics-force-vector',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechForceVector',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechForceVector.tsx',
  summary: 'Spring-animated force vector supporting moving origins, component decomposition, angle arcs, and LaTeX halos.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ForceVectorDemo,
  usageCode: `import {MechForceVector,
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={110}>
    <MechForceVector
      origin={[0,
  0]}
      fx={4.4}
      fy={2.8}
      showComponents
      showAngleArc
      angleLabel="\\theta"
      label="\\vec{F}"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'origin / originAt',
  type: '[number, number] / (t) => [number, number]',
  defaultValue: 'required',
  description: 'Static or time-varying force application point.'},
  {name: 'fx, fy / vectorAt',
  type: 'number / (t) => [number, number]',
  defaultValue: 'required',
  description: 'Static or dynamic force components in meters.'},
  {name: 'showComponents',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw dashed Fx and Fy projections.'},
  {name: 'showAngleArc',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw reference angle arc and angleLabel.'},
  {name: 'anchorMode',
  type: "'tail' | 'tip'",
  defaultValue: "'tail'",
  description: 'Pin arrow tail or tip at origin.'},
  ],
  },
  {
    id: 'physics-vector-sum-diagram',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechVectorSumDiagram',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechVectorSumDiagram.tsx',
  summary: 'Animated parallelogram or tip-to-tail polygon force addition diagram (Tổng hợp lực) with dashed guides and resultant.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VectorSumDiagramDemo,
  usageCode: `import {PhysicsStage,
  MechVectorSumDiagram} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={105} origin={[220,
  520]}>
    <MechVectorSumDiagram
      origin={[0,
  0]}
      vectors={[
        {id: 'f1',
  fx: 4.2,
  fy: 0.9,
  label: '\\\\vec{F}_1'},
  {id: 'f2',
  fx: 1.5,
  fy: 2.8,
  label: '\\\\vec{F}_2'},
  ]}
      resultantLabel="\\\\vec{F}_{hl}"
      mode="parallelogram"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'vectors',
  type: 'VectorSumItem[]',
  defaultValue: 'required',
  description: 'Array of force vectors { fx, fy, label?, color? }.'},
  {name: 'mode',
  type: "'parallelogram' | 'polygon'",
  defaultValue: "'parallelogram'",
  description: 'Parallelogram rule or sequential tip-to-tail polygon rule.'},
  {name: 'resultantLabel',
  type: 'string',
  defaultValue: "'\\vec{F}_{hl}'",
  description: 'LaTeX label for the net resultant force.'},
  {name: 'origin',
  type: '[number, number]',
  defaultValue: '[0, 0]',
  description: 'Application point in meters.'},
  ],
  },
  {
    id: 'physics-trajectory-motion',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechTrajectoryMotion',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechTrajectoryMotion.tsx',
  summary: 'Deterministic kinematics motion r(t) with tangent velocity v(t), acceleration a(t), strobe snapshots, and Ox/Oy projections.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TrajectoryMotionDemo,
  usageCode: `import {PhysicsStage,
  MechTrajectoryMotion} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} pixelsPerMeter={130} timeScale={0.5} groundY={0}>
    <MechTrajectoryMotion
      positionAt={(t) => [3.4 * t,
  6.2 * t - 0.5 * 9.81 * t * t]}
      maxTimeSec={1.26}
      showVelocity
      showAcceleration
      strobeInterval={0.22}
      showProjections
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'positionAt',
  type: '(t: number) => [number, number]',
  defaultValue: 'required',
  description: 'Pure position function in meters at time t.'},
  {name: 'maxTimeSec',
  type: 'number',
  defaultValue: '3',
  description: 'Duration of motion in physical seconds (replaces deprecated maxTime).'},
  {name: 'showVelocity / showAcceleration',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw live tangent v(t) and a(t) vectors attached to projectile.'},
  {name: 'strobeInterval',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Seconds between stroboscopic snapshots along trajectory.'},
  {name: 'showProjections',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Project live point onto Ox and Oy axes.'},
  ],
  },
  {
    id: 'physics-inclined-plane-rig',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechInclinedPlaneRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechInclinedPlaneRig.tsx',
  summary: 'Inclined plane (Mặt phẳng nghiêng) with automatic force decomposition P, Px, Py, N, friction Fms, and optional top pulley.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: InclinedPlaneRigDemo,
  usageCode: `import {MechInclinedPlaneRig} from '@lib/physics';

export const Example = () => (
  <MechInclinedPlaneRig
    angleDeg={30}
    massPosition={0.55}
    blockLabel="m_1"
    frictionCoeff={0.22}
    pulleyAtTop
    hangingMassLabel="m_2"
    showForceDiagram
  />
);`,
  props: [
      {name: 'angleDeg',
  type: 'number',
  defaultValue: 'required',
  description: 'Incline slope angle in degrees (8..72).'},
  {name: 'massPosition',
  type: 'number | ((t: number) => number)',
  defaultValue: '0.56',
  description: 'Normalized position (0..1) up the slope.'},
  {name: 'showForceDiagram',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw P, Px, Py, N (and Fms / T if enabled).'},
  {name: 'frictionCoeff',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Friction coefficient mu displaying F_ms.'},
  {name: 'pulleyAtTop',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Attach pulley at top vertex with hanging mass and tension T.'},
  ],
  },
  {
    id: 'physics-spring-oscillator',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechSpringOscillator',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechSpringOscillator.tsx',
  summary: 'Harmonic spring-mass oscillator supporting horizontal, vertical, and arbitrary incline angles with restoring force/velocity vectors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpringOscillatorDemo,
  usageCode: `import {PhysicsStage,
  MechSpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[180,
  320]} showAxes={false}>
    <MechSpringOscillator anchor={[0,
  0]} restLength={3.8} amplitude={1.2} omega={4.2} showVectors massLabel="m" />
  </PhysicsStage>
);`,
  props: [
      {name: 'anchor',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Wall attachment coordinates in meters.'},
  {name: 'restLength / amplitude / omega',
  type: 'number',
  defaultValue: 'required',
  description: 'Equilibrium length, amplitude, and angular frequency.'},
  {name: 'angleDeg',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional arbitrary axis angle in degrees (e.g. 30 for incline).'},
  {name: 'equilibriumOffset',
  type: 'number',
  defaultValue: '0',
  description: 'Static elongation delta l_0 marking unstretched position l_0.'},
  {name: 'showVectors',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Display restoring force F_kv and velocity v vectors.'},
  ],
  },
  {
    id: 'physics-pendulum-rig',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechPendulumRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechPendulumRig.tsx',
  summary: 'Simple pendulum supporting pegged obstruction (Con lắc vướng đinh) and live tension T & weight P vectors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PendulumRigDemo,
  usageCode: `import {MechPendulumRig,
  PhysicsStage} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[540,
  110]} showAxes={false}>
    <MechPendulumRig pivot={[0,
  0]} length={3.3} pegDistanceBelowPivot={1.75} maxAngleRad={0.44} omega={3.4} showForces />
  </PhysicsStage>
);`,
  props: [
      {name: 'pivot',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Pivot coordinates in meters.'},
  {name: 'length',
  type: 'number',
  defaultValue: 'required',
  description: 'String length in meters.'},
  {name: 'pegDistanceBelowPivot',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional peg distance below pivot catching string on negative swing.'},
  {name: 'showForces',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Render dynamic gravity P and tension T vectors on bob.'},
  {name: 'angleLabel',
  type: 'string',
  defaultValue: "'\\theta(t)'",
  description: 'LaTeX angle label.'},
  ],
  },
  {
    id: 'physics-phasor-diagram',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WavePhasorDiagram',
  filePath: 'src/lib/domains/physics/standalone/WavePhasorDiagram.tsx',
  summary: 'Fresnel trigonometric phasor circle (Vòng tròn pha) with rotating vectors, resultant sum, shaded angular sector, and Ox projection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PhasorDiagramDemo,
  usageCode: `import {WavePhasorDiagram} from '@lib/physics';

export const Example = () => (
  <WavePhasorDiagram
    showResultant
    highlightSector={[0,
  Math.PI / 3]}
    phasors={[
      {id: 'x1',
  amplitude: 3,
  omega: Math.PI * 0.7,
  phase0: Math.PI / 6,
  label: 'x_1'},
  {id: 'x2',
  amplitude: 2.2,
  omega: Math.PI * 0.7,
  phase0: -Math.PI / 3,
  label: 'x_2'},
  ]}
  />
);`,
  props: [
      {name: 'phasors',
  type: 'PhasorVector[]',
  defaultValue: 'required',
  description: 'List of rotating phasors { id, amplitude, omega, phase0, label?, color? }.'},
  {name: 'showResultant',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Compute and display parallelogram resultant phasor.'},
  {name: 'showProjectionAxis',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Drop dashed perpendiculars onto horizontal Ox axis.'},
  {name: 'highlightSector',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Shade angular interval [phi1, phi2] in radians.'},
  ],
  },
  {
    id: 'physics-energy-bar-gauge',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoEnergyBarGauge',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoEnergyBarGauge.tsx',
  summary: 'Real-time mechanical energy bar gauge displaying kinetic (W_đ), potential (W_t), and total mechanical energy (W).',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: EnergyBarGaugeDemo,
  usageCode: `import {ThermoEnergyBarGauge,
  PhysicsStage,
  MechSpringOscillator} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={640} origin={[120,
  320]} showAxes={false}>
    <MechSpringOscillator anchor={[0,
  0]} restLength={3.2} amplitude={1.1} omega={Math.PI} showVectors />
    <ThermoEnergyBarGauge omega={Math.PI} amplitude={1.1} x={760} y={190} />
  </PhysicsStage>
);`,
  props: [
      {name: 'omega / amplitude / phase',
  type: 'number',
  defaultValue: 'Math.PI / 1 / 0',
  description: 'Simple harmonic oscillator parameters for automatic W_đ and W_t.'},
  {name: 'kineticFn / potentialFn',
  type: '(t: number) => number',
  defaultValue: 'undefined',
  description: 'Optional custom energy functions overriding SHM defaults.'},
  {name: 'x / y',
  type: 'number',
  defaultValue: '0',
  description: 'SVG offset coordinates when placed inside PhysicsStage.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Cơ năng'",
  description: 'Header text above bar gauge.'},
  ],
  },
  {
    id: 'physics-wave-visualizer',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveVisualizer',
  filePath: 'src/lib/domains/physics/standalone/WaveVisualizer.tsx',
  summary: 'Traveling transverse wave y(x, t) = A sin(kx - omega t) with oscillating medium particles.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: WaveVisualizerDemo,
  usageCode: `import {PhysicsStage,
  WaveVisualizer} from '@lib/physics';

export const Example = () => (
  <PhysicsStage width={1080} height={680} origin={[120,
  340]} showAxes={false}>
    <WaveVisualizer
      amplitude={1.35}
      wavelength={3.2}
      frequency={0.8}
      xRange={[0,
  8.4]}
      label="y(x,
  t) = A\\sin(kx - \\omega t)"
    />
  </PhysicsStage>
);`,
  props: [
      {name: 'amplitude',
  type: 'number',
  defaultValue: 'required',
  description: 'Wave amplitude A in meters.'},
  {name: 'wavelength',
  type: 'number',
  defaultValue: 'required',
  description: 'Spatial wavelength in meters.'},
  {name: 'frequency',
  type: 'number',
  defaultValue: 'required',
  description: 'Temporal frequency in Hz.'},
  {name: 'xRange',
  type: '[number, number]',
  defaultValue: 'required',
  description: 'Horizontal span [minX, maxX] in meters.'},
  {name: 'showParticles',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render medium particles oscillating vertically.'},
  ],
  },
  {
    id: 'physics-standing-wave',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveStanding',
  filePath: 'src/lib/domains/physics/standalone/WaveStanding.tsx',
  summary: 'Standing wave (Sóng dừng) supporting fixed-fixed & fixed-free boundaries, amplitude envelope, nodes, antinodes, and lambda/2 markers.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: StandingWaveDemo,
  usageCode: `import {WaveStanding} from '@lib/physics';

export const Example = () => (
  <WaveStanding
    boundary="fixed-fixed"
    harmonics={3}
    amplitude={1.25}
    omega={4.2}
    length={8.4}
    label="\\ell = 3\\frac{\\lambda}{2}"
  />
);`,
  props: [
      {name: 'boundary',
  type: "'fixed-fixed' | 'fixed-free'",
  defaultValue: "'fixed-fixed'",
  description: 'Two clamped ends vs one clamped + one free ring end.'},
  {name: 'harmonics',
  type: 'number',
  defaultValue: '3',
  description: 'Harmonic order k (loops for fixed-fixed, (2k-1) quarter-waves for fixed-free).'},
  {name: 'showEnvelope / showNodes',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display dashed amplitude envelope and Node (N) / Antinode (B) markers.'},
  {name: 'showWavelengthMarkers',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Annotate lambda/2 or lambda/4 bracket.'},
  ],
  },
  {
    id: 'physics-wave-interference-2d',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveInterference2D',
  filePath: 'src/lib/domains/physics/standalone/WaveInterference2D.tsx',
  summary: '2D two-source interference (Giao thoa sóng S1, S2) with concentric wavefronts, constructive/destructive hyperbolas, and probe point M.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: WaveInterference2DDemo,
  usageCode: `import {WaveInterference2D} from '@lib/physics';

export const Example = () => (
  <WaveInterference2D
    sourceDistance={4.4}
    wavelength={1.0}
    frequency={0.75}
    probePoint={[1.05,
  1.9]}
    probeLabel="M"
  />
);`,
  props: [
      {name: 'sourceDistance',
  type: 'number',
  defaultValue: '4.4',
  description: 'Separation between coherent sources S1 and S2 in meters.'},
  {name: 'wavelength / frequency',
  type: 'number',
  defaultValue: '1.0 / 0.75',
  description: 'Wavelength and source oscillation frequency.'},
  {name: 'phaseDiffRad',
  type: 'number',
  defaultValue: '0',
  description: 'Initial phase difference delta phi between S2 and S1.'},
  {name: 'probePoint',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Optional observation point M showing path lengths d1 and d2.'},
  ],
  },
  {
    id: 'physics-electric-circuit',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmElectricCircuit',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmElectricCircuit.tsx',
  summary: 'Animated IEC/VN schematic circuit supporting batteries, AC sources, RLC components, meters, glowing bulbs, and timed switches.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ElectricCircuitDemo,
  usageCode: `import {EmElectricCircuit} from '@lib/physics';

export const Example = () => (
  <EmElectricCircuit
    branches={[
      {id: 'src',
  from: [0,
  0],
  to: [0,
  2],
  type: 'battery',
  label: '(E,
  r)',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'sw',
  from: [0,
  2],
  to: [2,
  2],
  type: 'switch',
  label: 'K',
  switchClosed: (t) => t > 0.6},
  {id: 'bulb',
  from: [2,
  2],
  to: [2,
  0],
  type: 'bulb',
  label: '\\\\text{Đ}',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  {id: 'res',
  from: [2,
  0],
  to: [0,
  0],
  type: 'resistor',
  label: 'R',
  current: (t) => (t > 0.6 ? 1.2 : 0)},
  ]}
  />
);`,
  props: [
      {name: 'branches',
  type: 'CircuitBranch[]',
  defaultValue: 'required',
  description: 'Graph branches with from/to coordinates, element type, label, and optional dynamic current/switch state.'},
  {name: 'resistorStyle',
  type: "'iec' | 'zigzag'",
  defaultValue: "'iec'",
  description: 'Rectangular IEC/SGK resistor or zig-zag resistor symbol.'},
  {name: 'showChargeFlow',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Animate moving charge dots when current != 0.'},
  {name: 'showJunctions',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render solder dots at nodes with >= 3 connected branches.'},
  ],
  },
  {
    id: 'physics-rlc-phasor',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmRlcPhasor',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmRlcPhasor.tsx',
  summary: 'AC RLC voltage phasor diagram (Giản đồ vector xoay chiều) with origin or polygon modes, phase angle phi, and resonance detection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RlcPhasorDemo,
  usageCode: `import {EmRlcPhasor} from '@lib/physics';

export const Example = () => (
  <EmRlcPhasor
    ur={110}
    ul={95}
    uc={(t) => Math.max(40,
  165 - 35 * t)}
    mode="origin"
    scalePxPerUnit={1.75}
  />
);`,
  props: [
      {name: 'ur / ul / uc',
  type: 'number | ((t: number) => number)',
  defaultValue: 'required',
  description: 'Static or time-varying RMS voltages U_R, U_L, U_C.'},
  {name: 'mode',
  type: "'origin' | 'polygon'",
  defaultValue: "'origin'",
  description: 'Draw component phasors from origin O or tip-to-tail polygon.'},
  {name: 'showResonanceBadge',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Highlight when U_L == U_C (resonance).' },
  {name: 'scalePxPerUnit',
  type: 'number',
  defaultValue: '2.4',
  description: 'Pixels per volt unit.'},
  ],
  },
  {
    id: 'physics-field-lines-2d',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmFieldLines2D',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmFieldLines2D.tsx',
  summary: '2D electromagnetic field visualizer: RK2 electrostatic streamlines for point charges or uniform B-field Lorentz cyclotron motion.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FieldLines2DDemo,
  usageCode: `import {EmFieldLines2D} from '@lib/physics';

export const Example = () => (
  <EmFieldLines2D
    mode="magnetic-uniform"
    magneticDirection="cross"
    magneticStrengthB={1.4}
    particles={[{id: 'q1',
  x0: 0,
  y0: -1.4,
  vx0: 2.2,
  vy0: 0,
  q: 1,
  m: 1,
  label: 'q > 0'}]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'electrostatic' | 'magnetic-uniform'",
  defaultValue: "'electrostatic'",
  description: 'Electrostatic RK2 field lines or uniform B-field with cyclotron particles.'},
  {name: 'charges',
  type: 'ElectricChargePoint[]',
  defaultValue: 'dipole',
  description: 'Point charges { x, y, q, label? } for electrostatic mode.'},
  {name: 'magneticDirection / magneticStrengthB',
  type: "'cross' | 'dot' / number",
  defaultValue: "'cross' / 1.5",
  description: 'Uniform B-field orientation and strength.'},
  {name: 'particles',
  type: 'MagneticParticleConfig[]',
  defaultValue: '1 particle',
  description: 'Charged particles orbiting under Lorentz force F_L.'},
  ],
  },
  {
    id: 'physics-gas-piston-chamber',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoGasPistonChamber',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoGasPistonChamber.tsx',
  summary: 'Ideal gas cylinder & piston (Vật lý Nhiệt 12 GDPT 2018) with deterministic elastic molecules scaled by sqrt(T) and live p-V-T gauges.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GasPistonChamberDemo,
  usageCode: `import {ThermoGasPistonChamber} from '@lib/physics';

export const Example = () => (
  <ThermoGasPistonChamber
    volumeAt={(t) => 0.72 - 0.24 * Math.sin(1.4 * t)}
    temperatureAt={(t) => 300 + 180 * Math.max(0,
  Math.sin(1.4 * t))}
    heatFlux="heating"
  />
);`,
  props: [
      {name: 'volumeAt',
  type: 'number | ((t: number) => number)',
  defaultValue: 'animated',
  description: 'Normalized chamber height ratio (0.28..1.0).'},
  {name: 'temperatureAt',
  type: 'number | ((t: number) => number)',
  defaultValue: '320',
  description: 'Gas temperature in Kelvin controlling molecular thermal speed.'},
  {name: 'thermalWall / heatFlux',
  type: "'conductive' | 'adiabatic' / 'heating' | 'cooling' | 'none'",
  defaultValue: "'conductive' / 'none'",
  description: 'Wall insulation style and heat arrow indicator.'},
  {name: 'showGauges',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live p, V, T state readout card.'},
  ],
  },
  {
    id: 'physics-thermo-cycle-diagram',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'ThermoCycleDiagram',
  filePath: 'src/lib/domains/physics/fastthermodynamics/ThermoCycleDiagram.tsx',
  summary: 'Thermodynamic cycle plotter (p-V, p-T, V-T) supporting isothermal, adiabatic, isobaric, and isochoric curves with work shading.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ThermoCycleDiagramDemo,
  usageCode: `import {ThermoCycleDiagram} from '@lib/physics';

export const Example = () => (
  <ThermoCycleDiagram
    diagramType="pV"
    states={[
      {id: '1',
  label: '1',
  x: 2.0,
  y: 4.5},
  {id: '2',
  label: '2',
  x: 5.0,
  y: 1.8},
  {id: '3',
  label: '3',
  x: 6.5,
  y: 1.2},
  {id: '4',
  label: '4',
  x: 2.6,
  y: 3.1},
  ]}
    processes={[
      {from: '1',
  to: '2',
  kind: 'isothermal'},
  {from: '2',
  to: '3',
  kind: 'adiabatic'},
  {from: '3',
  to: '4',
  kind: 'isothermal'},
  {from: '4',
  to: '1',
  kind: 'adiabatic'},
  ]}
  />
);`,
  props: [
      {name: 'diagramType',
  type: "'pV' | 'pT' | 'VT'",
  defaultValue: "'pV'",
  description: 'Thermodynamic coordinate plane selection.'},
  {name: 'states',
  type: 'ThermoStateNode[]',
  defaultValue: 'required',
  description: 'Corner equilibrium states { id, label, x, y }.'},
  {name: 'processes',
  type: 'ThermoProcessEdge[]',
  defaultValue: 'required',
  description: 'Cycle edges specifying kind: isothermal | adiabatic | isobaric | isochoric.'},
  {name: 'showWorkArea / animateTracer',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Shade enclosed cycle area and animate state tracer dot.'},
  {name: 'cyclePeriodSec',
  type: 'number',
  defaultValue: '4',
  description: 'Cycle loop period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
  ],
  },
  {
    id: 'physics-ray-optics-bench',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'OpticsRayBench',
  filePath: 'src/lib/domains/physics/standalone/OpticsRayBench.tsx',
  summary: 'Converging/diverging thin lens optical bench tracing 3 principal light rays and automatic real/virtual image AB -> A\'B\'.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RayOpticsBenchDemo,
  usageCode: `import {OpticsRayBench} from '@lib/physics';

export const Example = () => (
  <OpticsRayBench
    lensType="converging"
    focalLength={2.0}
    objectDistance={(t) => 3.6 - 0.55 * t}
    objectHeight={1.3}
  />
);`,
  props: [
      {name: 'lensType',
  type: "'converging' | 'diverging'",
  defaultValue: "'converging'",
  description: 'Converging convex or diverging concave thin lens.'},
  {name: 'focalLength',
  type: 'number',
  defaultValue: '2.0',
  description: 'Focal length magnitude |f| in bench units.'},
  {name: 'objectDistance',
  type: 'number | ((t: number) => number)',
  defaultValue: '3.2',
  description: 'Object distance d > 0 from optical center O.'},
  {name: 'showRays',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw 3 principal rays and virtual backward extensions.'},
  ],
  },
  {
    id: 'physics-young-slit-pattern',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'WaveYoungSlitPattern',
  filePath: 'src/lib/domains/physics/standalone/WaveYoungSlitPattern.tsx',
  summary: 'Young double-slit light interference (Giao thoa khe Y-âng) with optical path geometry and monochromatic or rainbow white-light fringe bands.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: YoungSlitPatternDemo,
  usageCode: `import {WaveYoungSlitPattern} from '@lib/physics';

export const Example = () => (
  <WaveYoungSlitPattern
    mode="monochromatic"
    wavelengthNm={532}
    slitSeparationMm={1.0}
    screenDistanceM={2.0}
    probeFringeOrder={(t) => 0.8 + 0.55 * t}
  />
);`,
  props: [
      {name: 'mode',
  type: "'monochromatic' | 'white-light'",
  defaultValue: "'monochromatic'",
  description: 'Single-wavelength spectral color or full white-light rainbow fringes.'},
  {name: 'wavelengthNm',
  type: 'number',
  defaultValue: '632',
  description: 'Optical wavelength in nm (380..750).'},
  {name: 'probeFringeOrder',
  type: 'number | ((t: number) => number)',
  defaultValue: '2.0',
  description: 'Observation point x_M in multiples of fringe spacing i.'},
  {name: 'showFormulaCard',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display fringe spacing i = lambda D / a summary card.'},
  ],
  },
  {
    id: 'physics-electromagnetic-induction',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'EmInduction',
  filePath: 'src/lib/domains/physics/fastelectromagnetics/EmInduction.tsx',
  summary: 'Sliding conductor MN in uniform magnetic field B illustrating Lenz\'s law induced current I_c, braking force F_t, and flux readout.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ElectromagneticInductionDemo,
  usageCode: `import {EmInduction} from '@lib/physics';

export const Example = () => (
  <EmInduction
    magneticDirection="cross"
    magneticStrengthB={0.85}
    railSeparationL={0.5}
    resistanceR={2.0}
    rodVelocity={1.5}
  />
);`,
  props: [
      {name: 'magneticDirection',
  type: "'cross' | 'dot'",
  defaultValue: "'cross'",
  description: 'Magnetic field into plane (cross) or out of plane (dot).'},
  {name: 'rodVelocity',
  type: 'number | ((t: number) => number)',
  defaultValue: '1.6',
  description: 'Conductor rod velocity along rails in m/s.'},
  {name: 'magneticStrengthB / railSeparationL / resistanceR',
  type: 'number',
  defaultValue: '0.8 / 0.5 / 2.0',
  description: 'Physical parameters for flux Phi, EMF |e_c|, and current I_c.'},
  {name: 'showReadoutCard',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render live LaTeX readout card below rails.'},
  ],
  },
  {
    id: 'physics-pulley-system',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechPulleySystem',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechPulleySystem.tsx',
  summary: 'Atwood machine, movable pulley, and table-edge pulley simulator with rotating spoked wheels, moving masses, and tension/gravity force vectors.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PulleySystemDemo,
  usageCode: `import {MechPulleySystem} from '@lib/physics';

export const Example = () => (
  <MechPulleySystem variant="atwood" m1={2.0} m2={3.2} showForces />
);`,
  props: [
      {name: 'variant',
  type: "'atwood' | 'movable' | 'table-edge'",
  defaultValue: "'atwood'",
  description: 'Pulley mechanical configuration.'},
  {name: 'm1 / m2',
  type: 'number',
  defaultValue: '2.0 / 3.2',
  description: 'Masses in kg determining net acceleration and rope motion.'},
  {name: 'frictionCoeff',
  type: 'number',
  defaultValue: '0.15',
  description: 'Sliding friction coefficient used in table-edge mode.'},
  {name: 'showForces',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display tension, weight, and friction force vectors.'},
  ],
  },
  {
    id: 'physics-collision-track',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechCollisionTrack',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechCollisionTrack.tsx',
  summary: '1D elastic and perfectly inelastic air-track collision solver computing exact impact instant, shock ring, velocity arrows, and momentum sum.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CollisionTrackDemo,
  usageCode: `import {MechCollisionTrack} from '@lib/physics';

export const Example = () => (
  <MechCollisionTrack collisionType="elastic" m1={2.0} m2={1.2} v1={2.4} v2={-1.2} />
);`,
  props: [
      {name: 'collisionType',
  type: "'elastic' | 'inelastic'",
  defaultValue: "'elastic'",
  description: 'Elastic (kinetic energy conserved) or sticky inelastic collision.'},
  {name: 'm1 / m2',
  type: 'number',
  defaultValue: '2.0 / 1.2',
  description: 'Block masses in kg.'},
  {name: 'v1 / v2',
  type: 'number',
  defaultValue: '2.4 / -1.2',
  description: 'Initial velocities in m/s before impact.'},
  {name: 'showMomentumBar',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render live total momentum conservation readout.'},
  ],
  },
  {
    id: 'physics-rigid-body-pivot',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechRigidBodyPivot',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechRigidBodyPivot.tsx',
  summary: 'Pivoted rigid beam with multiple forces, extended dashed lines of action, exact perpendicular lever arms d_i with right-angle markers, and net torque.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RigidBodyPivotDemo,
  usageCode: `import {MechRigidBodyPivot} from '@lib/physics';

export const Example = () => (
  <MechRigidBodyPivot
    forces={[
      {id: 'f1',
  r: -2.3,
  angleDeg: -90,
  magnitude: 2.2,
  label: '\\\\vec{F}_1'},
  {id: 'f2',
  r: 2.1,
  angleDeg: -52,
  magnitude: 2.8,
  label: '\\\\vec{F}_2'},
  ]}
  />
);`,
  props: [
      {name: 'beamLength',
  type: 'number',
  defaultValue: '6.2',
  description: 'Total rigid beam length in coordinate units.'},
  {name: 'forces',
  type: 'RigidBodyForce[]',
  defaultValue: 'required',
  description: 'Applied forces { r, angleDeg, magnitude?, label?, color? }.'},
  {name: 'showLeverArms',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Drop perpendicular lever arms d_i onto extended lines of action.'},
  {name: 'showTorqueReadout',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live net moment sum M_O around pivot O.'},
  ],
  },
  {
    id: 'physics-circular-motion-rig',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechCircularMotionRig',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechCircularMotionRig.tsx',
  summary: 'Uniform and accelerated circular motion rig displaying swept angle sector, tangential velocity v, centripetal acceleration a_ht, and tangential acceleration a_t.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CircularMotionRigDemo,
  usageCode: `import {MechCircularMotionRig} from '@lib/physics';

export const Example = () => (
  <MechCircularMotionRig radiusPx={195} omega0={1.6} angularAccel={0.25} />
);`,
  props: [
      {name: 'radiusPx',
  type: 'number',
  defaultValue: '195',
  description: 'Orbit radius in SVG pixels.'},
  {name: 'omega0 / angularAccel',
  type: 'number',
  defaultValue: '1.6 / 0',
  description: 'Initial angular speed (rad/s) and optional angular acceleration (rad/s^2).'},
  {name: 'showSweptArc / showVectors',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render swept angular sector and kinematic vectors v, a_ht, a_t.'},
  ],
  },
  {
    id: 'physics-kepler-orbit',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'MechKeplerOrbit',
  filePath: 'src/lib/domains/physics/fastmechanicdynamics/MechKeplerOrbit.tsx',
  summary: 'Elliptical Keplerian orbit solved via Newton-Raphson Kepler equation with Sun at focus F_1, equal-area perihelion/aphelion swept sectors, and varying orbital velocity.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: KeplerOrbitDemo,
  usageCode: `import {MechKeplerOrbit} from '@lib/physics';

export const Example = () => (
  <MechKeplerOrbit eccentricity={0.52} orbitalPeriodSec={6} showEqualAreaSectors />
);`,
  props: [
      {name: 'eccentricity',
  type: 'number',
  defaultValue: '0.52',
  description: 'Orbital eccentricity e clamped to [0.05, 0.78].'},
  {name: 'semiMajorPx / orbitalPeriodSec',
  type: 'number',
  defaultValue: '265 / 6',
  description: 'Semi-major axis in pixels and orbital period T in seconds.'},
  {name: 'showEqualAreaSectors',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Shade equal-time swept areas S_1 = S_2 illustrating Kepler II.'},
  {name: 'showVelocity',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dynamic tangent velocity vector obeying angular momentum conservation.'},
  ],
  },
  {
    id: 'physics-energy-level-diagram',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'QuantumEnergyLevelDiagram',
  filePath: 'src/lib/domains/physics/fastnuclearquantum/QuantumEnergyLevelDiagram.tsx',
  summary: 'Bohr atomic stationary energy levels (K..P, E_n = -13.6/n^2 eV) with animated quantum transitions and sinusoidal emitted/absorbed photon waves.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: EnergyLevelDiagramDemo,
  usageCode: `import {QuantumEnergyLevelDiagram} from '@lib/physics';

export const Example = () => (
  <QuantumEnergyLevelDiagram useVisualSpacing />
);`,
  props: [
      {name: 'levels',
  type: 'EnergyLevelItem[]',
  defaultValue: 'Bohr Hydrogen (n=1..6)',
  description: 'Stationary shell list { n, label?, energyEv }.'},
  {name: 'transitions',
  type: 'EnergyTransitionItem[]',
  defaultValue: 'Lyman/Balmer/Paschen',
  description: 'Quantum jumps { fromN, toN, label?, color?, showPhoton? }.'},
  {name: 'useVisualSpacing',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Use non-linear shell spacing so upper levels remain clearly legible.'},
  ],
  },
  {
    id: 'physics-nuclear-decay-view',
  libraryId: 'physics',
  libraryLabel: 'Physics Simulation',
  packageName: '@lib/physics',
  name: 'QuantumNuclearDecayView',
  filePath: 'src/lib/domains/physics/fastnuclearquantum/QuantumNuclearDecayView.tsx',
  summary: 'Deterministic radioactive nuclear decay lattice synced with exponential N(t) = N_0 * 2^(-t/T) curve and half-life markers.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: NuclearDecayViewDemo,
  usageCode: `import {QuantumNuclearDecayView} from '@lib/physics';

export const Example = () => (
  <QuantumNuclearDecayView rows={8} cols={12} halfLifeSec={2.2} showCurve />
);`,
  props: [
      {name: 'rows / cols',
  type: 'number',
  defaultValue: '8 / 12',
  description: 'Nuclear lattice dimensions giving initial nuclei count N_0 = rows * cols.'},
  {name: 'halfLifeSec',
  type: 'number',
  defaultValue: '2.2',
  description: 'Radioactive half-life T in seconds.'},
  {name: 'seed',
  type: 'string',
  defaultValue: "'nuclear-decay'",
  description: 'Deterministic Remotion PRNG seed for decay timestamps.'},
  {name: 'showCurve',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display synchronized N(t) exponential decay graph.'},
  ],
  },
  {
    id: 'chemistry-molecule-diagram',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'OrgChemMoleculeDiagram',
  filePath: 'src/lib/domains/chemistry/fastorganicchemistry/OrgChemMoleculeDiagram.tsx',
  summary: '2D structural formula with single/double/triple bonds, masked atom badges, and LaTeX symbols.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: MoleculeDiagramDemo,
  usageCode: `import {OrgChemMoleculeDiagram} from '@lib/chemistry';

export const Example = () => (
  <OrgChemMoleculeDiagram
    atomRadius={42}
    atoms={[
      {id: 'c1',
  symbol: 'H_3C',
  rawLatex: true,
  x: 210,
  y: 300},
  {id: 'c2',
  symbol: 'CH',
  rawLatex: true,
  x: 450,
  y: 300,
  highlight: true},
  {id: 'c3',
  symbol: 'CH_2',
  rawLatex: true,
  x: 690,
  y: 300,
  highlight: true},
  ]}
    bonds={[
      {from: 'c1',
  to: 'c2',
  order: 1},
  {from: 'c2',
  to: 'c3',
  order: 2},
  ]}
  />
);`,
  props: [
      {name: 'atoms',
  type: 'MoleculeAtom[]',
  defaultValue: 'required',
  description: 'List of atoms/groups; set rawLatex: true for subscripts like CH_3 or NH_4^+.'},
  {name: 'bonds',
  type: 'MoleculeBond[]',
  defaultValue: 'required',
  description: 'Connections with bond order 1, 2, or 3.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '4',
  description: 'Frame offset between sequential atom/bond reveals.'},
  ],
  },
  {
    id: 'chemistry-bohr-atom',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemBohrAtom',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemBohrAtom.tsx',
  summary: 'Concentric electron shell diagram with deterministic orbital rotation and LaTeX nucleus.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: BohrAtomDemo,
  usageCode: `import {
  VideoStageLayout,
} from '@lib/video';
import {
  GenChemBohrAtom} from '@lib/chemistry';

export const Example = () => (
  <VideoStageLayout>
    <GenChemBohrAtom symbol="Na" protons={11} shells={[2,
  8,
  1]} size={640} />
  </VideoStageLayout>
);`,
  props: [
      {name: 'symbol',
  type: 'string',
  defaultValue: 'required',
  description: 'Element symbol rendered in nucleus.'},
  {name: 'protons',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional proton count p^+ below symbol.'},
  {name: 'shells',
  type: 'number[]',
  defaultValue: 'required',
  description: 'Electron count per concentric shell.'},
  {name: 'angularSpeed',
  type: 'number',
  defaultValue: '0.85',
  description: 'Base angular speed in rad/s.'},
  ],
  },
  {
    id: 'chemistry-reaction-equation',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemReactionEquation',
  filePath: 'src/lib/domains/chemistry/standalone/ChemReactionEquation.tsx',
  summary: 'LaTeX chemical reaction equation with animated balancing coefficients and wiped arrow.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ReactionEquationDemo,
  usageCode: `import {ChemReactionEquation} from '@lib/chemistry';

export const Example = () => (
  <ChemReactionEquation
    reactants={[{coeff: '2',
  latex: '\\\\text{H}_2'},
  {latex: '\\\\text{O}_2'}]}
    products={[{coeff: '2',
  latex: '\\\\text{H}_2\\\\text{O}'}]}
    conditionLatex="\\Delta"
    showBalancing
  />
);`,
  props: [
      {name: 'reactants',
  type: 'ReactionSpecies[]',
  defaultValue: 'required',
  description: 'Left-hand side species with optional coeff and latex.'},
  {name: 'products',
  type: 'ReactionSpecies[]',
  defaultValue: 'required',
  description: 'Right-hand side product species.'},
  {name: 'conditionLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Reaction condition displayed above arrow.'},
  {name: 'showBalancing',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Highlight and spring-scale stoichiometric coefficients.'},
  ],
  },
  {
    id: 'chemistry-energy-profile',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemEnergyProfile',
  filePath: 'src/lib/domains/chemistry/standalone/ChemEnergyProfile.tsx',
  summary: 'Reaction coordinate energy curve with Ea activation barrier and Delta H LaTeX annotations.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: EnergyProfileDemo,
  usageCode: `import {ChemEnergyProfile} from '@lib/chemistry';

export const Example = () => (
  <ChemEnergyProfile
    reactantEnergy={65}
    activationPeak={145}
    productEnergy={28}
    width={960}
    height={640}
  />
);`,
  props: [
      {name: 'reactantEnergy',
  type: 'number',
  defaultValue: 'required',
  description: 'Initial energy level of reactants.'},
  {name: 'activationPeak',
  type: 'number',
  defaultValue: 'required',
  description: 'Transition state peak energy.'},
  {name: 'productEnergy',
  type: 'number',
  defaultValue: 'required',
  description: 'Final energy level of products.'},
  {name: 'labels',
  type: '{ yAxis?; xAxis?; reactants?; products? }',
  defaultValue: 'English defaults',
  description: 'Localized UI-font labels rendered via native SVG <text> (supports Vietnamese diacritics).'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '45',
  description: 'Curve stroke reveal duration in frames.'},
  ],
  },
  {
    id: 'chemistry-beaker-vessel',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemBeakerVessel',
  filePath: 'src/lib/domains/chemistry/standalone/ChemBeakerVessel.tsx',
  summary: 'Clipped SVG glass beaker simulating solution color transitions via interpolateColors.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: BeakerVesselDemo,
  usageCode: `import {ChemBeakerVessel} from '@lib/chemistry';

export const Example = () => (
  <ChemBeakerVessel
    fillLevel={0.68}
    startColor="#38bdf8"
    endColor="#ec4899"
    colorTransitionFrames={[20,
  70]}
    labelLatex="\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}"
  />
);`,
  props: [
      {name: 'fillLevel',
  type: 'number',
  defaultValue: '0.65',
  description: 'Liquid fill ratio between 0.08 and 0.92.'},
  {name: 'startColor / endColor',
  type: 'string',
  defaultValue: "'#38bdf8' / '#ec4899'",
  description: 'Initial and final solution color interpolated over frames.'},
  {name: 'effervescence / precipitate / heating',
  type: 'boolean / object',
  defaultValue: 'false',
  description: 'Deterministic rising gas bubbles, settling bottom precipitate layer, and burner flame.'},
  {name: 'electrodeStrip',
  type: '{ label?; color?; coatingColor? }',
  defaultValue: 'undefined',
  description: 'Dipped metal strip accumulating surface plating during reaction.'},
  ],
  },
  {
    id: 'chemistry-organic-structure-builder',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'OrgChemStructureBuilder',
  filePath: 'src/lib/domains/chemistry/fastorganicchemistry/OrgChemStructureBuilder.tsx',
  summary: 'Automated 2D organic structure builder generating benzene, naphthalene, cycloalkanes, and zig-zag skeletal chains with outward substituents and IUPAC numbering.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: OrganicStructureBuilderDemo,
  usageCode: `import {OrgChemStructureBuilder} from '@lib/chemistry';

export const Example = () => (
  <OrgChemStructureBuilder
    template="benzene"
    showNumbering
    substituents={[
      {position: 1,
  groupLatex: 'OH',
  highlight: true},
  {position: 2,
  groupLatex: 'NO_2'},
  {position: 4,
  groupLatex: 'NO_2'},
  {position: 6,
  groupLatex: 'NO_2'},
  ]}
  />
);`,
  props: [
      {name: 'template',
  type: "'benzene' | 'naphthalene' | 'cyclohexane' | 'cyclopentane' | 'zigzag-chain'",
  defaultValue: "'benzene'",
  description: 'Backbone ring or carbon chain geometry preset.'},
  {name: 'substituents',
  type: 'OrganicSubstituent[]',
  defaultValue: '[]',
  description: 'Substituents attached at 1-based vertex positions with optional wedge/dash stereo.'},
  {name: 'doubleBonds / tripleBonds',
  type: 'number[]',
  defaultValue: '[]',
  description: '1-based edge indices to render as multiple bonds.'},
  {name: 'showNumbering / skeletal',
  type: 'boolean',
  defaultValue: 'false / true',
  description: 'Toggle IUPAC vertex numbers and skeletal implicit carbon style.'},
  ],
  },
  {
    id: 'chemistry-orbital-diagram',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemOrbitalDiagram',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemOrbitalDiagram.tsx',
  summary: 'Hund-Pauli quantum orbital box diagram paired with 3D s, p, and d atomic orbital wavefunction lobes.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: OrbitalDiagramDemo,
  usageCode: `import {GenChemOrbitalDiagram} from '@lib/chemistry';

export const Example = () => (
  <GenChemOrbitalDiagram mode="both" aoShape="pz" showRulesCheck />
);`,
  props: [
      {name: 'mode',
  type: "'boxes' | 'shapes' | 'both'",
  defaultValue: "'both'",
  description: 'Show spin orbital boxes, 3D AO wavefunction lobes, or both.'},
  {name: 'subshells',
  type: 'OrbitalSubshell[]',
  defaultValue: 'Nitrogen 1s2 2s2 2p3',
  description: 'Subshells with box spin states (empty, up, down, paired).'},
  {name: 'aoShape',
  type: "'s' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2'",
  defaultValue: "'pz'",
  description: '3D atomic orbital wavefunction lobe geometry.'},
  {name: 'showRulesCheck',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display Hund and Pauli rule reminder banner.'},
  ],
  },
  {
    id: 'chemistry-periodic-table-highlight',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'GenChemPeriodicTable',
  filePath: 'src/lib/domains/chemistry/fastgeneralchemistry/GenChemPeriodicTable.tsx',
  summary: 'Interactive periodic table explorer highlighting element groups, zoomed atomic properties card, and periodic trends.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PeriodicTableHighlightDemo,
  usageCode: `import {GenChemPeriodicTable} from '@lib/chemistry';

export const Example = () => (
  <GenChemPeriodicTable
    mode="compact"
    zoomAtomicNumber={11}
    trendOverlay="electronegativity"
    highlightElements={[{z: 11,
  badge: 'IA'},
  {z: 17,
  badge: 'VIIA'}]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'compact' | 'full'",
  defaultValue: "'compact'",
  description: 'Compact periods 1-4 for crisp video typography or full table.'},
  {name: 'zoomAtomicNumber',
  type: 'number',
  defaultValue: '11',
  description: 'Element atomic number Z displayed in the detail card.'},
  {name: 'highlightElements',
  type: 'PeriodicHighlightEntry[]',
  defaultValue: '[Na, Cl]',
  description: 'Highlighted elements with optional custom color and group badge.'},
  {name: 'trendOverlay',
  type: "'radius' | 'electronegativity' | 'metallic' | 'none'",
  defaultValue: "'electronegativity'",
  description: 'Directional trend arrows across periods and groups.'},
  ],
  },
  {
    id: 'chemistry-titration-bench',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemTitrationBench',
  filePath: 'src/lib/domains/chemistry/standalone/ChemTitrationBench.tsx',
  summary: 'Acid-base titration bench syncing animated burette & indicator color flask with an exact charge-balance pH = f(V) curve and equivalence point.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TitrationBenchDemo,
  usageCode: `import {ChemTitrationBench} from '@lib/chemistry';

export const Example = () => (
  <ChemTitrationBench
    mode="weak-acid-strong-base"
    analyteFormula="\\text{CH}_3\\text{COOH}"
    indicator="phenolphthalein"
    pKa={4.76}
  />
);`,
  props: [
      {name: 'mode',
  type: "'strong-acid-strong-base' | 'weak-acid-strong-base'",
  defaultValue: "'strong-acid-strong-base'",
  description: 'Exact strong acid or buffered weak acid titration equilibrium solver.'},
  {name: 'indicator',
  type: "'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue'",
  defaultValue: "'phenolphthalein'",
  description: 'pH transition range and flask solution color shift.'},
  {name: 'volumeAddedAt',
  type: 'number | ((t: number) => number)',
  defaultValue: 'animated',
  description: 'Added titrant volume in mL at time t.'},
  {name: 'pKa',
  type: 'number',
  defaultValue: '4.76',
  description: 'Acid dissociation constant pKa used in weak-acid mode.'},
  ],
  },
  {
    id: 'chemistry-electrochemical-cell',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'AppChemElectrochemicalCell',
  filePath: 'src/lib/domains/chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx',
  summary: 'Dual-mode Galvanic cell (salt bridge, voltmeter, electron stream, electrode plating) and Faraday electrolysis tank with live mass readout.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ElectrochemicalCellDemo,
  usageCode: `import {AppChemElectrochemicalCell} from '@lib/chemistry';

export const Example = () => (
  <AppChemElectrochemicalCell
    cellType="galvanic"
    anode={{metal: 'Zn',
  ion: 'Zn^{2+}',
  standardPotential: -0.76}}
    cathode={{metal: 'Cu',
  ion: 'Cu^{2+}',
  standardPotential: 0.34}}
  />
);`,
  props: [
      {name: 'cellType',
  type: "'galvanic' | 'electrolysis'",
  defaultValue: "'galvanic'",
  description: 'Spontaneous galvanic battery or powered Faraday electrolysis cell.'},
  {name: 'anode / cathode',
  type: 'GalvanicElectrodeConfig',
  defaultValue: 'Zn / Cu',
  description: 'Electrode metal, aqueous ion, and standard reduction potential E0.'},
  {name: 'currentAmps / molarMassA / valenceN',
  type: 'number',
  defaultValue: '5.0 / 64 / 2',
  description: 'Faraday electrolysis parameters computing m = AIt/(nF).'},
  ],
  },
  {
    id: 'chemistry-phase-diagram-pt',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemPhaseDiagramPT',
  filePath: 'src/lib/domains/chemistry/standalone/ChemPhaseDiagramPT.tsx',
  summary: 'P-T phase diagram for H2O, CO2, and custom substances with triple/critical points, anomalous melting slope, 1 atm reference, and animated state trajectory.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PhaseDiagramPTDemo,
  usageCode: `import {ChemPhaseDiagramPT} from '@lib/chemistry';

export const Example = () => (
  <ChemPhaseDiagramPT
    substance="H2O"
    showRegions
    showSpecialPoints
    stateTrajectory={[
      {p: 0.004,
  t: 260,
  label: 'A'},
  {p: 1.0,
  t: 273,
  label: 'B'},
  {p: 1.0,
  t: 373,
  label: 'C'},
  ]}
    animateTracer
  />
);`,
  props: [
      {name: 'substance',
  type: "'H2O' | 'CO2' | 'custom'",
  defaultValue: "'H2O'",
  description: 'Preset thermodynamic phase boundaries (negative vs positive melting slope).'},
  {name: 'showRegions / showSpecialPoints',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render Solid/Liquid/Gas/Supercritical regions and Triple/Critical points.'},
  {name: 'stateTrajectory',
  type: 'PhaseStatePoint[]',
  defaultValue: 'undefined',
  description: 'Optional (T, p) path traced across phase boundaries.'},
  {name: 'animateTracer',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Animate state tracer dot along stateTrajectory.'},
  {name: 'cyclePeriodSec',
  type: 'number',
  defaultValue: '4',
  description: 'Tracer sweep period in physical seconds (replaces deprecated cyclePeriodSeconds).'},
  ],
  },
  {
    id: 'chemistry-reaction-kinetics-view',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemReactionKineticsView',
  filePath: 'src/lib/domains/chemistry/standalone/ChemReactionKineticsView.tsx',
  summary: 'Deterministic 2D particle collision chamber paired with a two-temperature Maxwell-Boltzmann energy distribution and Ea / catalyzed Ea tail comparison.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ReactionKineticsViewDemo,
  usageCode: `import {ChemReactionKineticsView} from '@lib/chemistry';

export const Example = () => (
  <ChemReactionKineticsView
    temperatureK={480}
    compareTemperatureK={300}
    activationEnergyKJ={50}
    catalystActivationKJ={36}
  />
);`,
  props: [
      {name: 'temperatureK / compareTemperatureK',
  type: 'number',
  defaultValue: '480 / 300',
  description: 'Active chamber temperature and baseline comparison temperature (K).'},
  {name: 'activationEnergyKJ / catalystActivationKJ',
  type: 'number',
  defaultValue: '50 / undefined',
  description: 'Activation energy threshold Ea and optional catalyzed threshold Ea_prime.'},
  {name: 'particleCount',
  type: 'number',
  defaultValue: '12',
  description: 'Number of A/B reactant particle pairs in the collision box.'},
  {name: 'seed',
  type: 'string',
  defaultValue: "'kinetics-v1'",
  description: 'Deterministic Remotion random seed for particle initial states.'},
  ],
  },
  {
    id: 'chemistry-equilibrium-shift-lab',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemEquilibriumShiftLab',
  filePath: 'src/lib/domains/chemistry/standalone/ChemEquilibriumShiftLab.tsx',
  summary: "Le Chatelier equilibrium shift simulator coupling live molar concentration bars with a multi-phase C_M(t) curve showing vertical jumps or thermal kinks at t1.",
  durationInFrames: 150,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: EquilibriumShiftLabDemo,
  usageCode: `import {ChemEquilibriumShiftLab} from '@lib/chemistry';

export const Example = () => (
  <ChemEquilibriumShiftLab
    enthalpySign="exothermic"
    disturbance="add-reactant"
    disturbanceTimeSec={2.0}
  />
);`,
  props: [
      {name: 'disturbance',
  type: "'add-reactant' | 'remove-product' | 'increase-pressure' | 'increase-temp' | 'decrease-temp' | 'catalyst'",
  defaultValue: "'add-reactant'",
  description: 'Perturbation applied at disturbanceTimeSec.'},
  {name: 'enthalpySign',
  type: "'exothermic' | 'endothermic'",
  defaultValue: "'exothermic'",
  description: 'Determines Le Chatelier shift direction under temperature changes.'},
  {name: 'reactants / products',
  type: 'EquilibriumSpeciesConfig[]',
  defaultValue: 'Haber-Bosch N2+3H2 <=> 2NH3',
  description: 'Stoichiometric coefficients and initial molar concentrations.'},
  {name: 'showMoleBars',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display live concentration bars synced to current timeline frame.'},
  ],
  },
  {
    id: 'chemistry-spectrum-analyzer',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemSpectrumAnalyzer',
  filePath: 'src/lib/domains/chemistry/standalone/ChemSpectrumAnalyzer.tsx',
  summary: 'Multi-mode spectroscopy analyzer supporting reversed-axis IR transmittance curves, Mass Spectrometry m/z sticks, and visible atomic emission/absorption lines.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SpectrumAnalyzerDemo,
  usageCode: `import {ChemSpectrumAnalyzer} from '@lib/chemistry';

export const Example = () => (
  <ChemSpectrumAnalyzer
    mode="ir"
    peaks={[
      {position: 3340,
  intensity: 78,
  width: 240,
  labelLatex: '\\\\text{O-H}\\\\,
  (3340)',
  highlight: true},
  {position: 1055,
  intensity: 82,
  width: 55,
  labelLatex: '\\\\text{C-O}\\\\,
  (1055)'},
  ]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'ir' | 'ms' | 'atomic-line'",
  defaultValue: 'required',
  description: 'Infrared (4000-400 cm^-1), Mass Spec (m/z), or visible optical line spectrum.'},
  {name: 'peaks',
  type: 'SpectralPeak[]',
  defaultValue: 'required',
  description: 'Peak positions, intensities (0..100), widths, and LaTeX labels.'},
  {name: 'lineKind',
  type: "'emission' | 'absorption'",
  defaultValue: "'emission'",
  description: 'Bright colored lines on dark strip or dark Fraunhofer lines on rainbow.'},
  {name: 'molecularIonMz',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional m/z value highlighted as the molecular ion [M]+ in MS mode.'},
  ],
  },
  {
    id: 'chemistry-crystal-lattice-3d',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'InorgChemCrystalLattice3D',
  filePath: 'src/lib/domains/chemistry/fastinorganicchemistry/InorgChemCrystalLattice3D.tsx',
  summary: '3D crystal unit cell renderer (SC, BCC, FCC, NaCl, Diamond) using Orbit 3D projection, painter depth sorting, slice planes, and crystallographic stats.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CrystalLattice3DDemo,
  usageCode: `import {InorgChemCrystalLattice3D} from '@lib/chemistry';

export const Example = () => (
  <InorgChemCrystalLattice3D
    latticeType="nacl"
    highlightUnitSlice
    showPackingInfo
    atomRadiiMode="ball-and-stick"
  />
);`,
  props: [
      {name: 'latticeType',
  type: "'sc' | 'bcc' | 'fcc' | 'nacl' | 'diamond'",
  defaultValue: "'fcc'",
  description: 'Crystal lattice unit cell preset.'},
  {name: 'atomRadiiMode',
  type: "'ball-and-stick' | 'space-filling'",
  defaultValue: "'ball-and-stick'",
  description: 'Render slender ball-and-stick bonds or tangent space-filling spheres.'},
  {name: 'highlightUnitSlice',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Highlight characteristic (110)/(111) plane or coordination polyhedron.'},
  {name: 'showPackingInfo',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display Z, coordination number, packing efficiency, and lattice formula card.'},
  ],
  },
  {
    id: 'chemistry-hess-cycle-diagram',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemHessCycleDiagram',
  filePath: 'src/lib/domains/chemistry/standalone/ChemHessCycleDiagram.tsx',
  summary: 'Thermochemical Hess Law and Born-Haber cycle diagram with direct vs indirect enthalpy path tracing and live summation card.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HessCycleDiagramDemo,
  usageCode: `import {ChemHessCycleDiagram} from '@lib/chemistry';

export const Example = () => (
  <ChemHessCycleDiagram variant="born-haber" highlightRoute="auto" />
);`,
  props: [
      {name: 'variant',
  type: "'hess' | 'born-haber'",
  defaultValue: "'hess'",
  description: 'Standard enthalpy triangle or 5-step NaCl Born-Haber cycle preset.'},
  {name: 'states / steps',
  type: 'HessStateNode[] / HessStepEdge[]',
  defaultValue: 'preset',
  description: 'Optional custom thermochemical states and directed enthalpy steps.'},
  {name: 'highlightRoute',
  type: "'auto' | 'direct' | 'indirect' | 'both'",
  defaultValue: "'auto'",
  description: 'Sequential animation or focused route emphasis.'},
  ],
  },
  {
    id: 'chemistry-lab-apparatus',
  libraryId: 'chemistry',
  libraryLabel: 'Chemistry',
  packageName: '@lib/chemistry',
  name: 'ChemLabApparatus',
  filePath: 'src/lib/domains/chemistry/standalone/ChemLabApparatus.tsx',
  summary: 'Modular laboratory glassware rig supporting distillation (condenser), liquid-liquid separatory funnel extraction, and water/air gas collection.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: LabApparatusDemo,
  usageCode: `import {ChemLabApparatus} from '@lib/chemistry';

export const Example = () => (
  <ChemLabApparatus preset="distillation" showFlowArrows />
);`,
  props: [
      {name: 'preset',
  type: "'distillation' | 'gas-collection' | 'separatory-extraction' | 'custom'",
  defaultValue: "'distillation'",
  description: 'Complete assembled apparatus preset or custom module list.'},
  {name: 'collectionMethod',
  type: "'water-displacement' | 'upward-air' | 'downward-air'",
  defaultValue: "'water-displacement'",
  description: 'Gas jar orientation and collection mechanism.'},
  {name: 'modules',
  type: 'LabModuleSpec[]',
  defaultValue: 'undefined',
  description: 'Custom list of round-flask, condenser, separatory-funnel, delivery-tube, and gas-jar modules.'},
  ],
  },
  {
    id: 'charts-data-table',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'DataTable',
  filePath: 'src/lib/domains/charts/general/DataTable.tsx',
  summary: 'Staggered animated data table with tabular numerals, row/column highlights, and LaTeX cells.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DataTableDemo,
  usageCode: `import {
  Latex,
} from '@lib/primitives';
import {
  DataTable} from '@lib/charts';

export const Example = () => (
  <DataTable
    highlightRow={1}
    highlightCol="integral"
    columns={[
      {key: 'fn',
  label: 'Function'},
  {key: 'integral',
  label: 'Exact Integral',
  align: 'right'},
  ]}
    rows={[
      {fn: <Latex latex="f(x) = x" fontSize={22} />,
  integral: <Latex latex="2" fontSize={22} />},
  {fn: <Latex latex="f(x) = x^2" fontSize={22} />,
  integral: <Latex latex="\\frac{8}{3}" fontSize={22} />},
  ]}
  />
);`,
  props: [
      {name: 'columns',
  type: 'DataTableColumn[]',
  defaultValue: 'required',
  description: 'Column definitions with key, label, align, and width.'},
  {name: 'rows',
  type: 'Record<string, ReactNode>[]',
  defaultValue: 'required',
  description: 'Row objects mapped by column keys.'},
  {name: 'highlightRow',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Zero-based row index to highlight.'},
  {name: 'highlightCol',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Column key to accent.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '5',
  description: 'Frame offset between sequential rows.'},
  ],
  },
  {
    id: 'charts-bar-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'BarChart',
  filePath: 'src/lib/domains/charts/general/BarChart.tsx',
  summary: 'Vertical or horizontal SVG bar chart animated independently via spring() with tabular values.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: BarChartDemo,
  usageCode: `import {BarChart} from '@lib/charts';

export const Example = () => (
  <BarChart
    unit="%"
    data={[
      {label: 'Q1',
  value: 42,
  color: '#38bdf8'},
  {label: 'Q2',
  value: 68,
  color: '#38bdf8'},
  {label: 'Q3',
  value: 54,
  color: '#fbbf24'},
  {label: 'Q4',
  value: 91,
  color: '#34d399'},
  ]}
  />
);`,
  props: [
      {name: 'data',
  type: 'BarChartDatum[]',
  defaultValue: 'required',
  description: 'Array of {label, value, color?}.'},
  {name: 'orientation',
  type: "'vertical' | 'horizontal'",
  defaultValue: "'vertical'",
  description: 'Bar layout direction.'},
  {name: 'maxValue',
  type: 'number',
  defaultValue: 'auto (1.15x)',
  description: 'Upper axis scale bound.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '6',
  description: 'Delay increment per bar.'},
  ],
  },
  {
    id: 'charts-line-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'LineChart',
  filePath: 'src/lib/domains/charts/general/LineChart.tsx',
  summary: 'Multi-series SVG line chart with strokeDashoffset reveal and progressive point markers.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: LineChartDemo,
  usageCode: `import {LineChart} from '@lib/charts';

export const Example = () => (
  <LineChart
    series={[
      {id: 'a',
  label: 'Baseline',
  color: '#94a3b8',
  points: [{x: 0,
  y: 18},
  {x: 4,
  y: 52}]},
  {id: 'b',
  label: 'Optimized',
  color: '#38bdf8',
  points: [{x: 0,
  y: 20},
  {x: 4,
  y: 94}]},
  ]}
  />
);`,
  props: [
      {name: 'series',
  type: 'LineChartSeries[]',
  defaultValue: 'required',
  description: 'List of data series with points and colors.'},
  {name: 'xDomain',
  type: '[number, number]',
  defaultValue: 'auto',
  description: 'Optional explicit X bounds.'},
  {name: 'yDomain',
  type: '[number, number]',
  defaultValue: 'auto',
  description: 'Optional explicit Y bounds.'},
  {name: 'durationFrames',
  type: 'number',
  defaultValue: '45',
  description: 'Line draw duration in frames.'},
  ],
  },
  {
    id: 'charts-pie-donut',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'PieDonutChart',
  filePath: 'src/lib/domains/charts/general/PieDonutChart.tsx',
  summary: 'SVG circle-stroke pie and donut chart starting at 12 o’clock with percentage legend.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PieDonutChartDemo,
  usageCode: `import {PieDonutChart} from '@lib/charts';

export const Example = () => (
  <PieDonutChart
    radius={220}
    innerRadius={130}
    centerLabel="100%"
    slices={[
      {label: 'Physics',
  value: 38,
  color: '#38bdf8'},
  {label: 'Mathematics',
  value: 32,
  color: '#fbbf24'},
  {label: 'Chemistry',
  value: 18,
  color: '#34d399'},
  {label: 'Code',
  value: 12,
  color: '#a78bfa'},
  ]}
  />
);`,
  props: [
      {name: 'slices',
  type: 'PieSlice[]',
  defaultValue: 'required',
  description: 'Slice items with label, value, and color.'},
  {name: 'radius',
  type: 'number',
  defaultValue: '200',
  description: 'Outer radius in pixels.'},
  {name: 'innerRadius',
  type: 'number',
  defaultValue: '110',
  description: 'Inner cutout radius (0 for solid pie).'},
  {name: 'centerLabel',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Centered text inside donut cutout.'},
  {name: 'legendPlacement',
  type: "'right' | 'bottom'",
  defaultValue: "'right'",
  description: 'Legend stack position relative to responsive chart SVG.'},
  ],
  },
  {
    id: 'charts-comparison-matrix',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'ComparisonMatrix',
  filePath: 'src/lib/domains/charts/general/ComparisonMatrix.tsx',
  summary: 'Feature comparison matrix using inline SVG tick/cross icons and staggered row reveal.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ComparisonMatrixDemo,
  usageCode: `import {ComparisonMatrix} from '@lib/charts';

export const Example = () => (
  <ComparisonMatrix
    headers={['Standard CSS',
  'Remotion Inline SVG']}
    highlightColumn={1}
    items={[
      {feature: 'Frame-accurate deterministic render',
  values: [false,
  true]},
  {feature: 'Zero external stylesheet conflicts',
  values: [false,
  true]},
  ]}
  />
);`,
  props: [
      {name: 'headers',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Column names for compared options.'},
  {name: 'items',
  type: 'ComparisonItem[]',
  defaultValue: 'required',
  description: 'Features and boolean/string values per column.'},
  {name: 'highlightColumn',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Column index to emphasize.'},
  ],
  },
  {
    id: 'charts-histogram',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatHistogram',
  filePath: 'src/lib/domains/charts/faststats/StatHistogram.tsx',
  summary: 'Continuous grouped frequency histogram with auto density mode, frequency polygon, and cumulative ogive curve.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HistogramChartDemo,
  usageCode: `import {StatHistogram} from '@lib/charts';

export const Example = () => (
  <StatHistogram
    title="Phân bố điểm thi thử Toán THPT"
    xLabel="Điểm [a; b)"
    yLabel="Tần số (n)"
    showPolygon
    showOgive
    bins={[
      {from: 4,
  to: 5,
  count: 4},
  {from: 5,
  to: 6,
  count: 9},
  {from: 6,
  to: 7,
  count: 16},
  {from: 7,
  to: 8,
  count: 22},
  {from: 8,
  to: 9,
  count: 13},
  {from: 9,
  to: 10,
  count: 6},
  ]}
  />
);`,
  props: [
      {name: 'bins',
  type: 'HistogramBinInput[]',
  defaultValue: 'undefined',
  description: 'Continuous interval bins {from, to, count, label?, color?}.'},
  {name: 'values',
  type: 'number[]',
  defaultValue: 'undefined',
  description: 'Optional raw numeric sample auto-binned when bins is omitted.'},
  {name: 'metric',
  type: "'auto' | 'count' | 'frequency' | 'density'",
  defaultValue: "'auto'",
  description: 'Bar height metric; auto uses density for unequal bin widths.'},
  {name: 'showPolygon',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Overlay animated frequency polygon through bin midpoints.'},
  {name: 'showOgive',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Overlay cumulative frequency curve with right-hand % axis.'},
  {name: 'highlightBins',
  type: 'number[]',
  defaultValue: 'undefined',
  description: 'Indices of bins to emphasize.'},
  ],
  },
  {
    id: 'charts-box-plot',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatBoxPlot',
  filePath: 'src/lib/domains/charts/faststats/StatBoxPlot.tsx',
  summary: 'Box-and-whisker distribution chart computing Q1, Me, Q3, IQR, and 1.5*IQR outliers with LaTeX annotations.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: BoxPlotChartDemo,
  usageCode: `import {StatBoxPlot} from '@lib/charts';

export const Example = () => (
  <StatBoxPlot
    title="So sánh phân bố điểm"
    valueLabel="Điểm số"
    showIqrBracket
    referenceLine={{value: 5,
  label: 'Ngưỡng đạt'}}
    groups={[
      {id: 'a',
  label: 'Lớp 12A1',
  values: [3.2,
  5.4,
  6.0,
  6.8,
  7.1,
  7.8,
  8.5,
  9.6]},
  {id: 'b',
  label: 'Lớp 12A2',
  values: [4.5,
  5.2,
  5.8,
  6.1,
  6.5,
  7.0,
  7.4]},
  ]}
  />
);`,
  props: [
      {name: 'groups',
  type: 'BoxPlotGroup[]',
  defaultValue: 'required',
  description: 'Sample groups via raw values[] or explicit stats {min, q1, median, q3, max}.'},
  {name: 'orientation',
  type: "'vertical' | 'horizontal'",
  defaultValue: "'vertical'",
  description: 'Box plot layout direction.'},
  {name: 'showOutliers',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render 1.5*IQR outlier markers.'},
  {name: 'showAnnotations',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Display Q1, Me, Q3 LaTeX callouts.'},
  {name: 'showIqrBracket',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw IQR bracket labeled ΔQ.'},
  {name: 'referenceLine',
  type: 'BoxPlotReferenceLine',
  defaultValue: 'undefined',
  description: 'Optional dashed benchmark threshold line.'},
  ],
  },
  {
    id: 'charts-scatter-regression',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatScatterRegression',
  filePath: 'src/lib/domains/charts/faststats/StatScatterRegression.tsx',
  summary: 'Experimental scatter plot with x/y error bars, OLS linear/quadratic/exponential fit, RMSE band, and LaTeX equation.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ScatterRegressionChartDemo,
  usageCode: `import {StatScatterRegression} from '@lib/charts';

export const Example = () => (
  <StatScatterRegression
    title="Khảo sát T² theo chiều dài ℓ"
    xLabelLatex="\\\\ell\\\\;(\\\\text{m})"
    yLabelLatex="T^2\\\\;(\\\\text{s}^2)"
    regression="linear"
    showConfidenceBand
    points={[
      {x: 0.2,
  y: 0.82,
  xErr: 0.015,
  yErr: 0.08},
  {x: 0.4,
  y: 1.59,
  xErr: 0.015,
  yErr: 0.1},
  {x: 0.6,
  y: 2.45,
  xErr: 0.015,
  yErr: 0.11},
  {x: 0.8,
  y: 3.18,
  xErr: 0.015,
  yErr: 0.12},
  ]}
  />
);`,
  props: [
      {name: 'points',
  type: 'ScatterPoint[]',
  defaultValue: 'undefined',
  description: 'Single-series data points with optional xErr and yErr.'},
  {name: 'series',
  type: 'ScatterSeries[]',
  defaultValue: 'undefined',
  description: 'Multi-series scatter datasets with independent fits.'},
  {name: 'regression',
  type: "'none' | 'linear' | 'quadratic' | 'exponential'",
  defaultValue: "'linear'",
  description: 'Curve-fitting model computed automatically from data.'},
  {name: 'showConfidenceBand',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Shade ±RMSE band around regression curve.'},
  {name: 'showResiduals',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Draw vertical residual segments from points to fit line.'},
  ],
  },
  {
    id: 'charts-trace-truth-table',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'TraceTruthTable',
  filePath: 'src/lib/domains/charts/general/TraceTruthTable.tsx',
  summary: 'Informatics algorithm trace and logic truth table with step progression, cell-level read/write/match states, and column groups.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TraceTruthTableDemo,
  usageCode: `import {TraceTruthTable} from '@lib/charts';

export const Example = () => (
  <TraceTruthTable
    mode="trace"
    title="Truy vết Tìm kiếm nhị phân"
    columns={[
      {key: 'low',
  label: 'low',
  role: 'pointer'},
  {key: 'high',
  label: 'high',
  role: 'pointer'},
  {key: 'mid',
  label: 'mid',
  role: 'pointer'},
  {key: 'amid',
  label: 'A[mid]',
  role: 'state'},
  ]}
    rows={[
      {stepLabel: 'Lần 1',
  values: {low: 0,
  high: 6,
  mid: 3,
  amid: 19},
  cellStates: {mid: 'write',
  amid: 'read'}},
  {stepLabel: 'Lần 2',
  values: {low: 4,
  high: 6,
  mid: 5,
  amid: 31},
  cellStates: {low: 'write',
  amid: 'read'}},
  {stepLabel: 'Lần 3',
  values: {low: 4,
  high: 4,
  mid: 4,
  amid: 23},
  cellStates: {amid: 'match'},
  rowState: 'match'},
  ]}
  />
);`,
  props: [
      {name: 'mode',
  type: "'trace' | 'truth'",
  defaultValue: "'trace'",
  description: 'Algorithm step trace mode or grouped logic truth table mode.'},
  {name: 'columns',
  type: 'TraceTableColumn[]',
  defaultValue: 'required',
  description: 'Column definitions with optional role (pointer, state, input, output).'},
  {name: 'columnGroups',
  type: 'TraceColumnGroup[]',
  defaultValue: 'undefined',
  description: 'Optional spanned header groups (e.g. Inputs / Outputs).'},
  {name: 'rows',
  type: 'TraceTableRow[]',
  defaultValue: 'required',
  description: 'Rows with values, per-cell cellStates, rowState, and step note.'},
  {name: 'activeStep',
  type: 'number',
  defaultValue: 'auto from frame',
  description: 'Pinned step index; auto-advances via framesPerStep when omitted.'},
  ],
  },
  {
    id: 'charts-heatmap-matrix',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'HeatmapMatrix',
  filePath: 'src/lib/domains/charts/general/HeatmapMatrix.tsx',
  summary: '2D color-encoded matrix for AI confusion matrices, weighted graphs, and correlation heatmaps.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HeatmapMatrixDemo,
  usageCode: `import {HeatmapMatrix} from '@lib/charts';

export const Example = () => (
  <HeatmapMatrix
    title="Confusion Matrix"
    colorScale="confusion"
    rowLabels={['Lớp A',
  'Lớp B',
  'Lớp C']}
    colLabels={['Lớp A',
  'Lớp B',
  'Lớp C']}
    values={[
      [46,
  2,
  1],
  [1,
  51,
  3],
  [0,
  2,
  44],
  ]}
  />
);`,
  props: [
      {name: 'values',
  type: 'Array<Array<number | null>>',
  defaultValue: 'required',
  description: '2D matrix values; null renders cleanly as nullLabel.'},
  {name: 'rowLabels',
  type: 'Array<string | HeatmapAxisItem>',
  defaultValue: 'required',
  description: 'Row category labels (supports labelLatex).'},
  {name: 'colLabels',
  type: 'Array<string | HeatmapAxisItem>',
  defaultValue: 'required',
  description: 'Column category labels (supports labelLatex).'},
  {name: 'colorScale',
  type: "'sequential' | 'diverging' | 'confusion' | custom",
  defaultValue: "'sequential'",
  description: 'Color mapping preset or custom {lowColor, midColor?, highColor}.'},
  {name: 'showColorbar',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Render continuous gradient legend bar on right edge.'},
  ],
  },
  {
    id: 'charts-combo-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'ComboChart',
  filePath: 'src/lib/domains/charts/general/ComboChart.tsx',
  summary: 'Dual-Y-axis chart combining grouped bars and smooth or dashed lines over shared categories.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ComboChartDemo,
  usageCode: `import {ComboChart} from '@lib/charts';

export const Example = () => (
  <ComboChart
    title="Lượng mưa & Nhiệt độ"
    categories={['T1',
  'T3',
  'T5',
  'T7',
  'T9']}
    leftAxis={{label: 'Lượng mưa (mm)'}}
    rightAxis={{label: 'Nhiệt độ (°C)',
  unit: '°C'}}
    barSeries={[{id: 'rain',
  label: 'Lượng mưa',
  values: [22,
  48,
  185,
  295,
  240]}]}
    lineSeries={[{id: 'temp',
  label: 'Nhiệt độ',
  values: [16.5,
  20.8,
  27.6,
  29.4,
  27.1],
  smooth: true}]}
  />
);`,
  props: [
      {name: 'categories',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Shared X-axis category labels.'},
  {name: 'barSeries',
  type: 'ComboBarSeries[]',
  defaultValue: '[]',
  description: 'Grouped bar series bound to left or right axis.'},
  {name: 'lineSeries',
  type: 'ComboLineSeries[]',
  defaultValue: '[]',
  description: 'Overlay line series with optional smooth spline and dashed strokes.'},
  {name: 'leftAxis',
  type: 'ComboAxisConfig',
  defaultValue: 'undefined',
  description: 'Left Y-axis title, unit, domain, color, and decimalPlaces.'},
  {name: 'rightAxis',
  type: 'ComboAxisConfig',
  defaultValue: 'undefined',
  description: 'Right Y-axis title, unit, domain, color, and decimalPlaces.'},
  ],
  },
  {
    id: 'charts-radar-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'RadarChart',
  filePath: 'src/lib/domains/charts/general/RadarChart.tsx',
  summary: 'Multi-criteria spider/radar chart with concentric polygon or circle grids and spring-animated series.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RadarChartDemo,
  usageCode: `import {RadarChart} from '@lib/charts';

export const Example = () => (
  <RadarChart
    title="Đánh giá đa tiêu chí"
    axes={[
      {key: 'speed',
  label: 'Tốc độ'},
  {key: 'acc',
  label: 'Độ chính xác'},
  {key: 'mem',
  label: 'RAM'},
  {key: 'stab',
  label: 'Ổn định'},
  {key: 'exp',
  label: 'Giải thích'},
  ]}
    series={[
      {id: 'a',
  label: 'Mô hình A',
  values: {speed: 90,
  acc: 85,
  mem: 78,
  stab: 75,
  exp: 88}},
  {id: 'b',
  label: 'Mô hình B',
  values: {speed: 72,
  acc: 95,
  mem: 65,
  stab: 90,
  exp: 64},
  dashed: true},
  ]}
  />
);`,
  props: [
      {name: 'axes',
  type: 'RadarAxis[]',
  defaultValue: 'required',
  description: 'Spoke definitions with key, label, optional labelLatex, min, and max.'},
  {name: 'series',
  type: 'RadarSeries[]',
  defaultValue: 'required',
  description: 'Overlay polygons given by keyed record or value array.'},
  {name: 'gridShape',
  type: "'polygon' | 'circle'",
  defaultValue: "'polygon'",
  description: 'Concentric web ring geometry.'},
  {name: 'levels',
  type: 'number',
  defaultValue: '4',
  description: 'Number of concentric grid rings.'},
  {name: 'maxValue',
  type: 'number',
  defaultValue: '100',
  description: 'Default axis maximum scale.'},
  ],
  },
  {
    id: 'charts-waterfall',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'WaterfallChart',
  filePath: 'src/lib/domains/charts/general/WaterfallChart.tsx',
  summary: 'Cumulative bridge waterfall chart tracking positive/negative deltas from start to total.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: WaterfallChartDemo,
  usageCode: `import {WaterfallChart} from '@lib/charts';

export const Example = () => (
  <WaterfallChart
    title="Biến động ngân sách"
    items={[
      {id: 'start',
  label: 'Đầu kỳ',
  value: 120,
  kind: 'start'},
  {id: 'inc',
  label: 'Thu thêm',
  value: 45,
  kind: 'delta'},
  {id: 'dec',
  label: 'Chi phí',
  value: -38,
  kind: 'delta'},
  {id: 'end',
  label: 'Cuối kỳ',
  kind: 'total'},
  ]}
  />
);`,
  props: [
      {name: 'items',
  type: 'WaterfallItem[]',
  defaultValue: 'required',
  description: 'Sequence of start, delta, and auto-summed total items.'},
  {name: 'showConnectors',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draw dashed horizontal bridge lines between consecutive bars.'},
  {name: 'decimalPlaces',
  type: 'number',
  defaultValue: '0',
  description: 'Number of decimal digits displayed on values and axis ticks.'},
  {name: 'unit',
  type: 'string',
  defaultValue: "''",
  description: 'Suffix unit appended to numeric labels.'},
  ],
  },
  {
    id: 'charts-funnel',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'FunnelChart',
  filePath: 'src/lib/domains/charts/general/FunnelChart.tsx',
  summary: 'Conversion funnel chart with trapezoid or centered-bar geometry and automatic step retention percentages.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FunnelChartDemo,
  usageCode: `import {FunnelChart} from '@lib/charts';

export const Example = () => (
  <FunnelChart
    title="Phễu chuyển đổi"
    stages={[
      {id: 's1',
  label: 'Truy cập',
  value: 12000},
  {id: 's2',
  label: 'Học thử',
  value: 6400},
  {id: 's3',
  label: 'Đăng ký',
  value: 1920},
  ]}
  />
);`,
  props: [
      {name: 'stages',
  type: 'FunnelStage[]',
  defaultValue: 'required',
  description: 'Ordered stage values from top to bottom.'},
  {name: 'shape',
  type: "'trapezoid' | 'bar-centered'",
  defaultValue: "'trapezoid'",
  description: 'Funnel geometry style.'},
  {name: 'showPercentages',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Show percentage relative to top stage.'},
  {name: 'showStepConversion',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Show step-to-step conversion percentage.'},
  ],
  },
  {
    id: 'charts-kpi-stat-card',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'KpiStatCard',
  filePath: 'src/lib/domains/charts/general/KpiStatCard.tsx',
  summary: 'Animated quantitative KPI card with tabular-nums counter, directional delta badge, and inline SVG sparkline.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: KpiStatCardDemo,
  usageCode: `import {KpiStatCard} from '@lib/charts';

export const Example = () => (
  <KpiStatCard
    label="Điểm trung bình"
    badge="Toán 12"
    value={8.45}
    decimalPlaces={2}
    delta={6.8}
    deltaLabel="So với kỳ trước"
    sparkline={[7.4,
  7.6,
  7.85,
  8.1,
  8.45]}
  />
);`,
  props: [
      {name: 'label',
  type: 'ReactNode',
  defaultValue: 'required',
  description: 'KPI metric title.'},
  {name: 'value',
  type: 'number',
  defaultValue: 'required',
  description: 'Target numeric value animated from 0.'},
  {name: 'delta',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Percentage delta shown with directional triangle badge.'},
  {name: 'deltaInvertColor',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Treat negative delta as favorable (success color).'},
  {name: 'sparkline',
  type: 'number[]',
  defaultValue: 'undefined',
  description: 'Optional series rendered as an animated area sparkline.'},
  ],
  },
  {
    id: 'charts-stat-summary-panel',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatSummaryPanel',
  filePath: 'src/lib/domains/charts/faststats/StatSummaryPanel.tsx',
  summary: 'Descriptive statistics card grid (Mean, Median, Variance, IQR, Skewness) with LaTeX symbols (faststats statSummary).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: StatSummaryPanelDemo,
  usageCode: `<StatSummaryPanel title="Thống kê Mô tả" metrics={[{label: 'Trung bình',
  symbolLatex: '\\\\bar{x}',
  value: '7.62'}]} />`,
  props: [
      {name: 'metrics',
  type: 'StatSummaryMetricItem[]',
  defaultValue: 'required',
  description: 'Summary statistics items.'},
  {name: 'columns',
  type: '2 | 3 | 4',
  defaultValue: '3',
  description: 'Grid columns.'},
  ],
  },
  {
    id: 'charts-discrete-pmf-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatDiscretePMFChart',
  filePath: 'src/lib/domains/charts/faststats/StatDiscretePMFChart.tsx',
  summary: 'Discrete probability mass function P(X = x) bar chart with expected value E[X] marker (faststats createRV / convolveRV).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DiscretePMFChartDemo,
  usageCode: `<StatDiscretePMFChart outcomes={[{x: 0,
  p: 0.25},
  {x: 1,
  p: 0.5},
  {x: 2,
  p: 0.25}]} expectedValue={1} />`,
  props: [
      {name: 'outcomes',
  type: 'DiscretePMFOutcome[]',
  defaultValue: 'required',
  description: 'Discrete (x, p) outcomes.'},
  {name: 'expectedValue',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional E[X] vertical line.'},
  ],
  },
  {
    id: 'charts-contingency-table-view',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatContingencyTableView',
  filePath: 'src/lib/domains/charts/faststats/StatContingencyTableView.tsx',
  summary: '2D contingency table with observed/expected counts and automatic marginal totals (faststats createContingency / statChiSquare).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ContingencyTableViewDemo,
  usageCode: `<StatContingencyTableView rowLabels={['A',
  'B']} colLabels={['Pass',
  'Fail']} observed={[[38,
  12],
  [24,
  26]]} />`,
  props: [
      {name: 'rowLabels',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Row category labels.'},
  {name: 'colLabels',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Column category labels.'},
  {name: 'observed',
  type: 'number[][]',
  defaultValue: 'required',
  description: 'Observed counts matrix.'},
  ],
  },
  {
    id: 'charts-hypothesis-test-stage',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatHypothesisTestStage',
  filePath: 'src/lib/domains/charts/faststats/StatHypothesisTestStage.tsx',
  summary: 'Hypothesis testing visualizer with H0 curve, rejection tails, z_obs marker, p-value, and verdict badge (faststats statHypothesisTest).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HypothesisTestStageDemo,
  usageCode: `<StatHypothesisTestStage tailMode="two-tailed" criticalValue={1.96} observedStat={2.45} pValue={0.014} alpha={0.05} />`,
  props: [
      {name: 'observedStat',
  type: 'number',
  defaultValue: 'required',
  description: 'Observed test statistic.'},
  {name: 'criticalValue',
  type: 'number',
  defaultValue: '1.96',
  description: 'Critical threshold.'},
  {name: 'tailMode',
  type: "'two-tailed' | 'right-tailed' | 'left-tailed'",
  defaultValue: "'two-tailed'",
  description: 'Rejection tail mode.'},
  ],
  },
  {
    id: 'charts-confidence-interval-plot',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatConfidenceIntervalPlot',
  filePath: 'src/lib/domains/charts/faststats/StatConfidenceIntervalPlot.tsx',
  summary: 'Forest plot of confidence intervals with null reference line and capture status coloring (faststats statInference).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ConfidenceIntervalPlotDemo,
  usageCode: `<StatConfidenceIntervalPlot referenceValue={7.5} intervals={[{label: '12A',
  estimate: 7.8,
  lower: 7.2,
  upper: 8.4}]} />`,
  props: [
      {name: 'intervals',
  type: 'ConfidenceIntervalItem[]',
  defaultValue: 'required',
  description: 'Interval estimates.'},
  {name: 'referenceValue',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Optional reference line.'},
  ],
  },
  {
    id: 'charts-markov-chain-view',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatMarkovChainView',
  filePath: 'src/lib/domains/charts/faststats/StatMarkovChainView.tsx',
  summary: 'Animated Markov chain state distribution bars converging across n steps (faststats statMarkovChain).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: MarkovChainViewDemo,
  usageCode: `<StatMarkovChainView states={['S1',
  'S2']} matrix={[[0.7,
  0.3],
  [0.4,
  0.6]]} maxSteps={6} />`,
  props: [
      {name: 'states',
  type: 'string[]',
  defaultValue: 'required',
  description: 'State labels.'},
  {name: 'matrix',
  type: 'number[][]',
  defaultValue: 'required',
  description: 'Row-stochastic transition matrix.'},
  {name: 'maxSteps',
  type: 'number',
  defaultValue: '8',
  description: 'Simulated step count.'},
  ],
  },
  {
    id: 'charts-monte-carlo-convergence',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatMonteCarloPlot',
  filePath: 'src/lib/domains/charts/faststats/StatMonteCarloPlot.tsx',
  summary: 'Empirical Monte Carlo frequency convergence plot toward theoretical value (faststats statMonteCarlo).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: MonteCarloConvergenceDemo,
  usageCode: `<StatMonteCarloPlot estimates={[{n: 100,
  value: 0.48},
  {n: 500,
  value: 0.502}]} theoreticalValue={0.5} />`,
  props: [
      {name: 'estimates',
  type: 'MonteCarloSamplePoint[]',
  defaultValue: 'required',
  description: 'Sampled (n, value) estimates.'},
  {name: 'theoreticalValue',
  type: 'number',
  defaultValue: 'required',
  description: 'Theoretical reference value.'},
  ],
  },
  {
    id: 'charts-growth-rate-chart',
  libraryId: 'charts',
  libraryLabel: 'Charts & Tables',
  packageName: '@lib/charts',
  name: 'StatGrowthRatePlot',
  filePath: 'src/lib/domains/charts/faststats/StatGrowthRatePlot.tsx',
  summary: 'Time-series growth chart with period-over-period % labels and CAGR badge (faststats statGrowth).',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: GrowthRateChartDemo,
  usageCode: `<StatGrowthRatePlot cagrLabel="CAGR: +14.8%" points={[{label: '2021',
  value: 100},
  {label: '2022',
  value: 118}]} />`,
  props: [
      {name: 'points',
  type: 'GrowthRatePoint[]',
  defaultValue: 'required',
  description: 'Time-series points.'},
  {name: 'cagrLabel',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional CAGR badge text.'},
  ],
  },
  {
    id: 'code-window',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeWindow',
  filePath: 'src/lib/domains/code/standalone/CodeWindow.tsx',
  summary: 'Multi-language code window with tabs, window controls, footer, smooth scroll viewport, and CodeContext metric sync.',
  durationInFrames: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CodeWindowDemo,
  usageCode: `import {CodeReveal,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow
    filename="integral.py"
    language="python"
    showWindowControls
    tabs={[
      {id: 'main',
  filename: 'integral.py',
  languageLabel: 'Python 3.12',
  modified: true},
  {id: 'sql',
  filename: 'queries.sql',
  languageLabel: 'SQL'},
  ]}
    activeTabId="main"
  >
    <CodeReveal lines={['def area(x):',
  '    return x ** 3 / 3']} showIndentGuides indentSize={4} />
  </CodeWindow>
);`,
  props: [
      {name: 'language',
  type: "'ts' | 'js' | 'python' | 'cpp' | 'sql' | 'html' | 'plain'",
  defaultValue: 'inferred',
  description: 'Built-in multi-language syntax highlighter propagated via CodeContext.'},
  {name: 'tabs',
  type: 'CodeWindowTab[]',
  defaultValue: 'undefined',
  description: 'Optional multi-file editor tabs with active/modified badges.'},
  {name: 'showWindowControls',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Shows minimal window control dots in the header.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Clips vertical viewport cleanly to N lines while keeping side annotations unclipped.'},
  {name: 'scrollToLine',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Spring-scrolls code viewport to center around the target line.'},
  {name: 'footer',
  type: 'React.ReactNode',
  defaultValue: 'undefined',
  description: 'Optional status/metadata bar rendered at the bottom of the window.'},
  ],
  },
  {
    id: 'code-reveal',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeReveal',
  filePath: 'src/lib/domains/code/standalone/CodeReveal.tsx',
  summary: 'Reveals code line-by-line, by revealGroups, or flicker-free typewriter with indentation guides.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CodeRevealDemo,
  usageCode: `import {CodeReveal,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="binary_search.cpp" language="cpp">
    <CodeReveal
      lines={['int l = 0,
  r = n - 1;',
  'while (l <= r) {',
  '  int mid = l + (r - l) / 2;',
  '}']}
      mode="typewriter"
      charsPerFrame={2.4}
      delayFrames={8}
      showIndentGuides
    />
  </CodeWindow>
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source lines to animate.'},
  {name: 'mode',
  type: "'line' | 'typewriter'",
  defaultValue: "'line'",
  description: 'Line-stepped or pre-tokenized flicker-free typewriter reveal.'},
  {name: 'revealGroups',
  type: 'number[][]',
  defaultValue: 'undefined',
  description: 'Optional 1-indexed line groups revealed together per step.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Renders deterministic vertical indent rails in monospace ch units.'},
  {name: 'indentSize',
  type: 'number',
  defaultValue: '2',
  description: 'Spaces per indentation level for guides.'},
  {name: 'tokenizeLine',
  type: 'CodeTokenizer',
  defaultValue: 'CodeContext',
  description: 'Optional custom tokenizer overriding CodeWindow language.'},
  ],
  },
  {
    id: 'code-line-highlighter',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeLineHighlighter',
  filePath: 'src/lib/domains/code/standalone/CodeLineHighlighter.tsx',
  summary: 'Multi-step timeline highlighter supporting disjoint focusRanges, inlineHighlights, and indent guides.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: LineHighlighterDemo,
  usageCode: `import {CodeWindow,
  CodeLineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" language="python">
    <CodeLineHighlighter
      lines={lines}
      showIndentGuides
      indentSize={4}
      steps={[
        {range: [2,
  4],
  startFrame: 0},
  {range: [5,
  7],
  startFrame: 28,
  color: '#fbbf24'},
  {range: [8,
  8],
  startFrame: 56,
  extraRanges: [[3,
  3]],
  color: '#34d399'},
  ]}
      inlineHighlights={[{line: 6,
  match: 'a + i * h',
  color: '#fbbf24'}]}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source lines.'},
  {name: 'focusRange',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: '1-indexed [startLine, endLine] to highlight in single-step mode.'},
  {name: 'steps',
  type: 'LineHighlightStep[]',
  defaultValue: 'undefined',
  description: 'Timeline array of focus ranges & colors smoothly interpolated by frame.'},
  {name: 'focusRanges',
  type: 'Array<[number, number]>',
  defaultValue: 'undefined',
  description: 'Simultaneous disjoint line ranges to keep highlighted.'},
  {name: 'inlineHighlights',
  type: 'InlineCodeHighlight[]',
  defaultValue: 'undefined',
  description: 'Sub-line token/expression highlights inside specific lines.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'false',
  description: 'Renders vertical indentation guides.'},
  ],
  },
  {
    id: 'code-annotation',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeAnnotation',
  filePath: 'src/lib/domains/code/standalone/CodeAnnotation.tsx',
  summary: 'Inline SVG arrow or multi-line curly brace callout with side placement, wrapping, and LaTeX support.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CodeAnnotationDemo,
  usageCode: `import {CodeAnnotation,
  CodeWindow,
  CodeLineHighlighter} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="integral.py" width={880}>
    <CodeLineHighlighter lines={lines} focusRange={[5,
  7]} />
    <CodeAnnotation
      targetRange={[5,
  7]}
      side="right"
      maxWidth={430}
      text="Cộng dồn giá trị hàm tại các mốc chia"
      latex="S_n = h\\left(\\frac{f(a)+f(b)}{2} + \\sum_{i=1}^{n-1} f(a+ih)\\right)"
      delayFrames={10}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'targetLine',
  type: 'number',
  defaultValue: '1',
  description: '1-indexed target line for single-line pointer arrow.'},
  {name: 'targetRange',
  type: '[number, number]',
  defaultValue: 'undefined',
  description: 'Multi-line range drawing an SVG curly brace spanning the block.'},
  {name: 'side',
  type: "'right' | 'left' | 'bottom' | 'inline-below'",
  defaultValue: "'right'",
  description: 'Annotation side placement avoiding SplitFrame overflows.'},
  {name: 'maxWidth',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Enables clean multi-line wrapping for longer explanations.'},
  {name: 'latex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional LaTeX expression rendered inside callout.'},
  ],
  },
  {
    id: 'code-diff',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeDiff',
  filePath: 'src/lib/domains/code/standalone/CodeDiff.tsx',
  summary: 'Unified or side-by-side split code diff with dual line numbers, word-level diff, and theme-derived tints.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CodeDiffDemo,
  usageCode: `import {CodeDiff,
  CodeWindow} from '@lib/code';

export const Example = () => (
  <CodeWindow filename="two_sum.py" language="python" width={1400}>
    <CodeDiff
      layout="split"
      rows={[
        {type: 'unchanged',
  text: 'def two_sum(nums,
  target):'},
  {type: 'removed',
  text: '    return brute_force(nums,
  target)'},
  {type: 'added',
  text: '    return hash_map_lookup(nums,
  target)'},
  ]}
    />
  </CodeWindow>
);`,
  props: [
      {name: 'rows',
  type: 'CodeDiffRow[]',
  defaultValue: 'required',
  description: 'Diff rows typed as unchanged, removed, or added.'},
  {name: 'layout',
  type: "'unified' | 'split'",
  defaultValue: "'unified'",
  description: 'Single-column dual-numbered diff or 2-column side-by-side comparison.'},
  {name: 'highlightWordDiff',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Highlights intra-line changed spans between paired removed/added rows.'},
  {name: 'revealAddFrames',
  type: 'number',
  defaultValue: '20',
  description: 'ClipWipe duration for added lines.'},
  {name: 'tokenizeLine',
  type: 'CodeTokenizer',
  defaultValue: 'CodeContext',
  description: 'Optional custom tokenizer overriding CodeWindow language.'},
  ],
  },
  {
    id: 'code-terminal-console',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeTerminalConsole',
  filePath: 'src/lib/domains/code/standalone/CodeTerminalConsole.tsx',
  summary: 'Deterministic CLI and Python REPL simulator with typed commands, stdin badges, stdout/stderr styling, and smooth scrolling.',
  durationInFrames: 120,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TerminalConsoleDemo,
  usageCode: `import {CodeTerminalConsole} from '@lib/code';

export const Example = () => (
  <CodeTerminalConsole
    title="Terminal — python3 main.py"
    shellLabel="Python 3.12"
    lines={[
      {kind: 'command',
  prompt: '$ ',
  text: 'python3 main.py',
  startFrame: 0},
  {kind: 'stdin',
  prompt: 'n = ',
  text: '29',
  startFrame: 20},
  {kind: 'success',
  text: '✓ 29 is prime',
  startFrame: 42},
  ]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'TerminalLine[]',
  defaultValue: 'required',
  description: 'Sequence of terminal lines typed as command, stdin, stdout, stderr, success, or info.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Terminal'",
  description: 'Header title text.'},
  {name: 'shellLabel',
  type: 'string',
  defaultValue: "'bash'",
  description: 'Shell/runtime label shown on the right of the header.'},
  {name: 'staggerFrames',
  type: 'number',
  defaultValue: '14',
  description: 'Automatic stagger interval when per-line startFrame is omitted.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Scrolls viewport smoothly when output exceeds maxVisibleLines.'},
  ],
  },
  {
    id: 'code-pseudocode-block',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodePseudocodeBlock',
  filePath: 'src/lib/domains/code/standalone/CodePseudocodeBlock.tsx',
  summary: 'Academic & THPT algorithm pseudocode block combining bold keywords, inline LaTeX ($...$), indent guides, and step highlighting.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: PseudocodeBlockDemo,
  usageCode: `import {CodePseudocodeBlock} from '@lib/code';

export const Example = () => (
  <CodePseudocodeBlock
    algorithmNumber="Thuật toán 1"
    title="Binary Search"
    inputLatex="A[0..n-1],
  x"
    lines={[
      'while $l \\\\le r$ do',
  {text: 'Set $mid \\\\leftarrow \\\\lfloor (l+r)/2 \\\\rfloor$',
  indent: 1},
  {text: 'if $A[mid] = x$ then return $mid$',
  indent: 1},
  ]}
    steps={[{range: [1,
  1],
  startFrame: 0},
  {range: [2,
  3],
  startFrame: 30}]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'Array<string | PseudocodeLine>',
  defaultValue: 'required',
  description: 'Pseudocode lines supporting inline $...$ LaTeX expressions and automatic keyword bolding.'},
  {name: 'title',
  type: 'string',
  defaultValue: "'Thuật toán'",
  description: 'Algorithm display title.'},
  {name: 'inputLatex / outputLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Optional Input/Output specifications rendered via LaTeX.'},
  {name: 'steps',
  type: 'PseudocodeStep[]',
  defaultValue: 'undefined',
  description: 'Multi-step timeline focus bar synced by frame.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Draws structural vertical guide rails for nested blocks.'},
  ],
  },
  {
    id: 'code-execution-watch',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeExecutionWatchPanel',
  filePath: 'src/lib/domains/code/standalone/CodeExecutionWatchPanel.tsx',
  summary: 'Synchronized Variable Watch, spring-sliding Array Pointer Strip, and Call Stack frames driven by execution snapshots.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ExecutionWatchPanelDemo,
  usageCode: `import {CodeExecutionWatchPanel} from '@lib/code';

export const Example = () => (
  <CodeExecutionWatchPanel
    title="Binary Search Trace"
    snapshots={[
      {
        startFrame: 0,
  variables: [{name: 'l',
  value: 0},
  {name: 'r',
  value: 5}],
  arrayState: {name: 'a',
  values: [2,
  5,
  9,
  13,
  18,
  24],
  pointers: [{name: 'l',
  index: 0}]},
  callStack: [{fn: 'binary_search',
  args: 'a,
  13',
  state: 'active'}],
  },
  ]}
  />
);`,
  props: [
      {name: 'snapshots',
  type: 'ExecutionSnapshot[]',
  defaultValue: 'undefined',
  description: 'Timeline snapshots containing variables, arrayState, and callStack per startFrame.'},
  {name: 'variables',
  type: 'WatchVariable[]',
  defaultValue: 'undefined',
  description: 'Static fallback variable cards with optional LaTeX names.'},
  {name: 'arrayState',
  type: 'ArrayWatchState',
  defaultValue: 'undefined',
  description: 'Static fallback 1D array values and sliding pointers.'},
  {name: 'callStack',
  type: 'CallStackFrame[]',
  defaultValue: 'undefined',
  description: 'Static fallback recursion/call stack frames.'},
  ],
  },
  {
    id: 'code-file-tree',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeFileTreeExplorer',
  filePath: 'src/lib/domains/code/standalone/CodeFileTreeExplorer.tsx',
  summary: 'Project file tree with animated folder expansion, status badges, extension SVG icons, and sliding active-file arrow.',
  durationInFrames: 100,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FileTreeExplorerDemo,
  usageCode: `import {CodeFileTreeExplorer} from '@lib/code';

export const Example = () => (
  <CodeFileTreeExplorer
    title="WEB-THPT-12"
    activeSteps={[
      {path: 'index.html',
  startFrame: 0},
  {path: 'styles/theme.css',
  startFrame: 32},
  ]}
    nodes={[
      {name: 'index.html',
  kind: 'file',
  status: 'modified'},
  {
        name: 'styles',
  kind: 'folder',
  children: [{name: 'theme.css',
  kind: 'file',
  status: 'added'}],
  },
  ]}
  />
);`,
  props: [
      {name: 'nodes',
  type: 'FileTreeNode[]',
  defaultValue: 'required',
  description: 'Hierarchical folder/file nodes supporting status badges and expandAtFrame.'},
  {name: 'activePath',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Static active file path highlighted with pointer arrow.'},
  {name: 'activeSteps',
  type: 'FileTreeActiveStep[]',
  defaultValue: 'undefined',
  description: 'Timeline of file paths to slide the active indicator between.'},
  {name: 'showIndentGuides',
  type: 'boolean',
  defaultValue: 'true',
  description: 'Renders vertical tree hierarchy guide rails.'},
  ],
  },
  {
    id: 'code-notebook-cell',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeNotebookCell',
  filePath: 'src/lib/domains/code/standalone/CodeNotebookCell.tsx',
  summary: 'Jupyter/Colab-style In [n] code cell with animated Out [n] stdout, LaTeX math, and DataFrame table outputs.',
  durationInFrames: 110,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: NotebookCodeCellDemo,
  usageCode: `import {CodeNotebookCell} from '@lib/code';

export const Example = () => (
  <CodeNotebookCell
    executionCount={1}
    title="Con lắc đơn"
    language="python"
    code={['g,
  L = 9.81,
  1.0',
  'T = 2 * 3.1416 * (L / g) ** 0.5',
  'print(f"T = {T:.4f} s")']}
    outputText="T = 2.0061 s"
    outputLatex="T = 2\\\\pi\\\\sqrt{\\\\frac{L}{g}} \\\\approx 2.0061\\\\text{ s}"
  />
);`,
  props: [
      {name: 'code',
  type: 'string | string[]',
  defaultValue: 'required',
  description: 'Source code inside the In [n] cell.'},
  {name: 'language',
  type: 'CodeLanguage',
  defaultValue: "'python'",
  description: 'Tokenizer language for cell syntax highlighting.'},
  {name: 'outputText',
  type: 'string | string[]',
  defaultValue: 'undefined',
  description: 'Console stdout lines displayed in Out [n].'},
  {name: 'outputLatex',
  type: 'string',
  defaultValue: 'undefined',
  description: 'Rendered display LaTeX formula inside Out [n].'},
  {name: 'outputTable',
  type: 'NotebookOutputTable',
  defaultValue: 'undefined',
  description: 'Compact DataFrame table rendered in Out [n].'},
  ],
  },
  {
    id: 'code-step-player',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeStepPlayer',
  filePath: 'src/lib/domains/code/standalone/CodeStepPlayer.tsx',
  summary: 'All-in-one walkthrough orchestrator syncing CodeWindow, CodeLineHighlighter, CodeAnnotation, CodeExecutionWatchPanel, and CodeTerminalConsole.',
  durationInFrames: 135,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CodeStepPlayerDemo,
  usageCode: `import {CodeStepPlayer} from '@lib/code';

export const Example = () => (
  <CodeStepPlayer
    filename="gcd_euclid.py"
    language="python"
    lines={['def gcd(a,
  b):',
  '    if b == 0:',
  '        return a',
  '    return gcd(b,
  a % b)']}
    walkthroughSteps={[
      {startFrame: 0,
  title: 'Call gcd(48,
  18)',
  focusRange: [4,
  4],
  callStack: [{fn: 'gcd',
  args: '48,
  18'}]},
  {startFrame: 40,
  title: 'Base case',
  focusRange: [2,
  3],
  callStack: [{fn: 'gcd',
  args: '6,
  0',
  state: 'returning',
  returnValue: 6}]},
  ]}
  />
);`,
  props: [
      {name: 'lines',
  type: 'string[]',
  defaultValue: 'required',
  description: 'Source code lines.'},
  {name: 'walkthroughSteps',
  type: 'CodeWalkthroughStep[]',
  defaultValue: 'required',
  description: 'Unified timeline steps driving highlight, scroll, annotations, variables, stack, and progress header.'},
  {name: 'terminalLines',
  type: 'TerminalLine[]',
  defaultValue: 'undefined',
  description: 'Optional synchronized terminal panel rendered underneath.'},
  {name: 'maxVisibleLines',
  type: 'number',
  defaultValue: 'undefined',
  description: 'Enables smooth spring-animated scrolling across walkthrough steps.'},
  ],
  },
  {
    id: 'code-http-api-playground',
  libraryId: 'code',
  libraryLabel: 'Code Walkthrough',
  packageName: '@lib/code',
  name: 'CodeHttpApiPlayground',
  filePath: 'src/lib/domains/code/standalone/CodeHttpApiPlayground.tsx',
  summary: 'Animated REST HTTP Request/Response playground with syntax-highlighted JSON, status code badge, latency pill, and line highlights.',
  durationInFrames: 90,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: HttpApiPlaygroundDemo,
  usageCode: `import {CodeHttpApiPlayground} from '@lib/code';

export const Example = () => (
  <CodeHttpApiPlayground
    method="POST"
    url="https://api.example.com/v1/evaluate"
    statusCode={200}
    statusText="OK"
    latencyMs={24}
    requestBody={{studentId: 'HS-01',
  score: 9.5}}
    responseBody={{ok: true,
  rank: 'Gioi'}}
    highlightResponseLines={[2,
  3]}
  />
);`,
  props: [
      {name: 'url',
  type: 'string',
  defaultValue: 'required',
  description: 'Endpoint URL shown in the request bar.'},
  {name: 'method',
  type: "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
  defaultValue: "'GET'",
  description: 'HTTP method badge.'},
  {name: 'statusCode / statusText',
  type: 'number / string',
  defaultValue: "200 / 'OK'",
  description: 'Animated HTTP status badge revealed at responseDelayFrames.'},
  {name: 'requestBody / responseBody',
  type: 'unknown',
  defaultValue: 'undefined',
  description: 'JSON objects or raw strings rendered with deterministic JSON highlighting.'},
  {name: 'layout',
  type: "'split' | 'stacked'",
  defaultValue: "'split'",
  description: 'Side-by-side or stacked Request/Response arrangement.'},
  ],
  },
  {
    id: 'example-probability-statistics',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'ProbabilityStatisticsPresentation',
  filePath: 'examples/videos/FastStats_01_XacSuatThongKe_statSummary.tsx',
  summary:
      'Complete 7-slide (42s) Probability & Statistics presentation built strictly with @lib/core, @lib/general, @lib/math, and @lib/charts: Events & Venn diagram, Bayes probability tree, Histogram & KPIs, Box Plot comparison, Standard Normal curve, and OLS Linear Regression.',
  durationInFrames: PROBABILITY_STATS_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: ProbabilityStatisticsPresentation,
  customBackendHelpers: [
      {
        name: 'standardNormalPdf(z)',
  purpose: 'Tính mật độ xác suất phân phối chuẩn tắc phi(z) = (1 / sqrt(2π)) * exp(-0.5 * z^2) để vẽ đường cong chuông.',
  reasonNotInFast: 'faststats hiện chỉ cung cấp thống kê mô tả, hồi quy, kiểm định và statProb rời rạc; chưa có hàm PDF liên tục cho phân phối chuẩn.',
  },
  ],
  usageCode: `import {Composition} from 'remotion';
import {
  ProbabilityStatisticsPresentation,
  FASTSTATS_HYPOTHESIS_DURATION_FRAMES,
  FastStatsHypothesisTestVideo,
  FASTSTATS_JOINT_RV_DURATION_FRAMES,
  FastStatsJointRVVideo,
  PROBABILITY_STATS_DURATION_FRAMES,
  } from './examples';

export const RemotionRoot = () => (
  <Composition
    id="ProbabilityStatisticsPresentation"
    component={ProbabilityStatisticsPresentation}
    durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
);`,
  scenes: [
      {label: '1. Giới thiệu',
  frame: 35},
  {label: '2. Biến cố & Venn',
  frame: 200},
  {label: '3. Định lý Bayes',
  frame: 410},
  {label: '4. Histogram',
  frame: 590},
  {label: '5. Box Plot',
  frame: 770},
  {label: '6. Phân phối chuẩn',
  frame: 965},
  {label: '7. Hồi quy OLS',
  frame: 1155},
  ],
  props: [
      {
        name: 'Slide 1 (0–119)',
  type: 'TitleCard + VideoLowerThird',
  defaultValue: '4.0s',
  description: 'Opening title slide introducing Probability & Statistics topics.',
  },
  {
        name: 'Slide 2 (120–299)',
  type: 'StatVennDiagram + AlgFormulaReveal + CalloutBox',
  defaultValue: '6.0s',
  description: 'Sample space, event intersection, addition rule, and conditional probability P(A|B).',
  },
  {
        name: 'Slide 3 (300–509)',
  type: 'StatProbabilityTree + AlgStepDerivation',
  defaultValue: '7.0s',
  description: 'Medical screening probability tree with Law of Total Probability and Bayes posterior derivation.',
  },
  {
        name: 'Slide 4 (510–689)',
  type: 'StatHistogram + KpiStatCard',
  defaultValue: '6.0s',
  description: 'Grouped score distribution (n = 100), frequency polygon, sample mean, and standard deviation.',
  },
  {
        name: 'Slide 5 (690–869)',
  type: 'StatBoxPlot + AlgFormulaReveal',
  defaultValue: '6.0s',
  description: 'Quartile distribution comparison across two classes with IQR bracket and Tukey outlier rule.',
  },
  {
        name: 'Slide 6 (870–1064)',
  type: 'CalcCoordinatePlane + CalcShadedArea + CalcAnimatedCurve',
  defaultValue: '6.5s',
  description: 'Standard Normal N(0, 1) bell curve with layered 68-95-99.7 empirical rule probability regions.',
  },
  {
        name: 'Slide 7 (1065–1259)',
  type: 'StatScatterRegression + CalloutBox',
  defaultValue: '6.5s',
  description: 'OLS linear regression with residuals, confidence band, R^2, and presentation summary.',
  },
  ],
  },
  {
    id: 'example-calculus-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'CalculusFastCalc',
  filePath: 'examples/videos/FastCalc_01_DaoHamTichPhan_computeDerivative.tsx',
  summary: 'Minh họa đạo hàm tại một điểm và tích phân xác định của f(x)=x², tính bằng fastcalc-ver-2.',
  durationInFrames: CALCULUS_FASTCALC_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: CalculusFastCalc,
  usageCode: `import {computeAntiderivative,
  computeDerivative,
  computeIntegral,
  createFunction} from 'fastcalc';

const f = createFunction('x^2');
const derivative = computeDerivative(f,
  {at: 1});
const antiderivative = computeAntiderivative(f);
const integral = computeIntegral(f,
  {range: [0,
  2],
  steps: 400});

// f'(1) = 2; F(x) = x^3/3; integral from 0 to 2 = 8/3.
// fastcalc evaluates the definite integral numerically with composite Simpson.`,
  scenes: [
      {label: '1. Đạo hàm và tiếp tuyến',
  frame: 110},
  {label: '2. Tích phân và diện tích',
  frame: 220},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  {name: 'function',
  type: 'f(x)=x²',
  defaultValue: 'fixed demonstration',
  description: 'Đạo hàm tại x=1 và tích phân xác định trên [0, 2].'},
  ],
  },
  {
    id: 'example-rational-survey-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'RationalSurveyFastCalc',
  filePath: 'examples/videos/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx',
  summary: 'Khảo sát hàm phân thức hữu tỉ với buildVariationModel, computeAsymptotes và Auto Bounding Box.',
  durationInFrames: RATIONAL_SURVEY_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: RationalSurveyFastCalc,
  usageCode: `import {buildVariationModel,
  computeAsymptotes,
  createFunction} from 'fastcalc';

const f = createFunction('(x^2 + 1) / (x - 1)');
const asym = computeAsymptotes(f,
  {range: [-3,
  5]});
const model = buildVariationModel(f,
  [-3,
  5]);`,
  scenes: [
      {label: '1. Đồ thị & Tiệm cận',
  frame: 95},
  {label: '2. Bảng biến thiên SGK',
  frame: 200},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-fourier-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'FourierFastCalc',
  filePath: 'examples/videos/FastCalc_03_ChuoiFourier_computeFourierSeries.tsx',
  summary: 'Xấp xỉ chuỗi Fourier bậc 3 và bậc 8 cho f(x)=x trên [-π, π] bằng computeFourierSeries.',
  durationInFrames: FOURIER_FASTCALC_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: FourierFastCalc,
  usageCode: `import {computeFourierSeries} from 'fastcalc';

const s8 = computeFourierSeries((x) => x,
  {range: [-Math.PI,
  Math.PI],
  harmonics: 8});`,
  scenes: [
      {label: '1. Tổng riêng S_3(x)',
  frame: 100},
  {label: '2. Tổng riêng S_8(x)',
  frame: 200},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-poly-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTablePolyFastCalc',
  filePath: 'examples/videos/FastCalc_04_BangBienThienDaThuc_buildVariationModel.tsx',
  summary: 'Bảng biến thiên hàm đa thức bậc 3 (2 cực trị) và bậc 4 trùng phương (3 cực trị) dùng buildVariationModel.',
  durationInFrames: VARIATION_POLY_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VariationTablePolyFastCalc,
  usageCode: `import {buildVariationModel,
  createFunction} from 'fastcalc';
import {fromFastCalcVariation} from '../../lib/compute';

const f = createFunction('x^4 - 2*x^2');
const ui = fromFastCalcVariation(buildVariationModel(f,
  [-2.5,
  2.5]));`,
  scenes: [
      {label: '1. Hàm bậc 3',
  frame: 85},
  {label: '2. Hàm bậc 4 trùng phương',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-rational-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTableRationalFastCalc',
  filePath: 'examples/videos/FastCalc_05_BangBienThienPhanThuc_buildVariationModel.tsx',
  summary: 'Bảng biến thiên hàm phân thức 1 và 2 tiệm cận đứng với vạch đôi || và giới hạn trái/phải.',
  durationInFrames: VARIATION_RATIONAL_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VariationTableRationalFastCalc,
  usageCode: `<CalcVariationTable nodes={[{x: '1',
  derivativeMark: 'double-bar',
  yDoubleBar: true,
  yLeft: '-\\\\infty',
  yRight: '+\\\\infty'}]} intervals={...} />`,
  scenes: [
      {label: '1. Phân thức 1/1',
  frame: 85},
  {label: '2. Phân thức 2 TCĐ',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-radical-log-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTableRadicalLogFastCalc',
  filePath: 'examples/videos/FastCalc_06_BangBienThienCanThucLog_VariationTable.tsx',
  summary: 'Bảng biến thiên hàm chứa căn thức có miền cấm (shadeForbidden) và hàm lôgarit x ln(x).',
  durationInFrames: VARIATION_RADICAL_LOG_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: VariationTableRadicalLogFastCalc,
  usageCode: `import {computeDomain} from 'fastcalc';

const domainInfo = computeDomain('sqrt(x^2 - 4)');`,
  scenes: [
      {label: '1. Căn thức & miền cấm',
  frame: 85},
  {label: '2. Hàm x ln(x)',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-quadratic-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableQuadraticFastCalc',
  filePath: 'examples/videos/FastCalc_07_BangXetDauTamThuc_buildSignTable.tsx',
  summary: 'Bảng xét dấu tam thức bậc hai nghiệm vô tỷ (solveEquation) và tự động từ buildSignTable.',
  durationInFrames: SIGN_QUADRATIC_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SignTableQuadraticFastCalc,
  usageCode: `import {buildSignTable,
  createFunction} from 'fastcalc';
import {fromFastCalcSignTable} from '../../lib/compute';

const table = fromFastCalcSignTable(buildSignTable(createFunction('x^2 - 4*x + 3'),
  [-2,
  6]));`,
  scenes: [
      {label: '1. Nghiệm vô tỷ',
  frame: 80},
  {label: '2. buildSignTable',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-rational-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableRationalFastCalc',
  filePath: 'examples/videos/FastCalc_08_BangXetDauTichThuong_SignTable.tsx',
  summary: 'Bảng xét dấu tích – thương nhiều nhân tử với nghiệm phân số (5/2) và vạch đôi ||.',
  durationInFrames: SIGN_RATIONAL_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SignTableRationalFastCalc,
  usageCode: `<CalcSignTable xValues={['-\\\\infty',
  '-3',
  '-2',
  '1',
  '2',
  '\\\\frac{5}{2}',
  '+\\\\infty']} highlightSigns="+" rows={...} />`,
  scenes: [
      {label: '1. Xét dấu từng nhân tử',
  frame: 95},
  {label: '2. Kết luận tập nghiệm',
  frame: 165},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-radical-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableRadicalFastCalc',
  filePath: 'examples/videos/FastCalc_09_BatPhuongTrinhCanThuc_SignTable.tsx',
  summary: 'Bảng xét dấu bất phương trình chứa căn thức có miền cấm (forbidden) và biên phân số.',
  durationInFrames: SIGN_RADICAL_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SignTableRadicalFastCalc,
  usageCode: `import {computeDomain} from 'fastcalc';

const domainInfo = computeDomain('sqrt(4*x^2 - 25)');`,
  scenes: [
      {label: '1. Miền xác định & gạch chéo',
  frame: 95},
  {label: '2. Tập nghiệm',
  frame: 165},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-at-point-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentAtPointFastCalc',
  filePath: 'examples/videos/FastCalc_10_TiepTuyenTaiDiem_solveTangentLines.tsx',
  summary: 'Tiếp tuyến tại một điểm x0 = 2 trên đồ thị bậc ba dùng solveTangentLines và tam giác hệ số góc.',
  durationInFrames: TANGENT_AT_POINT_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TangentAtPointFastCalc,
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^3 - 3*x + 1');
const res = solveTangentLines(f,
  {at: 2});`,
  scenes: [
      {label: '1. Đồ thị & tiếp điểm',
  frame: 80},
  {label: '2. Tiếp tuyến & hệ số góc',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-slope-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentSlopeFastCalc',
  filePath: 'examples/videos/FastCalc_11_TiepTuyenHeSoGoc_solveTangentLines.tsx',
  summary: 'Tìm và vẽ các tiếp tuyến song song đường thẳng d: y = 9x - 1 bằng solveTangentLines.',
  durationInFrames: TANGENT_SLOPE_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TangentSlopeFastCalc,
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^3 - 3*x');
const res = solveTangentLines(f,
  {parallelTo: 'y = 9*x - 1',
  range: [-4,
  4]});`,
  scenes: [
      {label: '1. Đường thẳng song song',
  frame: 80},
  {label: '2. Hai tiếp tuyến',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-through-fastcalc',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentThroughPointFastCalc',
  filePath: 'examples/videos/FastCalc_12_TiepTuyenQuaDiem_solveTangentLines.tsx',
  summary: 'Tìm và vẽ 2 tiếp tuyến của parabol y = x^2 đi qua điểm ngoài A(1, -3) bằng solveTangentLines.',
  durationInFrames: TANGENT_THROUGH_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: TangentThroughPointFastCalc,
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^2');
const res = solveTangentLines(f,
  {through: [1,
  -3],
  range: [-4,
  5]});`,
  scenes: [
      {label: '1. Điểm ngoài A(1, -3)',
  frame: 80},
  {label: '2. Hai tiếp tuyến qua A',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-definite-integral',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'DefiniteIntegral',
  filePath: 'examples/videos/FastCalc_13_TichPhanXacDinh_computeIntegral.tsx',
  summary:
      'Full 6-second 1920x1080 video composing @lib/core, @lib/general, and @lib/math with LaTeX typography.',
  durationInFrames: 180,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: DefiniteIntegral,
  usageCode: `import {Sequence} from 'remotion';
import {
  Fade,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  TitleCard,
} from '@lib/primitives';
import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  AlgFormulaReveal,
  CalcShadedArea} from '@lib/math';

export const DefiniteIntegral = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <TitleCard title="Definite Integral" fadeInFrames={20} outFrames={11} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={120}>
      <SplitFrame
        ratio={[1.35,
  1]}
        left={
          <Fade inFrames={12}>
            <CalcCoordinatePlane xDomain={[-0.3,
  2.4]} yDomain={[-0.3,
  4.5]}>
              <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={40} durationFrames={38} />
              <CalcAnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} delayFrames={8} durationFrames={32} label="f(x) = x^2" />
            </CalcCoordinatePlane>
          </Fade>
        }
        right={
          <AlgFormulaReveal
            caption={<>Area under <Latex latex="f(x) = x^2" fontSize={32} /> on <Latex latex="[0,
  2]" fontSize={32} /></>}
            latex="\\int_0^2 x^2 \\,
  dx = \\frac{8}{3}"
            captionDelayFrames={40}
            delayFrames={78}
          />
        }
      />
    </Sequence>
  </VideoStageLayout>
);`,
  scenes: [
      {label: '1. Title Card',
  frame: 30},
  {label: '2. Graph & Integral',
  frame: 150},
  ],
  props: [
      {name: 'durationInFrames',
  type: '180',
  defaultValue: '6s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
  {
    id: 'example-js-compute-showcase',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'JsComputeShowcase',
  filePath: 'examples/videos/FastCalc_FastGraph_FastStats_01_ThongKeDoThi_dijkstra.tsx',
  summary:
      'End-to-End integration composing fastcalc, faststats, and fastgraph v2 with CalcVariationTable, StatBoxPlot, and FastSceneView.',
  durationInFrames: 180,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: JsComputeShowcase,
  usageCode: `import {AbsoluteFill} from 'remotion';
import {VideoFrame} from '@lib/general';
import {CalcVariationTable} from '@lib/math';
import {StatBoxPlot} from '@lib/charts';
import {computeVariationTable,
  createFunction} from 'fastcalc';
import {createRaw} from 'faststats';
import {createGraph,
  dijkstra} from 'fastgraph';
import {createSceneBuilder} from 'fastgraph/ir';
import {fromFastCalcVariation,
  fromFastStatsBoxGroup,
  FastSceneView} from '../../lib/compute';

// 1) fastcalc-ver-2 -> CalcVariationTable
// 2) faststats-ver-2 -> StatBoxPlot
// 3) fastgraph-ver-2 -> FastSceneView`,
  scenes: [
      {label: '1. Initial',
  frame: 0},
  {label: '2. SceneIR Animated',
  frame: 40},
  ],
  props: [
      {name: 'durationInFrames',
  type: '180',
  defaultValue: '6s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
  {
    id: 'example-simson-line',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SimsonLine',
  filePath: 'examples/videos/FastGeo_01_DuongSimson_createTheoremLine.tsx',
  summary:
      'Định lý đường thẳng Simson: kết hợp fastgeo-ver-2 (circumcircle, createTheoremLine, isCollinear) với GeometryCanvas và AlgStepDerivation.',
  durationInFrames: SIMSON_LINE_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: SimsonLine,
  customBackendHelpers: [
      {
        name: 'getSegmentExtension(proj, end1, end2)',
  purpose: 'Xác định đoạn nối dài [closer, proj] từ đầu mút gần nhất tới hình chiếu khi hình chiếu rơi ra ngoài đoạn [end1, end2].',
  reasonNotInFast: 'fastgeo có isPointOnSegment và computeDistance nhưng chưa có helper dựng trực tiếp đoạn nối dài nét đứt tới hình chiếu ngoài đoạn.',
  },
  ],
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  TitleCard,
} from '@lib/primitives';
import {GeometryCanvas,
  GeoCircle,
  GeoPolygon,
  GeoSegment,
  GeoLine,
  GeoPoint,
  AlgStepDerivation} from '@lib/math';
import {createPoint,
  createSpecialCircle,
  createTheoremLine,
  createTriangle,
  isCollinear} from 'fastgeo';

// 1) Dựng △ABC và đường tròn ngoại tiếp (O) bằng fastgeo
// 2) Điểm P trượt trên (O),
  hạ hình chiếu D,
  E,
  F xuống BC,
  CA,
  AB
// 3) Vẽ đường thẳng Simson qua D,
  E,
  F và kiểm chứng isCollinear(D,
  E,
  F)`,
  scenes: [
      {label: '1. Tiêu đề',
  frame: 25},
  {label: '2. Dựng hình & Đường thẳng Simson',
  frame: 130},
  {label: '3. Điểm P trượt trên (O)',
  frame: 205},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
  {
    id: 'example-euler-line',
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'EulerLine',
  filePath: 'examples/videos/FastGeo_02_DuongEuler_createTheoremLine.tsx',
  summary:
      'Đường thẳng Euler: dùng fastgeo (circumcircle, nine-point circle, centroid, orthocenter, createTheoremLine) kết hợp GeometryCanvas và AlgStepDerivation.',
  durationInFrames: EULER_LINE_DURATION_FRAMES,
  fps: 30,
  width: 1920,
  height: 1080,
  demoComponent: EulerLine,
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {TitleCard} from '@lib/primitives';
import {GeometryCanvas, GeoCircle, GeoPolygon, GeoSegment, GeoLine, GeoPoint, AlgStepDerivation} from '@lib/math';
import {createPoint, createTriangle, createSpecialCircle, createTriangleCenter, createTheoremLine, computeDistance, isCollinear} from 'fastgeo';

// 1) Dựng △ABC, đường tròn ngoại tiếp (O), đường tròn 9 điểm (N9)
// 2) Lấy O, G, N9, H bằng createTriangleCenter & dựng đường Euler bằng createTheoremLine('euler', ...)
// 3) Kiểm chứng isCollinear(O, G, N9, H) và tỉ số bất biến GH / OG = 2`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Các tâm & Đường thẳng Euler', frame: 130},
      {label: '3. Đỉnh C di chuyển & Tỉ số GH/OG=2', frame: 205},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-miquel-point',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'MiquelPoint',
    filePath: 'examples/videos/FastGeo_03_DiemMiquel_createMiquelPoint.tsx',
    summary: 'Dựng tứ giác toàn phần, điểm Miquel và bốn đường tròn đồng quy bằng fastgeo-ver-2.',
    durationInFrames: MIQUEL_POINT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: MiquelPoint,
    usageCode: `import {createMiquelPoint} from 'fastgeo';

// Tạo bốn đường thẳng AB, BC, CD, DA bằng createLine.
const M = createMiquelPoint('M', lineAB, lineBC, lineCD, lineDA);
// Composition MiquelPoint minh họa phép dựng và kiểm chứng đồng viên.`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Bốn đường tròn & điểm Miquel', frame: 150},
      {label: '3. Kiểm chứng đồng viên', frame: 210},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
    ],
  },
  {
    id: 'example-imo-2025-geometry',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'IMO2025Geometry',
    filePath: 'examples/videos/FastGeo_05_IMO2025_Bai2_isTangent.tsx',
    summary: 'Mô hình bài hình học IMO 2025, Bài 2: dựng bằng fastgeo-ver-2 và truyền trực tiếp point, line, circle entities vào component tương thích.',
    durationInFrames: IMO2025_GEOMETRY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: IMO2025Geometry,
    usageCode: `import {createCircleFromPoints, createParallelLine, createPoint, createLine, isTangent} from 'fastgeo';
import {GeometryCanvas, GeoPoint, GeoLine, GeoCircle} from '@lib/math';

// Entity FastGeo được truyền trực tiếp; không cần chuyển sang [x, y].
const H = createPoint('H', 1, 2);
const lineAP = createLine('AP', A, P);
const tangent = createParallelLine('ell', lineAP, H);
const circleBEF = createCircleFromPoints('BEF', B, E, F);
<GeometryCanvas entities={[tangent, circleBEF, H]}>
  <GeoLine line={tangent} />
  <GeoCircle circle={circleBEF} />
  <GeoPoint at={H} label="H" />
</GeometryCanvas>;
isTangent(tangent, circleBEF); // true cho mô hình số minh họa

// Đề chính thức: https://www.imo-official.org/assets/documents/problems/2025/2025_eng.pdf`,
    scenes: [
      {label: '1. Đề bài & cấu hình', frame: 28},
      {label: '2. Dựng P, E, F và trực tâm H', frame: 145},
      {label: '3. Kiểm chứng tiếp tuyến tại T', frame: 250},
    ],
    props: [
      {name: 'durationInFrames', type: '300', defaultValue: '10s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
      {name: 'numericalModel', type: 'r=2, R=3, MN=3', defaultValue: 'fixed demonstration', description: 'Cấu hình minh họa; tính số không thay cho chứng minh tổng quát.'},
    ],
  },
  {
    id: 'example-imo-2024-geometry',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'IMO2024Geometry',
    filePath: 'examples/videos/FastGeo_04_IMO2024_Bai4_isTangent.tsx',
    summary: 'Mô hình IMO 2024, Bài 4: dựng bằng fastgeo-ver-2 và truyền trực tiếp các entity hình học vào component tương thích.',
    durationInFrames: IMO2024_GEOMETRY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: IMO2024Geometry,
    usageCode: `import {createPoint, createLine, createSpecialCircle, computeAngle} from 'fastgeo';
import {GeometryCanvas, GeoPoint, GeoLine, GeoCircle} from '@lib/math';

// Dựng △ABC, tâm I, đường tròn nội tiếp ω và hai tiếp tuyến ∥AB, ∥AC.
// P là giao điểm thứ hai của AI với đường tròn ngoại tiếp; K,L là trung điểm AC,AB.
// Truyền thẳng PointEntity, LineEntity, CircleEntity — không cần toPt2.
const AI = createLine('AI', A, I);
const omega = createSpecialCircle('omega', triangle, 'incircle');
<GeometryCanvas entities={[triangle, AI, omega, X, Y]}>
  <GeoLine line={AI} />
  <GeoCircle circle={omega} />
  <GeoPoint at={I} label="I" />
</GeometryCanvas>;
const sum = computeAngle(K, I, L, {unit: 'deg'}).value
  + computeAngle(Y, P, X, {unit: 'deg'}).value;
// Kiểm tra tiếp xúc và quan sát sum ≈ 180° trên cấu hình minh họa.

// Đề chính thức: https://www.imo-official.org/assets/documents/problems/2024/2024_eng.pdf`,
    scenes: [
      {label: '1. Tam giác & đường tròn nội tiếp', frame: 28},
      {label: '2. Tiếp tuyến và các điểm P, K, L', frame: 145},
      {label: '3. Kiểm tra tổng góc', frame: 250},
    ],
    props: [
      {name: 'durationInFrames', type: '300', defaultValue: '10s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
      {name: 'numericalModel', type: 'AB=5, AC=√41, BC=8', defaultValue: 'fixed demonstration', description: 'Một cấu hình thỏa điều kiện đề bài; phép tính số không thay cho chứng minh tổng quát.'},
    ],
  },
  {
    id: 'example-thcs-triangle-quad',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleQuadrilateral',
    filePath: 'examples/videos/FastGeo_THCS_01_TamGiacTuGiac_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Tam giác & Tứ giác: minh họa định lý Pythagore, hệ thức lượng trong tam giác vuông, đường trung bình và tính chất đường phân giác hoàn toàn bằng fastgeo.',
    durationInFrames: THCS_TRIANGLE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsTriangleQuadrilateral,
    usageCode: `import {createPoint, createTriangle, projectPointOnLine, createMidpoint, createAngleBisectorFoot, computeDistance} from 'fastgeo';
import {GeometryCanvas, GeoPolygon, GeoSegment, GeoAngle, GeoPoint} from '@lib/math';

const H = projectPointOnLine('H', A, lineBC);
const M = createMidpoint('M', B, C);
const N = createMidpoint('N', A, C);
const D = createAngleBisectorFoot('D', A, B, C);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Pythagore & Hệ thức lượng', frame: 100},
      {label: '3. Đường trung bình & Phân giác', frame: 185},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-circle',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsCircleTheorems',
    filePath: 'examples/videos/FastGeo_THCS_02_DuongTron_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Đường tròn: minh họa góc ở tâm & góc nội tiếp (C trượt trên cung), hai tiếp tuyến cắt nhau, tứ giác nội tiếp PAOB và hệ thức tiếp tuyến – cát tuyến PA² = PD·PE.',
    durationInFrames: THCS_CIRCLE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsCircleTheorems,
    usageCode: `import {createCircle, createPerpendicularLine, intersectLines, intersectLineCircle, computeAngle, computeDistance} from 'fastgeo';
import {GeometryCanvas, GeoCircle, GeoSegment, GeoAngle, GeoPoint} from '@lib/math';

const P = intersectLines('P', tanA, tanB);
const [D, E] = intersectLineCircle(secantLine, circle);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Góc nội tiếp & Tiếp tuyến', frame: 110},
      {label: '3. C trượt & Hệ thức cát tuyến', frame: 190},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-angle-sum',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleAngleSum',
    filePath: 'examples/videos/FastGeo_THCS_01a_TongBaGocTamGiac_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Tổng ba góc trong tam giác: minh họa tổng 3 góc bằng 180° và góc ngoài bằng tổng 2 góc trong không kề bằng fastgeo.',
    durationInFrames: THCS_ANGLE_SUM_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsTriangleAngleSum,
    usageCode: `import {createParallelLine, computeAngle} from 'fastgeo';
const parallelC = createParallelLine('dC', lineAB, C);
const sum = computeAngle(B, A, C, {unit: 'deg'}).value! + ...;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường thẳng song song & Tổng 180°', frame: 95},
      {label: '3. Góc ngoài tam giác', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-thales',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsThalesTheorem',
    filePath: 'examples/videos/FastGeo_THCS_01b_DinhLyThales_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Định lý Thales: minh họa Thales thuận, đảo và hệ quả khi DE // BC trượt dọc theo hai cạnh tam giác bằng fastgeo.',
    durationInFrames: THCS_THALES_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsThalesTheorem,
    usageCode: `import {createDivideSegment, isParallel, computeDistance} from 'fastgeo';
const D = createDivideSegment('D', A, B, ratio);
const E = createDivideSegment('E', A, C, ratio);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Định lý Thales & Tỉ lệ', frame: 95},
      {label: '3. Hệ quả Thales', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-four-centers',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsFourCenters',
    filePath: 'examples/videos/FastGeo_THCS_01c_BonDuongDongQuy_createSpecialCircle.tsx',
    summary:
      'Hình học THCS · 1.1 Bốn đường đồng quy cơ bản: Trọng tâm G, Trực tâm H, Tâm ngoại tiếp O và Tâm nội tiếp I trong tam giác bằng fastgeo.',
    durationInFrames: THCS_CENTERS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsFourCenters,
    usageCode: `import {createTriangleCenter, createSpecialCircle} from 'fastgeo';
const G = createTriangleCenter('G', triangle, 'centroid');
const H = createTriangleCenter('H', triangle, 'orthocenter');`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Trọng tâm G & Trực tâm H', frame: 100},
      {label: '3. Ngoại tiếp (O) & Nội tiếp (I)', frame: 185},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-triangle-inequality',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleInequality',
    filePath: 'examples/videos/FastGeo_THCS_01d_BatDangThucTamGiac_rotate.tsx',
    summary:
      'Hình học THCS · 1.1 Bất đẳng thức tam giác: minh họa |b - c| < a < b + c khi đỉnh A di chuyển trên (B; c) bằng fastgeo.',
    durationInFrames: THCS_INEQUALITY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsTriangleInequality,
    usageCode: `import {createCircle, rotate, computeDistance} from 'fastgeo';
const A = rotate(createPoint('A0', B.x + c, B.y), rad, B);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Quan hệ a < b + c', frame: 100},
      {label: '3. |b - c| < a < b + c', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-similar-triangles',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsSimilarTriangles',
    filePath: 'examples/videos/FastGeo_THCS_01e_TamGiacDongDang_homothety.tsx',
    summary:
      'Hình học THCS · 1.1 Tam giác đồng dạng: dựng tam giác đồng dạng qua phép vị tự homothety và kiểm chứng tỉ số diện tích bằng k² với computePolygonArea.',
    durationInFrames: THCS_SIMILAR_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsSimilarTriangles,
    usageCode: `import {homothety, computePolygonArea} from 'fastgeo';
const A1 = homothety(A, scaleK, O);
const areaRatio = computePolygonArea([A1, B1, C1]).value! / areaABC;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tỉ số cạnh k', frame: 100},
      {label: '3. Tỉ số diện tích k²', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-diameter-chord',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsDiameterChord',
    filePath: 'examples/videos/FastGeo_THCS_02a_DuongKinhDayCung_intersectLineCircle.tsx',
    summary:
      'Hình học THCS · 1.2 Đường kính & Dây cung: minh họa đường kính vuông góc dây cung đi qua trung điểm dây và hệ thức OH² + HA² = R² bằng fastgeo.',
    durationInFrames: THCS_DIAMETER_CHORD_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsDiameterChord,
    usageCode: `import {createCircle, projectPointOnLine, computeDistance} from 'fastgeo';
const H = projectPointOnLine('H', O, chordLine);
const ha = computeDistance(H, A).value ?? 0;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường kính ⊥ Dây cung', frame: 95},
      {label: '3. Dây trượt & OH² + HA² = R²', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-tangent-chord-angle',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTangentChordAngle',
    filePath: 'examples/videos/FastGeo_THCS_02b_GocTiepTuyenDayCung_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Góc tạo bởi tia tiếp tuyến & dây cung: kiểm chứng ∠BAx = ∠ACB khi cùng chắn cung AB bằng fastgeo.',
    durationInFrames: THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsTangentChordAngle,
    usageCode: `import {createCircle, rotate, computeAngle} from 'fastgeo';
const angBAx = computeAngle(B, A, xPt, {unit: 'deg'}).value;
const angACB = computeAngle(A, C, B, {unit: 'deg'}).value;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tia tiếp tuyến & Dây cung', frame: 95},
      {label: '3. Điểm C trượt trên cung', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-interior-exterior-angles',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsInteriorExteriorAngles',
    filePath: 'examples/videos/FastGeo_THCS_02c_GocTrongNgoaiDuongTron_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Góc có đỉnh bên trong & bên ngoài đường tròn: kiểm chứng nửa tổng và nửa hiệu số đo hai cung bị chắn bằng fastgeo.',
    durationInFrames: THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsInteriorExteriorAngles,
    usageCode: `import {intersectLines, computeAngle} from 'fastgeo';
const I = intersectLines('I', lineAC, lineBD);
const E = intersectLines('E', lineAB, lineDC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Góc đỉnh bên trong (I)', frame: 85},
      {label: '3. Góc đỉnh bên ngoài (E)', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-right-triangle-metrics',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsRightTriangleMetrics',
    filePath: 'examples/videos/FastGeo_THCS_01f_HeThucLuongTamGiacVuong_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Hệ thức lượng trong tam giác vuông: minh họa đủ 4 hệ thức AB²=BC·BH, AH²=BH·CH, AB·AC=BC·AH và 1/AH² = 1/AB² + 1/AC² bằng fastgeo.',
    durationInFrames: THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsRightTriangleMetrics,
    usageCode: `import {projectPointOnLine, computeDistance} from 'fastgeo';
const H = projectPointOnLine('H', A, lineBC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Hệ thức cạnh & đường cao', frame: 95},
      {label: '3. Nghịch đảo bình phương', frame: 180},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-midsegment',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsMidsegment',
    filePath: 'examples/videos/FastGeo_THCS_01g_DuongTrungBinh_createLine.tsx',
    summary:
      'Hình học THCS · 1.1 Tính chất đường trung bình: minh họa đồng thời đường trung bình tam giác và đường trung bình hình thang MN = (AB+CD)/2 bằng fastgeo.',
    durationInFrames: THCS_MIDSEGMENT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsMidsegment,
    usageCode: `import {createMidpoint, isParallel, computeDistance} from 'fastgeo';
const M = createMidpoint('M', A, D);
const N = createMidpoint('N', B, C);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường trung bình tam giác', frame: 90},
      {label: '3. Đường trung bình hình thang', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-angle-bisector',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsAngleBisector',
    filePath: 'examples/videos/FastGeo_THCS_01h_DuongPhanGiac_intersectLines.tsx',
    summary:
      'Hình học THCS · 1.1 Tính chất đường phân giác: minh họa cả phân giác trong AD và phân giác ngoài AE cùng tính chất vuông góc AD ⊥ AE bằng fastgeo.',
    durationInFrames: THCS_ANGLE_BISECTOR_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsAngleBisector,
    usageCode: `import {createAngleBisectorFoot, createPerpendicularLine, intersectLines} from 'fastgeo';
const D = createAngleBisectorFoot('D', A, B, C);
const E = intersectLines('E', createPerpendicularLine('AE', lineAD, A), lineBC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Phân giác trong & ngoài', frame: 100},
      {label: '3. Kiểm chứng AD ⊥ AE', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-two-tangents',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTwoTangents',
    filePath: 'examples/videos/FastGeo_THCS_02d_HaiTiepTuyenCatNhau_intersectLines.tsx',
    summary:
      'Hình học THCS · 1.2 Tính chất hai tiếp tuyến cắt nhau: kiểm chứng PA = PB, PO là phân giác ∠APB và OP là phân giác ∠AOB bằng fastgeo.',
    durationInFrames: THCS_TWO_TANGENTS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsTwoTangents,
    usageCode: `import {createPerpendicularLine, intersectLines, computeAngle} from 'fastgeo';
const P = intersectLines('P', tanA, tanB);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. PA = PB & Phân giác ∠APB', frame: 100},
      {label: '3. Phân giác ∠AOB', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-cyclic-quad',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsCyclicQuadrilateral',
    filePath: 'examples/videos/FastGeo_THCS_02e_TuGiacNoiTiep_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Tứ giác nội tiếp: minh họa cả hai dấu hiệu nhận biết (∠A + ∠C = 180° và ∠ADB = ∠ACB cùng nhìn cạnh AB) bằng fastgeo.',
    durationInFrames: THCS_CYCLIC_QUAD_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsCyclicQuadrilateral,
    usageCode: `import {createCircle, rotate, computeAngle} from 'fastgeo';
const sumAC = computeAngle(D, A, B, {unit: 'deg'}).value! + computeAngle(B, C, D, {unit: 'deg'}).value!;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tổng hai góc đối 180°', frame: 95},
      {label: '3. Hai đỉnh kề cùng nhìn AB', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-secant-tangent',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsSecantTangentPower',
    filePath: 'examples/videos/FastGeo_THCS_02f_CatTuyenTiepTuyen_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Hệ thức cát tuyến & tiếp tuyến: minh họa cả hai dây cắt nhau PA·PB = PC·PD và tiếp tuyến – cát tuyến QT² = QE·QF bằng fastgeo.',
    durationInFrames: THCS_SECANT_TANGENT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThcsSecantTangentPower,
    usageCode: `import {intersectLines, intersectLineCircle, computeDistance} from 'fastgeo';
const P = intersectLines('P', lineAB, lineCD);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Hai dây cắt nhau PA·PB = PC·PD', frame: 95},
      {label: '3. Tiếp tuyến & Cát tuyến QT² = QE·QF', frame: 175},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thpt-cosine-law',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptCosineLaw',
    filePath: 'examples/videos/FastGeo_THPT_01a_DinhLyCosin_rotate.tsx',
    summary: 'Hình học THPT · 2.1 Định lý Cosin: a² = b² + c² − 2bc·cos A khi góc A biến thiên bằng fastgeo.',
    durationInFrames: THPT_COSINE_LAW_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptCosineLaw,
    usageCode: `const a = computeDistance(B, C).value!;\nconst radA = computeAngle(B, A, C, {unit: 'rad'}).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Công thức & Kiểm chứng', frame: 110}],
    props: [{name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-sine-law',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptSineLaw',
    filePath: 'examples/videos/FastGeo_THPT_01b_DinhLySin_createSpecialCircle.tsx',
    summary: 'Hình học THPT · 2.1 Định lý Sin: a/sinA = b/sinB = c/sinC = 2R bằng fastgeo.',
    durationInFrames: THPT_SINE_LAW_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptSineLaw,
    usageCode: `const circum = createSpecialCircle('circum', triangle, 'circumcircle');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường tròn ngoại tiếp & 2R', frame: 110}],
    props: [{name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-median-formula',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptMedianFormula',
    filePath: 'examples/videos/FastGeo_THPT_01c_DuongTrungTuyen_createTriangle.tsx',
    summary: 'Hình học THPT · 2.1 Công thức đường trung tuyến: mₐ² = (2(b²+c²) − a²)/4 bằng fastgeo.',
    durationInFrames: THPT_MEDIAN_FORMULA_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptMedianFormula,
    usageCode: `const Ma = createMidpoint('Ma', B, C);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Công thức trung tuyến', frame: 110}],
    props: [{name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-area-heron',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptAreaHeron',
    filePath: 'examples/videos/FastGeo_THPT_01d_DienTichHeron_createSpecialCircle.tsx',
    summary: 'Hình học THPT · 2.1 Công thức diện tích & Heron: ½ab·sinC = abc/(4R) = pr = √(p(p−a)(p−b)(p−c)).',
    durationInFrames: THPT_AREA_HERON_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptAreaHeron,
    usageCode: `const sPoly = computePolygonArea([A, B, C]).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Các công thức S & Heron', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-ceva-geometry',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HSGCevaGeometry',
    filePath: 'examples/videos/FastGeo_06_HSG_DinhLyCeva_intersectLines.tsx',
    summary: 'Hình học HSG · Mục 3.1: minh họa định lý Ceva bằng ba tỉ số cạnh, giao điểm hai cevian và kiểm tra đồng quy với fastgeo-ver-2.',
    durationInFrames: HSG_CEVA_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: HSGCevaGeometry,
    usageCode: `import {createPoint, createLine, createTriangle, intersectLines, isCollinear} from 'fastgeo';
import {GeometryCanvas, GeoLine, GeoPoint} from '@lib/math';

const A = createPoint('A', 0, 0), B = createPoint('B', 8, 0), C = createPoint('C', 2, 6);
const D = createPoint('D', 4, 4), E = createPoint('E', 0.8, 2.4), F = createPoint('F', 2, 0);
const triangle = createTriangle('ABC', A, B, C);
const AD = createLine('AD', A, D), BE = createLine('BE', B, E), CF = createLine('CF', C, F);
const P = intersectLines('P', AD, BE);
const concurrent = isCollinear(P, C, F); // P ∈ CF
<GeometryCanvas entities={[triangle, AD, BE, CF, P]}>
  <GeoLine line={AD} />
  <GeoLine line={BE} />
  <GeoLine line={CF} />
  <GeoPoint at={P} label="P" />
</GeometryCanvas>;`,
    scenes: [
      {label: '1. Dựng tam giác và các cevian', frame: 36},
      {label: '2. Kiểm tra tích ba tỉ số', frame: 126},
      {label: '3. Xác nhận đồng quy tại P', frame: 225},
    ],
    props: [
      {name: 'durationInFrames', type: '270', defaultValue: '9s @ 30fps', description: 'Thời lượng composition trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
      {name: 'numericalModel', type: 'BD/DC=2, CE/EA=3/2, AF/FB=1/3', defaultValue: 'fixed demonstration', description: 'Cấu hình có tích bằng 1; minh họa số không thay cho chứng minh tổng quát.'},
    ],
  },
  {
    id: 'example-thpt-centroid-vector',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptCentroidVector',
    filePath: 'examples/videos/FastGeo_THPT_02a_QuyTacTrongTamVector_createTriangleCenter.tsx',
    summary: 'Hình học THPT · 2.2 Quy tắc trọng tâm vector: GA + GB + GC = 0 và MA + MB + MC = 3MG.',
    durationInFrames: THPT_CENTROID_VECTOR_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptCentroidVector,
    usageCode: `const G = createTriangleCenter('G', triangle, 'centroid');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tổng vector tại G & M', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-euler-vector',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptEulerVector',
    filePath: 'examples/videos/FastGeo_THPT_02b_HeThucEulerVector_createSpecialCircle.tsx',
    summary: 'Hình học THPT · 2.2 Hệ thức Euler vector: OH = OA + OB + OC = 3OG.',
    durationInFrames: THPT_EULER_VECTOR_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptEulerVector,
    usageCode: `const H = createTriangleCenter('H', triangle, 'orthocenter');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. OH = OA+OB+OC = 3OG', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-leibniz',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptLeibnizTheorem',
    filePath: 'examples/videos/FastGeo_THPT_02c_DinhLyLeibniz_createTriangleCenter.tsx',
    summary: 'Hình học THPT · 2.2 Định lý Leibniz: MA² + MB² + MC² = 3MG² + GA² + GB² + GC².',
    durationInFrames: THPT_LEIBNIZ_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptLeibnizTheorem,
    usageCode: `const mg = computeDistance(M, G).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Điểm M trượt & Kiểm chứng', frame: 110}],
    props: [{name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-dot-product',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptDotProductProjection',
    filePath: 'examples/videos/FastGeo_THPT_02d_TichVoHuongChieuVuongGoc_createLine.tsx',
    summary: 'Hình học THPT · 2.2 Tích vô hướng & Chiếu vuông góc: u·v = |u||v|cos(u,v) và u ⊥ w ⇔ u·w = 0.',
    durationInFrames: THPT_DOT_PRODUCT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptDotProductProjection,
    usageCode: `const dotUV = computeDotProduct(vecU, vecV).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tích vô hướng & Vuông góc', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-transformations',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptPlaneTransformations',
    filePath: 'examples/videos/FastGeo_THPT_02e_PhepBienHinhPhang_homothety.tsx',
    summary: 'Hình học THPT · 2.2 Phép biến hình phẳng: tịnh tiến, đối xứng, phép quay và phép vị tự bằng fastgeo.',
    durationInFrames: THPT_TRANSFORMATIONS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptPlaneTransformations,
    usageCode: `translate(A, v); rotate(A, Math.PI/2, O); reflect(A, O); homothety(A, O, 1.45);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Bốn phép biến hình', frame: 120}],
    props: [{name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-conics',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptConicSections',
    filePath: 'examples/videos/FastGeo_THPT_02f_BaDuongConic_createConic.tsx',
    summary: 'Hình học THPT · 2.2 Ba đường Conic: dựng Elip, tiêu điểm F₁, F₂ và kiểm chứng MF₁ + MF₂ = 2a bằng fastgeo.',
    durationInFrames: THPT_CONICS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptConicSections,
    usageCode: `const foci = computeConicFoci(ellipse);\nconst radii = computeFocalRadii(ellipse, M);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Elip & Bán kính qua tiêu', frame: 120}],
    props: [{name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-parallel-intersection',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptParallelIntersection',
    filePath: 'examples/videos/FastGeo_THPT_03a_GiaoTuyenSongSong_createVector.tsx',
    summary: 'Hình học THPT · 2.3 Định lý giao tuyến song song trong không gian 3D.',
    durationInFrames: THPT_PARALLEL_INTERSECTION_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptParallelIntersection,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const cross = computeCrossProduct(vAB, vSX);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Giao tuyến Sx ∥ AB ∥ CD', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-three-planes',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptThreePlanesIntersection',
    filePath: 'examples/videos/FastGeo_THPT_03b_BaMatPhangCatNhau_createLine3D.tsx',
    summary: 'Hình học THPT · 2.3 Định lý ba mặt phẳng đôi một cắt nhau (3 giao tuyến đồng quy hoặc song song).',
    durationInFrames: THPT_THREE_PLANES_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptThreePlanesIntersection,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const lineSA = createLine3D({id: 'SA', p1: S, p2: A});`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Ba giao tuyến đồng quy tại S', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-space-thales',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptSpaceThales',
    filePath: 'examples/videos/FastGeo_THPT_03c_ThalesKhongGian_createPoint.tsx',
    summary: 'Hình học THPT · 2.3 Định lý Thales trong không gian: AB/BC = DE/EF.',
    durationInFrames: THPT_SPACE_THALES_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptSpaceThales,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const ab = computeDistance(A, B).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tỉ số trên 2 cát tuyến 3D', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-three-perpendiculars',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptThreePerpendiculars',
    filePath: 'examples/videos/FastGeo_THPT_03d_BaDuongVuongGoc_createPoint.tsx',
    summary: 'Hình học THPT · 2.3 Định lý ba đường vuông góc: BC ⊥ AB ⇔ BC ⊥ SB.',
    durationInFrames: THPT_THREE_PERPENDICULARS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptThreePerpendiculars,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const dotSlant = computeDotProduct(vSB, vBC).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Kiểm chứng BC ⊥ SB', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-volume-ratio',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptVolumeRatio',
    filePath: 'examples/videos/FastGeo_THPT_03e_TiSoTheTich_createPoint.tsx',
    summary: 'Hình học THPT · 2.3 Công thức tỉ số thể tích chóp tam giác bằng computeTetrahedronVolume.',
    durationInFrames: THPT_VOLUME_RATIO_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptVolumeRatio,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const vFull = computeTetrahedronVolume(S, A, B, C).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tỉ số thể tích S.A\'B\'C\'/S.ABC', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-thpt-oxyz',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThptOxyzGeometry',
    filePath: 'examples/videos/FastGeo_THPT_03f_GiaiTichOxyz_createPoint.tsx',
    summary: 'Hình học THPT · 2.3 Giải tích không gian Oxyz: tích có hướng, tích hỗn tạp và thể tích tứ diện.',
    durationInFrames: THPT_OXYZ_GEOMETRY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: ThptOxyzGeometry,
    customBackendHelpers: [{name: 'projectIso(p)', purpose: 'Chiếu điểm 3D (x, y, z) sang 2D cho GeometryCanvas.', reasonNotInFast: 'fastgeo xử lý hình học 3D nhưng chưa có phép chiếu 3D->2D.'}],
    usageCode: `const cross = computeCrossProduct(u, v);\nconst triple = computeTripleProduct(u, v, w).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tích có hướng & Tích hỗn tạp', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-menelaus',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgMenelaus',
    filePath: 'examples/videos/FastGeo_HSG_01a_DinhLyMenelaus_intersectLines.tsx',
    summary: 'Hình học HSG · 3.1 Định lý Menelaus: (DB/DC)·(EC/EA)·(FA/FB) = 1 và kiểm chứng D, E, F thẳng hàng.',
    durationInFrames: HSG_MENELAUS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgMenelaus,
    usageCode: `const D = intersectLines('D', lineEF, lineBC);\nconst collinear = isCollinear(D, E, F);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Menelaus & Thẳng hàng', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-van-aubel',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgVanAubel',
    filePath: 'examples/videos/FastGeo_HSG_01b_DinhLyVanAubel_intersectLines.tsx',
    summary: 'Hình học HSG · 3.1 Định lý Van Aubel: PA/PD = EA/EC + FA/FB.',
    durationInFrames: HSG_VAN_AUBEL_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgVanAubel,
    usageCode: `const P = intersectLines('P', BE, CF);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tỉ số Van Aubel', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-gergonne',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgGergonne',
    filePath: 'examples/videos/FastGeo_HSG_01c_DinhLyGergonne_intersectLines.tsx',
    summary: 'Hình học HSG · 3.1 Định lý Gergonne: PD/AD + PE/BE + PF/CF = 1.',
    durationInFrames: HSG_GERGONNE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgGergonne,
    usageCode: `const sum = pd/ad + pe/be + pf/cf;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tổng tỉ số Gergonne', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-trapezoid-lemma',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgTrapezoidLemma',
    filePath: 'examples/videos/FastGeo_HSG_01d_BoDeHinhThang_intersectLines.tsx',
    summary: 'Hình học HSG · 3.1 Bổ đề hình thang: giao 2 cạnh bên, giao 2 đường chéo và trung điểm 2 đáy thẳng hàng.',
    durationInFrames: HSG_TRAPEZOID_LEMMA_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgTrapezoidLemma,
    usageCode: `const collinearAll = isCollinear(P, M, O) && isCollinear(P, O, N);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. P, M, O, N thẳng hàng', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-carnot',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgCarnot',
    filePath: 'examples/videos/FastGeo_HSG_01e_DinhLyCarnot_intersectLines.tsx',
    summary: 'Hình học HSG · 3.1 Định lý Carnot: điều kiện đồng quy của ba đường thẳng vuông góc.',
    durationInFrames: HSG_CARNOT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgCarnot,
    usageCode: `const Q = intersectLines('Q', perpA, perpB);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tổng bình phương Carnot', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-power-radical-axis',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgPowerRadicalAxis',
    filePath: 'examples/videos/FastGeo_HSG_02a_PhuongTichTrucDangPhuong_computeRadicalAxis.tsx',
    summary: 'Hình học HSG · 3.2 Phương tích & Trục đẳng phương dùng computePower và computeRadicalAxis.',
    durationInFrames: HSG_POWER_RADICAL_AXIS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgPowerRadicalAxis,
    usageCode: `const axis = computeRadicalAxis(c1, c2);\nconst pow1 = computePower(P, c1).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Trục đẳng phương ⊥ O₁O₂', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-radical-center',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgRadicalCenter',
    filePath: 'examples/videos/FastGeo_HSG_02b_TamDangPhuong_computeRadicalAxis.tsx',
    summary: 'Hình học HSG · 3.2 Tâm đẳng phương của ba đường tròn dùng computeRadicalCenter.',
    durationInFrames: HSG_RADICAL_CENTER_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgRadicalCenter,
    usageCode: `const K = computeRadicalCenter(c1, c2, c3);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tâm đẳng phương K', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-ptolemy',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgPtolemy',
    filePath: 'examples/videos/FastGeo_HSG_02c_DinhLyPtolemy_rotate.tsx',
    summary: 'Hình học HSG · 3.2 Định lý Ptolemy: AB·CD + AD·BC = AC·BD trong tứ giác nội tiếp.',
    durationInFrames: HSG_PTOLEMY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgPtolemy,
    usageCode: `const lhs = ab*cd + ad*bc;\nconst rhs = ac*bd;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đẳng thức Ptolemy', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-extended-ptolemy',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgExtendedPtolemy',
    filePath: 'examples/videos/FastGeo_HSG_02d_PtolemyMoRong_rotate.tsx',
    summary: 'Hình học HSG · 3.2 Bất đẳng thức Ptolemy mở rộng cho tứ giác bất kỳ.',
    durationInFrames: HSG_EXTENDED_PTOLEMY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgExtendedPtolemy,
    usageCode: `const gap = (ab*cd + ad*bc) - (ac*bd);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. C dịch ngoài (O) & AB·CD + AD·BC ≥ AC·BD', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-casey',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgCasey',
    filePath: 'examples/videos/FastGeo_HSG_02e_DinhLyCasey_rotate.tsx',
    summary: 'Hình học HSG · 3.2 Định lý Casey: t₁₂t₃₄ + t₂₃t₄₁ = t₁₃t₂₄ cho 4 đường tròn tiếp xúc (O).',
    durationInFrames: HSG_CASEY_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgCasey,
    usageCode: `const t12 = Math.sqrt(d12*d12 - (r1-r2)*(r1-r2));`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tiếp tuyến chung ngoài & Casey', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-haruki',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgHaruki',
    filePath: 'examples/videos/FastGeo_HSG_02f_BoDeHaruki_rotate.tsx',
    summary: 'Hình học HSG · 3.2 Bổ đề Haruki: tỉ số xy/z của ba dây cung cắt nhau trên đường tròn.',
    durationInFrames: HSG_HARUKI_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgHaruki,
    usageCode: `const P = intersectLines('P', lAB, lEF);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đo x, y, z và xy/z', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-nine-point',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgNinePointCircle',
    filePath: 'examples/videos/FastGeo_HSG_03b_DuongTronEuler_createSpecialCircle.tsx',
    summary: 'Hình học HSG · 3.3 Đường tròn Euler (9 điểm): 3 trung điểm cạnh, 3 chân đường cao, 3 trung điểm HA, HB, HC.',
    durationInFrames: HSG_NINE_POINT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgNinePointCircle,
    usageCode: `const ninePt = createSpecialCircle('ninept', triangle, 'nine-point');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường tròn 9 điểm & R/2', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-feuerbach',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgFeuerbach',
    filePath: 'examples/videos/FastGeo_HSG_03c_DinhLyFeuerbach_createSpecialCircle.tsx',
    summary: 'Hình học HSG · 3.3 Định lý Feuerbach: đường tròn Euler tiếp xúc trong (I) và tiếp xúc ngoài (Iₐ).',
    durationInFrames: HSG_FEUERBACH_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgFeuerbach,
    usageCode: `const tanIn = isTangent(ninePt, incircle);\nconst tanExA = isTangent(ninePt, exA);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tiếp xúc với (I) và (Iₐ)', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-steiner-line',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgSteinerLine',
    filePath: 'examples/videos/FastGeo_HSG_03e_DuongThangSteiner_createSpecialCircle.tsx',
    summary: 'Hình học HSG · 3.3 Đường thẳng Steiner: điểm đối xứng của P ∈ (ABC) qua 3 cạnh thẳng hàng và đi qua H.',
    durationInFrames: HSG_STEINER_LINE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgSteinerLine,
    usageCode: `const Pa = reflect(P, createLine('BC', B, C));\nconst check = isCollinear(Pa, Pb, H);`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường thẳng Steiner qua H', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-euler-oi',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgEulerOI',
    filePath: 'examples/videos/FastGeo_HSG_03g_HeThucEulerOI_createSpecialCircle.tsx',
    summary: 'Hình học HSG · 3.3 Hệ thức Euler: OI² = R² − 2Rr và OIₐ² = R² + 2Rrₐ.',
    durationInFrames: HSG_EULER_OI_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgEulerOI,
    usageCode: `const oi = computeDistance(O, I).value!;`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Hệ thức OI² & OIₐ²', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-lemoine',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgSymmedianLemoine',
    filePath: 'examples/videos/FastGeo_HSG_03h_DuongDoiTrungLemoine_createSymmedianFoot.tsx',
    summary: 'Hình học HSG · 3.3 Đường đối trung & Điểm Lemoine K dùng createSymmedianFoot và createTriangleCenter.',
    durationInFrames: HSG_LEMOINE_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgSymmedianLemoine,
    usageCode: `const K = createTriangleCenter('K', triangle, 'symmedian');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Ba đường đối trung đồng quy tại K', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-hsg-sawayama-thebault',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'HsgSawayamaThebault',
    filePath: 'examples/videos/FastGeo_HSG_03i_SawayamaThebault_createSpecialCircle.tsx',
    summary: 'Hình học HSG · 3.3 Bổ đề Sawayama–Thebault: liên hệ tâm nội tiếp I và hai tam giác △ABD, △ACD.',
    durationInFrames: HSG_SAWAYAMA_THEBAULT_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    demoComponent: HsgSawayamaThebault,
    usageCode: `const I1 = createTriangleCenter('I1', triABD, 'incenter');`,
    scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tâm I, I₁, I₂ trên △ABC', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-harmonic-range', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyHarmonicRange', filePath: 'examples/videos/FastGeo_Oly_01a_HangDiemDieuHoa_createPoint.tsx',
    summary: 'Olympiad · 4.1 Hàng điểm điều hòa & Chùm điều hòa: (A, B; C, D) = −1 & IA² = IC·ID.',
    durationInFrames: OLY_HARMONIC_RANGE_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyHarmonicRange,
    usageCode: `const ca = computeDistance(C, A).value!;`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Hàng điểm & Hệ thức Newton', frame: 110}],
    props: [{name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-harmonic-quad', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyHarmonicQuad', filePath: 'examples/videos/FastGeo_Oly_01b_TuGiacDieuHoa_intersectLineCircle.tsx',
    summary: 'Olympiad · 4.1 Tứ giác điều hòa: AB·CD = AD·BC và tiếp tuyến tại A, C đồng quy với BD.',
    durationInFrames: OLY_HARMONIC_QUAD_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyHarmonicQuad,
    usageCode: `const P = intersectLines('P', tanA, tanC);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tứ giác điều hòa', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-pole-polar', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyPolePolarLaHire', filePath: 'examples/videos/FastGeo_Oly_01c_CucDoiCucLaHire_intersectLineCircle.tsx',
    summary: 'Olympiad · 4.1 Cực, Đối cực & Định lý La Hire.',
    durationInFrames: OLY_POLE_POLAR_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyPolePolarLaHire,
    usageCode: `const polarP = createPerpendicularLine('dP', createLine('OP', O, P), H);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. La Hire', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-brocard', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyBrocard', filePath: 'examples/videos/FastGeo_Oly_01d_DinhLyBrocard_rotate.tsx',
    summary: 'Olympiad · 4.1 Định lý Brocard: tâm O là trực tâm △EFG.',
    durationInFrames: OLY_BROCARD_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyBrocard,
    usageCode: `const H_EFG = createTriangleCenter('H_EFG', triEFG, 'orthocenter');`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Trực tâm △EFG', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-pascal', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyPascal', filePath: 'examples/videos/FastGeo_Oly_01e_DinhLyPascal_rotate.tsx',
    summary: 'Olympiad · 4.1 Định lý Pascal: giao điểm ba cặp cạnh đối lục giác nội tiếp thẳng hàng.',
    durationInFrames: OLY_PASCAL_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyPascal,
    usageCode: `const collinear = isCollinear(P, Q, S);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường thẳng Pascal', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-brianchon', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyBrianchon', filePath: 'examples/videos/FastGeo_Oly_01f_DinhLyBrianchon_rotate.tsx',
    summary: 'Olympiad · 4.1 Định lý Brianchon: ba đường chéo chính lục giác ngoại tiếp đồng quy.',
    durationInFrames: OLY_BRIANCHON_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyBrianchon,
    usageCode: `const K = intersectLines('K', AD, BE);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Ba đường chéo đồng quy', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-desargues', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyDesargues', filePath: 'examples/videos/FastGeo_Oly_01g_DinhLyDesargues_intersectLines.tsx',
    summary: 'Olympiad · 4.1 Định lý Desargues: hai tam giác thấu xạ qua điểm và qua đường thẳng.',
    durationInFrames: OLY_DESARGUES_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyDesargues,
    usageCode: `const collinear = isCollinear(P, Q, R);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Trục thấu xạ', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-pappus', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyPappus', filePath: 'examples/videos/FastGeo_Oly_01h_DinhLyPappus_intersectLines.tsx',
    summary: 'Olympiad · 4.1 Định lý Pappus: giao điểm chéo của hai bộ ba điểm thẳng hàng luôn thẳng hàng.',
    durationInFrames: OLY_PAPPUS_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyPappus,
    usageCode: `const collinear = isCollinear(X, Y, Z);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường thẳng Pappus', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-newton-gauss', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyNewtonGauss', filePath: 'examples/videos/FastGeo_Oly_02a_DuongThangNewtonGauss_intersectLines.tsx',
    summary: 'Olympiad · 4.2 Đường thẳng Newton–Gauss của tứ giác toàn phần.',
    durationInFrames: OLY_NEWTON_GAUSS_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyNewtonGauss,
    usageCode: `const collinear = isCollinear(M1, M2, M3);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Newton–Gauss', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-steiner-quad', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlySteinerCompleteQuad', filePath: 'examples/videos/FastGeo_Oly_02b_TrucTamTuGiacToanPhan_intersectLines.tsx',
    summary: 'Olympiad · 4.2 Trực tâm tứ giác toàn phần (Đường thẳng Steiner ⊥ Newton–Gauss).',
    durationInFrames: OLY_STEINER_QUAD_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlySteinerCompleteQuad,
    usageCode: `const perpNG = isPerpendicular(steinerLine, ngLine);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường thẳng Steiner', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-orthopole', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyOrthopole', filePath: 'examples/videos/FastGeo_Oly_02c_TrucCucOrthopole_createOrthopole.tsx',
    summary: 'Olympiad · 4.2 Định lý Orthopole (Trực cực) dùng createOrthopole của fastgeo.',
    durationInFrames: OLY_ORTHOPOLE_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyOrthopole,
    usageCode: `const K = createOrthopole('K', triangle, d);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Trực cực K', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-droz-farny', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyDrozFarny', filePath: 'examples/videos/FastGeo_Oly_02d_DinhLyDrozFarny_intersectLines.tsx',
    summary: 'Olympiad · 4.2 Định lý Droz–Farny: trung điểm 3 đoạn cắt bởi hai đường vuông góc qua H thẳng hàng.',
    durationInFrames: OLY_DROZ_FARNY_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyDrozFarny,
    usageCode: `const collinear = isCollinear(Ma, Mb, Mc);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường thẳng Droz–Farny', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-humpty-dumpty', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyHumptyDumpty', filePath: 'examples/videos/FastGeo_Oly_02e_DiemHumptyDumpty_isConcyclic.tsx',
    summary: 'Olympiad · 4.2 Điểm Humpty & Điểm Dumpty: hình chiếu của H lên trung tuyến nằm trên (BHC).',
    durationInFrames: OLY_HUMPTY_DUMPTY_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyHumptyDumpty,
    usageCode: `const concyclic = isConcyclic(B, H, C, PA);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Điểm Humpty ∈ (BHC)', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-inversion', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyInversion', filePath: 'examples/videos/FastGeo_Oly_03a_PhepNghichDao_invert.tsx',
    summary: 'Olympiad · 4.3 Phép nghịch đảo (Inversion) dùng invert của fastgeo.',
    durationInFrames: OLY_INVERSION_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyInversion,
    usageCode: `const A1 = invert(A, invCircle);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường tròn → Đường thẳng', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-sqrt-bc-inversion', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlySqrtBcInversion', filePath: 'examples/videos/FastGeo_Oly_03b_NghichDaoDoiXung_createSpecialCircle.tsx',
    summary: 'Olympiad · 4.3 Phép nghịch đảo đối xứng cực A phương tích bc.',
    durationInFrames: OLY_SQRT_BC_INVERSION_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlySqrtBcInversion,
    usageCode: `const psi = (X) => reflect(invert(X, kCircle), bisectorAI);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Ψ((ABC)) = BC', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-spiral-similarity', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlySpiralSimilarity', filePath: 'examples/videos/FastGeo_Oly_03c_PhepViTuQuay_createCircleFromPoints.tsx',
    summary: 'Olympiad · 4.3 Phép vị tự quay (Spiral Similarity) biến đoạn AB thành CD.',
    durationInFrames: OLY_SPIRAL_SIMILARITY_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlySpiralSimilarity,
    usageCode: `const A_mapped = homothety(rotate(A, angC - angA, M), M, k);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tâm vị tự quay M', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-monge-dalembert', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyMongeDAlembert', filePath: 'examples/videos/FastGeo_Oly_03d_MongeDAlembert_createSimilarityCenter.tsx',
    summary: 'Olympiad · 4.3 Định lý Monge–D\'Alembert dùng createSimilarityCenter.',
    durationInFrames: OLY_MONGE_DALEMBERT_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyMongeDAlembert,
    usageCode: `const E12 = createSimilarityCenter('E12', c1, c2, {type: 'external'});`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Ba tâm vị tự ngoài thẳng hàng', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-archimedes', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyArchimedesLemma', filePath: 'examples/videos/FastGeo_Oly_03e_BoDeArchimedes_rotate.tsx',
    summary: 'Olympiad · 4.3 Bổ đề Archimedes: TM đi qua điểm chính giữa N của cung AB.',
    durationInFrames: OLY_ARCHIMEDES_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyArchimedesLemma,
    usageCode: `const collinearTMN = isCollinear(T, M, N);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Bổ đề Archimedes', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-mixtilinear', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyMixtilinear', filePath: 'examples/videos/FastGeo_Oly_03f_DuongTronMixtilinear_createSpecialCircle.tsx',
    summary: 'Olympiad · 4.3 Đường tròn Mixtilinear: I là trung điểm đoạn nối hai tiếp điểm.',
    durationInFrames: OLY_MIXTILINEAR_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyMixtilinear,
    usageCode: `const mix = createSpecialCircle('mixA', triangle, 'mixtilinear');`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đường tròn Mixtilinear', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-butterfly', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyButterfly', filePath: 'examples/videos/FastGeo_Oly_03g_DinhLyConBuom_rotate.tsx',
    summary: 'Olympiad · 4.3 Định lý Con Bướm (Butterfly Theorem): MX = MY.',
    durationInFrames: OLY_BUTTERFLY_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyButterfly,
    usageCode: `const mx = computeDistance(M, X).value!;`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. MX = MY', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-jacobi', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyJacobi', filePath: 'examples/videos/FastGeo_Oly_03h_DinhLyJacobi_rotate.tsx',
    summary: 'Olympiad · 4.3 Định lý Jacobi: AA₁, BB₁, CC₁ đồng quy.',
    durationInFrames: OLY_JACOBI_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyJacobi,
    usageCode: `const concurrent = isCollinear(J, C, C1);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Đồng quy Jacobi', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-napoleon', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyNapoleon', filePath: 'examples/videos/FastGeo_Oly_03i_DinhLyNapoleon_rotate.tsx',
    summary: 'Olympiad · 4.3 Định lý Napoleon: tâm ba tam giác đều dựng ngoài tạo tam giác đều.',
    durationInFrames: OLY_NAPOLEON_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyNapoleon,
    usageCode: `const N1 = createTriangleCenter('N1', tri1, 'centroid');`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tam giác đều Napoleon', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-morley', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyMorley', filePath: 'examples/videos/FastGeo_Oly_03j_DinhLyMorley_rotate.tsx',
    summary: 'Olympiad · 4.3 Định lý Morley: giao điểm các tia chia ba góc kề nhau tạo tam giác đều.',
    durationInFrames: OLY_MORLEY_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyMorley,
    usageCode: `const P = intersectLines('P', rayBC_1, rayCB_1);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. Tam giác đều Morley', frame: 115}],
    props: [{name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'example-oly-mannheim-sondat', libraryId: 'examples', libraryLabel: 'Examples', packageName: 'examples',
    name: 'OlyMannheimSondat', filePath: 'examples/videos/FastGeo_Oly_03k_MannheimSondat_intersectLines.tsx',
    summary: 'Olympiad · 4.3 Định lý Mannheim & Sondat: hai tam giác trực giao & thấu xạ (△ABC và tam giác trực tâm △HₐH_bH_c) có OH ⊥ trục thấu xạ Δ.',
    durationInFrames: OLY_MANNHEIM_SONDAT_DURATION_FRAMES, fps: 30, width: 1920, height: 1080, supportsMultiAspect: true, demoComponent: OlyMannheimSondat,
    usageCode: `const perpSondat = isPerpendicular(lineOH, delta);`, scenes: [{label: '1. Tiêu đề', frame: 20}, {label: '2. OH ⊥ Trục thấu xạ Δ', frame: 120}],
    props: [{name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'}],
  },
  {
    id: 'general-youtube-landscape-stage',
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoYoutubeStage',
    filePath: 'src/lib/video/stage/view/VideoYoutubeStage.tsx',
    summary: 'Stage wrapper chuẩn 16:9 (1920×1080) cho YouTube Video & Facebook Video ngang với safeArea broadcast-action.',
    durationInFrames: 150,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: () => (
      <VideoYoutubeStage>
        <TitleCard title="YouTube 16:9" subtitle="broadcast-action safe area (1920×1080)" />
      </VideoYoutubeStage>
    ),
    usageCode: `<VideoYoutubeStage platform="youtube-16x9">\n  <SplitFrame left={<div />} right={<div />} />\n</VideoYoutubeStage>`,
    props: [{name: 'platform', type: "'youtube-16x9' | 'facebook-video-16x9'", defaultValue: "'youtube-16x9'", description: 'Target landscape profile.'}],
  },
  {
    id: 'general-vertical-short-stage',
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoVerticalShortStage',
    filePath: 'src/lib/video/stage/view/VideoVerticalShortStage.tsx',
    summary: 'Stage wrapper chuẩn 9:16 (1080×1920) cho TikTok, YouTube Shorts, Facebook Reels; tự bật social-vertical safe area và hỗ trợ hookBanner.',
    durationInFrames: 150,
    fps: 30,
    width: 1080,
    height: 1920,
    demoComponent: () => (
      <VideoVerticalShortStage hookBanner="Hook 3 giây đầu">
        <TitleCard title="Shorts 9:16" subtitle="Tự né HUD TikTok / Reels / Shorts" />
      </VideoVerticalShortStage>
    ),
    usageCode: `<VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Hook">\n  <SplitFrame left={<div />} right={<div />} />\n</VideoVerticalShortStage>`,
    props: [
      {name: 'platform', type: "'tiktok-9x16' | 'youtube-shorts-9x16' | 'facebook-reels-9x16'", defaultValue: "'tiktok-9x16'", description: 'Target vertical short profile.'},
      {name: 'hookBanner', type: 'React.ReactNode', defaultValue: 'undefined', description: 'Optional top hook pill below safeInsets.top.'},
    ],
  },
  {
    id: 'general-social-feed-stage',
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/general',
    name: 'VideoSocialFeedStage',
    filePath: 'src/lib/video/stage/view/VideoSocialFeedStage.tsx',
    summary: 'Stage wrapper chuẩn 4:5 (1080×1350) & 1:1 (1080×1080) cho Facebook/Instagram Feed.',
    durationInFrames: 150,
    fps: 30,
    width: 1080,
    height: 1350,
    demoComponent: () => (
      <VideoSocialFeedStage>
        <TitleCard title="Feed 4:5" subtitle="Tối ưu cho Facebook / Instagram Feed" />
      </VideoSocialFeedStage>
    ),
    usageCode: `<VideoSocialFeedStage platform="facebook-feed-4x5">\n  <FocusInsetFrame main={<div />} />\n</VideoSocialFeedStage>`,
    props: [{name: 'platform', type: "'facebook-feed-4x5' | 'square-1x1'", defaultValue: "'facebook-feed-4x5'", description: 'Target feed aspect profile.'}],
  },
  {
    id: 'example-vertical-pythagore-shorts',
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'VerticalPythagoreShorts',
    filePath: 'examples/videos/FastGeo_Vertical_01_PythagoreShorts_createTriangle.tsx',
    summary: 'Ví dụ dọc 9:16 (1080×1920) cho TikTok / YouTube Shorts / Facebook Reels dùng VideoVerticalShortStage + SplitFrame + fastgeo.',
    durationInFrames: VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES,
    fps: 30,
    width: 1080,
    height: 1920,
    supportsMultiAspect: true,
    demoComponent: VerticalPythagoreShorts,
    usageCode: `<VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Định lý Pythagore trong 6 giây">\n  <SplitFrame direction="column" left={<GeometryCanvas ... />} right={<AlgStepDerivation ... />} />\n</VideoVerticalShortStage>`,
    scenes: [{label: '1. Hook & Tiêu đề', frame: 20}, {label: '2. Pythagore 3-4-5 dọc', frame: 100}],
    props: [{name: 'resolution', type: '1080×1920', defaultValue: '9:16', description: 'Vertical short-video Remotion composition.'}],
  },
  {
    id: 'compute-fast-scene-view',
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/compute',
    name: 'FastSceneView',
    filePath: 'src/lib/compute/views/fast-scene-view.tsx',
    summary: 'Component chuẩn render SceneIR từ 12 gói js-compute-packages qua @webdocs/scene-renderer.',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => {
      const scene = buildFastGraphDijkstraScene();
      return (
        <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40}}>
          <FastSceneView scene={scene} durationFrames={60} />
        </AbsoluteFill>
      );
    },
    usageCode: `<FastSceneView scene={scene} durationFrames={60} />`,
    props: [
      {name: 'scene', type: 'SceneIR', defaultValue: 'required', description: 'SceneIR đầu ra từ gói fast*.'},
      {name: 'durationFrames', type: 'number', defaultValue: '30', description: 'Thời lượng playback tính theo frame.'},
    ],
  },
  {
    id: 'compute-fast-table-view',
    libraryId: 'general' as const,
    libraryLabel: 'General Presentation',
    packageName: '@lib/compute',
    name: 'FastTableView',
    filePath: 'src/lib/compute/views/fast-table-view.tsx',
    summary: 'Component chuẩn hiển thị bảng dữ liệu thống kê FastTableData đồng bộ 3 studio.',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <FastTableView
          data={{
            caption: 'Bảng thống kê mẫu',
            headers: ['Chỉ số', 'Giá trị'],
            alignments: ['left', 'right'],
            rows: [
              ['Trung bình', 7.45],
              ['Độ lệch chuẩn', 1.18],
            ],
          }}
        />
      </AbsoluteFill>
    ),
    usageCode: `<FastTableView data={tableData} />`,
    props: [
      {name: 'data', type: 'FastTableData', defaultValue: 'required', description: 'Dữ liệu bảng chuẩn hóa từ @webdocs/scene-renderer.'},
      {name: 'compact', type: 'boolean', defaultValue: 'false', description: 'Chế độ thu gọn mật độ dòng.'},
    ],
  },
  {
    id: 'charts-symbolic-steps-card',
    libraryId: 'charts' as const,
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'StatSymbolicStepsCard',
    filePath: 'src/lib/domains/charts/faststats/StatSymbolicStepsCard.tsx',
    summary: 'Thẻ trình diễn từng bước công thức LaTeX (formatSymbolicSteps của faststats).',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatSymbolicStepsCard
          operation="Phương sai mẫu s^2"
          steps={['x̄ = (4 + 6 + 8) / 3 = 6', 'Σ(x_i - x̄)^2 = 4 + 0 + 4 = 8', 's^2 = 8 / (3 - 1) = 4']}
          result={4}
        />
      </AbsoluteFill>
    ),
    usageCode: `<StatSymbolicStepsCard operation="Phương sai" steps={steps} result={4} />`,
    props: [
      {name: 'operation', type: 'string', defaultValue: 'required', description: 'Tên phép toán.'},
      {name: 'steps', type: 'readonly string[]', defaultValue: 'required', description: 'Danh sách các bước.'},
      {name: 'result', type: 'string | number', defaultValue: 'required', description: 'Kết quả cuối.'},
    ],
  },
  {
    id: 'charts-joint-rv-matrix',
    libraryId: 'charts' as const,
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'StatJointRVMatrixView',
    filePath: 'src/lib/domains/charts/faststats/StatJointRVMatrixView.tsx',
    summary: 'Bảng phân phối đồng thời (X, Y) kèm phân phối biên, Cov và tương quan (statJointRV).',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatJointRVMatrixView
          xLabels={['X=0', 'X=1']}
          yLabels={['Y=1', 'Y=2']}
          jointMatrix={[[0.2, 0.3], [0.25, 0.25]]}
          marginalX={[0.5, 0.5]}
          marginalY={[0.45, 0.55]}
          meanX={0.5}
          meanY={1.55}
          covariance={-0.025}
          correlation={-0.1}
        />
      </AbsoluteFill>
    ),
    usageCode: `<StatJointRVMatrixView {...fromFastStatsJointRV(res)} />`,
    props: [
      {name: 'jointMatrix', type: 'readonly (readonly number[])[]', defaultValue: 'required', description: 'Ma trận xác suất đồng thời.'},
      {name: 'covariance', type: 'number', defaultValue: 'required', description: 'Hiệp phương sai Cov(X, Y).'},
    ],
  },
  {
    id: 'charts-continuous-dist-explorer',
    libraryId: 'charts' as const,
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'StatContinuousDistExplorer',
    filePath: 'src/lib/domains/charts/faststats/StatContinuousDistExplorer.tsx',
    summary: '[Widget độc lập FastStats] Trực quan hàm mật độ phân phối liên tục (statContinuousDist của faststats).',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatContinuousDistExplorer
          dist="normal"
          params={{mean: 0, stdDev: 1}}
          shadeRange={[-1.96, 1.96]}
          quantileX={1.96}
        />
      </AbsoluteFill>
    ),
    usageCode: `<StatContinuousDistExplorer dist="normal" params={{mean: 0, stdDev: 1}} shadeRange={[-1.96, 1.96]} />`,
    props: [
      {name: 'dist', type: 'ContinuousDistKind', defaultValue: 'required', description: 'Loại phân phối liên tục.'},
      {name: 'shadeRange', type: 'readonly [number, number]', defaultValue: 'optional', description: 'Miền tô xác suất.'},
    ],
  },
  {
    id: 'charts-outlier-fence-plot',
    libraryId: 'charts' as const,
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'StatOutlierFencePlot',
    filePath: 'src/lib/domains/charts/faststats/StatOutlierFencePlot.tsx',
    summary: 'Biểu đồ phát hiện ngoại lai theo rào Tukey IQR (statOutliers của faststats).',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatOutlierFencePlot
          values={[12, 14, 15, 16, 17, 18, 19, 20, 34]}
          q1={14.5}
          median={17}
          q3={19.5}
          lowerFence={7}
          upperFence={27}
          outliers={[34]}
        />
      </AbsoluteFill>
    ),
    usageCode: `<StatOutlierFencePlot {...fromFastStatsOutliers(raw)} />`,
    props: [
      {name: 'values', type: 'readonly number[]', defaultValue: 'required', description: 'Toàn bộ giá trị mẫu.'},
      {name: 'outliers', type: 'readonly number[]', defaultValue: 'required', description: 'Các điểm ngoại lai.'},
    ],
  },
  {
    id: 'charts-empirical-convergence',
    libraryId: 'charts' as const,
    libraryLabel: 'Charts & Tables',
    packageName: '@lib/charts',
    name: 'StatEmpiricalConvergencePlot',
    filePath: 'src/lib/domains/charts/faststats/StatEmpiricalConvergencePlot.tsx',
    summary: 'So sánh tần suất thực nghiệm, xác suất lý thuyết và cận Markov/Chebyshev.',
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatEmpiricalConvergencePlot
          trials={20}
          successes={11}
          probability={0.55}
          theoreticalProb={0.5}
          upperTailBound={0.625}
        />
      </AbsoluteFill>
    ),
    usageCode: `<StatEmpiricalConvergencePlot {...fromFastStatsEmpiricalProb(emp)} />`,
    props: [
      {name: 'trials', type: 'number', defaultValue: 'required', description: 'Số phép thử.'},
      {name: 'probability', type: 'number', defaultValue: 'required', description: 'Tần suất thực nghiệm.'},
    ],
  },
  {
    id: 'example-faststats-hypothesis',
    libraryId: 'examples' as const,
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'FastStatsHypothesisTestVideo',
    filePath: 'examples/videos/FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx',
    summary: 'Video minh họa kiểm định giả thuyết Z-test, khoảng tin cậy 95% và phân phối chuẩn N(0,1) dùng faststats.',
    durationInFrames: FASTSTATS_HYPOTHESIS_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FastStatsHypothesisTestVideo,
    usageCode: `<FastStatsHypothesisTestVideo />`,
    props: [],
  },
  {
    id: 'example-faststats-joint-rv',
    libraryId: 'examples' as const,
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'FastStatsJointRVVideo',
    filePath: 'examples/videos/FastStats_03_PhanPhoiDongThoi_statJointRV.tsx',
    summary: 'Video minh họa phân phối đồng thời (X, Y), phát hiện ngoại lai Tukey và tần suất thực nghiệm dùng faststats.',
    durationInFrames: FASTSTATS_JOINT_RV_DURATION_FRAMES,
    fps: 30,
    width: 1920,
    height: 1080,
    demoComponent: FastStatsJointRVVideo,
    usageCode: `<FastStatsJointRVVideo />`,
    props: [],
  },
  ...VIDEO_TEMPLATE_REGISTRY.map((entry) => ({
    id: `video-template-${entry.purpose}`,
    libraryId: 'templates' as const,
    libraryLabel: 'Video Templates',
    packageName: '@remotion-studio/video-templates',
    name: entry.componentName,
    filePath: `src/lib/video/templates/${entry.group}/${entry.componentName}.tsx`,
    summary: `Template ${entry.viLabel} (${entry.group}) tương thích 4 theme chuẩn.`,
    durationInFrames: 90,
    fps: 30,
    width: 1280,
    height: 720,
    demoComponent: () => {
      const SceneComponent = entry.component;
      return (
        <AbsoluteFill>
          <SceneComponent />
        </AbsoluteFill>
      );
    },
    usageCode: `<${entry.componentName} />`,
    props: [
      { name: 'title', type: 'string', defaultValue: 'optional', description: 'Tiêu đề chính của scene.' },
      { name: 'subtitle', type: 'string', defaultValue: 'optional', description: 'Phụ đề mô tả.' },
      { name: 'eyebrow', type: 'string', defaultValue: 'optional', description: 'Nhãn dẫn đầu.' },
    ],
  })),
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = RAW_SHOWCASE_ITEMS.map((item) => {
  const subgroup = resolveItemSubgroup(item.id, item.libraryId);
  const classification = resolveShowcaseClassification({
    id: item.id,
    libraryId: item.libraryId,
    subgroupId: subgroup.subgroupId,
    filePath: item.filePath,
  });
  return {
    ...item,
    ...subgroup,
    ...classification,
  };
});

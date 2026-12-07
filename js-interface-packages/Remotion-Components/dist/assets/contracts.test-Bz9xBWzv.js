var e=`import fs from 'node:fs';\r
import path from 'node:path';\r
import React from 'react';\r
import {renderToStaticMarkup} from 'react-dom/server';\r
import {Thumbnail} from '@remotion/player';\r
import {Sequence, useCurrentFrame} from 'remotion';\r
import {describe, expect, it} from 'vitest';\r
import {\r
  PROBABILITY_STATS_DURATION_FRAMES,\r
  ProbabilityStatisticsPresentation,\r
} from '../../examples';\r
import {\r
  ACADEMIC_PAPER_THEME,\r
  AnimatedNumber,\r
  applyEasing,\r
  applyRateFunction,\r
  ArcMotion,\r
  AtmosphericVignette,\r
  AuroraMeshBackdrop,\r
  BackdropStage,\r
  type BackdropStagePreset,\r
  binNumericValues,\r
  BlueprintGridBackdrop,\r
  BlurFocusReveal,\r
  buildConstellationNetwork,\r
  buildSpringCoilPath,\r
  CameraContextProvider,\r
  CameraRig,\r
  clipLineToBox,\r
  clipPolygonHalfPlane,\r
  ClipWipe,\r
  colorizeLatex,\r
  ConstellationBackdrop,\r
  ContourWaveBackdrop,\r
  computeCameraViewportTransform,\r
  computeDofBlurPx,\r
  computeEdgeFadeOpacity,\r
  computeElbowCalloutPath,\r
  computeFresnelSheenParams,\r
  computeHistogramBins,\r
  computeLinearRegression,\r
  computeParallaxLayerTransform,\r
  computeQuadraticRegression,\r
  computeQuartiles,\r
  computeQuietZoneAttenuation,\r
  computeStageSafeInsets,\r
  computeSubTimelineFrame,\r
  cubicBezier,\r
  DARK_THEME,\r
  DEFAULT_KATEX_FONT_SPECS,\r
  DepthParallaxStack,\r
  DotGridBackdrop,\r
  EASING_PRESETS,\r
  EmphasisImpulse,\r
  EquationSweep,\r
  evaluateAnalyticalSpring,\r
  evaluateCameraShake,\r
  evaluateQuadraticBezierArc,\r
  evaluateToroidalHarmonicField,\r
  extractPrimaryFontFamily,\r
  Fade,\r
  FilmGrainOverlay,\r
  FlipCard3D,\r
  type FontFaceSetLike,\r
  generatePolygonVertices,\r
  getContrastRatio,\r
  getRelativeLuminance,\r
  getThemeFontSpecs,\r
  GlassSurface,\r
  HIGH_CONTRAST_THEME,\r
  HighlighterSweep,\r
  isBrightColor,\r
  KATEX_DOM_BACKEND,\r
  KineticText,\r
  Latex,\r
  LeaderCallout,\r
  LeaderCalloutGroup,\r
  lerpRgbColor,\r
  LIGHT_THEME,\r
  MaskedRise,\r
  MathBackendProvider,\r
  type MathRenderBackend,\r
  MorphContainer,\r
  MotionBeat,\r
  MotionBlurTrail,\r
  MotionChoreography,\r
  niceTickValues,\r
  ParallaxLayer,\r
  parseHexRgb,\r
  parseRgbColor,\r
  ParticleField,\r
  pickReadableTextColor,\r
  piTickValues,\r
  PrismSplitReveal,\r
  projectCavalier3D,\r
  projectHorizonFloorGrid,\r
  projectOrbit3D,\r
  PulseWave,\r
  RATE_FUNCTIONS,\r
  relaxVerticalCalloutPositions,\r
  RenderCapabilitiesProvider,\r
  resolvePerceptualSpring,\r
  resolveTimingFrames,\r
  SafeAreaBox,\r
  sampleArcLengthQuadraticBezier,\r
  sampleContourIsolines,\r
  sampleCurveSegments,\r
  sampleHarmonicRibbonPath,\r
  sampleSpectralCurve,\r
  ScalePop,\r
  SeedProvider,\r
  segmentKineticText,\r
  ShimmerSheen,\r
  solveOdeRK4,\r
  SpotlightMask,\r
  SpringSlide,\r
  STAGE_Z_LAYERS,\r
  StageLayout,\r
  StaggerGroup,\r
  StaticFrameProvider,\r
  StrokeDraw,\r
  SvgLatex,\r
  SvgLeaderCallout,\r
  SvgMotionGroup,\r
  SvgPulseWave,\r
  TiltCard3D,\r
  toRgba,\r
  traceAmbientFlowStreams,\r
  traceStreamline2D,\r
  useDeterministicSeed,\r
  useMotionProgress,\r
  useRenderCapabilities,\r
  useSafeFrame,\r
  useSafeTime,\r
  useSafeVideoConfig,\r
  useStageContext,\r
  useSvgId,\r
  useVideoTheme,\r
  VideoThemeProvider,\r
  waitForCoreFonts,\r
} from '@lib/core';\r
import {\r
  BentoGridFrame,\r
  CalloutBox,\r
  ComparisonFrame,\r
  computeLayoutScale,\r
  computeOpticalCenterOffsetPx,\r
  computeSplitLayoutMetrics,\r
  computeTitleMeasurePx,\r
  FocusInsetFrame,\r
  LowerThird,\r
  resolveBentoGridLayout,\r
  SlideFrame,\r
  SplitFrame,\r
  StepBadge,\r
  TitleCard,\r
  type TitleCardVariant,\r
} from '@lib/general';\r
import {\r
  AnimatedCurve,\r
  AsymptoteLine,\r
  CobwebPlot,\r
  CombinatorialGrid,\r
  CoordinatePlane,\r
  DihedralAngleMarker,\r
  FormulaReveal,\r
  GeoAngle,\r
  GeoCircle,\r
  GeoLine,\r
  GeometryCanvas,\r
  GeoPoint,\r
  GeoPolygon,\r
  GeoSegment,\r
  HalfPlaneRegion,\r
  ModularCircle,\r
  NumberLine,\r
  OxyzAxes,\r
  PointMarker,\r
  Polyhedron3D,\r
  ProbabilityTree,\r
  RiemannSum,\r
  ShadedArea,\r
  SignTable,\r
  SolidOfRevolution,\r
  Space3DCanvas,\r
  SpacePlaneSlice,\r
  SpaceSegment,\r
  StepDerivation,\r
  TangentLine,\r
  TermGrouping,\r
  UnitCircle,\r
  VariationTable,\r
  VectorArrow,\r
  VennDiagram,\r
} from '@lib/math';\r
import {\r
  CircularMotionRig,\r
  CollisionTrack,\r
  ElectricCircuit,\r
  ElectromagneticInduction,\r
  EnergyBarGauge,\r
  EnergyLevelDiagram,\r
  FieldLines2D,\r
  ForceVector,\r
  GasPistonChamber,\r
  InclinedPlaneRig,\r
  KeplerOrbit,\r
  NuclearDecayView,\r
  PendulumRig,\r
  PhasorDiagram,\r
  PhysicsStage,\r
  PulleySystem,\r
  RayOpticsBench,\r
  RigidBodyPivot,\r
  RlcPhasor,\r
  SpringOscillator,\r
  StandingWave,\r
  ThermoCycleDiagram,\r
  TrajectoryMotion,\r
  VectorSumDiagram,\r
  WaveInterference2D,\r
  WaveVisualizer,\r
  YoungSlitPattern,\r
} from '@lib/physics';\r
import {\r
  BeakerVessel,\r
  BohrAtom,\r
  CrystalLattice3D,\r
  ElectrochemicalCell,\r
  EnergyProfile,\r
  EquilibriumShiftLab,\r
  HessCycleDiagram,\r
  LabApparatus,\r
  MoleculeDiagram,\r
  OrbitalDiagram,\r
  OrganicStructureBuilder,\r
  PeriodicTableHighlight,\r
  PhaseDiagramPT,\r
  ReactionEquation,\r
  ReactionKineticsView,\r
  SpectrumAnalyzer,\r
  TitrationBench,\r
} from '@lib/chemistry';\r
import {\r
  BarChart,\r
  BoxPlotChart,\r
  ComboChart,\r
  ComparisonMatrix,\r
  DataTable,\r
  FunnelChart,\r
  HeatmapMatrix,\r
  HistogramChart,\r
  KpiStatCard,\r
  LineChart,\r
  PieDonutChart,\r
  RadarChart,\r
  ScatterRegressionChart,\r
  TraceTruthTable,\r
  WaterfallChart,\r
} from '@lib/charts';\r
import {\r
  CodeAnnotation,\r
  CodeDiff,\r
  CodeReveal,\r
  CodeStepPlayer,\r
  CodeToken,\r
  CodeWindow,\r
  ExecutionWatchPanel,\r
  FileTreeExplorer,\r
  HttpApiPlayground,\r
  inferCodeLanguage,\r
  LineHighlighter,\r
  NotebookCodeCell,\r
  PseudocodeBlock,\r
  sliceTokensToLength,\r
  TerminalConsole,\r
  tokenizeCodeLine,\r
  tokenizeCpp,\r
  tokenizeHtml,\r
  tokenizeJsTs,\r
  tokenizePython,\r
  tokenizeSql,\r
} from '@lib/code';\r
\r
const DOMAIN_LIBS = ['general', 'math', 'physics', 'chemistry', 'charts', 'code'] as const;\r
const LIBS_ROOT = path.resolve(process.cwd(), 'src/libs');\r
\r
const renderFullShowcaseTree = () => (\r
  <VideoThemeProvider theme={LIGHT_THEME}>\r
    <StageLayout padding={24}>\r
      <Fade inFrames={15}>\r
        <SpringSlide fromY={20}>\r
          <ClipWipe direction="ltr" durationFrames={24}>\r
            <TitleCard title="Contract Scene" subtitle="Deterministic Render" />\r
          </ClipWipe>\r
        </SpringSlide>\r
      </Fade>\r
\r
      <SplitFrame\r
        left={\r
          <BarChart\r
            data={[\r
              {label: 'Q1', value: 42},\r
              {label: 'Q2', value: 88},\r
            ]}\r
          />\r
        }\r
        right={\r
          <LineChart\r
            series={[\r
              {\r
                id: 's1',\r
                label: 'Series',\r
                color: '#0284c7',\r
                points: [\r
                  {x: 0, y: 1},\r
                  {x: 1, y: 4},\r
                ],\r
              },\r
            ]}\r
          />\r
        }\r
      />\r
\r
      <PieDonutChart\r
        slices={[\r
          {label: 'Alpha', value: 65, color: '#0284c7'},\r
          {label: 'Beta', value: 35, color: '#10b981'},\r
        ]}\r
        centerLabel="100%"\r
        legendPlacement="bottom"\r
      />\r
\r
      <DataTable\r
        columns={[\r
          {key: 'item', label: 'Item'},\r
          {key: 'val', label: 'Value', align: 'right'},\r
        ]}\r
        rows={[{item: 'Velocity', val: <Latex latex="v = 9.8\\text{ m/s}" fontSize={20} />}]}\r
      />\r
\r
      <ComparisonMatrix\r
        headers={['Legacy', 'Modern']}\r
        highlightColumn={1}\r
        items={[{feature: 'Deterministic', values: [false, true]}]}\r
      />\r
\r
      <HistogramChart\r
        showPolygon\r
        showOgive\r
        bins={[\r
          {from: 0, to: 5, count: 4},\r
          {from: 5, to: 10, count: 8},\r
        ]}\r
      />\r
\r
      <BoxPlotChart\r
        groups={[{id: 'g1', label: 'Class A', values: [4, 5, 6, 7, 8, 9, 15]}]}\r
        showIqrBracket\r
      />\r
\r
      <ScatterRegressionChart\r
        regression="linear"\r
        points={[\r
          {x: 1, y: 2, xErr: 0.1, yErr: 0.2},\r
          {x: 2, y: 4.1, xErr: 0.1, yErr: 0.2},\r
          {x: 3, y: 5.9, xErr: 0.1, yErr: 0.2},\r
        ]}\r
      />\r
\r
      <TraceTruthTable\r
        mode="trace"\r
        columns={[\r
          {key: 'i', label: 'i', role: 'pointer'},\r
          {key: 's', label: 'sum', role: 'state'},\r
        ]}\r
        rows={[\r
          {stepLabel: '1', values: {i: 0, s: 1}, cellStates: {i: 'read', s: 'write'}},\r
        ]}\r
      />\r
\r
      <HeatmapMatrix\r
        rowLabels={['A', 'B']}\r
        colLabels={['A', 'B']}\r
        colorScale="confusion"\r
        values={[\r
          [10, 1],\r
          [2, 12],\r
        ]}\r
      />\r
\r
      <ComboChart\r
        categories={['T1', 'T2', 'T3']}\r
        barSeries={[{id: 'b', label: 'Rain', values: [20, 80, 50]}]}\r
        lineSeries={[{id: 'l', label: 'Temp', values: [18, 28, 24], smooth: true}]}\r
      />\r
\r
      <RadarChart\r
        axes={[\r
          {key: 'a', label: 'A'},\r
          {key: 'b', label: 'B'},\r
          {key: 'c', label: 'C'},\r
        ]}\r
        series={[{id: 's1', label: 'S1', values: [70, 85, 60]}]}\r
      />\r
\r
      <WaterfallChart\r
        items={[\r
          {id: 's', label: 'Start', value: 100, kind: 'start'},\r
          {id: 'd1', label: '+25', value: 25, kind: 'delta'},\r
          {id: 't', label: 'Total', kind: 'total'},\r
        ]}\r
      />\r
\r
      <FunnelChart\r
        stages={[\r
          {id: 'a', label: 'Top', value: 1000},\r
          {id: 'b', label: 'Mid', value: 450},\r
        ]}\r
      />\r
\r
      <KpiStatCard label="Revenue" value={125} suffix="B" delta={12.5} sparkline={[80, 95, 110, 125]} />\r
\r
      <LowerThird heading="Section 1" subheading="Overview" />\r
      <StepBadge step={1} label="Setup" description="Verify step badge" />\r
      <CalloutBox label="Note">\r
        <Latex latex="\\int_0^2 x^2\\,dx = \\frac{8}{3}" />\r
      </CalloutBox>\r
\r
      <CoordinatePlane xDomain={[-1, 3]} yDomain={[-1, 5]}>\r
        <HalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" />\r
        <AsymptoteLine type="vertical" value={1} label="x=1" />\r
        <SolidOfRevolution fn={(x) => 0.4 + 0.5 * x} fromX={0} toX={2} sliceAtX={1} />\r
        <RiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="midpoint" />\r
        <AnimatedCurve fn={(x) => x * x} label="f(x)=x^2" />\r
        <CobwebPlot fn={(x) => Math.sqrt(Math.max(0, 2 + x))} u0={0.5} steps={3} />\r
        <TangentLine fn={(x) => x * x} x0={1} showSlopeTriangle />\r
        <ShadedArea fn={(x) => x * x} fromX={0} toX={2} pattern="hatch" />\r
        <VectorArrow from={[0, 0]} to={[1, 2]} label="\\vec{v}" />\r
        <PointMarker x={1} y={1} label="A(1;1)" projectToAxes xTickLabel="1" yTickLabel="1" />\r
      </CoordinatePlane>\r
\r
      <UnitCircle toAngle={Math.PI / 3} showTanAxis showCotAxis />\r
\r
      <GeometryCanvas xDomain={[-2, 5]} yDomain={[-2, 5]}>\r
        <GeoPolygon points={[[0, 0], [3, 0], [0, 3]]} />\r
        <GeoSegment from={[0, 0]} to={[3, 0]} equalMarks={1} />\r
        <GeoLine through={[[0, 0], [3, 3]]} mode="ray" dashed />\r
        <GeoCircle center={[0, 0]} radius={1.5} showCenter />\r
        <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[0, 3]} isRightAngle />\r
        <GeoPoint at={[0, 0]} label="O" />\r
      </GeometryCanvas>\r
\r
      <Space3DCanvas projection="cavalier">\r
        <OxyzAxes axisLength={3} showUnitVectors showNegativeAxes />\r
        <Polyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />\r
        <SpaceSegment\r
          from={[1.4, -1.7, 3.4]}\r
          to={[1.4, -1.7, 0]}\r
          kind="altitude"\r
          showRightAngle\r
          rightAngleRef={[1.4, 1.7, 0]}\r
        />\r
        <SpacePlaneSlice\r
          points={[\r
            [0.7, -0.85, 1.7],\r
            [0.7, 0.85, 1.7],\r
            [-0.7, 0.85, 1.7],\r
          ]}\r
          label="(P)"\r
        />\r
        <DihedralAngleMarker\r
          apex={[1.4, 1.7, 0]}\r
          ray1={[1.4, -1.7, 0]}\r
          ray2={[1.4, -1.7, 3.4]}\r
        />\r
      </Space3DCanvas>\r
\r
      <VennDiagram\r
        sets={[\r
          {id: 'A', label: 'A'},\r
          {id: 'B', label: 'B'},\r
        ]}\r
        highlightRegion="A_AND_B"\r
        regionLabels={{onlyA: '4', AandB: '2', onlyB: '5'}}\r
      />\r
\r
      <TermGrouping\r
        groups={[\r
          {id: 'g1', latex: 'x + \\\\frac{1}{x}', annotation: 'Cô-si:', annotationMath: '\\\\ge 2', highlight: true},\r
        ]}\r
      />\r
\r
      <CombinatorialGrid\r
        rows={3}\r
        cols={4}\r
        checkerboard\r
        highlightedCells={[{row: 0, col: 0, label: 'S'}]}\r
        paths={[{points: [[0, 0], [2, 0], [2, 3], [4, 3]]}]}\r
      />\r
\r
      <ModularCircle modulus={7} stepMode="power" multiplier={3} startValue={1} centerLabel="\\pmod{7}" />\r
\r
      <ProbabilityTree\r
        branches={[\r
          {\r
            id: 'A',\r
            label: 'A',\r
            edgeLabel: '0.6',\r
            highlight: true,\r
            children: [{id: 'AB', label: 'B', edgeLabel: '0.8', terminalLabel: '0.48'}],\r
          },\r
        ]}\r
      />\r
\r
      <VariationTable\r
        nodes={[\r
          {x: '-\\\\infty', yPosition: 'bottom', yValue: '-\\\\infty'},\r
          {x: '1', derivativeMark: 'double-bar', yDoubleBar: true, yLeft: '+\\\\infty', yRight: '-\\\\infty'},\r
          {x: '+\\\\infty', yPosition: 'top', yValue: '+\\\\infty'},\r
        ]}\r
        intervals={[\r
          {sign: '+', trend: 'up'},\r
          {sign: '+', trend: 'up'},\r
        ]}\r
      />\r
\r
      <SignTable\r
        xValues={['-\\\\infty', '1', '+\\\\infty']}\r
        highlightSigns="+"\r
        rows={[{label: 'x - 1', marks: ['0'], signs: ['-', '+']}]}\r
      />\r
\r
      <NumberLine\r
        domain={[-2, 4]}\r
        ticks={[{value: 1, latex: '1'}]}\r
        intervals={[{from: 1, to: '+inf', leftBracket: '[', mode: 'keep'}]}\r
      />\r
\r
      <StepDerivation\r
        steps={[\r
          {id: '1', left: 'x', relation: '=', right: '1', note: 'Nghiệm duy nhất', accent: 'result'},\r
        ]}\r
      />\r
\r
      <FormulaReveal latex="E = mc^2" boxed />\r
\r
      <PhysicsStage groundY={0} showTicks>\r
        <ForceVector origin={[0, 0]} fx={2} fy={1} showComponents showAngleArc />\r
        <VectorSumDiagram\r
          origin={[0, 0]}\r
          vectors={[\r
            {fx: 2, fy: 0.5, label: '\\\\vec{F}_1'},\r
            {fx: 0.5, fy: 1.5, label: '\\\\vec{F}_2'},\r
          ]}\r
        />\r
        <TrajectoryMotion\r
          positionAt={(t) => [t, t]}\r
          maxTime={2}\r
          showVelocity\r
          showAcceleration\r
          strobeInterval={0.5}\r
        />\r
        <SpringOscillator anchor={[0, 0]} restLength={2} amplitude={0.4} omega={2} showVectors />\r
        <WaveVisualizer amplitude={0.8} wavelength={2} frequency={1} xRange={[0, 4]} />\r
        <PendulumRig pivot={[0, 2]} length={1.8} maxAngleRad={0.3} omega={2} showForces />\r
        <PhasorDiagram\r
          cx={320}\r
          cy={200}\r
          radiusPx={90}\r
          phasors={[{id: 'p1', amplitude: 2, omega: 2, phase0: 0, label: 'x'}]}\r
        />\r
        <EnergyBarGauge omega={2} amplitude={1} x={520} y={80} />\r
      </PhysicsStage>\r
      <InclinedPlaneRig angleDeg={30} pulleyAtTop frictionCoeff={0.2} />\r
      <StandingWave boundary="fixed-free" harmonics={2} />\r
      <WaveInterference2D sourceDistance={4} wavelength={1} probePoint={[0.8, 1.5]} />\r
      <ElectricCircuit\r
        branches={[\r
          {id: 'b1', from: [0, 0], to: [0, 2], type: 'battery', label: 'E', current: 1},\r
          {id: 'b2', from: [0, 2], to: [2, 2], type: 'switch', switchClosed: true, current: 1},\r
          {id: 'b3', from: [2, 2], to: [2, 0], type: 'resistor', label: 'R', current: 1},\r
          {id: 'b4', from: [2, 0], to: [0, 0], type: 'wire', current: 1},\r
        ]}\r
      />\r
      <RlcPhasor ur={80} ul={90} uc={50} />\r
      <FieldLines2D mode="electrostatic" />\r
      <GasPistonChamber />\r
      <ThermoCycleDiagram\r
        states={[\r
          {id: '1', label: '1', x: 2, y: 4},\r
          {id: '2', label: '2', x: 4, y: 2},\r
          {id: '3', label: '3', x: 2, y: 2},\r
        ]}\r
        processes={[\r
          {from: '1', to: '2', kind: 'isothermal'},\r
          {from: '2', to: '3', kind: 'isobaric'},\r
          {from: '3', to: '1', kind: 'isochoric'},\r
        ]}\r
      />\r
      <RayOpticsBench />\r
      <YoungSlitPattern />\r
      <ElectromagneticInduction />\r
      <PulleySystem />\r
      <CollisionTrack />\r
      <RigidBodyPivot\r
        forces={[\r
          {id: 'f1', r: -2, angleDeg: -90, magnitude: 2, label: '\\\\vec{F}_1'},\r
          {id: 'f2', r: 2, angleDeg: -60, magnitude: 2.5, label: '\\\\vec{F}_2'},\r
        ]}\r
      />\r
      <CircularMotionRig />\r
      <KeplerOrbit />\r
      <EnergyLevelDiagram />\r
      <NuclearDecayView />\r
\r
      <MoleculeDiagram\r
        atoms={[\r
          {id: 'a1', symbol: 'CH_3', rawLatex: true, x: 180, y: 200},\r
          {id: 'a2', symbol: 'OH', rawLatex: true, x: 340, y: 200},\r
        ]}\r
        bonds={[{from: 'a1', to: 'a2', order: 1}]}\r
      />\r
      <BohrAtom symbol="He" protons={2} shells={[2]} />\r
      <ReactionEquation\r
        reactants={[{coeff: '2', latex: 'H_2'}, {latex: 'O_2'}]}\r
        products={[{coeff: '2', latex: 'H_2O'}]}\r
        showBalancing\r
      />\r
      <BeakerVessel labelLatex="\\text{pH} = 7.0" />\r
      <EnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} />\r
      <OrganicStructureBuilder\r
        template="benzene"\r
        substituents={[{position: 1, groupLatex: 'OH'}]}\r
      />\r
      <OrbitalDiagram />\r
      <PeriodicTableHighlight />\r
      <TitrationBench />\r
      <ElectrochemicalCell />\r
      <PhaseDiagramPT />\r
      <ReactionKineticsView />\r
      <EquilibriumShiftLab />\r
      <SpectrumAnalyzer\r
        mode="atomic-line"\r
        peaks={[{position: 656.3, intensity: 95, labelLatex: 'H_\\\\alpha'}]}\r
      />\r
      <CrystalLattice3D latticeType="fcc" />\r
      <HessCycleDiagram />\r
      <LabApparatus preset="distillation" />\r
\r
      <CodeWindow filename="script.py" languageLabel="Python">\r
        <CodeReveal lines={['def area(x):', '  return x ** 3 / 3']} />\r
        <LineHighlighter lines={['def area(x):', '  return x ** 3 / 3']} focusRange={[2, 2]} />\r
        <CodeDiff\r
          rows={[\r
            {type: 'removed', text: 'return x * x'},\r
            {type: 'added', text: 'return x ** 3 / 3'},\r
          ]}\r
        />\r
        <CodeAnnotation targetLine={2} text="Closed form" latex="\\frac{x^3}{3}" />\r
      </CodeWindow>\r
    </StageLayout>\r
  </VideoThemeProvider>\r
);\r
\r
describe('Architecture & Dependency DAG Contracts', () => {\r
  it('forbids cross-domain imports and direct Remotion timeline hooks inside domain libraries', () => {\r
    for (const libName of DOMAIN_LIBS) {\r
      const libDir = path.join(LIBS_ROOT, libName);\r
      const files = fs\r
        .readdirSync(libDir)\r
        .filter((file) => (file.endsWith('.ts') || file.endsWith('.tsx')) && !file.endsWith('.d.ts'));\r
\r
      expect(files.length).toBeGreaterThan(0);\r
\r
      for (const file of files) {\r
        const content = fs.readFileSync(path.join(libDir, file), 'utf8');\r
        const otherDomains = DOMAIN_LIBS.filter((d) => d !== libName);\r
\r
        for (const other of otherDomains) {\r
          expect(content).not.toMatch(new RegExp(\`from\\\\s+['"]@lib/\${other}['"]\`));\r
          expect(content).not.toMatch(new RegExp(\`from\\\\s+['"]\\\\.\\\\./\${other}\`));\r
        }\r
\r
        expect(content).not.toMatch(/\\buseCurrentFrame\\s*\\(/);\r
        expect(content).not.toMatch(/\\buseVideoConfig\\s*\\(/);\r
      }\r
    }\r
  });\r
\r
  it('decouples KaTeX CSS from Latex.tsx and exposes @lib/core/katex.css and architectural subpaths', () => {\r
    const latexSource = fs.readFileSync(path.join(LIBS_ROOT, 'core/typography/Latex.tsx'), 'utf8');\r
    const katexCssSource = fs.readFileSync(path.join(LIBS_ROOT, 'core/katex.css'), 'utf8');\r
    const corePkg = JSON.parse(\r
      fs.readFileSync(path.join(LIBS_ROOT, 'core/package.json'), 'utf8')\r
    ) as {exports?: Record<string, unknown>};\r
\r
    expect(latexSource).not.toContain('katex.min.css');\r
    expect(katexCssSource).toContain("katex/dist/katex.min.css");\r
    expect(corePkg.exports?.['./katex.css']).toBe('./dist/katex.css');\r
    for (const sub of [\r
      './kernel',\r
      './runtime',\r
      './timeline',\r
      './stage',\r
      './surfaces',\r
      './typography',\r
      './motion',\r
      './effects',\r
    ]) {\r
      expect(corePkg.exports?.[sub]).toBeDefined();\r
    }\r
  });\r
});\r
\r
describe('Deterministic & Lifecycle Frame Contracts', () => {\r
  it('renders identically across repeated renders at the same pinned frame', () => {\r
    const firstPass = renderToStaticMarkup(\r
      <StaticFrameProvider frame={24} fps={30}>\r
        {renderFullShowcaseTree()}\r
      </StaticFrameProvider>\r
    );\r
    const secondPass = renderToStaticMarkup(\r
      <StaticFrameProvider frame={24} fps={30}>\r
        {renderFullShowcaseTree()}\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(firstPass).toBe(secondPass);\r
    expect(firstPass.length).toBeGreaterThan(5000);\r
  });\r
\r
  it.each([0, 30, 120])(\r
    'renders all 37 components cleanly without throwing at frame %i',\r
    (frame) => {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          {renderFullShowcaseTree()}\r
        </StaticFrameProvider>\r
      );\r
      expect(html).toContain('<svg');\r
      expect(html).toContain('katex');\r
    }\r
  );\r
\r
  it('renders cleanly outside both Remotion Player and StaticFrameProvider (default settled mode)', () => {\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <BarChart data={[{label: 'Settled', value: 100}]} />\r
        <Latex latex="a^2 + b^2 = c^2" />\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(html).toContain('Settled');\r
    expect(html).toContain('100');\r
    expect(html).toContain('katex');\r
  });\r
});\r
\r
describe('P2 Extension Points', () => {\r
  it('supports custom tokenizeLine on CodeReveal, LineHighlighter, and CodeDiff', () => {\r
    const pythonTokenizer = (line: string): CodeToken[] =>\r
      line.split(/(\\s+)/).map((part) => ({\r
        text: part,\r
        color: part === 'def' ? '#ff00aa' : '#112233',\r
      }));\r
\r
    const revealHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <CodeReveal lines={['def solve(x):']} tokenizeLine={pythonTokenizer} showCursor={false} />\r
      </StaticFrameProvider>\r
    );\r
    const highlightHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <LineHighlighter\r
          lines={['def solve(x):']}\r
          focusRange={[1, 1]}\r
          tokenizeLine={pythonTokenizer}\r
        />\r
      </StaticFrameProvider>\r
    );\r
    const diffHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <CodeDiff\r
          rows={[{type: 'added', text: 'def solve(x):'}]}\r
          tokenizeLine={pythonTokenizer}\r
        />\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(revealHtml).toContain('color:#ff00aa');\r
    expect(highlightHtml).toContain('color:#ff00aa');\r
    expect(diffHtml).toContain('color:#ff00aa');\r
  });\r
\r
  it('supports rawLatex on MoleculeDiagram atoms for subscripted functional groups', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <MoleculeDiagram\r
          atoms={[\r
            {id: 'methyl', symbol: 'CH_3', rawLatex: true, x: 120, y: 120},\r
            {id: 'plain', symbol: 'Cl', x: 240, y: 120},\r
          ]}\r
          bonds={[{from: 'methyl', to: 'plain', order: 1}]}\r
        />\r
      </StaticFrameProvider>\r
    );\r
\r
    // Subscripted CH_3 rendered with KaTeX msub structure rather than plain \\text{CH_3}\r
    expect(html).toContain('msupsub');\r
    expect(html).toContain('Cl');\r
  });\r
\r
  it('renders PieDonutChart responsively with bottom legend placement', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <PieDonutChart\r
          slices={[\r
            {label: 'One', value: 70, color: '#38bdf8'},\r
            {label: 'Two', value: 30, color: '#34d399'},\r
          ]}\r
          legendPlacement="bottom"\r
        />\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('flex-direction:column');\r
    expect(html).toContain('max-width:100%');\r
    expect(html).toContain('height:auto');\r
  });\r
});\r
\r
describe('P0 Vietnamese THPT & HSG Math Contracts', () => {\r
  it('computes nice ticks, pi ticks, and splits curves across asymptotes', () => {\r
    expect(niceTickValues([0, 100], 5)).toEqual([20, 40, 60, 80, 100]);\r
\r
    const piTicks = piTickValues([-Math.PI, Math.PI], 0.5);\r
    expect(piTicks.map((t) => t.latex)).toEqual(['-\\\\pi', '-\\\\frac{\\\\pi}{2}', '\\\\frac{\\\\pi}{2}', '\\\\pi']);\r
\r
    const segments = sampleCurveSegments(\r
      (x) => 1 / (x - 1),\r
      -1,\r
      3,\r
      80,\r
      [-5, 5],\r
      (x) => x * 100,\r
      (y) => 500 - y * 50,\r
      {asymptotes: [1]}\r
    );\r
    expect(segments.length).toBeGreaterThanOrEqual(2);\r
  });\r
\r
  it('renders CoordinatePlane equal aspectRatio, VariationTable, SignTable, NumberLine, and StepDerivation', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <CoordinatePlane\r
            xDomain={[-Math.PI, Math.PI]}\r
            yDomain={[-2, 2]}\r
            xTickFormat="pi"\r
            aspectRatio="equal"\r
            width={800}\r
            height={600}\r
          >\r
            <AnimatedCurve fn={(x) => 1 / (x - 0.5)} asymptotes={[0.5]} dashed />\r
            <PointMarker x={0} y={-2} label="A" projectToAxes />\r
          </CoordinatePlane>\r
          <VariationTable\r
            nodes={[\r
              {x: '-\\\\infty', yPosition: 'bottom', yValue: '-\\\\infty'},\r
              {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '4'},\r
              {x: '+\\\\infty', yPosition: 'bottom', yValue: '-\\\\infty'},\r
            ]}\r
            intervals={[\r
              {sign: '+', trend: 'up'},\r
              {sign: '-', trend: 'down'},\r
            ]}\r
          />\r
          <SignTable\r
            xValues={['-\\\\infty', '2', '+\\\\infty']}\r
            highlightSigns="+"\r
            rows={[{label: 'x - 2', marks: ['0'], signs: ['-', '+']}]}\r
          />\r
          <NumberLine\r
            domain={[-3, 3]}\r
            ticks={[{value: 0, latex: '0'}]}\r
            intervals={[\r
              {from: '-inf', to: 0, rightBracket: ')', mode: 'exclude'},\r
              {from: 0, to: '+inf', leftBracket: '[', mode: 'keep'},\r
            ]}\r
          />\r
          <StepDerivation\r
            steps={[\r
              {id: 'a', left: 'P', relation: '\\\\ge', right: '2', note: 'Áp dụng BĐT Cô-si'},\r
            ]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('Variation table');\r
    expect(html).toContain('Sign table');\r
    expect(html).toContain('Number line');\r
    expect(html).toContain('Áp dụng BĐT Cô-si');\r
    expect(html).toContain('<pattern');\r
  });\r
\r
  it('renders P1 AsymptoteLine, TangentLine, HalfPlaneRegion, UnitCircle, GeometryCanvas, and ProbabilityTree', () => {\r
    const clipped = clipLineToBox(\r
      {x: -50, y: 100},\r
      {x: 350, y: 100},\r
      {left: 0, right: 200, top: 0, bottom: 200}\r
    );\r
    expect(clipped).toEqual([\r
      {x: 0, y: 100},\r
      {x: 200, y: 100},\r
    ]);\r
\r
    const poly = clipPolygonHalfPlane(\r
      [\r
        {x: 0, y: 0},\r
        {x: 4, y: 0},\r
        {x: 4, y: 4},\r
        {x: 0, y: 4},\r
      ],\r
      1,\r
      1,\r
      4\r
    );\r
    expect(poly.length).toBe(3);\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <CoordinatePlane xDomain={[-2, 4]} yDomain={[-2, 6]}>\r
            <HalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" label="x+y=3" />\r
            <AsymptoteLine type="oblique" slope={1} intercept={0} label="y=x" />\r
            <TangentLine fn={(x) => x * x} x0={(p) => p * 2} showSlopeTriangle />\r
          </CoordinatePlane>\r
          <UnitCircle toAngle={(3 * Math.PI) / 4} showTanAxis showCotAxis />\r
          <GeometryCanvas xDomain={[-2, 4]} yDomain={[-2, 4]}>\r
            <GeoPolygon points={[[0, 0], [3, 0], [1, 2]]} />\r
            <GeoCircle center={[1, 1]} radius={1.2} />\r
            <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[1, 2]} arcs={2} label="\\alpha" />\r
            <GeoPoint at={[1, 2]} label="A" />\r
          </GeometryCanvas>\r
          <ProbabilityTree\r
            branches={[\r
              {id: 'A', label: 'A', edgeLabel: '0.5', highlight: true},\r
              {id: 'Ac', label: '\\\\overline{A}', edgeLabel: '0.5'},\r
            ]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('Trigonometric unit circle');\r
    expect(html).toContain('Euclidean geometry canvas');\r
    expect(html).toContain('Probability tree');\r
  });\r
\r
  it('computes 3D projections and renders P2 Space3D, RiemannSum, CobwebPlot, VennDiagram, and TermGrouping', () => {\r
    const cav = projectCavalier3D({x: 0, y: 1, z: 2}, {scale: 100, origin: {x: 300, y: 400}});\r
    expect(cav.x).toBeCloseTo(400, 4);\r
    expect(cav.y).toBeCloseTo(200, 4);\r
\r
    const orb = projectOrbit3D({x: 0, y: 0, z: 0}, {origin: {x: 250, y: 350}});\r
    expect(orb.x).toBeCloseTo(250, 4);\r
    expect(orb.y).toBeCloseTo(350, 4);\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <Space3DCanvas projection="orbit" yawDeg={35} pitchDeg={22}>\r
            <OxyzAxes showUnitVectors showNegativeAxes />\r
            <Polyhedron3D preset="prism-tri" />\r
            <SpaceSegment\r
              from={[1.4, -1.7, 3]}\r
              to={[1.4, -1.7, 0]}\r
              kind="altitude"\r
              showRightAngle\r
              rightAngleRef={[1.4, 1.7, 0]}\r
              label="h"\r
            />\r
            <SpacePlaneSlice\r
              points={[\r
                [1, 0, 1],\r
                [0, 1, 1],\r
                [-1, 0, 1],\r
              ]}\r
              label="(P)"\r
            />\r
            <DihedralAngleMarker\r
              apex={[0, 0, 0]}\r
              ray1={[1, 0, 0]}\r
              ray2={[0, 0, 1]}\r
              label="\\varphi"\r
            />\r
          </Space3DCanvas>\r
          <CoordinatePlane xDomain={[0, 3]} yDomain={[0, 5]}>\r
            <RiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="trapezoid" />\r
            <CobwebPlot fn={(x) => Math.sqrt(2 + x)} u0={0.5} steps={4} />\r
          </CoordinatePlane>\r
          <VennDiagram\r
            sets={[\r
              {id: 'A', label: 'A'},\r
              {id: 'B', label: 'B'},\r
              {id: 'C', label: 'C'},\r
            ]}\r
            highlightRegion="A_AND_B_AND_C"\r
            regionLabels={{center: '3'}}\r
          />\r
          <TermGrouping\r
            groups={[\r
              {\r
                id: 'g1',\r
                latex: '(x - 1) + \\\\frac{4}{x - 1}',\r
                annotation: 'Cô-si:',\r
                annotationMath: '\\\\ge 4',\r
                highlight: true,\r
              },\r
            ]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('3D spatial geometry canvas');\r
    expect(html).toContain('Venn diagram');\r
    expect(html).toContain('Cô-si:');\r
    expect(html).toContain('S_n');\r
  });\r
\r
  it('renders P3 SolidOfRevolution, CombinatorialGrid, and ModularCircle cleanly', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <CoordinatePlane xDomain={[-0.2, 2.5]} yDomain={[-2, 2]} aspectRatio="equal">\r
            <SolidOfRevolution\r
              fn={(x) => 0.5 + 0.4 * x}\r
              lowerFn={(x) => 0.2 * x}\r
              fromX={0}\r
              toX={2}\r
              sliceAtX={1.2}\r
              sliceLabel="R(x)"\r
            />\r
          </CoordinatePlane>\r
          <CombinatorialGrid\r
            rows={4}\r
            cols={5}\r
            checkerboard\r
            highlightedCells={[{row: 1, col: 2, label: 'A'}]}\r
            paths={[{points: [[0, 0], [3, 0], [3, 4], [5, 4]], label: 'P'}]}\r
          />\r
          <ModularCircle\r
            modulus={7}\r
            stepMode="power"\r
            multiplier={3}\r
            startValue={1}\r
            highlightResidues={[1]}\r
            centerLabel="\\mathrm{ord}_7(3)=6"\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('Combinatorial lattice grid');\r
    expect(html).toContain('Modular arithmetic residue circle');\r
    expect(html).toContain('R(x)');\r
  });\r
\r
  it('scales inline Latex with inlineScale/mathScale, propagates --remotion-ui-font, and connects theme typography tokens', () => {\r
    const customFont = '"Be Vietnam Pro", sans-serif';\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120}>\r
        <VideoThemeProvider\r
          theme={{\r
            ...LIGHT_THEME,\r
            typography: {\r
              fontFamily: customFont,\r
              titleSize: 120,\r
              headingSize: 60,\r
              bodySize: 40,\r
              mathScale: 1.1,\r
            },\r
          }}\r
        >\r
          <Latex latex="x^2 + 1" fontSize={32} />\r
          <Latex latex="a + b" fontSize="inherit" />\r
          <Latex latex="\\int x\\,dx" displayMode fontSize={50} />\r
          <TitleCard title="ỨNG DỤNG ĐẠO HÀM" />\r
          <CalloutBox label="Lưu ý">Nội dung</CalloutBox>\r
          <EnergyProfile\r
            reactantEnergy={30}\r
            activationPeak={80}\r
            productEnergy={20}\r
            labels={{yAxis: 'Năng lượng thế', reactants: 'Chất tham gia'}}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    // Inline 32 * 0.85 * 1.1 = 29.9px; inherit 0.85 * 1.1 = 0.935em; display 50 * 1.1 = 55px\r
    expect(html).toContain('font-size:29.9px');\r
    expect(html).toContain('font-size:0.935em');\r
    expect(html).toContain('font-size:55px');\r
    expect(html).toContain('--remotion-ui-font:&quot;Be Vietnam Pro&quot;, sans-serif');\r
    // TitleCard uses titleSize=120 and lineHeight=1.18\r
    expect(html).toContain('font-size:120px');\r
    expect(html).toContain('line-height:1.18');\r
    // CalloutBox body uses bodySize * 1.071 ~= 43px\r
    expect(html).toContain('font-size:43px');\r
    // EnergyProfile renders localized Vietnamese text labels via SVG text without KaTeX wrapping\r
    expect(html).toContain('Năng lượng thế');\r
    expect(html).toContain('Chất tham gia');\r
  });\r
});\r
\r
describe('P0 Vietnamese THPT & HSG Physics Contracts', () => {\r
  it('generates valid SVG coil paths via buildSpringCoilPath', () => {\r
    const pathD = buildSpringCoilPath({x: 0, y: 0}, {x: 200, y: 0}, 8, 15, 16);\r
    expect(pathD.startsWith('M 0.00 0.00 L ')).toBe(true);\r
    expect(pathD.endsWith(' L 200.00 0.00')).toBe(true);\r
  });\r
\r
  it('renders upgraded PhysicsStage, ForceVector, TrajectoryMotion, SpringOscillator, PendulumRig and new P0 components at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <PhysicsStage pixelsPerMeter={100} groundY={0} wallX={-1} showTicks>\r
              <ForceVector\r
                origin={[0, 0]}\r
                originAt={(t) => [t * 0.5, 1]}\r
                fx={2}\r
                fy={1.5}\r
                vectorAt={(t) => [2 + 0.1 * t, 1.5]}\r
                showAngleArc\r
                angleLabel="\\alpha"\r
              />\r
              <VectorSumDiagram\r
                mode="polygon"\r
                vectors={[\r
                  {fx: 2, fy: 0.4, label: '\\\\vec{F}_1'},\r
                  {fx: 0.8, fy: 1.6, label: '\\\\vec{F}_2'},\r
                ]}\r
              />\r
              <TrajectoryMotion\r
                positionAt={(t) => [2 * t, 4 * t - 4.9 * t * t]}\r
                maxTime={0.8}\r
                showVelocity\r
                showAcceleration\r
                strobeInterval={0.2}\r
                showProjections\r
              />\r
              <SpringOscillator\r
                anchor={[0, 1]}\r
                restLength={2}\r
                amplitude={0.5}\r
                omega={3}\r
                angleDeg={30}\r
                equilibriumOffset={0.4}\r
                showVectors\r
              />\r
              <PendulumRig\r
                pivot={[0, 2]}\r
                length={2}\r
                pegDistanceBelowPivot={1}\r
                maxAngleRad={0.4}\r
                omega={3}\r
                showForces\r
              />\r
              <EnergyBarGauge omega={Math.PI} amplitude={1.2} x={720} y={40} />\r
            </PhysicsStage>\r
            <InclinedPlaneRig\r
              angleDeg={35}\r
              frictionCoeff={0.25}\r
              pulleyAtTop\r
              hangingMassLabel="m_2"\r
              showForceDiagram\r
            />\r
            <PhasorDiagram\r
              showResultant\r
              highlightSector={[0, Math.PI / 2]}\r
              phasors={[\r
                {id: 'x1', amplitude: 3, omega: Math.PI, phase0: 0, label: 'x_1'},\r
                {id: 'x2', amplitude: 2, omega: Math.PI, phase0: Math.PI / 3, label: 'x_2'},\r
              ]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Physics simulation stage');\r
      expect(html).toContain('Inclined plane mechanics diagram');\r
      expect(html).toContain('Fresnel phasor diagram');\r
      expect(html).toContain('Cơ năng');\r
      expect(html).toContain('<pattern');\r
    }\r
  });\r
});\r
\r
describe('P1 Vietnamese THPT & HSG Physics Contracts', () => {\r
  it('traces 2D streamlines deterministically via traceStreamline2D', () => {\r
    const pts = traceStreamline2D(\r
      (x, y) => ({x: -y, y: x}),\r
      {x: 1, y: 0},\r
      0.1,\r
      20,\r
      {minX: -2, maxX: 2, minY: -2, maxY: 2}\r
    );\r
    expect(pts.length).toBe(21);\r
    expect(Math.hypot(pts[20].x, pts[20].y)).toBeCloseTo(1, 1);\r
  });\r
\r
  it('renders StandingWave, WaveInterference2D, ElectricCircuit, RlcPhasor, and both modes of FieldLines2D at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <StandingWave boundary="fixed-fixed" harmonics={3} label="\\ell = 3\\lambda/2" />\r
            <StandingWave boundary="fixed-free" harmonics={2} />\r
            <WaveInterference2D\r
              sourceDistance={4.4}\r
              wavelength={1.0}\r
              probePoint={[1.0, 1.8]}\r
              phaseDiffRad={Math.PI}\r
            />\r
            <ElectricCircuit\r
              resistorStyle="zigzag"\r
              branches={[\r
                {id: 'ac', from: [0, 0], to: [0, 2], type: 'ac-source', label: 'u(t)', current: (t) => Math.sin(t)},\r
                {id: 'r', from: [0, 2], to: [2, 2], type: 'resistor', label: 'R', current: (t) => Math.sin(t)},\r
                {id: 'l', from: [2, 2], to: [4, 2], type: 'inductor', label: 'L', current: (t) => Math.sin(t)},\r
                {id: 'c', from: [4, 2], to: [4, 0], type: 'capacitor', label: 'C', current: (t) => Math.sin(t)},\r
                {id: 'b', from: [4, 0], to: [2, 0], type: 'bulb', current: (t) => Math.sin(t)},\r
                {id: 'a', from: [2, 0], to: [0, 0], type: 'ammeter', meterReading: '0.7 A', current: (t) => Math.sin(t)},\r
              ]}\r
            />\r
            <RlcPhasor ur={100} ul={80} uc={80} mode="polygon" />\r
            <FieldLines2D mode="electrostatic" />\r
            <FieldLines2D mode="magnetic-uniform" magneticDirection="dot" />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Standing wave simulation');\r
      expect(html).toContain('2D two-source wave interference diagram');\r
      expect(html).toContain('Electrical circuit schematic');\r
      expect(html).toContain('AC RLC phasor diagram');\r
      expect(html).toContain('Cộng hưởng (φ = 0)');\r
      expect(html).toContain('2D electromagnetic field lines simulation');\r
    }\r
  });\r
});\r
\r
describe('P2 Vietnamese THPT & HSG Physics Contracts', () => {\r
  it('renders GasPistonChamber, ThermoCycleDiagram, RayOpticsBench, YoungSlitPattern, and ElectromagneticInduction cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <GasPistonChamber thermalWall="adiabatic" heatFlux="heating" temperatureAt={450} />\r
            <ThermoCycleDiagram\r
              diagramType="pV"\r
              states={[\r
                {id: '1', label: '1', x: 2, y: 4.5},\r
                {id: '2', label: '2', x: 5, y: 1.8},\r
                {id: '3', label: '3', x: 6, y: 1.2},\r
                {id: '4', label: '4', x: 2.5, y: 3.0},\r
              ]}\r
              processes={[\r
                {from: '1', to: '2', kind: 'isothermal'},\r
                {from: '2', to: '3', kind: 'adiabatic'},\r
                {from: '3', to: '4', kind: 'isothermal'},\r
                {from: '4', to: '1', kind: 'adiabatic'},\r
              ]}\r
            />\r
            <RayOpticsBench lensType="converging" objectDistance={(t) => 1.4 + t * 0.5} />\r
            <RayOpticsBench lensType="diverging" objectDistance={2.5} />\r
            <YoungSlitPattern mode="monochromatic" wavelengthNm={532} />\r
            <YoungSlitPattern mode="white-light" />\r
            <ElectromagneticInduction\r
              magneticDirection="cross"\r
              rodVelocity={(t) => 1.5 * Math.cos(t)}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Ideal gas cylinder and piston simulation');\r
      expect(html).toContain('Thermodynamic cycle diagram');\r
      expect(html).toContain('Thin lens geometric ray optics bench');\r
      expect(html).toContain('Young double-slit light interference pattern');\r
      expect(html).toContain('Electromagnetic induction sliding conductor rail simulation');\r
    }\r
  });\r
});\r
\r
describe('P3 Vietnamese HSG VPhO & Modern Physics Contracts', () => {\r
  it('integrates ODEs accurately using solveOdeRK4', () => {\r
    const expSamples = solveOdeRK4((_t, y) => [-y[0]], [1], 0, 1, 50);\r
    expect(expSamples.length).toBe(51);\r
    expect(expSamples[50].y[0]).toBeCloseTo(Math.exp(-1), 5);\r
\r
    // Simple harmonic oscillator: x'' = -x => [v, -x]\r
    const shoSamples = solveOdeRK4((_t, y) => [y[1], -y[0]], [1, 0], 0, Math.PI, 100);\r
    expect(shoSamples[100].y[0]).toBeCloseTo(-1, 5);\r
    expect(shoSamples[100].y[1]).toBeCloseTo(0, 5);\r
  });\r
\r
  it('renders PulleySystem variants, CollisionTrack modes, RigidBodyPivot, CircularMotionRig, KeplerOrbit, EnergyLevelDiagram, and NuclearDecayView at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <PulleySystem variant="atwood" m1={2.0} m2={3.2} />\r
            <PulleySystem variant="movable" m1={2.0} m2={2.5} />\r
            <PulleySystem variant="table-edge" m1={1.8} m2={2.4} frictionCoeff={0.2} />\r
            <CollisionTrack collisionType="elastic" />\r
            <CollisionTrack collisionType="inelastic" />\r
            <RigidBodyPivot\r
              animateRotation\r
              forces={[\r
                {id: 'f1', r: -2.2, angleDeg: -90, magnitude: 2, label: '\\\\vec{F}_1'},\r
                {id: 'f2', r: 1.8, angleDeg: -45, magnitude: 2.5, label: '\\\\vec{F}_2'},\r
              ]}\r
            />\r
            <CircularMotionRig angularAccel={0.3} />\r
            <KeplerOrbit eccentricity={0.55} />\r
            <EnergyLevelDiagram useVisualSpacing />\r
            <NuclearDecayView rows={6} cols={8} halfLifeSec={2.0} />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Pulley system mechanics simulation');\r
      expect(html).toContain('1D momentum conservation collision track');\r
      expect(html).toContain('Rigid body torque and lever arm diagram');\r
      expect(html).toContain('Circular motion and centripetal acceleration simulation');\r
      expect(html).toContain('Kepler elliptical orbit and equal-area law simulation');\r
      expect(html).toContain('Bohr atomic energy levels and photon transition diagram');\r
      expect(html).toContain('Radioactive nuclear decay lattice and exponential curve');\r
    }\r
  });\r
});\r
\r
describe('P0 Vietnamese THPT & HSG Chemistry Contracts', () => {\r
  it('generates regular polygon vertices and smooth spectral curves deterministically', () => {\r
    const hex = generatePolygonVertices(200, 200, 6, 100, -90);\r
    expect(hex.length).toBe(6);\r
    expect(hex[0].x).toBeCloseTo(200, 4);\r
    expect(hex[0].y).toBeCloseTo(100, 4);\r
\r
    const specGauss = sampleSpectralCurve([{center: 50, intensity: 100, width: 5}], [0, 100], 20, 'gaussian');\r
    expect(specGauss.length).toBe(21);\r
    expect(specGauss[10].y).toBeCloseTo(100, 4);\r
\r
    const specLor = sampleSpectralCurve([{center: 50, intensity: 80, width: 10}], [0, 100], 20, 'lorentzian');\r
    expect(specLor[10].y).toBeCloseTo(80, 4);\r
  });\r
\r
  it('renders upgraded Chemistry v2 components and OrganicStructureBuilder templates at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <MoleculeDiagram\r
              atoms={[\r
                {id: 'c1', symbol: 'C', skeletalCarbon: true, x: 200, y: 200, formalCharge: '\\\\delta^+'},\r
                {id: 'n1', symbol: 'NH_3', rawLatex: true, x: 350, y: 200, lonePairs: 1},\r
                {id: 'cl', symbol: 'Cl', x: 200, y: 340, lonePairs: 3, formalCharge: '\\\\delta^-'},\r
              ]}\r
              bonds={[\r
                {from: 'c1', to: 'n1', kind: 'coordinate', state: 'forming'},\r
                {from: 'c1', to: 'cl', stereo: 'wedge', state: 'breaking'},\r
              ]}\r
              curvedArrows={[{from: 'n1', to: 'c1', electrons: 2}]}\r
            />\r
            <BohrAtom\r
              symbol="Na"\r
              protons={11}\r
              shells={[2, 8, 1]}\r
              highlightValenceShell\r
              ionCharge={1}\r
              electronTransition={{fromShell: 3, toShell: 2}}\r
            />\r
            <ReactionEquation\r
              arrowType="reversible"\r
              enthalpyLatex="\\Delta_r H^\\circ_{298} = -92\\text{ kJ}"\r
              reactants={[{latex: '\\\\text{N}_2', state: 'g', oxidationNumber: '0'}]}\r
              products={[{coeff: '2', latex: '\\\\text{NH}_3', state: 'g', gas: true, oxidationNumber: '-3'}]}\r
              oxidationSteps={[{fromSpeciesIdx: 0, toSpeciesIdx: 0, electronDeltaLabel: '+6e'}]}\r
            />\r
            <EnergyProfile\r
              reactantEnergy={50}\r
              activationPeak={140}\r
              catalystActivationPeak={105}\r
              productEnergy={20}\r
              intermediates={[{energy: 70, peakBefore: 120, label: 'I_1'}]}\r
            />\r
            <BeakerVessel\r
              effervescence\r
              heating\r
              precipitate={{color: '#ffffff', label: '\\\\text{BaSO}_4'}}\r
              electrodeStrip={{label: '\\\\text{Fe}', coatingColor: '#d97706'}}\r
            />\r
            <OrganicStructureBuilder\r
              template="naphthalene"\r
              showNumbering\r
              substituents={[{position: 1, groupLatex: 'SO_3H', highlight: true}]}\r
            />\r
            <OrganicStructureBuilder\r
              template="zigzag-chain"\r
              chainLength={5}\r
              doubleBonds={[2]}\r
              substituents={[{position: 1, groupLatex: 'COOH', stereo: 'dash'}]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('2D molecular structure diagram');\r
      expect(html).toContain('Bohr model of Na');\r
      expect(html).toContain('Reversible reaction arrow');\r
      expect(html).toContain('Reaction energy profile diagram');\r
      expect(html).toContain('Laboratory beaker vessel');\r
      expect(html).toContain('Automated organic molecular structure diagram');\r
    }\r
  });\r
});\r
\r
describe('P1 Vietnamese THPT & HSG Chemistry Contracts', () => {\r
  it('renders OrbitalDiagram, PeriodicTableHighlight, TitrationBench, and ElectrochemicalCell cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <OrbitalDiagram mode="both" aoShape="dz2" />\r
            <OrbitalDiagram mode="shapes" aoShape="dx2y2" />\r
            <PeriodicTableHighlight mode="compact" trendOverlay="radius" zoomAtomicNumber={17} />\r
            <PeriodicTableHighlight mode="full" trendOverlay="metallic" zoomAtomicNumber={79} />\r
            <TitrationBench mode="strong-acid-strong-base" indicator="methyl-orange" />\r
            <TitrationBench mode="weak-acid-strong-base" indicator="phenolphthalein" pKa={4.76} />\r
            <ElectrochemicalCell cellType="galvanic" />\r
            <ElectrochemicalCell cellType="electrolysis" currentAmps={5.0} anodeGas cathodeGas />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Atomic orbital box diagram and wavefunction shape');\r
      expect(html).toContain('Periodic table element and trend explorer');\r
      expect(html).toContain('Acid-base titration bench and pH curve simulation');\r
      expect(html).toContain('Electrochemical galvanic or Faraday electrolysis cell');\r
    }\r
  });\r
});\r
\r
describe('P2 Vietnamese THPT & HSG Chemistry Contracts', () => {\r
  it('renders PhaseDiagramPT, ReactionKineticsView, EquilibriumShiftLab, and all SpectrumAnalyzer modes cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <PhaseDiagramPT\r
              substance="H2O"\r
              showRegions\r
              showSpecialPoints\r
              stateTrajectory={[\r
                {p: 0.004, t: 260, label: 'A'},\r
                {p: 1.0, t: 273, label: 'B'},\r
                {p: 1.0, t: 373, label: 'C'},\r
              ]}\r
              animateTracer\r
            />\r
            <PhaseDiagramPT substance="CO2" />\r
            <ReactionKineticsView\r
              temperatureK={480}\r
              compareTemperatureK={300}\r
              activationEnergyKJ={50}\r
              catalystActivationKJ={36}\r
            />\r
            <EquilibriumShiftLab disturbance="increase-pressure" />\r
            <EquilibriumShiftLab disturbance="increase-temp" enthalpySign="exothermic" />\r
            <EquilibriumShiftLab disturbance="catalyst" />\r
            <SpectrumAnalyzer\r
              mode="ir"\r
              peaks={[\r
                {position: 3340, intensity: 78, width: 240, labelLatex: '\\\\text{O-H}'},\r
                {position: 1715, intensity: 88, width: 45, labelLatex: '\\\\text{C=O}'},\r
              ]}\r
            />\r
            <SpectrumAnalyzer\r
              mode="ms"\r
              molecularIonMz={60}\r
              peaks={[\r
                {position: 15, intensity: 28},\r
                {position: 43, intensity: 100, labelLatex: '43'},\r
                {position: 60, intensity: 45, labelLatex: 'M^+ = 60'},\r
              ]}\r
            />\r
            <SpectrumAnalyzer\r
              mode="atomic-line"\r
              lineKind="emission"\r
              peaks={[\r
                {position: 656.3, intensity: 95, labelLatex: 'H_\\\\alpha'},\r
                {position: 486.1, intensity: 78, labelLatex: 'H_\\\\beta'},\r
              ]}\r
            />\r
            <SpectrumAnalyzer\r
              mode="atomic-line"\r
              lineKind="absorption"\r
              peaks={[{position: 589.0, intensity: 90, labelLatex: 'Na_D'}]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Pressure-temperature phase diagram');\r
      expect(html).toContain('Reaction kinetics collision chamber and Maxwell-Boltzmann distribution');\r
      expect(html).toContain('Le Chatelier chemical equilibrium shift concentration lab');\r
      expect(html).toContain('Infrared spectroscopy analyzer');\r
      expect(html).toContain('Mass spectrometry analyzer');\r
      expect(html).toContain('Atomic optical line spectrum analyzer');\r
    }\r
  });\r
});\r
\r
describe('P3 Vietnamese HSG VChO & Solid-State Chemistry Contracts', () => {\r
  it('renders CrystalLattice3D presets, HessCycleDiagram variants, and LabApparatus presets cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <CrystalLattice3D latticeType="sc" atomRadiiMode="space-filling" />\r
            <CrystalLattice3D latticeType="bcc" highlightUnitSlice />\r
            <CrystalLattice3D latticeType="fcc" highlightUnitSlice />\r
            <CrystalLattice3D latticeType="nacl" highlightUnitSlice />\r
            <CrystalLattice3D latticeType="diamond" highlightUnitSlice />\r
            <HessCycleDiagram variant="hess" />\r
            <HessCycleDiagram variant="born-haber" highlightRoute="auto" />\r
            <LabApparatus preset="distillation" />\r
            <LabApparatus preset="separatory-extraction" />\r
            <LabApparatus preset="gas-collection" collectionMethod="water-displacement" />\r
            <LabApparatus preset="gas-collection" collectionMethod="upward-air" />\r
            <LabApparatus preset="gas-collection" collectionMethod="downward-air" />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('3D crystal unit cell lattice visualization');\r
      expect(html).toContain('Thermochemical Hess and Born-Haber cycle diagram');\r
      expect(html).toContain('Modular laboratory chemistry apparatus');\r
    }\r
  });\r
});\r
\r
describe('P1 STEM Charts & Tables Contracts', () => {\r
  it('computes histogram bins, quartiles/outliers, linear regression, and quadratic regression accurately', () => {\r
    const bins = computeHistogramBins([\r
      {from: 0, to: 5, count: 4},\r
      {from: 5, to: 15, count: 6},\r
    ]);\r
    expect(bins.length).toBe(2);\r
    expect(bins[0].relativeFrequency).toBeCloseTo(0.4, 5);\r
    expect(bins[1].density).toBeCloseTo(0.6, 5);\r
    expect(bins[1].cumulativeCount).toBe(10);\r
\r
    const autoBins = binNumericValues([1, 2, 3, 4, 5, 6], {min: 0, max: 6, step: 2});\r
    expect(autoBins.map((b) => b.count)).toEqual([1, 2, 3]);\r
\r
    const q = computeQuartiles([2, 4, 5, 6, 7, 8, 9, 25]);\r
    expect(q.median).toBeCloseTo(6.5, 5);\r
    expect(q.q1).toBeCloseTo(4.5, 5);\r
    expect(q.q3).toBeCloseTo(8.5, 5);\r
    expect(q.iqr).toBeCloseTo(4, 5);\r
    expect(q.outliers).toEqual([25]);\r
\r
    const lin = computeLinearRegression([\r
      {x: 1, y: 3},\r
      {x: 2, y: 5},\r
      {x: 3, y: 7},\r
    ]);\r
    expect(lin.slope).toBeCloseTo(2, 5);\r
    expect(lin.intercept).toBeCloseTo(1, 5);\r
    expect(lin.r2).toBeCloseTo(1, 5);\r
\r
    const quad = computeQuadraticRegression([\r
      {x: 0, y: 1},\r
      {x: 1, y: 2},\r
      {x: 2, y: 5},\r
      {x: 3, y: 10},\r
    ]);\r
    expect(quad.a).toBeCloseTo(1, 4);\r
    expect(quad.b).toBeCloseTo(0, 4);\r
    expect(quad.c).toBeCloseTo(1, 4);\r
    expect(quad.r2).toBeCloseTo(1, 4);\r
  });\r
\r
  it('renders HistogramChart, BoxPlotChart, ScatterRegressionChart, and TraceTruthTable (both modes) cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <HistogramChart\r
              title="Histogram"\r
              showPolygon\r
              showOgive\r
              bins={[\r
                {from: 0, to: 2, count: 4},\r
                {from: 2, to: 6, count: 8},\r
              ]}\r
            />\r
            <HistogramChart values={[1, 2, 3, 4, 5, 6, 7, 8]} intervalNotation />\r
            <BoxPlotChart\r
              orientation="vertical"\r
              showIqrBracket\r
              referenceLine={{value: 5, label: 'Target'}}\r
              groups={[\r
                {id: 'a', label: 'A', values: [2, 4, 5, 6, 7, 8, 20]},\r
                {id: 'b', label: 'B', stats: {min: 3, q1: 4.5, median: 6, q3: 7.5, max: 9}},\r
              ]}\r
            />\r
            <BoxPlotChart\r
              orientation="horizontal"\r
              groups={[{id: 'h', labelLatex: 'X_1', values: [1, 2, 3, 4, 5]}]}\r
            />\r
            <ScatterRegressionChart\r
              regression="quadratic"\r
              showResiduals\r
              showConfidenceBand\r
              xLabelLatex="x"\r
              yLabelLatex="y"\r
              points={[\r
                {x: 0, y: 1.1, xErr: 0.1, yErr: 0.2},\r
                {x: 1, y: 2.0, xErr: 0.1, yErr: 0.2},\r
                {x: 2, y: 4.9, xErr: 0.1, yErr: 0.2},\r
                {x: 3, y: 10.1, xErr: 0.1, yErr: 0.2},\r
              ]}\r
            />\r
            <ScatterRegressionChart\r
              series={[\r
                {\r
                  id: 'exp',\r
                  label: 'Decay',\r
                  regression: 'exponential',\r
                  points: [\r
                    {x: 0, y: 10},\r
                    {x: 1, y: 5},\r
                    {x: 2, y: 2.5},\r
                  ],\r
                },\r
              ]}\r
            />\r
            <TraceTruthTable\r
              mode="trace"\r
              title="Binary Search Trace"\r
              columns={[\r
                {key: 'low', label: 'low', role: 'pointer'},\r
                {key: 'mid', label: 'mid', role: 'pointer'},\r
              ]}\r
              rows={[\r
                {\r
                  stepLabel: 'S1',\r
                  values: {low: 0, mid: 3},\r
                  cellStates: {mid: 'write'},\r
                  note: 'Update mid',\r
                },\r
              ]}\r
            />\r
            <TraceTruthTable\r
              mode="truth"\r
              title="XOR Gate Truth Table"\r
              columnGroups={[\r
                {label: 'Inputs', colSpan: 2, accent: 'input'},\r
                {label: 'Output', colSpan: 1, accent: 'output'},\r
              ]}\r
              columns={[\r
                {key: 'a', label: 'A', role: 'input'},\r
                {key: 'b', label: 'B', role: 'input'},\r
                {key: 'out', label: <Latex latex="A \\oplus B" fontSize={18} />, role: 'output'},\r
              ]}\r
              rows={[\r
                {values: {a: 0, b: 0, out: 0}},\r
                {values: {a: 0, b: 1, out: 1}, rowState: 'match'},\r
              ]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Grouped frequency histogram chart');\r
      expect(html).toContain('Box and whisker quartile distribution chart');\r
      expect(html).toContain('Experimental scatter and regression chart');\r
      expect(html).toContain('Algorithm execution trace table');\r
      expect(html).toContain('Logic truth table');\r
    }\r
  });\r
});\r
\r
describe('P2 Multidimensional Charts Contracts', () => {\r
  it('renders HeatmapMatrix scales, ComboChart dual-axis bars+lines, and RadarChart polygon/circle cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <HeatmapMatrix\r
              title="Confusion Matrix"\r
              colorScale="confusion"\r
              rowLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}\r
              colLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}\r
              values={[\r
                [42, 3],\r
                [1, 39],\r
              ]}\r
              highlightCells={[{row: 0, col: 0}]}\r
            />\r
            <HeatmapMatrix\r
              colorScale="diverging"\r
              rowLabels={['X', 'Y']}\r
              colLabels={['X', 'Y']}\r
              values={[\r
                [1.0, -0.75],\r
                [-0.75, null],\r
              ]}\r
              nullLabel="∞"\r
            />\r
            <ComboChart\r
              title="Revenue & Growth"\r
              categories={['Q1', 'Q2', 'Q3', 'Q4']}\r
              leftAxis={{labelLatex: 'R\\\\;(\\\\text{B})'}}\r
              rightAxis={{label: 'Growth', unit: '%'}}\r
              barSeries={[\r
                {id: 'r1', label: 'Product A', values: [12, 18, 22, 29]},\r
                {id: 'r2', label: 'Product B', values: [8, 11, 14, 17]},\r
              ]}\r
              lineSeries={[\r
                {id: 'g1', label: 'YoY', values: [8.5, 14.2, 12.1, 19.4], smooth: true},\r
              ]}\r
              showBarValues\r
            />\r
            <RadarChart\r
              title="Model Benchmark"\r
              gridShape="polygon"\r
              showValues\r
              axes={[\r
                {key: 'a', label: 'Speed'},\r
                {key: 'b', labelLatex: 'F_1'},\r
                {key: 'c', label: 'RAM'},\r
                {key: 'd', label: 'Latency'},\r
              ]}\r
              series={[\r
                {id: 'm1', label: 'V1', values: {a: 80, b: 90, c: 70, d: 85}},\r
                {id: 'm2', label: 'V2', values: [92, 84, 76, 88], dashed: true},\r
              ]}\r
            />\r
            <RadarChart\r
              gridShape="circle"\r
              axes={[\r
                {key: 'x', label: 'X'},\r
                {key: 'y', label: 'Y'},\r
                {key: 'z', label: 'Z'},\r
              ]}\r
              series={[{id: 'c1', label: 'CircleGrid', values: [50, 75, 90]}]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('2D heatmap and confusion matrix');\r
      expect(html).toContain('Dual-axis combo bar and line chart');\r
      expect(html).toContain('Multi-axis radar spider chart');\r
    }\r
  });\r
});\r
\r
describe('P3 Financial & Infographic Charts Contracts', () => {\r
  it('renders WaterfallChart, FunnelChart (both shapes), and KpiStatCard cleanly at frame 0 and 120', () => {\r
    for (const frame of [0, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={LIGHT_THEME}>\r
            <WaterfallChart\r
              title="Profit Bridge"\r
              yLabelLatex="\\\\Delta\\\\;(\\\\text{USD})"\r
              items={[\r
                {id: 'start', label: 'Base', value: 100, kind: 'start'},\r
                {id: 'add', label: 'Sales', value: 40, kind: 'delta'},\r
                {id: 'sub', label: 'Costs', value: -55, kind: 'delta'},\r
                {id: 'net', labelLatex: '\\\\text{Net}', kind: 'total'},\r
              ]}\r
            />\r
            <FunnelChart\r
              title="Conversion Funnel"\r
              shape="trapezoid"\r
              stages={[\r
                {id: 'v', label: 'Visits', value: 1000, sublabel: 'All users'},\r
                {id: 's', label: 'Signups', value: 400},\r
                {id: 'p', label: 'Paid', value: 120},\r
              ]}\r
            />\r
            <FunnelChart\r
              shape="bar-centered"\r
              stages={[\r
                {id: 'a', label: 'Step 1', value: 500},\r
                {id: 'b', label: 'Step 2', value: 250},\r
              ]}\r
            />\r
            <KpiStatCard\r
              label="Latency"\r
              badge="API"\r
              value={38.5}\r
              suffix=" ms"\r
              decimalPlaces={1}\r
              delta={-18.2}\r
              deltaInvertColor\r
              deltaLabel="vs baseline"\r
              targetLabel="SLA < 50ms"\r
              sparkline={[55, 50, 46, 41, 38.5]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Cumulative waterfall bridge chart');\r
      expect(html).toContain('Conversion funnel stage chart');\r
      expect(html).toContain('Quantitative KPI stat card');\r
    }\r
  });\r
});\r
\r
describe('P0 Code Walkthrough v2 & Multi-Language Contracts', () => {\r
  it('tokenizes Python, C++, SQL, HTML, and JS URL strings accurately without comment bleed', () => {\r
    const jsTokens = tokenizeJsTs('const url = "https://example.com"; // trailing', 'dark');\r
    const urlTok = jsTokens.find((t) => t.text.includes('https://example.com'));\r
    const commentTok = jsTokens.find((t) => t.text.includes('// trailing'));\r
    expect(urlTok?.color).toBe('#86efac');\r
    expect(commentTok?.color).toBe('#64748b');\r
\r
    const pyTokens = tokenizePython('def f(x): # compute', 'dark');\r
    expect(pyTokens.find((t) => t.text === 'def')?.color).toBe('#38bdf8');\r
    expect(pyTokens.find((t) => t.text === '# compute')?.color).toBe('#64748b');\r
\r
    const cppTokens = tokenizeCpp('#include <vector>', 'dark');\r
    expect(cppTokens.find((t) => t.text.includes('#include'))?.color).toBe('#fb7185');\r
    expect(cppTokens.find((t) => t.text === '<vector>')?.color).toBe('#86efac');\r
\r
    const sqlTokens = tokenizeSql('select COUNT(*) from users -- active', 'light');\r
    expect(sqlTokens.find((t) => t.text === 'select')?.color).toBe('#0369a1');\r
    expect(sqlTokens.find((t) => t.text === 'COUNT')?.color).toBe('#0f766e');\r
    expect(sqlTokens.find((t) => t.text === '-- active')?.color).toBe('#94a3b8');\r
\r
    const htmlTokens = tokenizeHtml('<div class="card">Hi</div>', 'dark');\r
    expect(htmlTokens.find((t) => t.text === '<div')?.color).toBe('#fb7185');\r
    expect(htmlTokens.find((t) => t.text === 'class')?.color).toBe('#7dd3fc');\r
\r
    expect(inferCodeLanguage('solution.cpp')).toBe('cpp');\r
    expect(inferCodeLanguage('queries.sql')).toBe('sql');\r
    expect(inferCodeLanguage(undefined, 'Python 3.12')).toBe('python');\r
    expect(tokenizeCodeLine('SELECT 1;', 'dark', 'sql')[0]?.color).toBe('#38bdf8');\r
  });\r
\r
  it('preserves full-line token colors when slicing partial typewriter prefixes', () => {\r
    const full = tokenizePython('print("Xin chao")', 'dark');\r
    const partial = sliceTokensToLength(full, 10);\r
    expect(partial.map((t) => t.text).join('')).toBe('print("Xin');\r
    expect(partial[partial.length - 1]?.color).toBe('#86efac');\r
  });\r
\r
  it('hides CodeReveal lines cleanly before delayFrames and supports revealGroups + indent guides', () => {\r
    const lines = ['def f(n):', '    for i in range(n):', '        print(i)'];\r
    const beforeHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={5} fps={30}>\r
        <CodeWindow filename="test.py">\r
          <CodeReveal lines={lines} delayFrames={20} showIndentGuides indentSize={4} />\r
        </CodeWindow>\r
      </StaticFrameProvider>\r
    );\r
    expect(beforeHtml).toContain('opacity:0');\r
    expect(beforeHtml).not.toContain('opacity:1');\r
\r
    const groupedHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={25} fps={30}>\r
        <CodeWindow filename="test.py">\r
          <CodeReveal\r
            lines={lines}\r
            delayFrames={20}\r
            framesPerStep={10}\r
            revealGroups={[[1], [2, 3]]}\r
            showIndentGuides\r
            indentSize={4}\r
          />\r
        </CodeWindow>\r
      </StaticFrameProvider>\r
    );\r
    expect(groupedHtml).toContain('left:0ch');\r
  });\r
\r
  it('supports multi-step LineHighlighter, focusRanges, inlineHighlights, CodeAnnotation sides/braces, and Split CodeDiff at frames 0 and 120', () => {\r
    const lines = [\r
      'def solve(a):',\r
      '    ans = 0',\r
      '    for x in a:',\r
      '        ans += x * x',\r
      '    return ans',\r
    ];\r
\r
    for (const frame of [0, 35, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={DARK_THEME}>\r
            <CodeWindow\r
              width={900}\r
              showWindowControls\r
              maxVisibleLines={4}\r
              scrollToLine={4}\r
              tabs={[\r
                {id: 'a', filename: 'solve.py', languageLabel: 'Python', modified: true},\r
                {id: 'b', filename: 'schema.sql', languageLabel: 'SQL'},\r
              ]}\r
              activeTabId="a"\r
              footer={<span>O(n)</span>}\r
            >\r
              <LineHighlighter\r
                lines={lines}\r
                showIndentGuides\r
                indentSize={4}\r
                steps={[\r
                  {range: [1, 2], startFrame: 0},\r
                  {range: [3, 4], startFrame: 20, extraRanges: [[1, 1]], color: '#fbbf24'},\r
                  {range: [5, 5], startFrame: 60, color: '#34d399'},\r
                ]}\r
                inlineHighlights={[{line: 4, match: 'x * x', color: '#fbbf24'}]}\r
              />\r
              <CodeAnnotation\r
                targetRange={[3, 4]}\r
                side="bottom"\r
                maxWidth={420}\r
                text="Vòng lặp cộng dồn bình phương"\r
                latex="\\\\sum x^2"\r
                delayFrames={6}\r
              />\r
              <CodeAnnotation\r
                targetLine={2}\r
                side="left"\r
                text="Khởi tạo"\r
                delayFrames={4}\r
              />\r
            </CodeWindow>\r
\r
            <CodeWindow filename="refactor.py" width={1280}>\r
              <CodeDiff\r
                layout="split"\r
                rows={[\r
                  {type: 'unchanged', text: 'def area(x):'},\r
                  {type: 'removed', text: '    return x * x'},\r
                  {type: 'added', text: '    return (x * x * x) / 3'},\r
                ]}\r
              />\r
            </CodeWindow>\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('solve.py');\r
      expect(html).toContain('schema.sql');\r
      expect(html).toContain('Vòng lặp cộng dồn bình phương');\r
      expect(html).toContain('Khởi tạo');\r
      expect(html).toContain('grid-template-columns:minmax(0, 1fr) minmax(0, 1fr)');\r
    }\r
  });\r
});\r
\r
describe('P1 Code Walkthrough Execution & Algorithm Visualization Contracts', () => {\r
  it('renders TerminalConsole, PseudocodeBlock, and ExecutionWatchPanel deterministically at frames 0, 35, and 120', () => {\r
    for (const frame of [0, 35, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={DARK_THEME}>\r
            <TerminalConsole\r
              title="Terminal — python3 solve.py"\r
              shellLabel="Python 3.12"\r
              maxVisibleLines={4}\r
              lines={[\r
                {kind: 'command', prompt: '$ ', text: 'python3 solve.py', startFrame: 0},\r
                {kind: 'stdin', prompt: 'n = ', text: '29', startFrame: 15},\r
                {kind: 'stdout', text: 'Checking...', startFrame: 25},\r
                {kind: 'success', text: 'Prime', startFrame: 40},\r
                {kind: 'stderr', text: 'Warning: demo error', startFrame: 60},\r
              ]}\r
              footer={<span>Exit 0</span>}\r
            />\r
\r
            <PseudocodeBlock\r
              algorithmNumber="Thuật toán 1"\r
              title="Binary Search"\r
              inputLatex="A[0..n-1], x"\r
              outputLatex="k"\r
              lines={[\r
                'while $l \\\\le r$ do',\r
                {text: 'Set $mid \\\\leftarrow \\\\lfloor (l+r)/2 \\\\rfloor$', indent: 1, commentLatex: 'O(\\\\log n)'},\r
                {text: 'if $A[mid] = x$ then return $mid$', indent: 1},\r
              ]}\r
              steps={[\r
                {range: [1, 1], startFrame: 0},\r
                {range: [2, 3], startFrame: 30, color: '#fbbf24'},\r
              ]}\r
            />\r
\r
            <ExecutionWatchPanel\r
              title="Trace"\r
              snapshots={[\r
                {\r
                  startFrame: 0,\r
                  line: 2,\r
                  label: 'Init',\r
                  variables: [\r
                    {name: 'l', latexName: 'l', value: 0, type: 'int'},\r
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},\r
                  ],\r
                  arrayState: {\r
                    name: 'a',\r
                    values: [2, 5, 9, 13, 18, 24],\r
                    pointers: [\r
                      {name: 'l', index: 0},\r
                      {name: 'r', index: 5},\r
                    ],\r
                  },\r
                  callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],\r
                },\r
                {\r
                  startFrame: 30,\r
                  line: 4,\r
                  label: 'Found',\r
                  variables: [\r
                    {name: 'l', latexName: 'l', value: 3, type: 'int'},\r
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},\r
                  ],\r
                  arrayState: {\r
                    name: 'a',\r
                    values: [2, 5, 9, 13, 18, 24],\r
                    sortedIndices: [3],\r
                    pointers: [\r
                      {name: 'mid', index: 3, color: '#34d399'},\r
                      {name: 'l', index: 3},\r
                      {name: 'r', index: 5},\r
                    ],\r
                  },\r
                  callStack: [\r
                    {fn: 'binary_search', args: 'a, 13', state: 'returning', returnValue: 3},\r
                  ],\r
                },\r
              ]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Terminal console output');\r
      expect(html).toContain('Binary Search');\r
      expect(html).toContain('katex');\r
      expect(html).toContain('Execution memory and call stack watch panel');\r
      expect(html).toContain('binary_search(a, 13)');\r
    }\r
  });\r
\r
  it('renders TerminalConsole, PseudocodeBlock, and ExecutionWatchPanel cleanly in LIGHT_THEME outside Player', () => {\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <TerminalConsole\r
          lines={[{kind: 'command', text: 'echo ok'}, {kind: 'success', text: 'ok'}]}\r
        />\r
        <PseudocodeBlock lines={['return $x^2$']} />\r
        <ExecutionWatchPanel\r
          variables={[{name: 'x', value: 4}]}\r
          arrayState={{values: [1, 4, 9], highlightedIndices: [1]}}\r
          callStack={[{fn: 'sq', args: '2', state: 'returning', returnValue: 4}]}\r
        />\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(html).toContain('echo ok');\r
    expect(html).toContain('katex');\r
    expect(html).toContain('sq(2)');\r
  });\r
});\r
\r
describe('P2 Code Walkthrough IDE & Notebook Ecosystem Contracts', () => {\r
  it('renders FileTreeExplorer with dynamic folder expansion, activeSteps, and status badges across frames', () => {\r
    const nodes = [\r
      {name: 'index.html', kind: 'file' as const, status: 'modified' as const},\r
      {\r
        name: 'scripts',\r
        kind: 'folder' as const,\r
        expandAtFrame: 20,\r
        children: [{name: 'app.js', kind: 'file' as const, status: 'added' as const}],\r
      },\r
    ];\r
\r
    const earlyHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={5} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <FileTreeExplorer\r
            nodes={nodes}\r
            activeSteps={[\r
              {path: 'index.html', startFrame: 0},\r
              {path: 'scripts/app.js', startFrame: 25},\r
            ]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
    expect(earlyHtml).toContain('index.html');\r
    expect(earlyHtml).not.toContain('app.js');\r
\r
    const lateHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={120} fps={30}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <FileTreeExplorer\r
            nodes={nodes}\r
            activeSteps={[\r
              {path: 'index.html', startFrame: 0},\r
              {path: 'scripts/app.js', startFrame: 25},\r
            ]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
    expect(lateHtml).toContain('app.js');\r
    expect(lateHtml).toContain('Project file tree explorer');\r
  });\r
\r
  it('renders NotebookCodeCell cleanly with stdout, LaTeX, and table output across frames and outside Player', () => {\r
    for (const frame of [0, 35, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={DARK_THEME}>\r
            <NotebookCodeCell\r
              executionCount={2}\r
              title="Harmonic Oscillator"\r
              language="python"\r
              code={['import math', 'omega = math.sqrt(9.81)', 'print(omega)']}\r
              outputText="3.1321"\r
              outputLatex="\\\\omega = \\\\sqrt{\\\\frac{g}{L}}"\r
              outputTable={{\r
                columns: ['t', 'x'],\r
                rows: [\r
                  [0, 1],\r
                  [0.5, 0],\r
                ],\r
              }}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('In [2]:');\r
      expect(html).toContain('Out [2]:');\r
      expect(html).toContain('katex');\r
      expect(html).toContain('<table');\r
    }\r
\r
    const staticHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <NotebookCodeCell code="print(42)" outputText="42" />\r
      </VideoThemeProvider>\r
    );\r
    expect(staticHtml).toContain('42');\r
  });\r
});\r
\r
describe('P3 Code Walkthrough Orchestration & DevRel API Contracts', () => {\r
  it('renders CodeStepPlayer synchronizing CodeWindow, LineHighlighter, CodeAnnotation, ExecutionWatchPanel, and TerminalConsole across frames', () => {\r
    for (const frame of [0, 35, 120]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={frame} fps={30}>\r
          <VideoThemeProvider theme={DARK_THEME}>\r
            <CodeStepPlayer\r
              filename="gcd.py"\r
              language="python"\r
              maxVisibleLines={4}\r
              lines={[\r
                'def gcd(a, b):',\r
                '    if b == 0:',\r
                '        return a',\r
                '    return gcd(b, a % b)',\r
                'print(gcd(48, 18))',\r
              ]}\r
              walkthroughSteps={[\r
                {\r
                  startFrame: 0,\r
                  title: 'Call gcd',\r
                  focusRange: [5, 5],\r
                  annotation: {targetLine: 5, text: 'Entry point', latex: '\\\\gcd(48,18)'},\r
                  variables: [{name: 'a', value: 48}],\r
                  callStack: [{fn: 'gcd', args: '48, 18', state: 'active'}],\r
                },\r
                {\r
                  startFrame: 30,\r
                  title: 'Base case',\r
                  focusRange: [2, 3],\r
                  color: '#34d399',\r
                  variables: [{name: 'a', value: 6}],\r
                  callStack: [{fn: 'gcd', args: '6, 0', state: 'returning', returnValue: 6}],\r
                },\r
              ]}\r
              terminalLines={[\r
                {kind: 'command', text: 'python3 gcd.py', startFrame: 0},\r
                {kind: 'success', text: '6', startFrame: 50},\r
              ]}\r
            />\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
\r
      expect(html).toContain('Synchronized code walkthrough player');\r
      expect(html).toContain('Step ');\r
      expect(html).toContain('Execution memory and call stack watch panel');\r
      expect(html).toContain('Terminal console output');\r
    }\r
  });\r
\r
  it('renders HttpApiPlayground cleanly across split/stacked layouts, pending/resolved states, and LIGHT_THEME', () => {\r
    const pendingHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={5} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <HttpApiPlayground\r
            method="POST"\r
            url="https://api.example.com/v1/scores"\r
            responseDelayFrames={20}\r
            statusCode={201}\r
            statusText="Created"\r
            requestBody={{id: 1}}\r
            responseBody={{ok: true, id: 1}}\r
            highlightResponseLines={[2]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
    expect(pendingHtml).toContain('Pending...');\r
    expect(pendingHtml).toContain('POST');\r
\r
    const resolvedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <HttpApiPlayground\r
          layout="stacked"\r
          method="GET"\r
          url="https://api.example.com/v1/health"\r
          statusCode={200}\r
          statusText="OK"\r
          latencyMs={19}\r
          responseBody={{status: 'healthy'}}\r
        />\r
      </VideoThemeProvider>\r
    );\r
    expect(resolvedHtml).toContain('200 OK');\r
    expect(resolvedHtml).toContain('19 ms');\r
    expect(resolvedHtml).toContain('healthy');\r
  });\r
\r
  it('matches Remotion useCurrentFrame() across multi-sequence timelines where from exceeds sequence duration', () => {\r
    const FrameProbe: React.FC<{label: string}> = ({label}) => {\r
      const remotionFrame = useCurrentFrame();\r
      const safeFrame = useSafeFrame();\r
      return <div data-probe={\`\${label}:\${remotionFrame}:\${safeFrame}\`} />;\r
    };\r
\r
    const MultiSequenceComp: React.FC = () => (\r
      <>\r
        <Sequence from={0} durationInFrames={120}>\r
          <FrameProbe label="s1" />\r
        </Sequence>\r
        <Sequence from={120} durationInFrames={180}>\r
          <FrameProbe label="s2" />\r
        </Sequence>\r
        <Sequence from={300} durationInFrames={210}>\r
          <FrameProbe label="s3" />\r
        </Sequence>\r
        <Sequence from={510} durationInFrames={180}>\r
          <FrameProbe label="s4" />\r
        </Sequence>\r
      </>\r
    );\r
\r
    const checkpoints = [\r
      {frame: 40, expected: 's1:40:40'},\r
      {frame: 210, expected: 's2:90:90'},\r
      {frame: 380, expected: 's3:80:80'},\r
      {frame: 600, expected: 's4:90:90'},\r
    ];\r
\r
    for (const cp of checkpoints) {\r
      const html = renderToStaticMarkup(\r
        <Thumbnail\r
          component={MultiSequenceComp}\r
          durationInFrames={1260}\r
          compositionWidth={1920}\r
          compositionHeight={1080}\r
          fps={30}\r
          frameToDisplay={cp.frame}\r
        />\r
      );\r
      expect(html).toContain(\`data-probe="\${cp.expected}"\`);\r
    }\r
  });\r
\r
  it('renders all 7 slides of ProbabilityStatisticsPresentation visibly across the timeline', () => {\r
    const slideFrames = [\r
      {frame: 40, marker: 'Xác suất &amp; Thống kê'},\r
      {frame: 180, marker: 'Slide 2/7'},\r
      {frame: 380, marker: 'Slide 3/7'},\r
      {frame: 580, marker: 'Slide 4/7'},\r
      {frame: 760, marker: 'Slide 5/7'},\r
      {frame: 950, marker: 'Slide 6/7'},\r
      {frame: 1140, marker: 'Slide 7/7'},\r
    ];\r
\r
    for (const {frame, marker} of slideFrames) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <Thumbnail\r
            component={ProbabilityStatisticsPresentation}\r
            durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}\r
            compositionWidth={1920}\r
            compositionHeight={1080}\r
            fps={30}\r
            frameToDisplay={frame}\r
          />\r
        </VideoThemeProvider>\r
      );\r
      expect(html).toContain(marker);\r
      if (frame >= 120) {\r
        expect(html).toContain('position:absolute;inset:0;opacity:1');\r
      }\r
    }\r
  });\r
});\r
\r
describe('Core P0 Motion, Timeline & Attention Effects Contracts', () => {\r
  it('provides full VideoTheme.effects tokens and merges partial overrides safely', () => {\r
    expect(DARK_THEME.effects.glowStrength).toBe(1);\r
    expect(LIGHT_THEME.effects.glowStrength).toBeLessThan(DARK_THEME.effects.glowStrength);\r
    expect(DARK_THEME.effects.auroraPalette).toHaveLength(3);\r
    expect(LIGHT_THEME.effects.auroraPalette).toHaveLength(3);\r
\r
    const Probe: React.FC = () => {\r
      const {progress} = useMotionProgress({delayFrames: 0, durationFrames: 20, easing: 'easeOutExpo'});\r
      return (\r
        <HighlighterSweep variant="marker">\r
          <span data-progress={progress.toFixed(3)}>Override</span>\r
        </HighlighterSweep>\r
      );\r
    };\r
\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider\r
        theme={{\r
          ...LIGHT_THEME,\r
          effects: {highlightMarker: 'rgba(16, 185, 129, 0.35)'},\r
        }}\r
      >\r
        <StaticFrameProvider frame={10} fps={30}>\r
          <Probe />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(html).toContain('rgba(16, 185, 129, 0.35)');\r
  });\r
\r
  it('respects explicit StaticFrameProvider scrubbing vs implicit static settled fallback in useMotionProgress', () => {\r
    const MotionProbe: React.FC = () => {\r
      const {progress, isSettled} = useMotionProgress({\r
        delayFrames: 140,\r
        durationFrames: 30,\r
        easing: 'easeOutCubic',\r
        staticBehavior: 'final',\r
      });\r
      return <div data-progress={progress.toFixed(2)} data-settled={String(isSettled)} />;\r
    };\r
\r
    const implicitStaticHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <MotionProbe />\r
      </VideoThemeProvider>\r
    );\r
    expect(implicitStaticHtml).toContain('data-progress="1.00"');\r
    expect(implicitStaticHtml).toContain('data-settled="true"');\r
\r
    const pinnedEarlyHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={140} fps={30}>\r
          <MotionProbe />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(pinnedEarlyHtml).toContain('data-progress="0.00"');\r
    expect(pinnedEarlyHtml).toContain('data-settled="false"');\r
  });\r
\r
  it('renders ScalePop and StaggerGroup deterministically across orders and layouts', () => {\r
    const Tree = () => (\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <ScalePop fromScale={0.75} delayFrames={4} durationFrames={20} easing="spring">\r
          <div>Pop Card</div>\r
        </ScalePop>\r
        <StaggerGroup layout="grid" columns={2} order="center-out" effect="scale-pop" staggerFrames={6}>\r
          <div>A</div>\r
          <div>B</div>\r
          <div>C</div>\r
          <div>D</div>\r
        </StaggerGroup>\r
      </VideoThemeProvider>\r
    );\r
\r
    const pass1 = renderToStaticMarkup(\r
      <StaticFrameProvider frame={18} fps={30}>\r
        <Tree />\r
      </StaticFrameProvider>\r
    );\r
    const pass2 = renderToStaticMarkup(\r
      <StaticFrameProvider frame={18} fps={30}>\r
        <Tree />\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(pass1).toBe(pass2);\r
    expect(pass1).toContain('Pop Card');\r
    expect(pass1).toContain('scale(');\r
    expect(pass1).toContain('grid-template-columns:repeat(2, minmax(0, 1fr))');\r
  });\r
\r
  it('interpolates SpotlightMask across targets and avoids SVG mask/filter ID collisions', () => {\r
    const DualSpotlights = () => (\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <SpotlightMask\r
          unit="percent"\r
          featherPx={10}\r
          transitionFrames={20}\r
          targets={[\r
            {atFrame: 0, x: 25, y: 50, width: 20, height: 30, shape: 'rect'},\r
            {atFrame: 40, x: 75, y: 50, width: 24, height: 32, shape: 'circle'},\r
          ]}\r
        />\r
        <SpotlightMask\r
          unit="px"\r
          quality="fast"\r
          targets={[{atFrame: 0, x: 960, y: 540, width: 400, height: 240, shape: 'pill'}]}\r
        />\r
      </VideoThemeProvider>\r
    );\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={30} fps={30}>\r
        <DualSpotlights />\r
      </StaticFrameProvider>\r
    );\r
\r
    const maskIds = [...html.matchAll(/id="(spotlight-mask-[^"]+)"/g)].map((m) => m[1]);\r
    expect(maskIds.length).toBe(2);\r
    expect(maskIds[0]).not.toBe(maskIds[1]);\r
    expect(html).toContain('spotlight-blur-');\r
  });\r
\r
  it('renders all HighlighterSweep variants cleanly with KaTeX under Dark and Light themes', () => {\r
    const variants = ['marker', 'underline', 'double-underline', 'circle', 'bracket'] as const;\r
    for (const theme of [DARK_THEME, LIGHT_THEME]) {\r
      const html = renderToStaticMarkup(\r
        <StaticFrameProvider frame={28} fps={30}>\r
          <VideoThemeProvider theme={theme}>\r
            <div>\r
              {variants.map((variant) => (\r
                <HighlighterSweep key={variant} variant={variant} seed={\`seed-\${variant}\`}>\r
                  <Latex latex="P(A \\mid B)" fontSize={28} />\r
                </HighlighterSweep>\r
              ))}\r
            </div>\r
          </VideoThemeProvider>\r
        </StaticFrameProvider>\r
      );\r
      expect(html).toContain('katex');\r
      expect(html).toContain('stroke-dashoffset');\r
    }\r
  });\r
\r
  it('renders PulseWave and SvgPulseWave in loop and impulse modes deterministically', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={20} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <PulseWave rings={3} maxRadius={80} mode="loop">\r
            <span>Beacon</span>\r
          </PulseWave>\r
          <svg width={200} height={200} viewBox="0 0 200 200">\r
            <SvgPulseWave cx={100} cy={100} rings={2} mode="impulse" durationFrames={40} />\r
          </svg>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('Beacon');\r
    expect(html).toContain('<circle');\r
  });\r
\r
  it('enforces pure deterministic inline-style/SVG hygiene across all src/libs/core files', () => {\r
    const collectFiles = (dir: string): string[] => {\r
      const entries = fs.readdirSync(dir, {withFileTypes: true});\r
      const files: string[] = [];\r
      for (const entry of entries) {\r
        if (entry.name === 'dist' || entry.name === 'node_modules') {\r
          continue;\r
        }\r
        const full = path.join(dir, entry.name);\r
        if (entry.isDirectory()) {\r
          files.push(...collectFiles(full));\r
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {\r
          files.push(full);\r
        }\r
      }\r
      return files;\r
    };\r
\r
    const coreFiles = collectFiles(path.join(LIBS_ROOT, 'core'));\r
    expect(coreFiles.length).toBeGreaterThanOrEqual(15);\r
\r
    for (const filePath of coreFiles) {\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      expect(content).not.toMatch(/Math\\.random\\s*\\(/);\r
      expect(content).not.toMatch(/Date\\.now\\s*\\(/);\r
      expect(content).not.toMatch(/\\bclassName=/);\r
      for (const domain of DOMAIN_LIBS) {\r
        expect(content).not.toMatch(new RegExp(\`from\\\\s+['"]@lib/\${domain}['"]\`));\r
      }\r
    }\r
  });\r
});\r
\r
describe('Core P2 Generative Backdrops, Depth & Temporal Echo Contracts', () => {\r
  it('renders AuroraMeshBackdrop deterministically across Dark and Light themes without blur filters', () => {\r
    for (const theme of [DARK_THEME, LIGHT_THEME]) {\r
      const renderOnce = () =>\r
        renderToStaticMarkup(\r
          <StaticFrameProvider frame={64} fps={30}>\r
            <VideoThemeProvider theme={theme}>\r
              <AuroraMeshBackdrop periodFrames={180} intensity={0.9} quality="high" />\r
            </VideoThemeProvider>\r
          </StaticFrameProvider>\r
        );\r
      const html1 = renderOnce();\r
      const html2 = renderOnce();\r
      expect(html1).toBe(html2);\r
      expect(html1).toContain('radial-gradient');\r
      expect(html1).not.toContain('filter:blur');\r
    }\r
  });\r
\r
  it('renders DotGridBackdrop across pattern/ripple/radar modes with collision-safe pattern IDs', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={32} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <DotGridBackdrop variant="pattern" shape="dot" />\r
          <DotGridBackdrop variant="pattern" shape="cross" />\r
          <DotGridBackdrop variant="ripple" shape="dot" spacing={180} />\r
          <DotGridBackdrop variant="radar" shape="cross" spacing={180} />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const patternIds = [...html.matchAll(/id="(dot-grid-pattern-[^"]+)"/g)].map((m) => m[1]);\r
    expect(patternIds.length).toBe(2);\r
    expect(patternIds[0]).not.toBe(patternIds[1]);\r
    expect(html).toContain('<circle');\r
    expect(html).toContain('<path');\r
  });\r
\r
  it('renders ParticleField presets seek-safely and enforces quality particle caps', () => {\r
    const presets = ['dust', 'sparks', 'confetti', 'electrons'] as const;\r
    for (const preset of presets) {\r
      const renderAt75 = () =>\r
        renderToStaticMarkup(\r
          <StaticFrameProvider frame={75} fps={30}>\r
            <VideoThemeProvider theme={DARK_THEME}>\r
              <ParticleField preset={preset} count={120} quality="fast" seed={\`p-\${preset}\`} />\r
            </VideoThemeProvider>\r
          </StaticFrameProvider>\r
        );\r
\r
      const pass1 = renderAt75();\r
      const pass2 = renderAt75();\r
      expect(pass1).toBe(pass2);\r
\r
      const countTag = preset === 'confetti' ? /<rect/g : /<circle/g;\r
      const renderedCount = (pass1.match(countTag) ?? []).length;\r
      expect(renderedCount).toBeLessThanOrEqual(16);\r
    }\r
  });\r
\r
  it('renders FilmGrainOverlay with unique SVG filter IDs and disables cleanly in fast mode', () => {\r
    const fastHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <FilmGrainOverlay quality="fast" />\r
      </VideoThemeProvider>\r
    );\r
    expect(fastHtml).toBe('');\r
\r
    const highHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={40} fps={30}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <FilmGrainOverlay animated holdFrames={4} quality="high" />\r
          <FilmGrainOverlay animated={false} quality="balanced" />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const filterIds = [...highHtml.matchAll(/id="(film-grain-[^"]+)"/g)].map((m) => m[1]);\r
    expect(filterIds.length).toBe(2);\r
    expect(filterIds[0]).not.toBe(filterIds[1]);\r
    expect(highHtml).toContain('feTurbulence');\r
  });\r
\r
  it('renders TiltCard3D in float and entrance modes with glass surface and specular sheen', () => {\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={20} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <TiltCard3D mode="entrance" glass showSheen>\r
            <span>Card Entrance</span>\r
          </TiltCard3D>\r
          <TiltCard3D mode="float" maxRotateX={6} maxRotateY={8}>\r
            <span>Card Float</span>\r
          </TiltCard3D>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).toContain('Card Entrance');\r
    expect(html).toContain('Card Float');\r
    expect(html).toContain('perspective:1200px');\r
    expect(html).toContain('rotateX(');\r
  });\r
\r
  it('evaluates MotionBlurTrail ghost layers at historical StaticFrameProvider frames', () => {\r
    const FrameProbe: React.FC = () => {\r
      const f = useSafeFrame();\r
      return <span data-probe-frame={f}>{f}</span>;\r
    };\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={20} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <MotionBlurTrail ghostCount={3} stepFrames={3}>\r
            <FrameProbe />\r
          </MotionBlurTrail>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const probedFrames = [...html.matchAll(/data-probe-frame="(\\d+)"/g)].map((m) => Number(m[1]));\r
    expect(probedFrames).toEqual([11, 14, 17, 20]);\r
\r
    const restStaticHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <MotionBlurTrail ghostCount={4} staticBehavior="rest">\r
          <FrameProbe />\r
        </MotionBlurTrail>\r
      </VideoThemeProvider>\r
    );\r
    const restProbes = [...restStaticHtml.matchAll(/data-probe-frame="(\\d+)"/g)];\r
    expect(restProbes).toHaveLength(1);\r
  });\r
\r
  it('exposes Wave 1 core colorUtils, useSvgId, seriesPalette tokens, and PulseWave BaseEffectProps', () => {\r
    expect(parseHexRgb('#38bdf8')).toEqual([56, 189, 248]);\r
    expect(parseHexRgb('#abc')).toEqual([170, 187, 204]);\r
    expect(parseHexRgb('invalid')).toBeNull();\r
    expect(toRgba('#38bdf8', 0.5)).toBe('rgba(56, 189, 248, 0.5)');\r
    expect(toRgba('rgb(10, 20, 30)', 0.25)).toBe('rgba(10, 20, 30, 0.25)');\r
    expect(lerpRgbColor('#000000', '#ffffff', 0.5)).toBe('rgb(128, 128, 128)');\r
    expect(isBrightColor('#f8fafc')).toBe(true);\r
    expect(isBrightColor('#0f172a')).toBe(false);\r
    expect(DARK_THEME.colors.seriesPalette.length).toBeGreaterThanOrEqual(5);\r
    expect(LIGHT_THEME.colors.seriesPalette.length).toBeGreaterThanOrEqual(5);\r
\r
    const SvgIdProbe: React.FC = () => {\r
      const id = useSvgId('test-grad');\r
      return <span data-svg-id={id}>{id}</span>;\r
    };\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={24} fps={30}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <SvgIdProbe />\r
          <PulseWave rings={5} quality="fast" seed="beacon-1" style={{marginTop: 4}}>\r
            <span>Fast Beacon</span>\r
          </PulseWave>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const idMatch = html.match(/data-svg-id="([^"]+)"/);\r
    expect(idMatch?.[1]).toMatch(/^test-grad-[a-zA-Z0-9_-]+$/);\r
    expect(idMatch?.[1]).not.toContain(':');\r
    // quality='fast' caps rings at 2\r
    expect((html.match(/<circle/g) ?? []).length).toBeLessThanOrEqual(3);\r
  });\r
\r
  it('supports canonical durationFrames and staggerFrames aliases with backward compatibility (Wave 2)', () => {\r
    const durationHtmlCanonical = renderToStaticMarkup(\r
      <StaticFrameProvider frame={10} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <EnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} durationFrames={80} />\r
          <LineChart\r
            durationFrames={80}\r
            series={[{id: 's1', label: 'S1', color: '#38bdf8', points: [{x: 0, y: 1}, {x: 2, y: 5}]}]}\r
          />\r
          <ComboChart\r
            durationFrames={80}\r
            categories={['A', 'B']}\r
            barSeries={[{id: 'b', label: 'B', values: [10, 20]}]}\r
            lineSeries={[{id: 'l', label: 'L', values: [1, 2]}]}\r
          />\r
          <HistogramChart\r
            durationFrames={80}\r
            showPolygon\r
            bins={[{from: 0, to: 5, count: 4}, {from: 5, to: 10, count: 8}]}\r
          />\r
          <ScatterRegressionChart\r
            durationFrames={80}\r
            staggerFrames={6}\r
            regression="linear"\r
            points={[{x: 1, y: 2}, {x: 2, y: 4}, {x: 3, y: 6}]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const staggerHtmlCanonical = renderToStaticMarkup(\r
      <StaticFrameProvider frame={25} fps={30}>\r
        <VideoThemeProvider theme={LIGHT_THEME}>\r
          <SignTable\r
            staggerFrames={12}\r
            xValues={['-\\\\infty', '1', '+\\\\infty']}\r
            rows={[\r
              {label: 'x - 1', marks: ['0'], signs: ['-', '+']},\r
              {label: 'x + 1', marks: ['0'], signs: ['+', '+']},\r
            ]}\r
          />\r
          <ComparisonMatrix\r
            staggerFrames={10}\r
            headers={['Old', 'New']}\r
            items={[{feature: 'Typed', values: [false, true]}]}\r
          />\r
          <DataTable\r
            staggerFrames={8}\r
            columns={[{key: 'k', label: 'K'}]}\r
            rows={[{k: 'row-1'}, {k: 'row-2'}]}\r
          />\r
          <TraceTruthTable\r
            staggerFrames={10}\r
            mode="trace"\r
            columns={[{key: 'i', label: 'i'}]}\r
            rows={[{stepLabel: '1', values: {i: 0}}, {stepLabel: '2', values: {i: 1}}]}\r
          />\r
          <ModularCircle modulus={7} staggerFrames={8} />\r
          <StepDerivation\r
            staggerFrames={10}\r
            steps={[\r
              {id: '1', left: 'a', relation: '=', right: 'b'},\r
              {id: '2', left: 'b', relation: '=', right: 'c'},\r
            ]}\r
          />\r
          <ProbabilityTree\r
            staggerFrames={10}\r
            branches={[{id: 'A', label: 'A', children: [{id: 'B', label: 'B'}]}]}\r
          />\r
          <TerminalConsole\r
            staggerFrames={10}\r
            lines={[{kind: 'command', text: 'npm test'}, {kind: 'stdout', text: 'passed'}]}\r
          />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(durationHtmlCanonical).toContain('<svg');\r
    expect(staggerHtmlCanonical).toContain('row-2');\r
    expect(staggerHtmlCanonical).toContain('npm test');\r
  });\r
\r
  it('propagates root style prop across domain libraries and marks helper SVGs responsive (Wave 2)', () => {\r
    const customStyle: React.CSSProperties = {\r
      borderRadius: 14,\r
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',\r
    };\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={45} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <BarChart data={[{label: 'A', value: 10}]} style={customStyle} />\r
          <PieDonutChart slices={[{label: 'A', value: 10, color: '#38bdf8'}]} style={customStyle} />\r
          <CoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} style={customStyle} />\r
          <VennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} style={customStyle} />\r
          <PhysicsStage style={customStyle} />\r
          <KeplerOrbit style={customStyle} />\r
          <BeakerVessel style={customStyle} />\r
          <BohrAtom symbol="C" shells={[2, 4]} style={customStyle} />\r
          <TermGrouping groups={[{id: 'g1', latex: 'a + b', annotation: 'Sum'}]} />\r
          <ReactionEquation reactants={[{latex: 'H_2'}]} products={[{latex: 'H_2O'}]} arrowType="reversible" />\r
          <ComparisonMatrix headers={['A', 'B']} items={[{feature: 'Ok', values: [true, false]}]} />\r
          <CodeWindow filename="sample.ts" languageLabel="TS">\r
            <CodeReveal lines={['const x = 1;', 'const y = 2;']} />\r
            <CodeAnnotation targetLine={1} text="var x" />\r
          </CodeWindow>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const borderRadiusMatches = html.match(/border-radius:14px/g) ?? [];\r
    expect(borderRadiusMatches.length).toBeGreaterThanOrEqual(8);\r
    expect(html).toContain('aria-hidden="true"');\r
    expect(html).toContain('max-width:100%');\r
  });\r
\r
  it('ensures zero raw useId calls remain in src/libs and all SVG defs IDs are colon-free (Wave 2)', () => {\r
    const walkTsx = (dir: string): string[] => {\r
      const entries = fs.readdirSync(dir, {withFileTypes: true});\r
      const files: string[] = [];\r
      for (const entry of entries) {\r
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {\r
          continue;\r
        }\r
        const full = path.join(dir, entry.name);\r
        if (entry.isDirectory()) {\r
          files.push(...walkTsx(full));\r
        } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {\r
          files.push(full);\r
        }\r
      }\r
      return files;\r
    };\r
\r
    const libFiles = walkTsx(LIBS_ROOT);\r
    for (const filePath of libFiles) {\r
      if (filePath.endsWith(\`\${path.sep}useSvgId.ts\`)) continue;\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      expect(content).not.toMatch(/\\buseId\\s*\\(/);\r
    }\r
\r
    const svgDefsHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={30} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <CoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} />\r
          <VennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} highlightRegion="A_AND_B" />\r
          <NumberLine domain={[0, 4]} ticks={[{value: 1, latex: '1'}]} intervals={[{from: 1, to: 3, leftBracket: '(', mode: 'keep'}]} />\r
          <PhysicsStage />\r
          <KeplerOrbit />\r
          <PulleySystem variant="atwood" />\r
          <BeakerVessel />\r
          <TitrationBench />\r
          <SpectrumAnalyzer mode="ir" peaks={[{position: 1710, intensity: 80}]} />\r
          <CrystalLattice3D latticeType="fcc" />\r
          <KpiStatCard label="Revenue" value={120} sparkline={[10, 20, 30]} />\r
          <SpotlightMask targets={[{atFrame: 0, x: 500, y: 300, width: 200, height: 100}]} />\r
          <DotGridBackdrop variant="pattern" />\r
          <FilmGrainOverlay quality="balanced" />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    const defsIds = [...svgDefsHtml.matchAll(/<(?:clipPath|mask|filter|pattern|linearGradient|radialGradient|marker)[^>]*\\bid="([^"]+)"/g)].map((m) => m[1]);\r
    expect(defsIds.length).toBeGreaterThanOrEqual(10);\r
    for (const id of defsIds) {\r
      expect(id).not.toContain(':');\r
      expect(id).toMatch(/^[a-zA-Z0-9_-]+$/);\r
    }\r
    expect(svgDefsHtml).not.toMatch(/url\\(#[^)]*:[^)]*\\)/);\r
  });\r
});\r
\r
describe('Wave 3 Consistency Lock & Automated Source Hygiene Contracts', () => {\r
  const walkLibFiles = (dir: string, exts: string[]): string[] => {\r
    const entries = fs.readdirSync(dir, {withFileTypes: true});\r
    const out: string[] = [];\r
    for (const entry of entries) {\r
      if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {\r
        continue;\r
      }\r
      const full = path.join(dir, entry.name);\r
      if (entry.isDirectory()) {\r
        out.push(...walkLibFiles(full, exts));\r
      } else if (exts.some((ext) => entry.name.endsWith(ext)) && !entry.name.endsWith('.d.ts')) {\r
        out.push(full);\r
      }\r
    }\r
    return out;\r
  };\r
\r
  it('requires every component file in src/libs/* (except *Context.tsx) to export <FileName>Props and React.FC<<FileName>Props>', () => {\r
    const componentFiles = walkLibFiles(LIBS_ROOT, ['.tsx']).filter(\r
      (f) => !f.endsWith('Context.tsx')\r
    );\r
    expect(componentFiles.length).toBeGreaterThanOrEqual(120);\r
\r
    for (const filePath of componentFiles) {\r
      const name = path.basename(filePath, '.tsx');\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      expect(content, \`\${filePath} must export \${name}Props\`).toMatch(\r
        new RegExp(\`export\\\\s+(interface|type)\\\\s+\${name}Props\\\\b\`)\r
      );\r
      expect(content, \`\${filePath} must export const \${name}: React.FC\`).toMatch(\r
        new RegExp(\`export\\\\s+const\\\\s+\${name}\\\\s*:\\\\s*React\\\\.FC\\\\b\`)\r
      );\r
    }\r
  });\r
\r
  it('forbids wildcard barrel re-exports (export *) across all src/libs/**/index.ts files', () => {\r
    const indexFiles = walkLibFiles(LIBS_ROOT, ['index.ts']).filter(\r
      (f) => path.basename(f) === 'index.ts'\r
    );\r
    expect(indexFiles.length).toBeGreaterThanOrEqual(7);\r
\r
    for (const filePath of indexFiles) {\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      expect(content, \`\${filePath} must not use export *\`).not.toMatch(/\\bexport\\s+\\*/);\r
    }\r
  });\r
\r
  it('requires all SVG <defs> elements across src/libs/* to use sanitized useSvgId() IDs with zero static IDs', () => {\r
    const tsxFiles = walkLibFiles(LIBS_ROOT, ['.tsx']);\r
    const svgDefTagPattern =\r
      /<(mask|clipPath|filter|pattern|linearGradient|radialGradient|marker)\\b([^>]*)>/g;\r
\r
    for (const filePath of tsxFiles) {\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      const defMatches = [...content.matchAll(svgDefTagPattern)];\r
      if (defMatches.length === 0) continue;\r
\r
      for (const match of defMatches) {\r
        const attrs = match[2];\r
        expect(attrs, \`\${filePath} has static SVG def id in \${match[0]}\`).not.toMatch(\r
          /\\bid\\s*=\\s*["']/\r
        );\r
        expect(attrs, \`\${filePath} SVG def tag missing dynamic id in \${match[0]}\`).toMatch(\r
          /\\bid\\s*=\\s*\\{/\r
        );\r
      }\r
\r
      expect(content, \`\${filePath} must use useSvgId() for SVG <defs>\`).toMatch(/\\buseSvgId\\s*\\(/);\r
      expect(content, \`\${filePath} must not call raw useId()\`).not.toMatch(/\\buseId\\s*\\(/);\r
    }\r
  });\r
\r
  it('forbids hardcoded core UI surface/text hex colors outside tokens.ts and ThemeContext.tsx', () => {\r
    const sourceFiles = walkLibFiles(LIBS_ROOT, ['.ts', '.tsx']).filter(\r
      (f) =>\r
        !f.endsWith(\`\${path.sep}tokens.ts\`) &&\r
        !f.endsWith(\`\${path.sep}ThemeContext.tsx\`)\r
    );\r
    expect(sourceFiles.length).toBeGreaterThanOrEqual(130);\r
\r
    for (const filePath of sourceFiles) {\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      expect(\r
        content,\r
        \`\${filePath} contains hardcoded base UI hex color (#0f172a/#1e293b/#f8fafc/#ffffff)\`\r
      ).not.toMatch(/#(0f172a|1e293b|f8fafc|ffffff)\\b/i);\r
    }\r
  });\r
\r
  it('supports canonical Sec aliases, Code style props, PhaseDiagramPT LaTeX note, and domain MotionTimingProps inheritance', () => {\r
    const domainFiles = walkLibFiles(LIBS_ROOT, ['.tsx']).filter(\r
      (f) =>\r
        !f.includes(\`\${path.sep}libs\${path.sep}core\${path.sep}\`) &&\r
        !f.endsWith('Context.tsx')\r
    );\r
    let inheritedCount = 0;\r
    for (const filePath of domainFiles) {\r
      const content = fs.readFileSync(filePath, 'utf8');\r
      if (/extends\\s+MotionTimingProps\\b/.test(content)) {\r
        inheritedCount += 1;\r
      } else {\r
        const hasDelay = /\\bdelayFrames\\??\\s*:/.test(content);\r
        const hasDur = /\\bdurationFrames\\??\\s*:/.test(content);\r
        expect(\r
          hasDelay && hasDur,\r
          \`\${filePath} defines both delayFrames and durationFrames without extending MotionTimingProps\`\r
        ).toBe(false);\r
      }\r
    }\r
    expect(inheritedCount).toBeGreaterThanOrEqual(27);\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={45} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <PhysicsStage>\r
            <TrajectoryMotion positionAt={(t) => [t * 2, t * (4 - t)]} maxTimeSec={2.5} />\r
          </PhysicsStage>\r
          <ThermoCycleDiagram\r
            cyclePeriodSec={3}\r
            states={[\r
              {id: '1', label: '1', x: 1, y: 4},\r
              {id: '2', label: '2', x: 3, y: 4},\r
              {id: '3', label: '3', x: 3, y: 1},\r
            ]}\r
            processes={[\r
              {from: '1', to: '2', kind: 'isobaric'},\r
              {from: '2', to: '3', kind: 'isochoric'},\r
              {from: '3', to: '1', kind: 'linear'},\r
            ]}\r
          />\r
          <PhaseDiagramPT\r
            substance="CO2"\r
            cyclePeriodSec={3}\r
            stateTrajectory={[\r
              {t: 200, p: 1, label: 'A'},\r
              {t: 280, p: 20, label: 'B'},\r
            ]}\r
          />\r
          <CodeReveal lines={['const a = 1;']} style={{letterSpacing: '0.02em'}} />\r
          <LineHighlighter lines={['const b = 2;']} focusRange={[1, 1]} style={{letterSpacing: '0.03em'}} />\r
          <CodeDiff rows={[{type: 'added', text: 'const c = 3;'}]} style={{letterSpacing: '0.04em'}} />\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(html).not.toContain('CO₂');\r
    expect(html).toContain('letter-spacing:0.02em');\r
    expect(html).toContain('letter-spacing:0.03em');\r
    expect(html).toContain('letter-spacing:0.04em');\r
  });\r
});\r
\r
describe('Phase F1: Dual-Unit Timing, Remotion Bridge Isolation, RenderCapabilities & WCAG Color', () => {\r
  it('isolates all remotion.Internals usage strictly inside src/libs/core/timeline/remotionBridge.ts', () => {\r
    const walkSrc = (dir: string): string[] => {\r
      const entries = fs.readdirSync(dir, {withFileTypes: true});\r
      const files: string[] = [];\r
      for (const entry of entries) {\r
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {\r
          continue;\r
        }\r
        const full = path.join(dir, entry.name);\r
        if (entry.isDirectory()) {\r
          files.push(...walkSrc(full));\r
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {\r
          files.push(full);\r
        }\r
      }\r
      return files;\r
    };\r
\r
    const libFiles = walkSrc(LIBS_ROOT);\r
    const internalsConsumers = libFiles.filter((filePath) =>\r
      /\\bInternals\\b/.test(fs.readFileSync(filePath, 'utf8'))\r
    );\r
    expect(internalsConsumers.length).toBe(1);\r
    expect(internalsConsumers[0].replace(/\\\\/g, '/')).toMatch(\r
      /src\\/libs\\/core\\/timeline\\/remotionBridge\\.ts$/\r
    );\r
  });\r
\r
  it('resolves FPS-independent *Sec timing consistently between 30fps and 60fps', () => {\r
    expect(resolveTimingFrames({seconds: 1, fps: 30})).toBe(30);\r
    expect(resolveTimingFrames({seconds: 1, fps: 60})).toBe(60);\r
    expect(resolveTimingFrames({frames: 12, seconds: 1, fps: 60})).toBe(12);\r
    expect(resolveTimingFrames({fps: 60, fallbackFrames: 24})).toBe(24);\r
\r
    let result30: ReturnType<typeof useMotionProgress> | null = null;\r
    let result60: ReturnType<typeof useMotionProgress> | null = null;\r
    let time60: ReturnType<typeof useSafeTime> | null = null;\r
\r
    // Delay 0.5s (15@30fps, 30@60fps) + elapsed 0.5s into 1.0s duration => t = 1.0s\r
    const ProbeAligned: React.FC<{target: '30' | '60'}> = ({target}) => {\r
      const m = useMotionProgress({\r
        delaySec: 0.5,\r
        durationSec: 1.0,\r
        easing: 'easeOutCubic',\r
      });\r
      const t = useSafeTime();\r
      if (target === '30') {\r
        result30 = m;\r
      } else {\r
        result60 = m;\r
        time60 = t;\r
      }\r
      return <span>{m.progress.toFixed(4)}</span>;\r
    };\r
\r
    renderToStaticMarkup(\r
      <StaticFrameProvider frame={30} fps={30} durationInFrames={90}>\r
        <ProbeAligned target="30" />\r
      </StaticFrameProvider>\r
    );\r
    renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} fps={60} durationInFrames={180}>\r
        <ProbeAligned target="60" />\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(result30).not.toBeNull();\r
    expect(result60).not.toBeNull();\r
    expect(result30!.delayFrames).toBe(15);\r
    expect(result30!.durationFrames).toBe(30);\r
    expect(result60!.delayFrames).toBe(30);\r
    expect(result60!.durationFrames).toBe(60);\r
    expect(result30!.rawProgress).toBeCloseTo(0.5, 5);\r
    expect(result60!.rawProgress).toBeCloseTo(0.5, 5);\r
    expect(result30!.progress).toBeCloseTo(result60!.progress, 5);\r
    expect(time60!.seconds).toBeCloseTo(1.0, 5);\r
    expect(time60!.durationSec).toBeCloseTo(3.0, 5);\r
  });\r
\r
  it('propagates RenderCapabilitiesProvider quality, staticBehavior, environment, and reducedMotion down to primitives and effects', () => {\r
    let innerCaps: ReturnType<typeof useRenderCapabilities> | null = null;\r
    let settledMotion: ReturnType<typeof useMotionProgress> | null = null;\r
\r
    const CapProbe: React.FC = () => {\r
      innerCaps = useRenderCapabilities();\r
      settledMotion = useMotionProgress({delayFrames: 0, durationSec: 2});\r
      return <div>{innerCaps.environment}</div>;\r
    };\r
\r
    const html = renderToStaticMarkup(\r
      <StaticFrameProvider frame={6} fps={30}>\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <RenderCapabilitiesProvider reducedMotion environment="player" quality="high">\r
            <RenderCapabilitiesProvider quality="fast">\r
              <CapProbe />\r
              <Fade inFrames={30}>\r
                <span>fade-content</span>\r
              </Fade>\r
              <SpringSlide fromX={48} fromY={32}>\r
                <span>slide-content</span>\r
              </SpringSlide>\r
              <ClipWipe durationFrames={30}>\r
                <span>wipe-content</span>\r
              </ClipWipe>\r
              <MotionBlurTrail ghostCount={6}>\r
                <span>trail-content</span>\r
              </MotionBlurTrail>\r
              <TiltCard3D mode="float" maxRotateX={12} maxRotateY={15}>\r
                <span>tilt-content</span>\r
              </TiltCard3D>\r
              <FilmGrainOverlay animated />\r
              <DotGridBackdrop variant="radar" />\r
            </RenderCapabilitiesProvider>\r
          </RenderCapabilitiesProvider>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(innerCaps!.quality).toBe('fast');\r
    expect(innerCaps!.reducedMotion).toBe(true);\r
    expect(innerCaps!.environment).toBe('player');\r
    expect(settledMotion!.progress).toBe(1);\r
    expect(settledMotion!.isSettled).toBe(true);\r
\r
    // Fade snaps to opacity:1 cleanly under reducedMotion\r
    expect(html).toContain('opacity:1');\r
    // SpringSlide removes spatial translation under reducedMotion\r
    expect(html).toContain('translate3d(0.00px, 0.00px, 0)');\r
    // ClipWipe reveals fully immediately when active under reducedMotion\r
    expect(html).toContain('clip-path:inset(0% 0.00% 0% 0%)');\r
    // MotionBlurTrail suppresses ghost duplicates (trail-content rendered only once)\r
    expect(html.match(/trail-content/g)?.length).toBe(1);\r
    // TiltCard3D removes kinetic tilt wobble under reducedMotion\r
    expect(html).toContain('rotateX(0.00deg) rotateY(0.00deg)');\r
    // FilmGrainOverlay returns null when inherited quality === 'fast'\r
    expect(html).not.toContain('feTurbulence');\r
    // DotGridBackdrop falls back to <pattern> when quality === 'fast' or reducedMotion\r
    expect(html).toContain('<pattern');\r
  });\r
\r
  it('computes WCAG 2.1 luminance, contrast ratios, and readable text color accurately', () => {\r
    expect(parseRgbColor('#38bdf8')).toEqual([56, 189, 248]);\r
    expect(parseRgbColor('rgba(15, 23, 42, 0.9)')).toEqual([15, 23, 42]);\r
    expect(getRelativeLuminance('#000000')).toBeCloseTo(0, 6);\r
    expect(getRelativeLuminance('#ffffff')).toBeCloseTo(1, 6);\r
    expect(getContrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 3);\r
    expect(getContrastRatio('#38bdf8', '#0f172a')).toBeCloseTo(\r
      getContrastRatio('#0f172a', '#38bdf8'),\r
      5\r
    );\r
    expect(pickReadableTextColor(DARK_THEME.colors.background)).toBe(\r
      DARK_THEME.colors.textPrimary\r
    );\r
    expect(pickReadableTextColor(LIGHT_THEME.colors.background)).toBe(\r
      LIGHT_THEME.colors.textPrimary\r
    );\r
    expect(pickReadableTextColor('#fbbf24')).toBe(LIGHT_THEME.colors.textPrimary);\r
  });\r
});\r
\r
describe('Phase F2: Multi-Aspect StageContext, Safe Zones, Layout Tokens, Presets & SeedContext', () => {\r
  it('computes StageContext orientation, scaleFrom1080p, safeInsets, and adapts SplitFrame on 9:16 portrait canvases', () => {\r
    let landscapeStage: ReturnType<typeof useStageContext> | null = null;\r
    let portraitStage: ReturnType<typeof useStageContext> | null = null;\r
\r
    const StageProbe: React.FC<{mode: 'landscape' | 'portrait'}> = ({mode}) => {\r
      const ctx = useStageContext();\r
      if (mode === 'landscape') {\r
        landscapeStage = ctx;\r
      } else {\r
        portraitStage = ctx;\r
      }\r
      return <span>{ctx.orientation}</span>;\r
    };\r
\r
    const landscapeHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} width={1920} height={1080} fps={30}>\r
        <StageLayout safeArea="broadcast-title" showSafeGuides>\r
          <StageProbe mode="landscape" />\r
          <SafeAreaBox>\r
            <SplitFrame left={<span>L</span>} right={<span>R</span>} />\r
          </SafeAreaBox>\r
        </StageLayout>\r
      </StaticFrameProvider>\r
    );\r
\r
    const portraitHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} width={1080} height={1920} fps={30}>\r
        <StageLayout safeArea="social-vertical" showSafeGuides>\r
          <StageProbe mode="portrait" />\r
          <SafeAreaBox>\r
            <SplitFrame left={<span>L</span>} right={<span>R</span>} />\r
          </SafeAreaBox>\r
        </StageLayout>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(landscapeStage!.orientation).toBe('landscape');\r
    expect(landscapeStage!.scaleFrom1080p).toBeCloseTo(1, 5);\r
    expect(landscapeStage!.safeInsets).toEqual(\r
      computeStageSafeInsets(1920, 1080, 'broadcast-title')\r
    );\r
    expect(landscapeStage!.zLayers).toEqual(STAGE_Z_LAYERS);\r
\r
    expect(portraitStage!.orientation).toBe('portrait');\r
    expect(portraitStage!.isPortrait).toBe(true);\r
    expect(portraitStage!.scaleFrom1080p).toBeCloseTo(1080 / 1920, 5);\r
    expect(portraitStage!.safeInsets.bottom).toBeGreaterThan(portraitStage!.safeInsets.top);\r
\r
    expect(landscapeHtml).toContain('flex-direction:row');\r
    expect(landscapeHtml).toContain('data-stage-safe-guides="broadcast-title"');\r
    expect(landscapeHtml).toContain('data-safe-area-box="broadcast-title"');\r
    expect(landscapeHtml).toContain('data-safe-area-content=""');\r
    expect(portraitHtml).toContain('flex-direction:column');\r
    expect(portraitHtml).toContain('data-stage-safe-guides="social-vertical"');\r
\r
    let squareStage: ReturnType<typeof useStageContext> | null = null;\r
    const SquareProbe: React.FC = () => {\r
      squareStage = useStageContext();\r
      return null;\r
    };\r
    const squareHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} width={1080} height={1080} fps={30}>\r
        <StageLayout safeArea="broadcast-action">\r
          <SquareProbe />\r
          <SplitFrame direction="column" respectSafeArea left={<span>A</span>} right={<span>B</span>} />\r
        </StageLayout>\r
      </StaticFrameProvider>\r
    );\r
    expect(squareStage!.orientation).toBe('square');\r
    expect(squareStage!.isSquare).toBe(true);\r
    expect(squareStage!.safeInsets).toEqual(\r
      computeStageSafeInsets(1080, 1080, 'broadcast-action')\r
    );\r
    expect(squareHtml).toContain('flex-direction:column');\r
  });\r
\r
  it('provides VideoTheme.layout tokens, deep partial merging, and WCAG AA contrast across all 4 theme presets', () => {\r
    const presets = [\r
      DARK_THEME,\r
      LIGHT_THEME,\r
      ACADEMIC_PAPER_THEME,\r
      HIGH_CONTRAST_THEME,\r
    ];\r
\r
    for (const preset of presets) {\r
      expect(preset.layout.radiusSm).toBeGreaterThan(0);\r
      expect(preset.layout.strokeBold).toBeGreaterThan(preset.layout.strokeThin);\r
      expect(preset.typography.subtitleSize).toBeGreaterThan(preset.typography.bodySize);\r
      expect(preset.typography.captionSize).toBeLessThan(preset.typography.bodySize);\r
\r
      // Verify WCAG AA (>= 4.5:1) for text tokens on both background and surface\r
      for (const fg of [\r
        preset.colors.textPrimary,\r
        preset.colors.textSecondary,\r
        preset.colors.textMuted,\r
      ]) {\r
        expect(getContrastRatio(fg, preset.colors.background)).toBeGreaterThanOrEqual(4.5);\r
        expect(getContrastRatio(fg, preset.colors.surface)).toBeGreaterThanOrEqual(4.5);\r
      }\r
    }\r
\r
    // Verify ACADEMIC_PAPER_THEME & HIGH_CONTRAST_THEME accent badges meet WCAG AA too\r
    expect(\r
      getContrastRatio(ACADEMIC_PAPER_THEME.colors.textOnAccent, ACADEMIC_PAPER_THEME.colors.accent)\r
    ).toBeGreaterThanOrEqual(4.5);\r
    expect(\r
      getContrastRatio(HIGH_CONTRAST_THEME.colors.textOnAccent, HIGH_CONTRAST_THEME.colors.accent)\r
    ).toBeGreaterThanOrEqual(4.5);\r
\r
    const calloutHtml = renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} fps={30}>\r
        <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
          <VideoThemeProvider theme={{layout: {radiusMd: 4, strokeBold: 5}}}>\r
            <CalloutBox label="Proof">\r
              <span>Merged layout override</span>\r
            </CalloutBox>\r
            <SpotlightMask targets={[{atFrame: 0, x: 400, y: 300, width: 220, height: 120}]} />\r
            <HighlighterSweep variant="underline">\r
              <span>Layout token stroke</span>\r
            </HighlighterSweep>\r
          </VideoThemeProvider>\r
        </VideoThemeProvider>\r
      </StaticFrameProvider>\r
    );\r
    expect(calloutHtml).toContain('border-radius:4px');\r
    expect(calloutHtml).toContain('border-left:5px solid');\r
    // SpotlightMask inherits ACADEMIC_PAPER_THEME.layout.radiusLg (10) & strokeBase (2.2)\r
    expect(calloutHtml).toContain('rx="10"');\r
    expect(calloutHtml).toContain('stroke-width="2.2"');\r
    // HighlighterSweep honors merged layout.strokeBold (5)\r
    expect(calloutHtml).toContain('stroke-width="5"');\r
  });\r
\r
  it('produces distinct yet reproducible seeds for sibling SeedProvider / ParticleField / HighlighterSweep instances', () => {\r
    let siblingSeeds: string[] = [];\r
    const SeedProbe: React.FC = () => {\r
      const s = useDeterministicSeed(undefined, 'test');\r
      siblingSeeds.push(s);\r
      return <span>{s}</span>;\r
    };\r
\r
    const renderTree = () => {\r
      siblingSeeds = [];\r
      return renderToStaticMarkup(\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <SeedProvider seed="scene-1">\r
            <SeedProbe />\r
            <SeedProbe />\r
            <ParticleField count={6} />\r
            <ParticleField count={6} />\r
            <HighlighterSweep variant="underline">\r
              <span>First formula</span>\r
            </HighlighterSweep>\r
            <HighlighterSweep variant="underline">\r
              <span>Second formula</span>\r
            </HighlighterSweep>\r
          </SeedProvider>\r
        </StaticFrameProvider>\r
      );\r
    };\r
\r
    const firstHtml = renderTree();\r
    const firstSeeds = [...siblingSeeds];\r
    const secondHtml = renderTree();\r
    const secondSeeds = [...siblingSeeds];\r
\r
    const highlightPaths = Array.from(firstHtml.matchAll(/<path d="([^"]+)"/g)).map((m) => m[1]);\r
    expect(highlightPaths.length).toBe(2);\r
    expect(highlightPaths[0]).not.toBe(highlightPaths[1]);\r
\r
    expect(firstSeeds.length).toBe(2);\r
    expect(firstSeeds[0]).not.toBe(firstSeeds[1]);\r
    expect(firstSeeds[0]).toContain('scene-1:');\r
    expect(firstSeeds).toEqual(secondSeeds);\r
    expect(firstHtml).toBe(secondHtml);\r
  });\r
});\r
\r
describe('Phase F3: Scientific Math Backend, Colorized LaTeX, Headless Font Guard & Sub-Timeline', () => {\r
  it('colorizes LaTeX safely with theme seriesPalette/semantic keys without clobbering commands or unsafe colors', () => {\r
    const out = colorizeLatex(\r
      '\\\\text{max} + \\\\exp(x) + x^2 + \\\\textcolor{#111}{y} + x',\r
      {\r
        'x^2': 0,\r
        x: 'accent',\r
        y: 'danger',\r
        '\\\\text{max}': 'red; background:url(javascript:alert(1))',\r
      },\r
      DARK_THEME\r
    );\r
\r
    expect(out).toContain(\`\\\\textcolor{\${DARK_THEME.colors.seriesPalette[0]}}{x^2}\`);\r
    expect(out).toContain(\`\\\\textcolor{\${DARK_THEME.colors.accent}}{x}\`);\r
    // Existing \\textcolor must stay intact and not be re-wrapped\r
    expect(out).toContain('\\\\textcolor{#111}{y}');\r
    // Command names like \\text{max} and \\exp must remain intact\r
    expect(out).toContain('\\\\text{max}');\r
    expect(out).toContain('\\\\exp(');\r
    expect(out).not.toContain('javascript:');\r
\r
    const seriesIndexed = colorizeLatex('a + b', {a: 'series:1', b: 'success'}, LIGHT_THEME);\r
    expect(seriesIndexed).toBe(\r
      \`\\\\textcolor{\${LIGHT_THEME.colors.seriesPalette[1]}}{a} + \\\\textcolor{\${LIGHT_THEME.colors.success}}{b}\`\r
    );\r
\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <Latex\r
          latex="\\int_0^2 x^2 \\, dx"\r
          colorMap={{'x^2': 0, dx: 'success'}}\r
          spokenLabel="Integral of x squared from 0 to 2"\r
        />\r
      </VideoThemeProvider>\r
    );\r
    expect(html).toContain('role="math"');\r
    expect(html).toContain('aria-label="Integral of x squared from 0 to 2"');\r
    expect(html).toContain('data-math-backend="katex-dom"');\r
    expect(html).toContain(\`color:\${DARK_THEME.colors.seriesPalette[0]}\`);\r
    expect(html).toContain(\`color:\${DARK_THEME.colors.success}\`);\r
  });\r
\r
  it('supports pluggable pure-SVG MathRenderBackend via MathBackendProvider without <foreignObject>', () => {\r
    const pureSvgBackend: MathRenderBackend = {\r
      id: 'mock-mathjax-svg',\r
      supportsPureSvg: true,\r
      render: ({latex, color}) => ({\r
        kind: 'svg',\r
        viewBox: '0 0 200 48',\r
        widthPx: 200,\r
        heightPx: 48,\r
        svgMarkup: \`<path data-latex="\${latex}" fill="\${color}" d="M0 0 L10 10" />\`,\r
      }),\r
    };\r
\r
    const defaultSvgHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <svg viewBox="0 0 400 120">\r
          <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />\r
        </svg>\r
      </VideoThemeProvider>\r
    );\r
    expect(defaultSvgHtml).toContain('<foreignObject');\r
    expect(defaultSvgHtml).toContain(\`data-math-backend="\${KATEX_DOM_BACKEND.id}"\`);\r
    expect(defaultSvgHtml).toContain('aria-label="E equals m c squared"');\r
\r
    const pureSvgHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <MathBackendProvider backend={pureSvgBackend}>\r
          <svg viewBox="0 0 400 120">\r
            <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />\r
          </svg>\r
        </MathBackendProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(pureSvgHtml).not.toContain('<foreignObject');\r
    expect(pureSvgHtml).toContain('role="img"');\r
    expect(pureSvgHtml).toContain('aria-label="E equals m c squared"');\r
    expect(pureSvgHtml).toContain('data-math-backend="mock-mathjax-svg"');\r
    expect(pureSvgHtml).toContain('viewBox="0 0 200 48"');\r
    expect(pureSvgHtml).toContain('data-latex="E = mc^2"');\r
  });\r
\r
  it('provides headless font readiness helpers safely across SSR, ready, missing, and timeout scenarios', async () => {\r
    expect(extractPrimaryFontFamily("'Plus Jakarta Sans', 'DM Sans', sans-serif")).toBe(\r
      'Plus Jakarta Sans'\r
    );\r
    expect(extractPrimaryFontFamily('system-ui, sans-serif')).toBeNull();\r
\r
    const fullSpecs = getThemeFontSpecs(DARK_THEME, true);\r
    const noKatexSpecs = getThemeFontSpecs(DARK_THEME, false);\r
    expect(fullSpecs.length).toBe(noKatexSpecs.length + DEFAULT_KATEX_FONT_SPECS.length);\r
    expect(fullSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(true);\r
    expect(noKatexSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(false);\r
\r
    // SSR/Node safe immediate resolution\r
    const ssrRes = await waitForCoreFonts({fontSet: null});\r
    expect(ssrRes).toEqual({\r
      ready: true,\r
      environment: 'ssr',\r
      loaded: [],\r
      missing: [],\r
      timedOut: false,\r
    });\r
\r
    // Mock browser FontFaceSet where every font loads\r
    const readyFontSet: FontFaceSetLike = {\r
      ready: Promise.resolve(),\r
      load: async () => [],\r
      check: () => true,\r
    };\r
    const readyRes = await waitForCoreFonts({theme: DARK_THEME, fontSet: readyFontSet});\r
    expect(readyRes.ready).toBe(true);\r
    expect(readyRes.environment).toBe('browser');\r
    expect(readyRes.missing).toEqual([]);\r
    expect(readyRes.loaded).toContain('KaTeX_Main');\r
\r
    // Mock FontFaceSet with missing KaTeX face\r
    const partialFontSet: FontFaceSetLike = {\r
      ready: Promise.resolve(),\r
      load: async () => [],\r
      check: (descriptor) => !descriptor.includes('KaTeX_Math'),\r
    };\r
    const partialRes = await waitForCoreFonts({theme: DARK_THEME, fontSet: partialFontSet});\r
    expect(partialRes.ready).toBe(false);\r
    expect(partialRes.missing).toContain('KaTeX_Math');\r
\r
    // Mock hanging FontFaceSet guarded by timeoutMs\r
    const hangingFontSet: FontFaceSetLike = {\r
      ready: new Promise(() => {}),\r
      load: () => new Promise(() => {}),\r
      check: () => false,\r
    };\r
    const timedOutRes = await waitForCoreFonts({\r
      theme: DARK_THEME,\r
      fontSet: hangingFontSet,\r
      timeoutMs: 25,\r
    });\r
    expect(timedOutRes.timedOut).toBe(true);\r
    expect(timedOutRes.ready).toBe(false);\r
  });\r
\r
  it('transforms sub-timelines via offsetFrames, playbackRate, and loopFrames without double-transforming pinned frames', () => {\r
    expect(computeSubTimelineFrame(40, {offsetFrames: 10})).toBe(30);\r
    expect(computeSubTimelineFrame(40, {offsetFrames: 10, playbackRate: 0.5})).toBe(15);\r
    expect(computeSubTimelineFrame(60, {offsetFrames: 10, loopFrames: 30})).toBe(20);\r
    expect(computeSubTimelineFrame(5, {offsetFrames: 10, loopFrames: 30})).toBe(25);\r
\r
    const readings: Record<string, {frame: number; isStatic: boolean}> = {};\r
    const FrameProbe: React.FC<{id: string}> = ({id}) => {\r
      const frame = useSafeFrame();\r
      const {isStatic} = useSafeVideoConfig();\r
      readings[id] = {frame, isStatic};\r
      return <span>{\`\${id}:\${frame}\`}</span>;\r
    };\r
\r
    renderToStaticMarkup(\r
      <StaticFrameProvider frame={60} fps={30}>\r
        <FrameProbe id="root" />\r
        <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>\r
          <FrameProbe id="slow" />\r
          <StaticFrameProvider loopFrames={20}>\r
            <FrameProbe id="nested-loop" />\r
          </StaticFrameProvider>\r
          {/* Explicit pinned frame (e.g. MotionBlurTrail ghost) must NOT be double-transformed */}\r
          <StaticFrameProvider frame={12}>\r
            <FrameProbe id="pinned-inner" />\r
          </StaticFrameProvider>\r
        </StaticFrameProvider>\r
      </StaticFrameProvider>\r
    );\r
\r
    expect(readings['root']).toEqual({frame: 60, isStatic: true});\r
    expect(readings['slow']).toEqual({frame: 25, isStatic: true}); // (60 - 10) * 0.5\r
    expect(readings['nested-loop']).toEqual({frame: 5, isStatic: true}); // 25 % 20\r
    expect(readings['pinned-inner']).toEqual({frame: 12, isStatic: true});\r
\r
    // Inside a real Remotion <Thumbnail>, sub-timeline preserves isStatic: false while transforming frame\r
    const RemotionSubScene: React.FC = () => (\r
      <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>\r
        <FrameProbe id="remotion-sub" />\r
      </StaticFrameProvider>\r
    );\r
    renderToStaticMarkup(\r
      <Thumbnail\r
        component={RemotionSubScene}\r
        compositionWidth={640}\r
        compositionHeight={360}\r
        durationInFrames={120}\r
        fps={30}\r
        frameToDisplay={50}\r
      />\r
    );\r
    expect(readings['remotion-sub']).toEqual({frame: 20, isStatic: false}); // (50 - 10) * 0.5\r
  });\r
});\r
\r
describe('Phase M1: Motion Grammar, Perceptual Springs, Analytical Math & Core Motion v2', () => {\r
  it('solves perceptual springs, exact critically damped zero-overshoot, and FPS-consistent analytical velocities', () => {\r
    const crit = resolvePerceptualSpring({durationSec: 0.5, bounce: 0});\r
    expect(crit.zeta).toBeCloseTo(1.0, 6);\r
\r
    // Critically damped spring never overshoots 1.0 across dense time grid\r
    for (let t = 0; t <= 1.2; t += 0.02) {\r
      const sample = evaluateAnalyticalSpring(t, crit);\r
      expect(sample.value).toBeGreaterThanOrEqual(0);\r
      expect(sample.value).toBeLessThanOrEqual(1.0001);\r
      expect(sample.velocity).toBeGreaterThanOrEqual(0);\r
    }\r
\r
    const bouncy = resolvePerceptualSpring({durationSec: 0.5, bounce: 0.35});\r
    expect(bouncy.zeta).toBeLessThan(1);\r
    const peakSample = evaluateAnalyticalSpring(0.28, bouncy);\r
    expect(peakSample.value).toBeGreaterThan(0.8);\r
\r
    const heavy = resolvePerceptualSpring({durationSec: 0.6, bounce: -0.25});\r
    expect(heavy.zeta).toBeGreaterThan(1);\r
    expect(evaluateAnalyticalSpring(0.3, heavy).velocity).toBeGreaterThan(0);\r
\r
    // Identical physical time (t=0.25s) on 30fps and 60fps produces identical progress and velocity\r
    let m30: ReturnType<typeof useMotionProgress> | null = null;\r
    let m60: ReturnType<typeof useMotionProgress> | null = null;\r
    const SpringProbe: React.FC<{target: '30' | '60'}> = ({target}) => {\r
      const res = useMotionProgress({easing: 'spring', springPreset: 'bouncy', durationSec: 0.5});\r
      if (target === '30') m30 = res;\r
      else m60 = res;\r
      return <span>{res.progress.toFixed(4)}</span>;\r
    };\r
    renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={7.5} fps={30}>\r
          <SpringProbe target="30" />\r
        </StaticFrameProvider>\r
        <StaticFrameProvider frame={15} fps={60}>\r
          <SpringProbe target="60" />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(m30!.inProgress).toBeCloseTo(m60!.inProgress, 5);\r
    expect(m30!.velocity).toBeCloseTo(m60!.velocity, 5);\r
  });\r
\r
  it('provides cubicBezier curves, Manim rate functions, arc-length Bezier LUT, and theme.motion deep merging', () => {\r
    const editorial = cubicBezier(0.16, 1, 0.3, 1);\r
    expect(editorial(0)).toBe(0);\r
    expect(editorial(1)).toBe(1);\r
    expect(editorial(0.25)).toBeGreaterThan(0.65);\r
\r
    expect(EASING_PRESETS.anticipate(0)).toBe(0);\r
    expect(EASING_PRESETS.anticipate(0.15)).toBeLessThan(0);\r
    expect(EASING_PRESETS.anticipate(1)).toBe(1);\r
\r
    expect(applyEasing(0.5, 'editorialOut')).toBeCloseTo(editorial(0.5), 6);\r
    expect(applyRateFunction(0, 'thereAndBack')).toBeCloseTo(0, 6);\r
    expect(applyRateFunction(0.5, 'thereAndBack')).toBeCloseTo(1, 6);\r
    expect(applyRateFunction(1, 'thereAndBack')).toBeCloseTo(0, 6);\r
    expect(RATE_FUNCTIONS.wiggle(0)).toBeCloseTo(0, 6);\r
    expect(RATE_FUNCTIONS.wiggle(1)).toBeCloseTo(0, 6);\r
    expect(RATE_FUNCTIONS.doubleSmooth(0.5)).toBeCloseTo(0.5, 6);\r
\r
    // Arc-length sampler produces uniform segment distances along a curved quadratic Bezier\r
    const sampler = sampleArcLengthQuadraticBezier({x: 0, y: 0}, {x: 150, y: -120}, {x: 300, y: 0}, 64);\r
    const q1 = sampler.sampleAt(0.25);\r
    const q2 = sampler.sampleAt(0.5);\r
    const q3 = sampler.sampleAt(0.75);\r
    expect(q2.y).toBeCloseTo(-60, 1);\r
    expect(q2.tangentAngleDeg).toBeCloseTo(0, 1);\r
    const directMid = evaluateQuadraticBezierArc({x: 0, y: 0}, {x: 150, y: -120}, {x: 300, y: 0}, 0.5, 64);\r
    expect(directMid.x).toBeCloseTo(q2.x, 5);\r
    expect(q3.x - q2.x).toBeCloseTo(q2.x - q1.x, 1);\r
\r
    // Theme motion presets differ by personality and deep-merge cleanly\r
    expect(ACADEMIC_PAPER_THEME.motion.springs.spatial.bounce).toBe(0);\r
    expect(DARK_THEME.motion.springs.spatial.bounce).toBeGreaterThan(0);\r
\r
    let mergedBounce: number | undefined;\r
    const ThemeProbe: React.FC = () => {\r
      const theme = useVideoTheme();\r
      mergedBounce = theme.motion.springs.bouncy.bounce;\r
      return <span>{theme.motion.springs.spatial.durationSec}</span>;\r
    };\r
    renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <VideoThemeProvider theme={{motion: {springs: {bouncy: {bounce: 0.4}}}}}>\r
          <ThemeProbe />\r
        </VideoThemeProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(mergedBounce).toBe(0.4);\r
  });\r
\r
  it('supports dual-phase exit envelopes in useMotionProgress and upgraded M1 Fade, SpringSlide, ClipWipe, ScalePop, and StaggerGroup', () => {\r
    const phases: string[] = [];\r
    const EnvelopeProbe: React.FC = () => {\r
      const m = useMotionProgress({\r
        delayFrames: 5,\r
        durationFrames: 20,\r
        easing: 'editorialOut',\r
        totalFrames: 60,\r
        exit: 'auto',\r
      });\r
      phases.push(\`\${m.frame}:\${m.phase}:\${m.progress.toFixed(2)}\`);\r
      return <span>{m.phase}</span>;\r
    };\r
\r
    for (const f of [0, 10, 30, 52, 65]) {\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={f} fps={30}>\r
            <EnvelopeProbe />\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
    }\r
\r
    expect(phases[0]).toContain('0:before:0.00');\r
    expect(phases[1]).toContain('10:entering:');\r
    expect(phases[2]).toContain('30:holding:1.00');\r
    expect(phases[3]).toContain('52:exiting:');\r
    expect(phases[4]).toContain('65:exited:0.00');\r
\r
    const primitivesHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={6} fps={30}>\r
          <Fade inFrames={30} fromOpacity={0.2} toOpacity={0.9} blurPx={8}>\r
            <span>fade-v2</span>\r
          </Fade>\r
          <SpringSlide fromX={100} fromY={40} arcHeight={-40} springPreset="bouncy" fromOpacity={0}>\r
            <span>slide-v2</span>\r
          </SpringSlide>\r
          <ClipWipe direction="ltr" durationFrames={30} featherPx={16}>\r
            <span>wipe-feathered</span>\r
          </ClipWipe>\r
          <ClipWipe direction="center-x" durationFrames={30}>\r
            <span>wipe-center</span>\r
          </ClipWipe>\r
          <ClipWipe direction="circle" durationFrames={30}>\r
            <span>wipe-circle</span>\r
          </ClipWipe>\r
          <ClipWipe direction="diagonal" durationFrames={30}>\r
            <span>wipe-diagonal</span>\r
          </ClipWipe>\r
          <ScalePop springPreset="bouncy" squashStretch={0.18} fromScale={0.5}>\r
            <span>pop-squash</span>\r
          </ScalePop>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(primitivesHtml).toContain('blur(');\r
    expect(primitivesHtml).toContain('circle(');\r
    expect(primitivesHtml).toContain('polygon(');\r
    expect(primitivesHtml).toContain('linear-gradient(to right');\r
    expect(primitivesHtml).toMatch(/scale\\([0-9.]+, [0-9.]+\\)/);\r
\r
    // StaggerGroup bounded totalStaggerFrames + lagRatio + grid-radial bounds every child delay inside total window\r
    const gridHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={38} fps={30}>\r
          <StaggerGroup\r
            layout="grid"\r
            columns={3}\r
            order="grid-radial"\r
            gridOrigin="center"\r
            distribution="easeOut"\r
            totalStaggerFrames={36}\r
            lagRatio={0.25}\r
            initialDelayFrames={2}\r
            effect="blur-fade"\r
          >\r
            {Array.from({length: 9}, (_, idx) => (\r
              <span key={idx}>{\`cell-\${idx}\`}</span>\r
            ))}\r
          </StaggerGroup>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    // At frame = 38 (= initialDelay 2 + totalStagger 36), all 9 cells must have reached settled opacity:1\r
    const settledMatches = gridHtml.match(/opacity:1/g) ?? [];\r
    expect(settledMatches.length).toBe(9);\r
  });\r
});\r
\r
describe('Phase M2: Expressive DOM, 3D Flip & SVG-Native Motion Primitives', () => {\r
  it('renders SvgMotionGroup and StrokeDraw as pure SSR-safe SVG with zero <div> wrappers and suppresses round-cap dot at frame 0', () => {\r
    const svgFrame0 = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={0} fps={30}>\r
          <svg viewBox="0 0 400 300">\r
            <SvgMotionGroup origin={[200, 150]} fromScale={0.5} fromRotateDeg={-45} fromOpacity={0} durationFrames={30}>\r
              <circle cx={200} cy={150} r={40} fill="none" stroke="#38bdf8" strokeWidth={4} />\r
            </SvgMotionGroup>\r
            <StrokeDraw direction="forward" durationFrames={30} fillFadeRatio={0.3}>\r
              <polygon points="200,50 300,250 100,250" fill="#38bdf8" stroke="#ffffff" strokeWidth={4} />\r
            </StrokeDraw>\r
            <StrokeDraw direction="center-out" durationFrames={30}>\r
              <path d="M 50 150 L 350 150" fill="none" stroke="#f59e0b" strokeWidth={4} strokeLinecap="round" />\r
            </StrokeDraw>\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(svgFrame0).not.toContain('<div');\r
    expect(svgFrame0).toContain('pathLength="1"');\r
    expect(svgFrame0).toContain('stroke-opacity="0"');\r
    expect(svgFrame0).toContain('fill-opacity="0"');\r
    expect(svgFrame0).toContain('translate(200.000, 150.000)');\r
\r
    const svgMid = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={15} fps={30}>\r
          <svg viewBox="0 0 400 300">\r
            <StrokeDraw direction="reverse" durationFrames={30}>\r
              <path d="M 0 0 L 100 0" stroke="#fff" fill="none" />\r
            </StrokeDraw>\r
            <StrokeDraw direction="center-out" durationFrames={30}>\r
              <path d="M 0 20 L 100 20" stroke="#fff" fill="none" />\r
            </StrokeDraw>\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(svgMid).toContain('stroke-opacity="1"');\r
    // Reverse uses negative strokeDashoffset; center-out uses \`<len> 2\` dasharray\r
    expect(svgMid).toMatch(/stroke-dashoffset="-0\\./);\r
    expect(svgMid).toMatch(/stroke-dasharray="0\\.\\d+ 2"/);\r
\r
    const svgSettled = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <svg viewBox="0 0 400 300">\r
            <StrokeDraw direction="forward" durationFrames={30} fillFadeRatio={0.3} targetFillOpacity={0.5}>\r
              <polygon points="0,0 100,0 50,100" fill="#38bdf8" stroke="#fff" />\r
            </StrokeDraw>\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(svgSettled).toContain('stroke-dashoffset="0"');\r
    expect(svgSettled).toContain('fill-opacity="0.5"');\r
  });\r
\r
  it('switches FlipCard3D and EmphasisImpulse cleanly to semantic accessibility fallbacks under reducedMotion', () => {\r
    const normalFlip = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={18} fps={30}>\r
          <FlipCard3D delayFrames={10} durationFrames={20} front={<span>Front</span>} back={<span>Back</span>} />\r
          <EmphasisImpulse type="jello-squash" atFrame={5} durationFrames={24}>\r
            <span>ImpulseTarget</span>\r
          </EmphasisImpulse>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(normalFlip).toContain('perspective:1200px');\r
    expect(normalFlip).toContain('rotateY(');\r
    expect(normalFlip).toContain('scale(');\r
\r
    const reducedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={18} fps={30}>\r
            <FlipCard3D delayFrames={10} durationFrames={20} front={<span>Front</span>} back={<span>Back</span>} />\r
            <EmphasisImpulse type="wiggle" atFrame={5} durationFrames={24}>\r
              <span>WiggleTarget</span>\r
            </EmphasisImpulse>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(reducedHtml).not.toContain('rotateY(');\r
    expect(reducedHtml).not.toContain('rotateX(');\r
    expect(reducedHtml).toContain('Front');\r
    expect(reducedHtml).toContain('Back');\r
    expect(reducedHtml).toContain('translate3d(0.00px, 0.00px, 0)');\r
    expect(reducedHtml).toContain('box-shadow:');\r
  });\r
\r
  it('renders MaskedRise, BlurFocusReveal (quality-aware), and ArcMotion (autoOrient + ghost path) deterministically', () => {\r
    const expressiveHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={12} fps={30}>\r
          <MaskedRise direction="up" tiltDeg={2.4} overflowPadding="0.2em" durationFrames={24}>\r
            <span>Đạo hàm &amp; Tích phân xác định</span>\r
          </MaskedRise>\r
          <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={24} quality="high">\r
            <span>HighQualityFocus</span>\r
          </BlurFocusReveal>\r
          <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={24} quality="fast">\r
            <span>FastQualityFocus</span>\r
          </BlurFocusReveal>\r
          <ArcMotion\r
            from={{x: 100, y: 400}}\r
            to={{x: 500, y: 400}}\r
            curvature={0.3}\r
            autoOrient\r
            showGhostPath\r
            durationFrames={30}\r
          >\r
            <span>ArcItem</span>\r
          </ArcMotion>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(expressiveHtml).toContain('overflow:hidden');\r
    expect(expressiveHtml).toContain('padding:0.2em');\r
    expect(expressiveHtml).toContain('Đạo hàm');\r
    expect(expressiveHtml).toContain('blur(');\r
    expect(expressiveHtml).toContain('stroke-dasharray="8 8"');\r
    expect(expressiveHtml).toContain('rotate(');\r
\r
    const fastBlurHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={12} fps={30}>\r
          <BlurFocusReveal fromBlurPx={14} durationFrames={24} quality="fast">\r
            <span>FastOnly</span>\r
          </BlurFocusReveal>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(fastBlurHtml).not.toContain('blur(');\r
  });\r
});\r
\r
describe('Phase M3: KineticText, AnimatedNumber, MorphContainer & MotionChoreography', () => {\r
  it('segments Vietnamese grapheme clusters identically on NFC and NFD input with WCAG aria-label', () => {\r
    const sampleNfc = 'Đạo hàm & Tích phân xác định — Tiếp tuyến ế ệ ư ờ';\r
    const sampleNfd = sampleNfc.normalize('NFD');\r
    expect(sampleNfd).not.toBe(sampleNfc);\r
\r
    const segNfc = segmentKineticText(sampleNfc, 'grapheme');\r
    const segNfd = segmentKineticText(sampleNfd, 'grapheme');\r
    expect(segNfd.normalized).toBe(sampleNfc);\r
    expect(segNfd.segments.map((s) => s.text)).toEqual(\r
      segNfc.segments.map((s) => s.text)\r
    );\r
    // Ensure combined diacritics never become standalone tokens\r
    const nonSpaceTokens = segNfd.segments.filter((s) => !s.isWhitespace).map((s) => s.text);\r
    expect(nonSpaceTokens).toContain('Đ');\r
    expect(nonSpaceTokens).toContain('ạ');\r
    expect(nonSpaceTokens).toContain('ế');\r
    expect(nonSpaceTokens).toContain('ệ');\r
    expect(nonSpaceTokens).toContain('ư');\r
    expect(nonSpaceTokens).toContain('ờ');\r
\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={18} fps={30}>\r
          <KineticText\r
            text={sampleNfd}\r
            splitBy="grapheme"\r
            preset="mask-up"\r
            totalRevealFrames={24}\r
          />\r
          <KineticText\r
            text="I = 8/3"\r
            splitBy="grapheme"\r
            preset="typewriter"\r
            durationFrames={2}\r
            staggerFrames={2}\r
          />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(html).toContain(\`aria-label="\${sampleNfc.replace(/&/g, '&amp;')}"\`);\r
    expect(html).toContain('aria-hidden="true"');\r
  });\r
\r
  it('guards AnimatedNumber against NaN, enforces tabular-nums, and settles at \`to\` when static without explicit frame', () => {\r
    const nanSafeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={10} fps={30}>\r
          <AnimatedNumber from={Number.NaN} to={Number.POSITIVE_INFINITY} decimals={2} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(nanSafeHtml).not.toContain('NaN');\r
    expect(nanSafeHtml).toContain('font-variant-numeric:tabular-nums');\r
\r
    const staticUnpinnedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider>\r
          <AnimatedNumber from={0} to={42.75} decimals={2} suffix="%" />\r
          <AnimatedNumber from={0} to={2847} mode="odometer" />\r
          <AnimatedNumber from={0} to={8} formatLatex={(v) => \`x = \${v.toFixed(1)}\`} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(staticUnpinnedHtml).toContain('42.75%');\r
    expect(staticUnpinnedHtml).toContain('aria-label="2847"');\r
    expect(staticUnpinnedHtml).toContain('katex');\r
\r
    // Odometer degrades cleanly to interpolate under reducedMotion\r
    const reducedOdometer = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={15} fps={30}>\r
            <AnimatedNumber from={0} to={512} mode="odometer" durationFrames={30} />\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(reducedOdometer).toContain('512');\r
    expect(reducedOdometer).not.toContain('aria-hidden="true"');\r
  });\r
\r
  it('interpolates MorphContainer geometry & RGB colors deterministically and syncs MotionChoreography with 0 frame drift across Remotion & Static React', () => {\r
    const morphMidHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <MorphContainer\r
            states={[\r
              {\r
                atFrame: 0,\r
                x: 0,\r
                y: 0,\r
                width: 100,\r
                height: 100,\r
                borderRadius: 10,\r
                backgroundColor: '#000000',\r
                borderColor: '#ffffff',\r
              },\r
              {\r
                atFrame: 40,\r
                x: 200,\r
                y: 100,\r
                width: 300,\r
                height: 200,\r
                borderRadius: 30,\r
                backgroundColor: '#ffffff',\r
                borderColor: '#38bdf8',\r
              },\r
            ]}\r
          >\r
            {(curr) => <span>{\`state:\${curr.stateIndex}:\${Math.round(curr.width)}\`}</span>}\r
          </MorphContainer>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(morphMidHtml).toContain('state:0:');\r
    expect(morphMidHtml).toContain('rgb(');\r
    expect(morphMidHtml).toContain('translate3d(');\r
\r
    // Compare MotionChoreography beat local frames between Remotion <Thumbnail> (isStatic:false) and <StaticFrameProvider frame={...}> (isStatic:true)\r
    const staticBeats: Record<string, {frame: number; isStatic: boolean}> = {};\r
    const remotionBeats: Record<string, {frame: number; isStatic: boolean}> = {};\r
\r
    const BeatProbe: React.FC<{\r
      bucket: Record<string, {frame: number; isStatic: boolean}>;\r
      id: string;\r
    }> = ({bucket, id}) => {\r
      const f = useSafeFrame();\r
      const {isStatic} = useSafeVideoConfig();\r
      bucket[id] = {frame: f, isStatic};\r
      return <span>{\`\${id}:\${f}\`}</span>;\r
    };\r
\r
    const makeChoreography = (\r
      bucket: Record<string, {frame: number; isStatic: boolean}>\r
    ) => (\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StageLayout>\r
          <MotionChoreography defaultOverlapRatio={0.25}>\r
            <MotionBeat durationFrames={40}>\r
              <BeatProbe bucket={bucket} id="beat1" />\r
            </MotionBeat>\r
            <MotionBeat durationFrames={30}>\r
              <BeatProbe bucket={bucket} id="beat2" />\r
            </MotionBeat>\r
            <MotionBeat durationFrames={20} gapFrames={5}>\r
              <BeatProbe bucket={bucket} id="beat3" />\r
            </MotionBeat>\r
          </MotionChoreography>\r
        </StageLayout>\r
      </VideoThemeProvider>\r
    );\r
\r
    const evalFrame = 45;\r
    renderToStaticMarkup(\r
      <StaticFrameProvider frame={evalFrame} fps={30} width={1080} height={1920}>\r
        {makeChoreography(staticBeats)}\r
      </StaticFrameProvider>\r
    );\r
\r
    const RemotionChoreographyScene: React.FC = () => makeChoreography(remotionBeats);\r
    renderToStaticMarkup(\r
      <Thumbnail\r
        component={RemotionChoreographyScene}\r
        compositionWidth={1080}\r
        compositionHeight={1920}\r
        durationInFrames={120}\r
        fps={30}\r
        frameToDisplay={evalFrame}\r
      />\r
    );\r
\r
    // Beat 1 starts at 0 (local=45); Beat 2 starts at 40*(1-0.25)=30 (local=15); Beat 3 starts at 30+round(30*0.75)=53 (before start -> local clamped 0)\r
    expect(staticBeats['beat1']).toEqual({frame: 45, isStatic: true});\r
    expect(remotionBeats['beat1']).toEqual({frame: 45, isStatic: false});\r
    expect(staticBeats['beat2']).toEqual({frame: 15, isStatic: true});\r
    expect(remotionBeats['beat2']).toEqual({frame: 15, isStatic: false});\r
    expect(Math.abs(staticBeats['beat1'].frame - remotionBeats['beat1'].frame)).toBe(0);\r
    expect(Math.abs(staticBeats['beat2'].frame - remotionBeats['beat2'].frame)).toBe(0);\r
  });\r
});\r
\r
describe('Phase E1: Optical Tokens, OpticsMath, Upgraded Attention & LeaderCallout / EquationSweep', () => {\r
  it('defines WCAG-compliant glassFallbackBg and elevationShadows across all 4 themes with deep-merge support', () => {\r
    for (const theme of [\r
      DARK_THEME,\r
      LIGHT_THEME,\r
      ACADEMIC_PAPER_THEME,\r
      HIGH_CONTRAST_THEME,\r
    ]) {\r
      expect(theme.effects.elevationShadows.sm).toBeTruthy();\r
      expect(theme.effects.elevationShadows.md).toBeTruthy();\r
      expect(theme.effects.elevationShadows.lg).toBeTruthy();\r
      expect(theme.effects.elevationShadows.floating).toBeTruthy();\r
      expect(theme.effects.calloutLineColor).toBeTruthy();\r
      expect(theme.effects.prismColors.length).toBe(2);\r
      expect(\r
        getContrastRatio(theme.colors.textPrimary, theme.effects.glassFallbackBg)\r
      ).toBeGreaterThanOrEqual(4.5);\r
    }\r
\r
    let mergedSmShadow = '';\r
    let inheritedLgShadow = '';\r
    const Probe: React.FC = () => {\r
      const t = useVideoTheme();\r
      mergedSmShadow = t.effects.elevationShadows.sm;\r
      inheritedLgShadow = t.effects.elevationShadows.lg;\r
      return <span>{mergedSmShadow}</span>;\r
    };\r
\r
    renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <VideoThemeProvider\r
          theme={{effects: {elevationShadows: {sm: '0 1px 1px rgba(0,0,0,0.5)'}}}}\r
        >\r
          <Probe />\r
        </VideoThemeProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(mergedSmShadow).toBe('0 1px 1px rgba(0,0,0,0.5)');\r
    expect(inheritedLgShadow).toBe(LIGHT_THEME.effects.elevationShadows.lg);\r
  });\r
\r
  it('computes callout elbow routing, 1D vertical label relaxation, parallax, Fresnel sheen, and damped camera shake deterministically', () => {\r
    const elbow = computeElbowCalloutPath({\r
      anchorX: 100,\r
      anchorY: 300,\r
      labelX: 320,\r
      labelY: 180,\r
      routing: 'elbow-45',\r
    });\r
    expect(elbow.isRightward).toBe(true);\r
    expect(elbow.elbowPoints.length).toBe(3);\r
    expect(elbow.pathD).toContain('M 100.00 300.00');\r
\r
    const relaxed = relaxVerticalCalloutPositions(\r
      [\r
        {id: 'a', y: 200, side: 'right'},\r
        {id: 'b', y: 210, side: 'right'},\r
        {id: 'c', y: 215, side: 'right'},\r
      ],\r
      {minGapPx: 60, minY: 50, maxY: 600}\r
    );\r
    expect(relaxed[1].relaxedY - relaxed[0].relaxedY).toBeGreaterThanOrEqual(60);\r
    expect(relaxed[2].relaxedY - relaxed[1].relaxedY).toBeGreaterThanOrEqual(60);\r
\r
    const fg = computeParallaxLayerTransform({z: 240, perspectivePx: 1200, cameraOffsetX: 100, cameraOffsetY: 0});\r
    const bg = computeParallaxLayerTransform({z: -600, perspectivePx: 1200, cameraOffsetX: 100, cameraOffsetY: 0});\r
    expect(fg.parallaxGain).toBeCloseTo(1.25, 4);\r
    expect(bg.parallaxGain).toBeCloseTo(1200 / 1800, 4);\r
    expect(fg.translateX).toBeGreaterThan(bg.translateX);\r
\r
    expect(computeDofBlurPx(0, 0)).toBe(0);\r
    expect(computeDofBlurPx(600, 0)).toBeGreaterThan(0);\r
\r
    const fresnel = computeFresnelSheenParams(8, -10);\r
    expect(fresnel.fresnelRim).toBeGreaterThan(0);\r
    expect(fresnel.specularIntensity).toBeGreaterThanOrEqual(0);\r
\r
    const camTf = computeCameraViewportTransform({\r
      canvasWidth: 1920,\r
      canvasHeight: 1080,\r
      focusX: 960,\r
      focusY: 540,\r
      zoom: 2,\r
    });\r
    expect(camTf).toContain('scale(2.0000)');\r
\r
    const s0 = evaluateCameraShake({elapsedSec: 0.02, durationSec: 0.4, amplitudePx: 12});\r
    const sLate = evaluateCameraShake({elapsedSec: 0.35, durationSec: 0.4, amplitudePx: 12});\r
    expect(Math.hypot(s0.x, s0.y)).toBeGreaterThan(0);\r
    expect(Math.hypot(sLate.x, sLate.y)).toBeLessThan(Math.hypot(s0.x, s0.y));\r
    expect(evaluateCameraShake({elapsedSec: 0.5, durationSec: 0.4, amplitudePx: 12})).toEqual({x: 0, y: 0});\r
  });\r
\r
  it('supports simultaneous multi-target groups, zero-blur radialGradient circles, and badges in SpotlightMask v2', () => {\r
    const html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <SpotlightMask\r
            blurMode="gradient"\r
            featherPx={16}\r
            targets={[\r
              {atSec: 0, group: 'pair', shape: 'circle', x: 400, y: 500, width: 200, height: 200, label: {text: 'Target A'}},\r
              {atSec: 0, group: 'pair', shape: 'circle', x: 1400, y: 500, width: 200, height: 200, label: {latex: 'B_1'}},\r
            ]}\r
          />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(html).toContain('<radialGradient');\r
    expect(html).not.toContain('feGaussianBlur');\r
    expect(html).toContain('Target A');\r
    expect(html).toContain('katex');\r
    const circleMatches = html.match(/<circle /g) ?? [];\r
    // 2 cutouts inside <mask> + 2 visible spotlight rings = 4 <circle> elements\r
    expect(circleMatches.length).toBe(4);\r
  });\r
\r
  it('renders HighlighterSweep v2 cross/strikethrough/box/wave with dual-phase exit and PulseWave v2 rect & crosshair shapes', () => {\r
    const frame0Html = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={0} fps={30}>\r
          <HighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>\r
            <span>2x</span>\r
          </HighlighterSweep>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(frame0Html).toContain('stroke-opacity="0"');\r
\r
    const activeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={25} fps={30}>\r
          <HighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>\r
            <span>2x</span>\r
          </HighlighterSweep>\r
          <HighlighterSweep variant="strikethrough" durationFrames={20}>\r
            <span>old</span>\r
          </HighlighterSweep>\r
          <HighlighterSweep variant="box" durationFrames={20}>\r
            <span>key</span>\r
          </HighlighterSweep>\r
          <HighlighterSweep variant="underline-wave" durationFrames={20}>\r
            <span>warn</span>\r
          </HighlighterSweep>\r
          <PulseWave shape="rect" boxWidth={200} boxHeight={80} maxRadius={48}>\r
            <span>RectCard</span>\r
          </PulseWave>\r
          <svg viewBox="0 0 200 200">\r
            <SvgPulseWave cx={100} cy={100} shape="crosshair" minRadius={8} maxRadius={48} />\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(activeHtml).toContain('stroke-opacity="1"');\r
    expect(activeHtml).toContain('<rect');\r
    expect(activeHtml).toContain('<line');\r
\r
    const exitedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={65} fps={30}>\r
          <HighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>\r
            <span>2x</span>\r
          </HighlighterSweep>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(exitedHtml).not.toContain('stroke-opacity="1"');\r
  });\r
\r
  it('renders pure-SVG SvgLeaderCallout without <div> wrapper, de-overlaps LeaderCalloutGroup, and renders EquationSweep safely', () => {\r
    const svgFrame0 = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={0} fps={30}>\r
          <svg viewBox="0 0 800 400">\r
            <SvgLeaderCallout\r
              anchorX={300}\r
              anchorY={200}\r
              placement="top-right"\r
              title="Đỉnh parabol"\r
              durationFrames={24}\r
            />\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(svgFrame0).not.toContain('<div');\r
\r
    const settledSvg = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <svg viewBox="0 0 800 400">\r
            <SvgLeaderCallout\r
              anchorX={300}\r
              anchorY={200}\r
              placement="top-right"\r
              routing="elbow-45"\r
              marker="arrow"\r
              halo\r
              title="Cực đại"\r
              subtitle="f'(x)=0"\r
              durationFrames={24}\r
            />\r
          </svg>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(settledSvg).not.toContain('<div');\r
    expect(settledSvg).toContain('Cực đại');\r
    expect(settledSvg).toContain('stroke-dashoffset="0"');\r
\r
    const groupHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={36} fps={30}>\r
          <LeaderCalloutGroup\r
            width={1920}\r
            height={1080}\r
            minGapPx={80}\r
            items={[\r
              {id: 'l1', anchorX: 500, anchorY: 400, labelX: 700, labelY: 400, title: 'Nhãn 1'},\r
              {id: 'l2', anchorX: 520, anchorY: 405, labelX: 700, labelY: 405, latex: 'y = x^2'},\r
            ]}\r
          />\r
          <LeaderCallout anchorX={200} anchorY={200} title="Đơn lẻ" routing="straight" />\r
          <EquationSweep latex="\\\\int_0^1 x\\\\,dx = \\\\frac{1}{2}" displayMode mode="reveal" durationFrames={30} />\r
          <EquationSweep latex="E = mc^2" mode="sweep-highlight" durationFrames={30} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(groupHtml).toContain('Nhãn 1');\r
    expect(groupHtml).toContain('Đơn lẻ');\r
    expect(groupHtml).toContain('katex');\r
    expect(groupHtml).toContain('clip-path:inset(');\r
  });\r
});\r
\r
describe('Phase E2: Liquid Glass, ShimmerSheen, TiltCard3D v2, DepthParallaxStack & AtmosphericVignette', () => {\r
  it('implements E2 GlassSurface contrast-safe fast fallback across all 4 themes and quality-gates frostNoiseOpacity', () => {\r
    const themes = [DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME];\r
    for (const t of themes) {\r
      expect(getContrastRatio(t.colors.textPrimary, t.effects.glassFallbackBg)).toBeGreaterThanOrEqual(4.5);\r
    }\r
\r
    const balancedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <GlassSurface elevation="lg" rimLight frostNoiseOpacity={0.08} quality="balanced">\r
            <span>Balanced Glass</span>\r
          </GlassSurface>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(balancedHtml).toContain('backdrop-filter:blur(14px)');\r
    expect(balancedHtml).toContain('inset 1px 1px 0');\r
    expect(balancedHtml).not.toContain('feTurbulence');\r
\r
    const fastHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <GlassSurface elevation="md" rimLight frostNoiseOpacity={0.08} quality="fast">\r
            <span>Fast Glass</span>\r
          </GlassSurface>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(fastHtml).not.toContain('backdrop-filter');\r
    expect(fastHtml).not.toContain('feTurbulence');\r
    expect(fastHtml).toContain(\`background-color:\${DARK_THEME.effects.glassFallbackBg}\`);\r
\r
    const highHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <GlassSurface elevation="floating" frostNoiseOpacity={0.06} quality="high">\r
            <span>High Frost Glass</span>\r
          </GlassSurface>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(highHtml).toContain('feTurbulence');\r
  });\r
\r
  it('renders E2 ShimmerSheen (loop & impulse) and TiltCard3D v2 with theme elevationShadows and reducedMotion guard', () => {\r
    const activeShimmer = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={24} fps={30}>\r
          <ShimmerSheen mode="loop" periodFrames={90} pauseRatio={0.4}>\r
            <span>Sheen Active</span>\r
          </ShimmerSheen>\r
          <ShimmerSheen mode="impulse" delayFrames={10} durationFrames={30}>\r
            <span>Impulse Active</span>\r
          </ShimmerSheen>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(activeShimmer).toContain('data-shimmer-sheen-active="true"');\r
    expect(activeShimmer).toContain('translate3d(');\r
\r
    const pausedOrReduced = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={24} fps={30}>\r
            <ShimmerSheen mode="loop" periodFrames={90} pauseRatio={0.4}>\r
              <span>Sheen Suppressed</span>\r
            </ShimmerSheen>\r
            <TiltCard3D mode="float" elevation="floating" shimmer>\r
              <span>Tilt v2 Reduced</span>\r
            </TiltCard3D>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(pausedOrReduced).not.toContain('data-shimmer-sheen-active');\r
    expect(pausedOrReduced).toContain('rotateX(0.00deg) rotateY(0.00deg)');\r
    expect(pausedOrReduced).toContain(DARK_THEME.effects.elevationShadows.floating.replace(/,\\s+/g, ', '));\r
  });\r
\r
  it('implements E2 DepthParallaxStack with proportional f/(f-z) offsets, preserveSize, quality-gated DoF, CameraContext link, and AtmosphericVignette', () => {\r
    const parallaxHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <CameraContextProvider\r
            value={{\r
              isActive: true,\r
              panOffsetX: -120,\r
              panOffsetY: 0,\r
              zoom: 1,\r
              rotationDeg: 0,\r
              shakeX: 0,\r
              shakeY: 0,\r
            }}\r
          >\r
            <DepthParallaxStack\r
              perspectivePx={1200}\r
              focusZ={0}\r
              dofBlurMaxPx={6}\r
              quality="balanced"\r
              linkCamera\r
            >\r
              <ParallaxLayer z={-600} atmosphericFade={0.3}>\r
                <span>Far Layer</span>\r
              </ParallaxLayer>\r
              <ParallaxLayer z={0}>\r
                <span>Focal Layer</span>\r
              </ParallaxLayer>\r
              <ParallaxLayer z={300}>\r
                <span>Near Layer</span>\r
              </ParallaxLayer>\r
            </DepthParallaxStack>\r
          </CameraContextProvider>\r
          <AtmosphericVignette focusCenter={[35, 50]} cornerGlowColor={ACADEMIC_PAPER_THEME.colors.accent} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    // At z=-600, f=1200 => gain = 1200/1800 = 0.6667 => tx = +120 * 0.6667 = +80px\r
    expect(parallaxHtml).toContain('translate3d(80.00px, 0.00px, 0) scale(1.0000)');\r
    // At z=+300, f=1200 => gain = 1200/900 = 1.3333 => tx = +120 * 1.3333 = +160px\r
    expect(parallaxHtml).toContain('translate3d(160.00px, 0.00px, 0) scale(1.0000)');\r
    // Balanced quality caps DoF blur to <= 3px\r
    expect(parallaxHtml).toContain('filter:blur(3.00px)');\r
    // AtmosphericVignette renders Tier-1 radial-gradient with zero SVG filters\r
    expect(parallaxHtml).toContain('data-atmospheric-vignette="true"');\r
    expect(parallaxHtml).toContain('radial-gradient(ellipse at 35% 50%');\r
    expect(parallaxHtml).not.toContain('<feGaussianBlur');\r
\r
    const fastAndReducedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <RenderCapabilitiesProvider quality="fast" reducedMotion>\r
          <StaticFrameProvider frame={30} fps={30}>\r
            <DepthParallaxStack cameraOffsetX={200} dofBlurMaxPx={8}>\r
              <ParallaxLayer z={-600} preserveSize={false}>\r
                <span>Safe Layer</span>\r
              </ParallaxLayer>\r
            </DepthParallaxStack>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(fastAndReducedHtml).toContain('translate3d(0.00px, 0.00px, 0) scale(1.0000)');\r
    expect(fastAndReducedHtml).not.toContain('filter:blur');\r
  });\r
});\r
\r
describe('Phase E3: Virtual CameraRig, PrismSplitReveal & MotionBlurTrail v2', () => {\r
  it('centers CameraRig target (75%, 30%) at zoom=2 within <0.5px error across 16:9, 9:16, and 1:1 canvases and couples to DepthParallaxStack', () => {\r
    const dimensions: Array<[number, number]> = [\r
      [1920, 1080],\r
      [1080, 1920],\r
      [1080, 1080],\r
    ];\r
\r
    for (const [w, h] of dimensions) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={45} fps={30} width={w} height={h}>\r
            <CameraRig\r
              unit="percent"\r
              keyframes={[\r
                {atSec: 0, x: 50, y: 50, zoom: 1},\r
                {atSec: 1.5, x: 75, y: 30, zoom: 2},\r
              ]}\r
            >\r
              <DepthParallaxStack linkCamera perspectivePx={1200}>\r
                <ParallaxLayer z={-400}>\r
                  <span>Coupled Background</span>\r
                </ParallaxLayer>\r
              </DepthParallaxStack>\r
            </CameraRig>\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
      const expectedPreX = (-0.75 * w).toFixed(2);\r
      const expectedPreY = (-0.3 * h).toFixed(2);\r
      const expectedPostX = (w * 0.5).toFixed(2);\r
      const expectedPostY = (h * 0.5).toFixed(2);\r
      expect(html).toContain(\r
        \`translate3d(\${expectedPostX}px, \${expectedPostY}px, 0) scale(2.0000) rotate(0.000deg) translate3d(\${expectedPreX}px, \${expectedPreY}px, 0)\`\r
      );\r
      // Verify coupled background shifted in opposite direction of pan (+0.25W, -0.20H) scaled by 1200/(1200+400)=0.75\r
      const expectedParallaxX = (-0.25 * w * 0.75).toFixed(2);\r
      const expectedParallaxY = (0.2 * h * 0.75).toFixed(2);\r
      expect(html).toContain(\`translate3d(\${expectedParallaxX}px, \${expectedParallaxY}px, 0)\`);\r
    }\r
  });\r
\r
  it('applies damped CameraRig shakes normally and disables 100% of shakes, rotation, and tilt under reducedMotion', () => {\r
    const activeShakeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={32} fps={30} width={1920} height={1080}>\r
          <CameraRig\r
            unit="percent"\r
            perspectivePx={1000}\r
            keyframes={[\r
              {atFrame: 0, x: 50, y: 50, zoom: 1, rotationDeg: 0, tiltXDeg: 0},\r
              {atFrame: 30, x: 50, y: 50, zoom: 1.2, rotationDeg: 6, tiltXDeg: 4},\r
            ]}\r
            shakes={[\r
              {atFrame: 30, durationFrames: 12, amplitudePx: 14, direction: [1, 0], seed: 'impact'},\r
            ]}\r
          >\r
            <div>Impact Scene</div>\r
          </CameraRig>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(activeShakeHtml).toContain('rotate(6.000deg)');\r
    expect(activeShakeHtml).toContain('rotateX(4.00deg)');\r
\r
    const reducedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={32} fps={30} width={1920} height={1080}>\r
            <CameraRig\r
              unit="percent"\r
              perspectivePx={1000}\r
              keyframes={[\r
                {atFrame: 0, x: 50, y: 50, zoom: 1, rotationDeg: 0, tiltXDeg: 0},\r
                {atFrame: 30, x: 50, y: 50, zoom: 1.2, rotationDeg: 6, tiltXDeg: 4},\r
              ]}\r
              shakes={[\r
                {atFrame: 30, durationFrames: 12, amplitudePx: 14, direction: [1, 0], seed: 'impact'},\r
              ]}\r
            >\r
              <div>Impact Scene</div>\r
            </CameraRig>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(reducedHtml).toContain('translate3d(960.00px, 540.00px, 0) scale(1.2000) rotate(0.000deg)');\r
    expect(reducedHtml).not.toContain('rotateX(');\r
  });\r
\r
  it('renders PrismSplitReveal chromatic convergence at mid-flight, settles with 0 ghosts, and falls back under reducedMotion', () => {\r
    const midFlight = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={6} fps={30}>\r
          <PrismSplitReveal spreadPx={24} durationFrames={24}>\r
            <span>Spectral Line</span>\r
          </PrismSplitReveal>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(midFlight).toContain('data-prism-split="active"');\r
    expect(midFlight).toContain('data-prism-channel="0"');\r
    expect(midFlight).toContain('data-prism-channel="1"');\r
    expect(midFlight).toContain('mix-blend-mode:screen');\r
\r
    const settled = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={40} fps={30}>\r
          <PrismSplitReveal spreadPx={24} durationFrames={24}>\r
            <span>Spectral Line</span>\r
          </PrismSplitReveal>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(settled).toContain('data-prism-split="settled"');\r
    expect(settled).not.toContain('data-prism-channel');\r
\r
    const reduced = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={6} fps={30}>\r
            <PrismSplitReveal spreadPx={24} durationFrames={24}>\r
              <span>Spectral Line</span>\r
            </PrismSplitReveal>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(reduced).toContain('data-prism-split="reduced"');\r
    expect(reduced).not.toContain('data-prism-channel');\r
  });\r
\r
  it('gates MotionBlurTrail v2 ghosts cleanly via activeEndFrame and applies chromatic tintMode & stepSec', () => {\r
    const FrameProbe: React.FC = () => {\r
      const f = useSafeFrame();\r
      return <span data-trail-probe={f}>{f}</span>;\r
    };\r
\r
    const activeChromaticHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={60}>\r
          <MotionBlurTrail\r
            ghostCount={3}\r
            stepSec={0.05}\r
            activeStartFrame={0}\r
            activeEndFrame={40}\r
            tintMode="chromatic"\r
          >\r
            <FrameProbe />\r
          </MotionBlurTrail>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    // stepSec=0.05 at 60fps => stepFrames=3 => ghosts at 11, 14, 17, plus live frame 20\r
    const activeFrames = [...activeChromaticHtml.matchAll(/data-trail-probe="(\\d+)"/g)].map((m) =>\r
      Number(m[1])\r
    );\r
    expect(activeFrames).toEqual([11, 14, 17, 20]);\r
    expect(activeChromaticHtml).toContain('data-trail-tint="chromatic"');\r
    expect(activeChromaticHtml).toContain('mix-blend-mode:screen');\r
\r
    // Beyond activeEndFrame={40}, at frame={60} there must be ZERO trailing ghost duplicates in DOM\r
    const gatedOutHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={60} fps={30}>\r
          <MotionBlurTrail ghostCount={4} stepFrames={2} activeEndFrame={40}>\r
            <FrameProbe />\r
          </MotionBlurTrail>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    const settledFrames = [...gatedOutHtml.matchAll(/data-trail-probe="(\\d+)"/g)].map((m) =>\r
      Number(m[1])\r
    );\r
    expect(settledFrames).toEqual([60]);\r
    expect(gatedOutHtml).toContain('data-trail-ghosts="0"');\r
    expect(gatedOutHtml).not.toContain('data-trail-ghost=');\r
  });\r
});\r
\r
describe('Phase B1: Pure BackdropMath Kernel & Upgraded Generative Backdrops v2', () => {\r
  it('provides exact 2*pi periodicity, NaN-free contour/ribbon/flow/horizon geometry, and quiet-zone edge fades in backdropMath.ts', () => {\r
    const f0 = evaluateToroidalHarmonicField(0.37, 0.62, 0, 1.5, 1.2);\r
    const f2Pi = evaluateToroidalHarmonicField(0.37, 0.62, Math.PI * 2, 1.5, 1.2);\r
    expect(Math.abs(f0 - f2Pi)).toBeLessThan(1e-12);\r
\r
    const bands = sampleContourIsolines({\r
      width: 1920,\r
      height: 1080,\r
      cols: 20,\r
      rows: 12,\r
      levels: 5,\r
      theta: 0.9,\r
    });\r
    expect(bands.length).toBeGreaterThanOrEqual(2);\r
    for (const band of bands) {\r
      expect(band.pathD).toMatch(/^M\\s/);\r
      expect(band.pathD).not.toContain('NaN');\r
    }\r
\r
    const ribbon = sampleHarmonicRibbonPath({\r
      width: 1920,\r
      height: 1080,\r
      levelIndex: 1,\r
      totalLevels: 4,\r
      theta: 1.2,\r
    });\r
    expect(ribbon.pathD).toMatch(/^M\\s/);\r
    expect(ribbon.skirtPathD).toContain('Z');\r
    expect(ribbon.pathD).not.toContain('NaN');\r
\r
    const streams = traceAmbientFlowStreams({\r
      width: 1920,\r
      height: 1080,\r
      count: 10,\r
      theta: 0.7,\r
    });\r
    expect(streams.length).toBeGreaterThanOrEqual(5);\r
    expect(streams[0].pathD).not.toContain('NaN');\r
\r
    const net = buildConstellationNetwork({\r
      width: 1920,\r
      height: 1080,\r
      count: 18,\r
      theta: 0.4,\r
    });\r
    expect(net.nodes).toHaveLength(18);\r
    expect(Array.isArray(net.edges)).toBe(true);\r
\r
    const grid = projectHorizonFloorGrid({\r
      width: 1920,\r
      height: 1080,\r
      travelPhase: 0.35,\r
    });\r
    expect(grid.radialLines.length).toBeGreaterThanOrEqual(5);\r
    expect(grid.horizontalLines.length).toBeGreaterThanOrEqual(3);\r
\r
    expect(computeEdgeFadeOpacity(0, 540, 1920, 1080, 64)).toBe(0);\r
    expect(computeEdgeFadeOpacity(960, 540, 1920, 1080, 64)).toBe(1);\r
    const centerAtten = computeQuietZoneAttenuation(960, 540, 1920, 1080, 0.7, 0.42);\r
    const edgeAtten = computeQuietZoneAttenuation(40, 40, 1920, 1080, 0.7, 0.42);\r
    expect(centerAtten).toBeCloseTo(0.3, 4);\r
    expect(edgeAtten).toBe(1);\r
  });\r
\r
  it('upgrades AuroraMeshBackdrop v2 to GPU-only translate3d coordinates and supports ribbons, spotlight-wash & quietCenter', () => {\r
    const renderRibbonAt = (frame: number) =>\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={frame} fps={30}>\r
            <AuroraMeshBackdrop\r
              variant="ribbons"\r
              angleDeg={-20}\r
              quietCenter={0.65}\r
              periodFrames={180}\r
              quality="high"\r
            />\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
    const ribbon0 = renderRibbonAt(0);\r
    const ribbon45 = renderRibbonAt(45);\r
    expect(ribbon0).toContain('data-aurora-variant="ribbons"');\r
    expect(ribbon0).toContain('left:0;top:0');\r
    expect(ribbon0).toContain('translate3d(');\r
    expect(ribbon0).toContain('rotate(');\r
    expect(ribbon0).not.toBe(ribbon45);\r
    // Zero animated layout top/left percentages\r
    expect(ribbon0).not.toMatch(/left:[1-9][0-9.]*%/);\r
\r
    const washHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <StaticFrameProvider frame={20} fps={30}>\r
          <AuroraMeshBackdrop variant="spotlight-wash" />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(washHtml).toContain('data-aurora-variant="spotlight-wash"');\r
  });\r
\r
  it('uses GPU <mask> mode in DotGridBackdrop v2 to keep DOM nodes <= 16 on dense grids and supports new shapes & fades', () => {\r
    const denseRippleHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <DotGridBackdrop\r
            variant="ripple"\r
            shape="hex"\r
            spacing={32}\r
            edgeFadePct={15}\r
            quietCenter={0.5}\r
            quality="balanced"\r
          />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    const markerCount = (denseRippleHtml.match(/<(circle|path|polygon|rect)\\b/g) ?? []).length;\r
    expect(markerCount).toBeLessThanOrEqual(16);\r
    expect(denseRippleHtml).toContain('dot-grid-wavemask-');\r
    expect(denseRippleHtml).toContain('dot-grid-hipat-');\r
    expect(denseRippleHtml).toContain('<path');\r
\r
    const plusMaskHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <StaticFrameProvider frame={24} fps={30}>\r
          <DotGridBackdrop variant="wave-mask" shape="plus" spacing={40} quality="balanced" />\r
          <DotGridBackdrop variant="pattern" shape="diamond" spacing={40} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(plusMaskHtml).toContain('dot-grid-wavemask-');\r
    expect(plusMaskHtml).toContain('<path');\r
  });\r
\r
  it('supports ParticleField v2 seamlessLoop across durationInFrames, flow preset, streak shapes & strata', () => {\r
    const renderLoopFrame = (frame: number) =>\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={frame} durationInFrames={120} fps={30}>\r
            <ParticleField\r
              preset="flow"\r
              shape="streak"\r
              count={24}\r
              depthStrata={3}\r
              edgeFadePx={64}\r
              avoidCenterPct={0.65}\r
              seamlessLoop\r
              quality="high"\r
            />\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
    const f0 = renderLoopFrame(0);\r
    const f120 = renderLoopFrame(120);\r
    const coords0 = [...f0.matchAll(/<rect[^>]*transform="([^"]+)"/g)].map((m) => m[1]);\r
    const coords120 = [...f120.matchAll(/<rect[^>]*transform="([^"]+)"/g)].map((m) => m[1]);\r
    expect(coords0.length).toBeGreaterThanOrEqual(10);\r
    expect(coords0).toEqual(coords120);\r
    expect(f0).not.toContain('NaN');\r
\r
    const starHexHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={25} durationInFrames={120} fps={30}>\r
          <ParticleField preset="dust" shape="star" count={8} />\r
          <ParticleField preset="electrons" shape="hexagon" count={8} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(starHexHtml).toContain('<path');\r
    expect(starHexHtml).toContain('<polygon');\r
  });\r
\r
  it('caches FilmGrainOverlay v2 in a 256x256 tiled <pattern> in balanced quality and applies multiply blend for paper-fibers', () => {\r
    const paperHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={10} fps={30}>\r
          <FilmGrainOverlay variant="paper-fibers" quality="balanced" tiled tileSizePx={256} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(paperHtml).toContain('film-tile-');\r
    expect(paperHtml).toContain('width="256" height="256"');\r
    expect(paperHtml).toContain('mix-blend-mode:multiply');\r
    expect(paperHtml).toContain('data-film-grain-variant="paper-fibers"');\r
  });\r
});\r
\r
describe('Phase B2: BlueprintGridBackdrop & ContourWaveBackdrop', () => {\r
  it('renders BlueprintGridBackdrop graph-paper via nested patterns (< 15 SVG nodes) and adapts across StageContext 16:9 / 9:16 & themes', () => {\r
    const landscapeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={20} fps={30} width={1920} height={1080}>\r
          <StageLayout>\r
            <BlueprintGridBackdrop variant="graph-paper" majorStepPx={120} subdivisions={5} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    const portraitHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={20} fps={30} width={1080} height={1920}>\r
          <StageLayout>\r
            <BlueprintGridBackdrop variant="graph-paper" majorStepPx={120} subdivisions={5} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(landscapeHtml).toContain('data-blueprint-variant="graph-paper"');\r
    expect(landscapeHtml).toContain('bp-minor-');\r
    expect(landscapeHtml).toContain('bp-major-');\r
    const svgNodes = (landscapeHtml.match(/<(pattern|rect|path|circle|line)\\b/g) ?? []).length;\r
    expect(svgNodes).toBeLessThan(15);\r
\r
    expect(portraitHtml).toContain('viewBox="0 0 1080 1920"');\r
    expect(portraitHtml).toContain('data-blueprint-variant="graph-paper"');\r
  });\r
\r
  it('renders BlueprintGridBackdrop polar radar sweep and horizon-3d perspective grid cleanly across aspect ratios', () => {\r
    const polarHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={36} fps={30}>\r
          <BlueprintGridBackdrop variant="polar" radialDivisions={12} periodFrames={120} />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(polarHtml).toContain('data-blueprint-variant="polar"');\r
    expect(polarHtml).toContain('bp-radar-grad-');\r
    expect(polarHtml).toContain('<circle');\r
    expect(polarHtml).toContain('<line');\r
\r
    const horizonLandscape = renderToStaticMarkup(\r
      <VideoThemeProvider theme={HIGH_CONTRAST_THEME}>\r
        <StaticFrameProvider frame={15} fps={30} width={1920} height={1080}>\r
          <StageLayout>\r
            <BlueprintGridBackdrop variant="horizon-3d" radialDivisions={14} periodFrames={120} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    const horizonPortrait = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={15} fps={30} width={1080} height={1920}>\r
          <StageLayout>\r
            <BlueprintGridBackdrop variant="horizon-3d" radialDivisions={14} periodFrames={120} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(horizonLandscape).toContain('data-blueprint-variant="horizon-3d"');\r
    expect(horizonLandscape).toContain('bp-horizon-grad-');\r
    expect(horizonPortrait).toContain('viewBox="0 0 1080 1920"');\r
  });\r
\r
  it('renders ContourWaveBackdrop topographic isolines & silks with zero-NaN paths and exact periodFrames closure', () => {\r
    const renderTopo = (frame: number) =>\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={frame} fps={30}>\r
            <ContourWaveBackdrop\r
              variant="topographic"\r
              levels={6}\r
              quietCenter={0.5}\r
              periodFrames={180}\r
              quality="balanced"\r
            />\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
    const topo0 = renderTopo(0);\r
    const topo45 = renderTopo(45);\r
    const topo180 = renderTopo(180);\r
\r
    expect(topo0).toContain('data-contour-variant="topographic"');\r
    expect(topo0).toContain('<path');\r
    expect(topo0).not.toContain('NaN');\r
    expect(topo0).toContain('cw-quiet-mask-');\r
    expect(topo0).not.toBe(topo45);\r
\r
    const extractPaths = (html: string) =>\r
      [...html.matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);\r
    expect(extractPaths(topo0)).toEqual(extractPaths(topo180));\r
\r
    const silksHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={30} fps={30}>\r
          <ContourWaveBackdrop\r
            variant="silks"\r
            levels={5}\r
            filledBands\r
            quietCenter={0.45}\r
            periodFrames={180}\r
            quality="high"\r
          />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(silksHtml).toContain('data-contour-variant="silks"');\r
    expect(silksHtml).toContain('cw-silk-grad-');\r
    expect(silksHtml).not.toContain('NaN');\r
  });\r
\r
  it('freezes BlueprintGridBackdrop and ContourWaveBackdrop at a clean static phase when reducedMotion is enabled', () => {\r
    const renderReduced = (frame: number) =>\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <RenderCapabilitiesProvider reducedMotion>\r
            <StaticFrameProvider frame={frame} fps={30}>\r
              <BlueprintGridBackdrop variant="polar" periodFrames={120} />\r
              <BlueprintGridBackdrop variant="horizon-3d" periodFrames={120} />\r
              <ContourWaveBackdrop variant="topographic" periodFrames={120} />\r
            </StaticFrameProvider>\r
          </RenderCapabilitiesProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
    const r0 = renderReduced(0);\r
    const r60 = renderReduced(60);\r
    expect(r0).toContain('data-blueprint-frozen="true"');\r
    expect(r0).toContain('data-contour-frozen="true"');\r
    expect(r0).toBe(r60);\r
  });\r
});\r
\r
describe('Phase B3: ConstellationBackdrop & BackdropStage Orchestrator', () => {\r
  it('enforces ConstellationBackdrop quality node caps (fast <= 14, balanced <= 26, high <= 42) and distance threshold', () => {\r
    const caps = [\r
      ['fast', 14],\r
      ['balanced', 26],\r
      ['high', 42],\r
    ] as const;\r
\r
    for (const [tier, maxAllowed] of caps) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={25} fps={30}>\r
            <ConstellationBackdrop\r
              variant="network"\r
              count={80}\r
              connectRadiusPx={180}\r
              quality={tier}\r
              showPulse={false}\r
            />\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
      const nodeAttr = html.match(/data-constellation-nodes="(\\d+)"/);\r
      expect(Number(nodeAttr?.[1])).toBeLessThanOrEqual(maxAllowed);\r
      const circleCount = (html.match(/<circle\\b/g) ?? []).length;\r
      expect(circleCount).toBeLessThanOrEqual(maxAllowed);\r
      expect(html).not.toContain('NaN');\r
    }\r
\r
    const net = buildConstellationNetwork({\r
      width: 1920,\r
      height: 1080,\r
      count: 24,\r
      theta: 0.5,\r
      connectRadiusPx: 200,\r
    });\r
    for (const edge of net.edges) {\r
      expect(Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1)).toBeLessThan(200);\r
    }\r
\r
    const flowHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={40} fps={30}>\r
          <ConstellationBackdrop variant="flow-streams" count={18} showPulse quality="balanced" />\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(flowHtml).toContain('data-constellation-variant="flow-streams"');\r
    expect(flowHtml).toContain('stroke-dasharray="24 140"');\r
    expect(flowHtml).not.toContain('NaN');\r
  });\r
\r
  it('freezes ConstellationBackdrop coordinates identically across frames under reducedMotion', () => {\r
    const renderAt = (frame: number) =>\r
      renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <RenderCapabilitiesProvider reducedMotion>\r
            <StaticFrameProvider frame={frame} fps={30}>\r
              <ConstellationBackdrop variant="network" count={24} periodFrames={180} />\r
              <ConstellationBackdrop variant="flow-streams" count={16} periodFrames={180} />\r
            </StaticFrameProvider>\r
          </RenderCapabilitiesProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
    const f0 = renderAt(0);\r
    const f60 = renderAt(60);\r
    expect(f0).toContain('data-constellation-frozen="true"');\r
    expect(f0).toBe(f60);\r
  });\r
\r
  it('renders BackdropStage synchronously across all 7 presets and all 4 themes with quietCenter protection', () => {\r
    const presets: BackdropStagePreset[] = [\r
      'studio-aurora',\r
      'engineering-blueprint',\r
      'academic-notebook',\r
      'quantum-mesh',\r
      'topographic-zen',\r
      'cyber-constellation',\r
      'horizon-stage',\r
    ];\r
    const themes = [DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME];\r
\r
    for (const theme of themes) {\r
      for (const preset of presets) {\r
        const html = renderToStaticMarkup(\r
          <VideoThemeProvider theme={theme}>\r
            <StaticFrameProvider frame={30} fps={30}>\r
              <BackdropStage preset={preset} quietCenter="strong">\r
                <span data-stage-child="ok">Foreground Title</span>\r
              </BackdropStage>\r
            </StaticFrameProvider>\r
          </VideoThemeProvider>\r
        );\r
        expect(html).toContain(\`data-backdrop-stage-preset="\${preset}"\`);\r
        expect(html).toContain('data-backdrop-quiet="strong"');\r
        expect(html).toContain('data-backdrop-quiet-scrim="true"');\r
        expect(html).toContain('Foreground Title');\r
        expect(html).not.toContain('NaN');\r
      }\r
    }\r
  });\r
});\r
\r
describe('Phase L1: layoutMath, TitleCard v2 & SplitFrame v2', () => {\r
  it('computes aspect-aware layout scale, title measure, optical center lift, and Bento grid reflow purely', () => {\r
    const scale1080p = computeLayoutScale({width: 1920, height: 1080});\r
    expect(scale1080p.orientation).toBe('landscape');\r
    expect(scale1080p.typeScale).toBeCloseTo(1, 4);\r
\r
    const scalePortrait = computeLayoutScale({width: 1080, height: 1920});\r
    expect(scalePortrait.orientation).toBe('portrait');\r
    expect(scalePortrait.geoScale).toBeCloseTo(0.5625, 4);\r
    expect(scalePortrait.typeScale).toBeCloseTo(0.78, 4);\r
    expect(Math.round(96 * scalePortrait.typeScale)).toBeGreaterThanOrEqual(60);\r
\r
    const scaleSquare = computeLayoutScale({width: 1080, height: 1080});\r
    expect(scaleSquare.orientation).toBe('square');\r
    expect(scaleSquare.typeScale).toBeCloseTo(0.75, 4);\r
\r
    expect(computeTitleMeasurePx(1600, 'landscape')).toBe(1312);\r
    expect(computeTitleMeasurePx(900, 'portrait')).toBe(828);\r
    expect(computeOpticalCenterOffsetPx(1000)).toBe(-25);\r
\r
    const intrinsicPortrait = computeSplitLayoutMetrics({\r
      width: 1080,\r
      height: 1920,\r
      orientation: 'portrait',\r
      ratio: [1.3, 1],\r
      swapOnPortrait: true,\r
    });\r
    expect(intrinsicPortrait.isHorizontal).toBe(false);\r
    expect(intrinsicPortrait.verticalSizing).toBe('intrinsic');\r
    expect(intrinsicPortrait.leftFlex).toBe('0 0 auto');\r
    expect(intrinsicPortrait.rightFlex).toBe('0 0 auto');\r
    expect(intrinsicPortrait.paneOrder).toEqual(['right', 'left']);\r
\r
    const weightedPortrait = computeSplitLayoutMetrics({\r
      width: 1080,\r
      height: 1920,\r
      orientation: 'portrait',\r
      portraitRatio: [1.5, 1],\r
    });\r
    expect(weightedPortrait.verticalSizing).toBe('weighted');\r
    expect(weightedPortrait.leftFlex).toBe(1.5);\r
    expect(weightedPortrait.rightFlex).toBe(1);\r
\r
    const bentoPortrait = resolveBentoGridLayout({\r
      itemCount: 3,\r
      columns: 3,\r
      spans: [{colSpan: 2, rowSpan: 2}, {colSpan: 1}, {colSpan: 3}],\r
      orientation: 'portrait',\r
    });\r
    expect(bentoPortrait.columns).toBe(1);\r
    expect(bentoPortrait.items.every((item) => item.colSpan === 1 && item.rowSpan === 1)).toBe(\r
      true\r
    );\r
  });\r
\r
  it('renders TitleCard v2 across all 5 variants, ReactNode/LaTeX, BackdropStage, and keeps portrait font >= 60px', () => {\r
    const variants: TitleCardVariant[] = [\r
      'centered',\r
      'editorial',\r
      'chapter',\r
      'split-hero',\r
      'glass-card',\r
    ];\r
\r
    for (const variant of variants) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={DARK_THEME}>\r
          <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>\r
            <StageLayout safeArea="broadcast-title">\r
              <TitleCard\r
                variant={variant}\r
                motionPreset={variant === 'editorial' ? 'kinetic' : 'masked-rise'}\r
                backdropPreset={variant === 'glass-card' ? 'studio-aurora' : undefined}\r
                eyebrow="CHƯƠNG 02 · GIẢI TÍCH"\r
                chapterNumber={2}\r
                title={\r
                  variant === 'editorial' ? (\r
                    'Đạo hàm & Cực trị'\r
                  ) : (\r
                    <span>\r
                      Tích phân <Latex latex="\\int_0^2 x^2\\,dx" fontSize={48} />\r
                    </span>\r
                  )\r
                }\r
                subtitle="Trực quan hóa theo chuẩn sân khấu 16:9 và 9:16"\r
                meta="30 fps · Remotion STEM"\r
                showAccentRule\r
                fadeInFrames={12}\r
                totalFrames={120}\r
              />\r
            </StageLayout>\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
      expect(html).toContain(\`data-title-card-variant="\${variant}"\`);\r
      expect(html).toContain('data-title-accent-rule="true"');\r
      expect(html).toContain('CHƯƠNG 02');\r
      if (variant === 'chapter') {\r
        expect(html).toContain('data-title-chapter-number="02"');\r
      }\r
      if (variant === 'glass-card') {\r
        expect(html).toContain('data-glass-surface="lg"');\r
        expect(html).toContain('data-backdrop-stage-preset="studio-aurora"');\r
      }\r
    }\r
\r
    const portraitHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>\r
          <StageLayout safeArea="social-vertical">\r
            <TitleCard title="Portrait Title" subtitle="9:16 Readable Scale" totalFrames={120} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    const titleSizeAttr = portraitHtml.match(/data-title-size="(\\d+)"/);\r
    expect(Number(titleSizeAttr?.[1])).toBeGreaterThanOrEqual(60);\r
  });\r
\r
  it('renders SplitFrame v2 with header/footer, gradient divider, glass surfaces, swapOnPortrait, and reducedMotion safety', () => {\r
    const landscapeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={24} fps={30} width={1920} height={1080}>\r
          <StageLayout>\r
            <SplitFrame\r
              header={<div data-test="hdr">Slide Header</div>}\r
              footer={<div data-test="ftr">Slide Footer</div>}\r
              divider="gradient"\r
              paneSurface="glass"\r
              animatePanes\r
              swapOnPortrait\r
              left={<div data-test="left-pane">Left Visual</div>}\r
              right={<div data-test="right-pane">Right Text</div>}\r
            />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(landscapeHtml).toContain('data-split-direction="row"');\r
    expect(landscapeHtml).toContain('data-split-order="left,right"');\r
    expect(landscapeHtml).toContain('data-split-divider="gradient"');\r
    expect(landscapeHtml).toContain('data-glass-surface="md"');\r
    expect(landscapeHtml).toContain('Slide Header');\r
    expect(landscapeHtml).toContain('Slide Footer');\r
\r
    const portraitSwappedHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={HIGH_CONTRAST_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>\r
            <StageLayout safeArea="social-vertical">\r
              <SplitFrame\r
                divider="hairline"\r
                paneSurface="card"\r
                swapOnPortrait\r
                animatePanes\r
                respectSafeArea\r
                left={<div data-test="left-pane">Visual</div>}\r
                right={<div data-test="right-pane">Formula</div>}\r
              />\r
            </StageLayout>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(portraitSwappedHtml).toContain('data-split-direction="column"');\r
    expect(portraitSwappedHtml).toContain('data-split-vertical-sizing="intrinsic"');\r
    expect(portraitSwappedHtml).toContain('data-split-order="right,left"');\r
    expect(portraitSwappedHtml).toContain('data-split-divider="hairline"');\r
    expect(portraitSwappedHtml.indexOf('data-test="right-pane"')).toBeLessThan(\r
      portraitSwappedHtml.indexOf('data-test="left-pane"')\r
    );\r
  });\r
});\r
\r
describe('Phase L2: SlideFrame & BentoGridFrame', () => {\r
  it('renders SlideFrame with BackdropStage, SafeAreaBox, step counter, and exact slide progress bar ratio across all 4 themes', () => {\r
    const themes = [DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME];\r
\r
    for (const theme of themes) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={theme}>\r
          <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>\r
            <StageLayout safeArea="broadcast-action">\r
              <SlideFrame\r
                kicker="PHẦN 3 · VẬT LÝ"\r
                title="Dao động điều hòa"\r
                subtitle="Phương trình li độ theo thời gian"\r
                step={3}\r
                slideNumber={3}\r
                totalSlides={6}\r
                showProgressBar\r
                backdropPreset="topographic-zen"\r
                footerLeft="Vật lý 11"\r
                footerRight="30 fps"\r
              >\r
                <div data-slide-child="ok">Body Content</div>\r
              </SlideFrame>\r
            </StageLayout>\r
          </StaticFrameProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
      expect(html).toContain('data-backdrop-stage-preset="topographic-zen"');\r
      expect(html).toContain('data-safe-area-box="broadcast-action"');\r
      expect(html).toContain('data-slide-step="03"');\r
      expect(html).toContain('data-slide-counter="03 / 06"');\r
      expect(html).toContain('data-slide-progress="0.5000"');\r
      expect(html).toContain('width:50.00%');\r
      expect(html).toContain('Body Content');\r
    }\r
  });\r
\r
  it('reflows BentoGridFrame cleanly from 3 columns (16:9) -> 2 columns (1:1) -> 1 column (9:16) with glass/card/muted/outline surfaces & reducedMotion', () => {\r
    const sampleItems = [\r
      {\r
        id: 'hero-cell',\r
        colSpan: 2,\r
        rowSpan: 2,\r
        eyebrow: 'CHÍNH',\r
        title: 'Khối chính',\r
        surface: 'glass' as const,\r
        content: <span>Main visual</span>,\r
        footer: 'Footer note',\r
      },\r
      {\r
        id: 'side-1',\r
        title: 'Thẻ phụ 1',\r
        surface: 'card' as const,\r
        content: <span>Card 1</span>,\r
      },\r
      {\r
        id: 'side-2',\r
        title: 'Thẻ phụ 2',\r
        surface: 'outline' as const,\r
        content: <span>Card 2</span>,\r
      },\r
    ];\r
\r
    const landscapeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>\r
          <StageLayout>\r
            <BentoGridFrame columns={3} items={sampleItems} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(landscapeHtml).toContain('data-bento-columns="3"');\r
    expect(landscapeHtml).toContain('grid-template-columns:repeat(3, minmax(0, 1fr))');\r
    expect(landscapeHtml).toContain('data-bento-colspan="2"');\r
    expect(landscapeHtml).toContain('data-glass-surface="md"');\r
\r
    const squareHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1080}>\r
          <StageLayout>\r
            <BentoGridFrame columns={3} items={sampleItems} />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(squareHtml).toContain('data-bento-columns="2"');\r
    expect(squareHtml).toContain('grid-template-columns:repeat(2, minmax(0, 1fr))');\r
\r
    const portraitHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>\r
            <StageLayout safeArea="social-vertical">\r
              <BentoGridFrame columns={3} items={sampleItems} respectSafeArea />\r
            </StageLayout>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(portraitHtml).toContain('data-bento-columns="1"');\r
    expect(portraitHtml).toContain('grid-template-columns:repeat(1, minmax(0, 1fr))');\r
    expect(portraitHtml).toContain('data-bento-colspan="1"');\r
    expect(portraitHtml).toContain('data-bento-rowspan="1"');\r
  });\r
});\r
\r
describe('Phase L3: ComparisonFrame, FocusInsetFrame & Full Layout Frames Matrix', () => {\r
  it('renders ComparisonFrame across 2-3 semantic columns and flips arrow connector from horizontal (→) on 16:9 to vertical (↓) on 9:16', () => {\r
    const columns = [\r
      {\r
        id: 'col-a',\r
        badge: 'CÁCH CŨ',\r
        title: 'Phương pháp Cổ điển',\r
        tone: 'negative' as const,\r
        content: <span>O(n^2)</span>,\r
        summary: 'Chậm với dữ liệu lớn',\r
      },\r
      {\r
        id: 'col-b',\r
        badge: 'TỐI ƯU',\r
        title: 'Chia để trị',\r
        tone: 'positive' as const,\r
        content: <span>O(n log n)</span>,\r
        summary: 'Nhanh gấp nhiều lần',\r
      },\r
      {\r
        id: 'col-c',\r
        badge: 'ĐẶC BIỆT',\r
        title: 'Tuyến tính',\r
        tone: 'accent' as const,\r
        content: <span>O(n)</span>,\r
      },\r
    ];\r
\r
    const landscapeHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={36} fps={30} width={1920} height={1080}>\r
          <StageLayout>\r
            <ComparisonFrame columns={columns} connector="arrow" surface="glass" />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(landscapeHtml).toContain('data-comparison-direction="row"');\r
    expect(landscapeHtml).toContain('data-comparison-count="3"');\r
    expect(landscapeHtml).toContain('data-comparison-connector="arrow"');\r
    expect(landscapeHtml).toContain('data-comparison-connector-orientation="horizontal"');\r
    expect(landscapeHtml).toContain('data-comparison-connector-symbol="→"');\r
    expect(landscapeHtml).toContain('data-glass-surface="md"');\r
\r
    const portraitHtml = renderToStaticMarkup(\r
      <VideoThemeProvider theme={LIGHT_THEME}>\r
        <RenderCapabilitiesProvider reducedMotion>\r
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>\r
            <StageLayout safeArea="social-vertical">\r
              <ComparisonFrame\r
                columns={columns.slice(0, 2)}\r
                connector="arrow"\r
                surface="card"\r
                respectSafeArea\r
              />\r
            </StageLayout>\r
          </StaticFrameProvider>\r
        </RenderCapabilitiesProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(portraitHtml).toContain('data-comparison-direction="column"');\r
    expect(portraitHtml).toContain('data-comparison-connector-orientation="vertical"');\r
    expect(portraitHtml).toContain('data-comparison-connector-symbol="↓"');\r
  });\r
\r
  it('renders FocusInsetFrame in marginalia (70/30 -> column on 9:16) and pip modes respecting social-vertical safeInsets', () => {\r
    const marginaliaLandscape = renderToStaticMarkup(\r
      <VideoThemeProvider theme={ACADEMIC_PAPER_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>\r
          <StageLayout safeArea="broadcast-action">\r
            <FocusInsetFrame\r
              mode="marginalia"\r
              marginaliaSide="left"\r
              insetTitle="Ghi chú Tufte"\r
              primary={<div data-test="primary-stage">Primary Graph</div>}\r
              inset={<div data-test="rail-note">Marginalia Note</div>}\r
            />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(marginaliaLandscape).toContain('data-focus-mode="marginalia"');\r
    expect(marginaliaLandscape).toContain('data-focus-direction="row"');\r
    expect(marginaliaLandscape).toContain('data-focus-marginalia-side="left"');\r
    expect(marginaliaLandscape.indexOf('data-test="rail-note"')).toBeLessThan(\r
      marginaliaLandscape.indexOf('data-test="primary-stage"')\r
    );\r
\r
    const marginaliaPortrait = renderToStaticMarkup(\r
      <VideoThemeProvider theme={DARK_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>\r
          <StageLayout safeArea="social-vertical">\r
            <FocusInsetFrame\r
              mode="marginalia"\r
              marginaliaSide="left"\r
              primary={<div data-test="primary-stage">Primary Graph</div>}\r
              inset={<div data-test="rail-note">Marginalia Note</div>}\r
            />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
    expect(marginaliaPortrait).toContain('data-focus-direction="column"');\r
    expect(marginaliaPortrait.indexOf('data-test="primary-stage"')).toBeLessThan(\r
      marginaliaPortrait.indexOf('data-test="rail-note"')\r
    );\r
\r
    const pipPortraitSocial = renderToStaticMarkup(\r
      <VideoThemeProvider theme={HIGH_CONTRAST_THEME}>\r
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>\r
          <StageLayout safeArea="social-vertical">\r
            <FocusInsetFrame\r
              mode="pip"\r
              pipCorner="bottom-right"\r
              pipMarginPx={28}\r
              insetSurface="glass"\r
              insetTitle="Live Formula"\r
              primary={<div>Full Bleed Simulation</div>}\r
              inset={<Latex latex="E = mc^2" fontSize={28} />}\r
            />\r
          </StageLayout>\r
        </StaticFrameProvider>\r
      </VideoThemeProvider>\r
    );\r
\r
    expect(pipPortraitSocial).toContain('data-focus-mode="pip"');\r
    expect(pipPortraitSocial).toContain('data-focus-pip-corner="bottom-right"');\r
    expect(pipPortraitSocial).toContain('data-glass-surface="floating"');\r
    // On 1080x1920 social-vertical, bottom safeInset is round(1920*0.28)=538 plus scaled margin > 538\r
    const pipBottomMatch = pipPortraitSocial.match(/data-focus-pip-bottom="(\\d+)"/);\r
    const pipRightMatch = pipPortraitSocial.match(/data-focus-pip-right="(\\d+)"/);\r
    expect(Number(pipBottomMatch?.[1])).toBeGreaterThan(538);\r
    expect(Number(pipRightMatch?.[1])).toBeGreaterThan(162);\r
  });\r
\r
  it('renders all 6 Layout Frames synchronously across all 4 themes under StaticFrameProvider & reducedMotion without NaN', () => {\r
    const themes = [DARK_THEME, LIGHT_THEME, ACADEMIC_PAPER_THEME, HIGH_CONTRAST_THEME];\r
\r
    for (const theme of themes) {\r
      const html = renderToStaticMarkup(\r
        <VideoThemeProvider theme={theme}>\r
          <RenderCapabilitiesProvider reducedMotion>\r
            <StaticFrameProvider frame={18} fps={30} width={1920} height={1080}>\r
              <StageLayout safeArea="broadcast-action">\r
                <TitleCard variant="chapter" chapterNumber={1} title="Layout Matrix" />\r
                <SplitFrame divider="gradient" paneSurface="subtle" left={<span>L</span>} right={<span>R</span>} />\r
                <SlideFrame kicker="TEST" title="Slide" slideNumber={1} totalSlides={4}>\r
                  <BentoGridFrame\r
                    columns={2}\r
                    items={[\r
                      {id: '1', title: 'B1', content: <span>C1</span>},\r
                      {id: '2', title: 'B2', content: <span>C2</span>},\r
                    ]}\r
                  />\r
                </SlideFrame>\r
                <ComparisonFrame\r
                  columns={[\r
                    {id: 'x', title: 'X', tone: 'positive', content: <span>1</span>},\r
                    {id: 'y', title: 'Y', tone: 'warning', content: <span>2</span>},\r
                  ]}\r
                />\r
                <FocusInsetFrame\r
                  mode="pip"\r
                  primary={<span>Primary</span>}\r
                  inset={<span>Inset</span>}\r
                />\r
              </StageLayout>\r
            </StaticFrameProvider>\r
          </RenderCapabilitiesProvider>\r
        </VideoThemeProvider>\r
      );\r
\r
      expect(html).toContain('data-title-card-variant="chapter"');\r
      expect(html).toContain('data-split-divider="gradient"');\r
      expect(html).toContain('data-slide-counter="01 / 04"');\r
      expect(html).toContain('data-bento-grid-frame="true"');\r
      expect(html).toContain('data-comparison-frame="true"');\r
      expect(html).toContain('data-focus-mode="pip"');\r
      expect(html).not.toContain('NaN');\r
    }\r
  });\r
});\r
\r
\r
\r
\r
\r
\r
\r
`;export{e as default};
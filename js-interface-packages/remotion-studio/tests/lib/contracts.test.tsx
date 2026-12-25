import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import {
  renderToStaticMarkup} from 'react-dom/server';
import {Thumbnail} from '@remotion/player';
import {Sequence,
  useCurrentFrame} from 'remotion';
import {describe,
  expect,
  it} from 'vitest';
import {
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
  } from '../../examples';
import {
  applyEasing,
  applyRateFunction,
  ArcMotion,
  binNumericValues,
  BlurFocusReveal,
  buildSpringCoilPath,
  clipLineToBox,
  clipPolygonHalfPlane,
  ClipWipe,
  computeHistogramBins,
  computeLinearRegression,
  computeQuadraticRegression,
  computeQuartiles,
  computeSubTimelineFrame,
  cubicBezier,
  DEFAULT_KATEX_FONT_SPECS,
  EASING_PRESETS,
  EmphasisImpulse,
  evaluateAnalyticalSpring,
  evaluateQuadraticBezierArc,
  Fade,
  FlipCard3D,
  type FontFaceSetLike,
  generatePolygonVertices,
  getContrastRatio,
  getRelativeLuminance,
  getThemeFontSpecs,
  isBrightColor,
  KATEX_DOM_BACKEND,
  lerpRgbColor,
  VIDEO_THEMES,
  MaskedRise,
  MathBackendProvider,
  type MathRenderBackend,
  MorphContainer,
  MotionBeat,
  MotionChoreography,
  niceTickValues,
  parseHexRgb,
  parseRgbColor,
  pickReadableTextColor,
  piTickValues,
  PrismSplitReveal,
  projectCavalier3D,
  projectOrbit3D,
  RATE_FUNCTIONS,
  RenderCapabilitiesProvider,
  resolvePerceptualSpring,
  resolveTimingFrames,
  sampleArcLengthQuadraticBezier,
  sampleCurveSegments,
  sampleSpectralCurve,
  ScalePop,
  SeedProvider,
  solveOdeRK4,
  SpringSlide,
  StaggerGroup,
  StaticFrameProvider,
  StrokeDraw,
  SvgMotionGroup,
  toRgba,
  traceStreamline2D,
  useDeterministicSeed,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeTime,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
  VideoThemeProvider,
  waitForCoreFonts,
} from '@lib/core';
import {
  VideoAnimatedNumber,
  VideoAtmosphericVignette,
  VideoAuroraMeshBackdrop,
  VideoCompositeBackdrop,
  type BackdropStagePreset,
  VideoBlueprintGridBackdrop,
  buildConstellationNetwork,
  CameraContextProvider,
  VideoCameraRig,
  colorizeLatex,
  VideoConstellationBackdrop,
  VideoContourWaveBackdrop,
  computeCameraViewportTransform,
  computeDofBlurPx,
  computeEdgeFadeOpacity,
  computeElbowCalloutPath,
  computeFresnelSheenParams,
  computeParallaxLayerTransform,
  computeQuietZoneAttenuation,
  VideoDepthParallaxStack,
  VideoDotGridBackdrop,
  VideoEquationSweep,
  evaluateCameraShake,
  evaluateToroidalHarmonicField,
  VideoFilmGrainOverlay,
  VideoSurfaceCard,
  VideoHighlighterSweep,
  VideoKineticText,
  Latex,
  VideoLeaderCallout,
  VideoLeaderCalloutGroup,
  VideoMotionBlurTrail,
  ParallaxLayer,
  VideoParticleField,
  projectHorizonFloorGrid,
  VideoPulseWave,
  relaxVerticalCalloutPositions,
  sampleContourIsolines,
  sampleHarmonicRibbonPath,
  segmentKineticText,
  VideoShimmerSheen,
  VideoSpotlightMask,
  SvgLatex,
  VideoSvgLeaderCallout,
  VideoSvgPulseWave,
  VideoTiltCard3D,
  traceAmbientFlowStreams,
} from '@lib/primitives';
import {
  computeStageSafeInsets,
  VideoSafeAreaBox,
  STAGE_Z_LAYERS,
  VideoStageLayout,
  useStageContext,
} from '@lib/video';
import {
  BentoGridFrame,
  ComparisonFrame,
  computeLayoutScale,
  computeOpticalCenterOffsetPx,
  computeSplitLayoutMetrics,
  computeTitleMeasurePx,
  FocusInsetFrame,
  resolveBentoGridLayout,
  VideoFrame,
  SplitFrame,
} from '@lib/general';
import {
  VideoCallout,
  VideoTitleCard,
  type VideoTitleCardVariant,
} from '@lib/primitives';
import {
  VideoLowerThird,
  VideoStepBadge,
} from '@lib/video';
import {
  CalcAnimatedCurve,
  CalcAsymptoteLine,
  CalcCobwebPlot,
  StatCombinatorialGrid,
  CalcCoordinatePlane,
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
  SpacePolyhedron3D,
  StatProbabilityTree,
  CalcRiemannSum,
  CalcShadedArea,
  CalcSignTable,
  CalcSolidOfRevolution,
  Space3DCanvas,
  SpacePlaneSlice,
  SpaceSegment,
  AlgStepDerivation,
  CalcTangentLine,
  AlgTermGrouping,
  CalcUnitCircle,
  CalcVariationTable,
  CalcVector,
  StatVennDiagram,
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
  DataTable,
  FunnelChart,
  HeatmapMatrix,
  StatHistogram,
  KpiStatCard,
  LineChart,
  PieDonutChart,
  RadarChart,
  StatScatterRegression,
  TraceTruthTable,
  WaterfallChart,
} from '@lib/charts';
import {
  CodeAnnotation,
  CodeDiff,
  CodeReveal,
  CodeStepPlayer,
  CodeToken,
  CodeWindow,
  CodeExecutionWatchPanel,
  CodeFileTreeExplorer,
  CodeHttpApiPlayground,
  inferCodeLanguage,
  CodeLineHighlighter,
  CodeNotebookCell,
  CodePseudocodeBlock,
  sliceTokensToLength,
  CodeTerminalConsole,
  tokenizeCodeLine,
  tokenizeCpp,
  tokenizeHtml,
  tokenizeJsTs,
  tokenizePython,
  tokenizeSql,
} from '@lib/code';

const DOMAIN_LIBS = ['layouts', 'domains/math', 'domains/physics', 'domains/chemistry', 'domains/charts', 'domains/code'] as const;
const LIBS_ROOT = path.resolve(process.cwd(), 'src/lib');

const renderFullShowcaseTree = () => (
  <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
    <VideoStageLayout padding={24}>
      <Fade inFrames={15}>
        <SpringSlide fromY={20}>
          <ClipWipe direction="ltr" durationFrames={24}>
            <VideoTitleCard title="Contract Scene" subtitle="Deterministic Render" />
          </ClipWipe>
        </SpringSlide>
      </Fade>

      <SplitFrame
        primary={
          <BarChart
            data={[
              {label: 'Q1', value: 42},
              {label: 'Q2', value: 88},
            ]}
          />
        }
        secondary={
          <LineChart
            series={[
              {
                id: 's1',
                label: 'Series',
                color: '#0284c7',
                points: [
                  {x: 0, y: 1},
                  {x: 1, y: 4},
                ],
              },
            ]}
          />
        }
      />

      <PieDonutChart
        slices={[
          {label: 'Alpha', value: 65, color: '#0284c7'},
          {label: 'Beta', value: 35, color: '#10b981'},
        ]}
        centerLabel="100%"
        legendPlacement="bottom"
      />

      <DataTable
        columns={[
          {key: 'item', label: 'Item'},
          {key: 'val', label: 'Value', align: 'right'},
        ]}
        rows={[{item: 'Velocity', val: <Latex latex="v = 9.8\text{ m/s}" fontSize={20} />}]}
      />

      <ComparisonMatrix
        headers={['Legacy', 'Modern']}
        highlightColumn={1}
        items={[{feature: 'Deterministic', values: [false, true]}]}
      />

      <StatHistogram
        showPolygon
        showOgive
        bins={[
          {from: 0, to: 5, count: 4},
          {from: 5, to: 10, count: 8},
        ]}
      />

      <StatBoxPlot
        groups={[{id: 'g1', label: 'Class A', values: [4, 5, 6, 7, 8, 9, 15]}]}
        showIqrBracket
      />

      <StatScatterRegression
        regression="linear"
        points={[
          {x: 1, y: 2, xErr: 0.1, yErr: 0.2},
          {x: 2, y: 4.1, xErr: 0.1, yErr: 0.2},
          {x: 3, y: 5.9, xErr: 0.1, yErr: 0.2},
        ]}
      />

      <TraceTruthTable
        mode="trace"
        columns={[
          {key: 'i', label: 'i', role: 'pointer'},
          {key: 's', label: 'sum', role: 'state'},
        ]}
        rows={[
          {stepLabel: '1', values: {i: 0, s: 1}, cellStates: {i: 'read', s: 'write'}},
        ]}
      />

      <HeatmapMatrix
        rowLabels={['A', 'B']}
        colLabels={['A', 'B']}
        colorScale="confusion"
        values={[
          [10, 1],
          [2, 12],
        ]}
      />

      <ComboChart
        categories={['T1', 'T2', 'T3']}
        barSeries={[{id: 'b', label: 'Rain', values: [20, 80, 50]}]}
        lineSeries={[{id: 'l', label: 'Temp', values: [18, 28, 24], smooth: true}]}
      />

      <RadarChart
        axes={[
          {key: 'a', label: 'A'},
          {key: 'b', label: 'B'},
          {key: 'c', label: 'C'},
        ]}
        series={[{id: 's1', label: 'S1', values: [70, 85, 60]}]}
      />

      <WaterfallChart
        items={[
          {id: 's', label: 'Start', value: 100, kind: 'start'},
          {id: 'd1', label: '+25', value: 25, kind: 'delta'},
          {id: 't', label: 'Total', kind: 'total'},
        ]}
      />

      <FunnelChart
        stages={[
          {id: 'a', label: 'Top', value: 1000},
          {id: 'b', label: 'Mid', value: 450},
        ]}
      />

      <KpiStatCard label="Revenue" value={125} suffix="B" delta={12.5} sparkline={[80, 95, 110, 125]} />

      <VideoLowerThird heading="Section 1" subheading="Overview" />
      <VideoStepBadge step={1} label="Setup" description="Verify step badge" />
      <VideoCallout title="Note">
        <Latex latex="\int_0^2 x^2\,dx = \frac{8}{3}" />
      </VideoCallout>

      <CalcCoordinatePlane xDomain={[-1, 3]} yDomain={[-1, 5]}>
        <CalcHalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" />
        <CalcAsymptoteLine type="vertical" value={1} label="x=1" />
        <CalcSolidOfRevolution fn={(x) => 0.4 + 0.5 * x} fromX={0} toX={2} sliceAtX={1} />
        <CalcRiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="midpoint" />
        <CalcAnimatedCurve fn={(x) => x * x} label="f(x)=x^2" />
        <CalcCobwebPlot fn={(x) => Math.sqrt(Math.max(0, 2 + x))} u0={0.5} steps={3} />
        <CalcTangentLine fn={(x) => x * x} x0={1} showSlopeTriangle />
        <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} pattern="hatch" />
        <CalcVector from={[0, 0]} to={[1, 2]} label="\vec{v}" />
        <CalcPointMarker x={1} y={1} label="A(1;1)" projectToAxes xTickLabel="1" yTickLabel="1" />
      </CalcCoordinatePlane>

      <CalcUnitCircle toAngle={Math.PI / 3} showTanAxis showCotAxis />

      <GeometryCanvas xDomain={[-2, 5]} yDomain={[-2, 5]}>
        <GeoPolygon points={[[0, 0], [3, 0], [0, 3]]} />
        <GeoSegment from={[0, 0]} to={[3, 0]} equalMarks={1} />
        <GeoLine through={[[0, 0], [3, 3]]} mode="ray" dashed />
        <GeoCircle center={[0, 0]} radius={1.5} showCenter />
        <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[0, 3]} isRightAngle />
        <GeoPoint at={[0, 0]} label="O" />
      </GeometryCanvas>

      <Space3DCanvas projection="cavalier">
        <SpaceOxyzAxes axisLength={3} showUnitVectors showNegativeAxes />
        <SpacePolyhedron3D preset="pyramid-quad" params={{apexAt: 'A'}} />
        <SpaceSegment
          from={[1.4, -1.7, 3.4]}
          to={[1.4, -1.7, 0]}
          kind="altitude"
          showRightAngle
          rightAngleRef={[1.4, 1.7, 0]}
        />
        <SpacePlaneSlice
          points={[
            [0.7, -0.85, 1.7],
            [0.7, 0.85, 1.7],
            [-0.7, 0.85, 1.7],
          ]}
          label="(P)"
        />
        <SpaceDihedralAngleMarker
          apex={[1.4, 1.7, 0]}
          ray1={[1.4, -1.7, 0]}
          ray2={[1.4, -1.7, 3.4]}
        />
      </Space3DCanvas>

      <StatVennDiagram
        sets={[
          {id: 'A', label: 'A'},
          {id: 'B', label: 'B'},
        ]}
        highlightRegion="A_AND_B"
        regionLabels={{onlyA: '4', AandB: '2', onlyB: '5'}}
      />

      <AlgTermGrouping
        groups={[
          {id: 'g1', latex: 'x + \\frac{1}{x}', annotation: 'Cô-si:', annotationMath: '\\ge 2', highlight: true},
        ]}
      />

      <StatCombinatorialGrid
        rows={3}
        cols={4}
        checkerboard
        highlightedCells={[{row: 0, col: 0, label: 'S'}]}
        paths={[{points: [[0, 0], [2, 0], [2, 3], [4, 3]]}]}
      />

      <AlgModularCircle modulus={7} stepMode="power" multiplier={3} startValue={1} centerLabel="\pmod{7}" />

      <StatProbabilityTree
        branches={[
          {
            id: 'A',
            label: 'A',
            edgeLabel: '0.6',
            highlight: true,
            children: [{id: 'AB', label: 'B', edgeLabel: '0.8', terminalLabel: '0.48'}],
          },
        ]}
      />

      <CalcVariationTable
        nodes={[
          {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
          {x: '1', derivativeMark: 'double-bar', yDoubleBar: true, yLeft: '+\\infty', yRight: '-\\infty'},
          {x: '+\\infty', yPosition: 'top', yValue: '+\\infty'},
        ]}
        intervals={[
          {sign: '+', trend: 'up'},
          {sign: '+', trend: 'up'},
        ]}
      />

      <CalcSignTable
        xValues={['-\\infty', '1', '+\\infty']}
        highlightSigns="+"
        rows={[{label: 'x - 1', marks: ['0'], signs: ['-', '+']}]}
      />

      <CalcNumberLine
        domain={[-2, 4]}
        ticks={[{value: 1, latex: '1'}]}
        intervals={[{from: 1, to: '+inf', leftBracket: '[', mode: 'keep'}]}
      />

      <AlgStepDerivation
        steps={[
          {id: '1', left: 'x', relation: '=', right: '1', note: 'Nghiệm duy nhất', accent: 'result'},
        ]}
      />

      <AlgFormulaReveal latex="E = mc^2" boxed />

      <PhysicsStage groundY={0} showTicks>
        <MechForceVector origin={[0, 0]} fx={2} fy={1} showComponents showAngleArc />
        <MechVectorSumDiagram
          origin={[0, 0]}
          vectors={[
            {fx: 2, fy: 0.5, label: '\\vec{F}_1'},
            {fx: 0.5, fy: 1.5, label: '\\vec{F}_2'},
          ]}
        />
        <MechTrajectoryMotion
          positionAt={(t) => [t, t]}
          maxTimeSec={2}
          showVelocity
          showAcceleration
          strobeInterval={0.5}
        />
        <MechSpringOscillator anchor={[0, 0]} restLength={2} amplitude={0.4} omega={2} showVectors />
        <WaveVisualizer amplitude={0.8} wavelength={2} frequency={1} xRange={[0, 4]} />
        <MechPendulumRig pivot={[0, 2]} length={1.8} maxAngleRad={0.3} omega={2} showForces />
        <WavePhasorDiagram
          cx={320}
          cy={200}
          radiusPx={90}
          phasors={[{id: 'p1', amplitude: 2, omega: 2, phase0: 0, label: 'x'}]}
        />
        <ThermoEnergyBarGauge omega={2} amplitude={1} x={520} y={80} />
      </PhysicsStage>
      <MechInclinedPlaneRig angleDeg={30} pulleyAtTop frictionCoeff={0.2} />
      <WaveStanding boundary="fixed-free" harmonics={2} />
      <WaveInterference2D sourceDistance={4} wavelength={1} probePoint={[0.8, 1.5]} />
      <EmElectricCircuit
        branches={[
          {id: 'b1', from: [0, 0], to: [0, 2], type: 'battery', label: 'E', current: 1},
          {id: 'b2', from: [0, 2], to: [2, 2], type: 'switch', switchClosed: true, current: 1},
          {id: 'b3', from: [2, 2], to: [2, 0], type: 'resistor', label: 'R', current: 1},
          {id: 'b4', from: [2, 0], to: [0, 0], type: 'wire', current: 1},
        ]}
      />
      <EmRlcPhasor ur={80} ul={90} uc={50} />
      <EmFieldLines2D mode="electrostatic" />
      <ThermoGasPistonChamber />
      <ThermoCycleDiagram
        states={[
          {id: '1', label: '1', x: 2, y: 4},
          {id: '2', label: '2', x: 4, y: 2},
          {id: '3', label: '3', x: 2, y: 2},
        ]}
        processes={[
          {from: '1', to: '2', kind: 'isothermal'},
          {from: '2', to: '3', kind: 'isobaric'},
          {from: '3', to: '1', kind: 'isochoric'},
        ]}
      />
      <OpticsRayBench />
      <WaveYoungSlitPattern />
      <EmInduction />
      <MechPulleySystem />
      <MechCollisionTrack />
      <MechRigidBodyPivot
        forces={[
          {id: 'f1', r: -2, angleDeg: -90, magnitude: 2, label: '\\vec{F}_1'},
          {id: 'f2', r: 2, angleDeg: -60, magnitude: 2.5, label: '\\vec{F}_2'},
        ]}
      />
      <MechCircularMotionRig />
      <MechKeplerOrbit />
      <QuantumEnergyLevelDiagram />
      <QuantumNuclearDecayView />

      <OrgChemMoleculeDiagram
        atoms={[
          {id: 'a1', symbol: 'CH_3', rawLatex: true, x: 180, y: 200},
          {id: 'a2', symbol: 'OH', rawLatex: true, x: 340, y: 200},
        ]}
        bonds={[{from: 'a1', to: 'a2', order: 1}]}
      />
      <GenChemBohrAtom symbol="He" protons={2} shells={[2]} />
      <ChemReactionEquation
        reactants={[{coeff: '2', latex: 'H_2'}, {latex: 'O_2'}]}
        products={[{coeff: '2', latex: 'H_2O'}]}
        showBalancing
      />
      <ChemBeakerVessel labelLatex="\text{pH} = 7.0" />
      <ChemEnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} />
      <OrgChemStructureBuilder
        template="benzene"
        substituents={[{position: 1, groupLatex: 'OH'}]}
      />
      <GenChemOrbitalDiagram />
      <GenChemPeriodicTable />
      <ChemTitrationBench />
      <AppChemElectrochemicalCell />
      <ChemPhaseDiagramPT />
      <ChemReactionKineticsView />
      <ChemEquilibriumShiftLab />
      <ChemSpectrumAnalyzer
        mode="atomic-line"
        peaks={[{position: 656.3, intensity: 95, labelLatex: 'H_\\alpha'}]}
      />
      <InorgChemCrystalLattice3D latticeType="fcc" />
      <ChemHessCycleDiagram />
      <ChemLabApparatus preset="distillation" />

      <CodeWindow filename="script.py" languageLabel="Python">
        <CodeReveal lines={['def area(x):', '  return x ** 3 / 3']} />
        <CodeLineHighlighter lines={['def area(x):', '  return x ** 3 / 3']} focusRange={[2, 2]} />
        <CodeDiff
          rows={[
            {type: 'removed', text: 'return x * x'},
            {type: 'added', text: 'return x ** 3 / 3'},
          ]}
        />
        <CodeAnnotation targetLine={2} text="Closed form" latex="\frac{x^3}{3}" />
      </CodeWindow>
    </VideoStageLayout>
  </VideoThemeProvider>
);

describe('Architecture & Dependency DAG Contracts', () => {
  it('forbids cross-domain imports and direct Remotion timeline hooks inside domain libraries', () => {
    for (const libName of DOMAIN_LIBS) {
      const libDir = path.join(LIBS_ROOT, libName);
      const files = fs
        .readdirSync(libDir)
        .filter((file) => (file.endsWith('.ts') || file.endsWith('.tsx')) && !file.endsWith('.d.ts'));

      expect(files.length).toBeGreaterThan(0);

      for (const file of files) {
        const content = fs.readFileSync(path.join(libDir, file), 'utf8');
        const otherDomains = DOMAIN_LIBS.filter((d) => d !== libName);

        for (const other of otherDomains) {
          expect(content).not.toMatch(new RegExp(`from\\s+['"]@lib/${other}['"]`));
          expect(content).not.toMatch(new RegExp(`from\\s+['"]\\.\\./${other}`));
        }

        expect(content).not.toMatch(/\buseCurrentFrame\s*\(/);
        expect(content).not.toMatch(/\buseVideoConfig\s*\(/);
      }
    }
  });

  it('decouples KaTeX CSS from Latex.tsx and exposes @lib/core/katex.css and architectural subpaths', () => {
    const latexSource = fs.readFileSync(path.join(LIBS_ROOT, 'primitives/typography/Latex.tsx'), 'utf8');
    const katexCssSource = fs.readFileSync(path.join(LIBS_ROOT, 'core/katex.css'), 'utf8');
    const corePkg = JSON.parse(
      fs.readFileSync(path.join(LIBS_ROOT, 'core/package.json'), 'utf8')
    ) as {exports?: Record<string, unknown>};

    expect(latexSource).not.toContain('katex.min.css');
    expect(katexCssSource).toContain("katex/dist/katex.min.css");
    expect(corePkg.exports?.['./katex.css']).toBe('./katex.css');
    for (const sub of [
      './tokens',
      './utils',
      './runtime',
      './timeline',
      './motion',
      './types',
    ]) {
      expect(corePkg.exports?.[sub]).toBeDefined();
    }
  });
});

describe('Deterministic & Lifecycle Frame Contracts', () => {
  it('renders identically across repeated renders at the same pinned frame', () => {
    const firstPass = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        {renderFullShowcaseTree()}
      </StaticFrameProvider>
    );
    const secondPass = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        {renderFullShowcaseTree()}
      </StaticFrameProvider>
    );

    expect(firstPass).toBe(secondPass);
    expect(firstPass.length).toBeGreaterThan(5000);
  });

  it.each([0, 30, 120])(
    'renders all 37 components cleanly without throwing at frame %i',
    (frame) => {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          {renderFullShowcaseTree()}
        </StaticFrameProvider>
      );
      expect(html).toContain('<svg');
      expect(html).toContain('katex');
    }
  );

  it('renders cleanly outside both Remotion Player and StaticFrameProvider (default settled mode)', () => {
    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <BarChart data={[{label: 'Settled', value: 100}]} />
        <Latex latex="a^2 + b^2 = c^2" />
      </VideoThemeProvider>
    );

    expect(html).toContain('Settled');
    expect(html).toContain('100');
    expect(html).toContain('katex');
  });
});

describe('P2 Extension Points', () => {
  it('supports custom tokenizeLine on CodeReveal, CodeLineHighlighter, and CodeDiff', () => {
    const pythonTokenizer = (line: string): CodeToken[] =>
      line.split(/(\s+)/).map((part) => ({
        text: part,
        color: part === 'def' ? '#ff00aa' : '#112233',
      }));

    const revealHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <CodeReveal lines={['def solve(x):']} tokenizeLine={pythonTokenizer} showCursor={false} />
      </StaticFrameProvider>
    );
    const highlightHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <CodeLineHighlighter
          lines={['def solve(x):']}
          focusRange={[1, 1]}
          tokenizeLine={pythonTokenizer}
        />
      </StaticFrameProvider>
    );
    const diffHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <CodeDiff
          rows={[{type: 'added', text: 'def solve(x):'}]}
          tokenizeLine={pythonTokenizer}
        />
      </StaticFrameProvider>
    );

    expect(revealHtml).toContain('color:#ff00aa');
    expect(highlightHtml).toContain('color:#ff00aa');
    expect(diffHtml).toContain('color:#ff00aa');
  });

  it('supports rawLatex on OrgChemMoleculeDiagram atoms for subscripted functional groups', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <OrgChemMoleculeDiagram
          atoms={[
            {id: 'methyl', symbol: 'CH_3', rawLatex: true, x: 120, y: 120},
            {id: 'plain', symbol: 'Cl', x: 240, y: 120},
          ]}
          bonds={[{from: 'methyl', to: 'plain', order: 1}]}
        />
      </StaticFrameProvider>
    );

    // Subscripted CH_3 rendered with KaTeX msub structure rather than plain \text{CH_3}
    expect(html).toContain('msupsub');
    expect(html).toContain('Cl');
  });

  it('renders PieDonutChart responsively with bottom legend placement', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <PieDonutChart
          slices={[
            {label: 'One', value: 70, color: '#38bdf8'},
            {label: 'Two', value: 30, color: '#34d399'},
          ]}
          legendPlacement="bottom"
        />
      </StaticFrameProvider>
    );

    expect(html).toContain('flex-direction:column');
    expect(html).toContain('max-width:100%');
    expect(html).toContain('height:auto');
  });
});

describe('P0 Vietnamese THPT & HSG Math Contracts', () => {
  it('computes nice ticks, pi ticks, and splits curves across asymptotes', () => {
    expect(niceTickValues([0, 100], 5)).toEqual([20, 40, 60, 80, 100]);

    const piTicks = piTickValues([-Math.PI, Math.PI], 0.5);
    expect(piTicks.map((t) => t.latex)).toEqual(['-\\pi', '-\\frac{\\pi}{2}', '\\frac{\\pi}{2}', '\\pi']);

    const segments = sampleCurveSegments(
      (x) => 1 / (x - 1),
      -1,
      3,
      80,
      [-5, 5],
      (x) => x * 100,
      (y) => 500 - y * 50,
      {asymptotes: [1]}
    );
    expect(segments.length).toBeGreaterThanOrEqual(2);
  });

  it('renders CalcCoordinatePlane equal aspectRatio, CalcVariationTable, CalcSignTable, CalcNumberLine, and AlgStepDerivation', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <CalcCoordinatePlane
            xDomain={[-Math.PI, Math.PI]}
            yDomain={[-2, 2]}
            xTickFormat="pi"
            aspectRatio="equal"
            width={800}
            height={600}
          >
            <CalcAnimatedCurve fn={(x) => 1 / (x - 0.5)} asymptotes={[0.5]} dashed />
            <CalcPointMarker x={0} y={-2} label="A" projectToAxes />
          </CalcCoordinatePlane>
          <CalcVariationTable
            nodes={[
              {x: '-\\infty', yPosition: 'bottom', yValue: '-\\infty'},
              {x: '0', derivativeMark: '0', yPosition: 'top', yValue: '4'},
              {x: '+\\infty', yPosition: 'bottom', yValue: '-\\infty'},
            ]}
            intervals={[
              {sign: '+', trend: 'up'},
              {sign: '-', trend: 'down'},
            ]}
          />
          <CalcSignTable
            xValues={['-\\infty', '2', '+\\infty']}
            highlightSigns="+"
            rows={[{label: 'x - 2', marks: ['0'], signs: ['-', '+']}]}
          />
          <CalcNumberLine
            domain={[-3, 3]}
            ticks={[{value: 0, latex: '0'}]}
            intervals={[
              {from: '-inf', to: 0, rightBracket: ')', mode: 'exclude'},
              {from: 0, to: '+inf', leftBracket: '[', mode: 'keep'},
            ]}
          />
          <AlgStepDerivation
            steps={[
              {id: 'a', left: 'P', relation: '\\ge', right: '2', note: 'Áp dụng BĐT Cô-si'},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Variation table');
    expect(html).toContain('Sign table');
    expect(html).toContain('Number line');
    expect(html).toContain('Áp dụng BĐT Cô-si');
    expect(html).toContain('<pattern');
  });

  it('renders P1 CalcAsymptoteLine, CalcTangentLine, CalcHalfPlaneRegion, CalcUnitCircle, GeometryCanvas, and StatProbabilityTree', () => {
    const clipped = clipLineToBox(
      {x: -50, y: 100},
      {x: 350, y: 100},
      {left: 0, right: 200, top: 0, bottom: 200}
    );
    expect(clipped).toEqual([
      {x: 0, y: 100},
      {x: 200, y: 100},
    ]);

    const poly = clipPolygonHalfPlane(
      [
        {x: 0, y: 0},
        {x: 4, y: 0},
        {x: 4, y: 4},
        {x: 0, y: 4},
      ],
      1,
      1,
      4
    );
    expect(poly.length).toBe(3);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <CalcCoordinatePlane xDomain={[-2, 4]} yDomain={[-2, 6]}>
            <CalcHalfPlaneRegion a={1} b={1} c={3} operator="<=" shadeTarget="excluded" label="x+y=3" />
            <CalcAsymptoteLine type="oblique" slope={1} intercept={0} label="y=x" />
            <CalcTangentLine fn={(x) => x * x} x0={(p) => p * 2} showSlopeTriangle />
          </CalcCoordinatePlane>
          <CalcUnitCircle toAngle={(3 * Math.PI) / 4} showTanAxis showCotAxis />
          <GeometryCanvas xDomain={[-2, 4]} yDomain={[-2, 4]}>
            <GeoPolygon points={[[0, 0], [3, 0], [1, 2]]} />
            <GeoCircle center={[1, 1]} radius={1.2} />
            <GeoAngle vertex={[0, 0]} rayA={[3, 0]} rayB={[1, 2]} arcs={2} label="\alpha" />
            <GeoPoint at={[1, 2]} label="A" />
          </GeometryCanvas>
          <StatProbabilityTree
            branches={[
              {id: 'A', label: 'A', edgeLabel: '0.5', highlight: true},
              {id: 'Ac', label: '\\overline{A}', edgeLabel: '0.5'},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Trigonometric unit circle');
    expect(html).toContain('Euclidean geometry canvas');
    expect(html).toContain('Probability tree');
  });

  it('computes 3D projections and renders P2 Space3D, CalcRiemannSum, CalcCobwebPlot, StatVennDiagram, and AlgTermGrouping', () => {
    const cav = projectCavalier3D({x: 0, y: 1, z: 2}, {scale: 100, origin: {x: 300, y: 400}});
    expect(cav.x).toBeCloseTo(400, 4);
    expect(cav.y).toBeCloseTo(200, 4);

    const orb = projectOrbit3D({x: 0, y: 0, z: 0}, {origin: {x: 250, y: 350}});
    expect(orb.x).toBeCloseTo(250, 4);
    expect(orb.y).toBeCloseTo(350, 4);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <Space3DCanvas projection="orbit" yawDeg={35} pitchDeg={22}>
            <SpaceOxyzAxes showUnitVectors showNegativeAxes />
            <SpacePolyhedron3D preset="prism-tri" />
            <SpaceSegment
              from={[1.4, -1.7, 3]}
              to={[1.4, -1.7, 0]}
              kind="altitude"
              showRightAngle
              rightAngleRef={[1.4, 1.7, 0]}
              label="h"
            />
            <SpacePlaneSlice
              points={[
                [1, 0, 1],
                [0, 1, 1],
                [-1, 0, 1],
              ]}
              label="(P)"
            />
            <SpaceDihedralAngleMarker
              apex={[0, 0, 0]}
              ray1={[1, 0, 0]}
              ray2={[0, 0, 1]}
              label="\varphi"
            />
          </Space3DCanvas>
          <CalcCoordinatePlane xDomain={[0, 3]} yDomain={[0, 5]}>
            <CalcRiemannSum fn={(x) => x * x} fromX={0} toX={2} subdivisions={[4, 8]} method="trapezoid" />
            <CalcCobwebPlot fn={(x) => Math.sqrt(2 + x)} u0={0.5} steps={4} />
          </CalcCoordinatePlane>
          <StatVennDiagram
            sets={[
              {id: 'A', label: 'A'},
              {id: 'B', label: 'B'},
              {id: 'C', label: 'C'},
            ]}
            highlightRegion="A_AND_B_AND_C"
            regionLabels={{center: '3'}}
          />
          <AlgTermGrouping
            groups={[
              {
                id: 'g1',
                latex: '(x - 1) + \\frac{4}{x - 1}',
                annotation: 'Cô-si:',
                annotationMath: '\\ge 4',
                highlight: true,
              },
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('3D spatial geometry canvas');
    expect(html).toContain('Venn diagram');
    expect(html).toContain('Cô-si:');
    expect(html).toContain('S_n');
  });

  it('renders P3 CalcSolidOfRevolution, StatCombinatorialGrid, and AlgModularCircle cleanly', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <CalcCoordinatePlane xDomain={[-0.2, 2.5]} yDomain={[-2, 2]} aspectRatio="equal">
            <CalcSolidOfRevolution
              fn={(x) => 0.5 + 0.4 * x}
              lowerFn={(x) => 0.2 * x}
              fromX={0}
              toX={2}
              sliceAtX={1.2}
              sliceLabel="R(x)"
            />
          </CalcCoordinatePlane>
          <StatCombinatorialGrid
            rows={4}
            cols={5}
            checkerboard
            highlightedCells={[{row: 1, col: 2, label: 'A'}]}
            paths={[{points: [[0, 0], [3, 0], [3, 4], [5, 4]], label: 'P'}]}
          />
          <AlgModularCircle
            modulus={7}
            stepMode="power"
            multiplier={3}
            startValue={1}
            highlightResidues={[1]}
            centerLabel="\mathrm{ord}_7(3)=6"
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Combinatorial lattice grid');
    expect(html).toContain('Modular arithmetic residue circle');
    expect(html).toContain('R(x)');
  });

  it('scales inline Latex with inlineScale, propagates --remotion-ui-font, and connects theme typography tokens', () => {
    const customFont = '"Be Vietnam Pro", sans-serif';
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={120}>
        <VideoThemeProvider
          theme={{
            ...VIDEO_THEMES.editorial,
            fonts: {...VIDEO_THEMES.editorial.fonts, body: customFont},
            textSizes: {...VIDEO_THEMES.editorial.textSizes, display: 120, title: 60, body: 40},
          }}
        >
          <Latex latex="x^2 + 1" fontSize={32} />
          <Latex latex="a + b" fontSize="inherit" />
          <Latex latex="\int x\,dx" displayMode fontSize={50} />
          <VideoTitleCard title="ỨNG DỤNG ĐẠO HÀM" />
          <VideoCallout title="Lưu ý">Nội dung</VideoCallout>
          <ChemEnergyProfile
            reactantEnergy={30}
            activationPeak={80}
            productEnergy={20}
            labels={{yAxis: 'Năng lượng thế', reactants: 'Chất tham gia'}}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    // Inline 32 * 0.85 = 27.2px; inherit 0.85em; display giữ nguyên 50px
    expect(html).toContain('font-size:27.2px');
    expect(html).toContain('font-size:0.850em');
    expect(html).toContain('font-size:50px');
    expect(html).toContain('--remotion-ui-font:&quot;Be Vietnam Pro&quot;, sans-serif');
    // VideoTitleCard uses textSizes.display=120 and lineHeight=1.18
    expect(html).toContain('font-size:120px');
    expect(html).toContain('line-height:1.18');
    // VideoCallout dùng đúng textSizes.body
    expect(html).toContain('font-size:40px');
    // ChemEnergyProfile renders localized Vietnamese text labels via SVG text without KaTeX wrapping
    expect(html).toContain('Năng lượng thế');
    expect(html).toContain('Chất tham gia');
  });
});

describe('P0 Vietnamese THPT & HSG Physics Contracts', () => {
  it('generates valid SVG coil paths via buildSpringCoilPath', () => {
    const pathD = buildSpringCoilPath({x: 0, y: 0}, {x: 200, y: 0}, 8, 15, 16);
    expect(pathD.startsWith('M 0.00 0.00 L ')).toBe(true);
    expect(pathD.endsWith(' L 200.00 0.00')).toBe(true);
  });

  it('renders upgraded PhysicsStage, MechForceVector, MechTrajectoryMotion, MechSpringOscillator, MechPendulumRig and new P0 components at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <PhysicsStage pixelsPerMeter={100} groundY={0} wallX={-1} showTicks>
              <MechForceVector
                origin={[0, 0]}
                originAt={(t) => [t * 0.5, 1]}
                fx={2}
                fy={1.5}
                vectorAt={(t) => [2 + 0.1 * t, 1.5]}
                showAngleArc
                angleLabel="\alpha"
              />
              <MechVectorSumDiagram
                mode="polygon"
                vectors={[
                  {fx: 2, fy: 0.4, label: '\\vec{F}_1'},
                  {fx: 0.8, fy: 1.6, label: '\\vec{F}_2'},
                ]}
              />
              <MechTrajectoryMotion
                positionAt={(t) => [2 * t, 4 * t - 4.9 * t * t]}
                maxTimeSec={0.8}
                showVelocity
                showAcceleration
                strobeInterval={0.2}
                showProjections
              />
              <MechSpringOscillator
                anchor={[0, 1]}
                restLength={2}
                amplitude={0.5}
                omega={3}
                angleDeg={30}
                equilibriumOffset={0.4}
                showVectors
              />
              <MechPendulumRig
                pivot={[0, 2]}
                length={2}
                pegDistanceBelowPivot={1}
                maxAngleRad={0.4}
                omega={3}
                showForces
              />
              <ThermoEnergyBarGauge omega={Math.PI} amplitude={1.2} x={720} y={40} />
            </PhysicsStage>
            <MechInclinedPlaneRig
              angleDeg={35}
              frictionCoeff={0.25}
              pulleyAtTop
              hangingMassLabel="m_2"
              showForceDiagram
            />
            <WavePhasorDiagram
              showResultant
              highlightSector={[0, Math.PI / 2]}
              phasors={[
                {id: 'x1', amplitude: 3, omega: Math.PI, phase0: 0, label: 'x_1'},
                {id: 'x2', amplitude: 2, omega: Math.PI, phase0: Math.PI / 3, label: 'x_2'},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Physics simulation stage');
      expect(html).toContain('Inclined plane mechanics diagram');
      expect(html).toContain('Fresnel phasor diagram');
      expect(html).toContain('Cơ năng');
      expect(html).toContain('<pattern');
    }
  });
});

describe('P1 Vietnamese THPT & HSG Physics Contracts', () => {
  it('traces 2D streamlines deterministically via traceStreamline2D', () => {
    const pts = traceStreamline2D(
      (x, y) => ({x: -y, y: x}),
      {x: 1, y: 0},
      0.1,
      20,
      {minX: -2, maxX: 2, minY: -2, maxY: 2}
    );
    expect(pts.length).toBe(21);
    expect(Math.hypot(pts[20].x, pts[20].y)).toBeCloseTo(1, 1);
  });

  it('renders WaveStanding, WaveInterference2D, EmElectricCircuit, EmRlcPhasor, and both modes of EmFieldLines2D at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <WaveStanding boundary="fixed-fixed" harmonics={3} label="\ell = 3\lambda/2" />
            <WaveStanding boundary="fixed-free" harmonics={2} />
            <WaveInterference2D
              sourceDistance={4.4}
              wavelength={1.0}
              probePoint={[1.0, 1.8]}
              phaseDiffRad={Math.PI}
            />
            <EmElectricCircuit
              resistorStyle="zigzag"
              branches={[
                {id: 'ac', from: [0, 0], to: [0, 2], type: 'ac-source', label: 'u(t)', current: (t) => Math.sin(t)},
                {id: 'r', from: [0, 2], to: [2, 2], type: 'resistor', label: 'R', current: (t) => Math.sin(t)},
                {id: 'l', from: [2, 2], to: [4, 2], type: 'inductor', label: 'L', current: (t) => Math.sin(t)},
                {id: 'c', from: [4, 2], to: [4, 0], type: 'capacitor', label: 'C', current: (t) => Math.sin(t)},
                {id: 'b', from: [4, 0], to: [2, 0], type: 'bulb', current: (t) => Math.sin(t)},
                {id: 'a', from: [2, 0], to: [0, 0], type: 'ammeter', meterReading: '0.7 A', current: (t) => Math.sin(t)},
              ]}
            />
            <EmRlcPhasor ur={100} ul={80} uc={80} mode="polygon" />
            <EmFieldLines2D mode="electrostatic" />
            <EmFieldLines2D mode="magnetic-uniform" magneticDirection="dot" />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Standing wave simulation');
      expect(html).toContain('2D two-source wave interference diagram');
      expect(html).toContain('Electrical circuit schematic');
      expect(html).toContain('AC RLC phasor diagram');
      expect(html).toContain('Cộng hưởng (φ = 0)');
      expect(html).toContain('2D electromagnetic field lines simulation');
    }
  });
});

describe('P2 Vietnamese THPT & HSG Physics Contracts', () => {
  it('renders ThermoGasPistonChamber, ThermoCycleDiagram, OpticsRayBench, WaveYoungSlitPattern, and EmInduction cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <ThermoGasPistonChamber thermalWall="adiabatic" heatFlux="heating" temperatureAt={450} />
            <ThermoCycleDiagram
              diagramType="pV"
              states={[
                {id: '1', label: '1', x: 2, y: 4.5},
                {id: '2', label: '2', x: 5, y: 1.8},
                {id: '3', label: '3', x: 6, y: 1.2},
                {id: '4', label: '4', x: 2.5, y: 3.0},
              ]}
              processes={[
                {from: '1', to: '2', kind: 'isothermal'},
                {from: '2', to: '3', kind: 'adiabatic'},
                {from: '3', to: '4', kind: 'isothermal'},
                {from: '4', to: '1', kind: 'adiabatic'},
              ]}
            />
            <OpticsRayBench lensType="converging" objectDistance={(t) => 1.4 + t * 0.5} />
            <OpticsRayBench lensType="diverging" objectDistance={2.5} />
            <WaveYoungSlitPattern mode="monochromatic" wavelengthNm={532} />
            <WaveYoungSlitPattern mode="white-light" />
            <EmInduction
              magneticDirection="cross"
              rodVelocity={(t) => 1.5 * Math.cos(t)}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Ideal gas cylinder and piston simulation');
      expect(html).toContain('Thermodynamic cycle diagram');
      expect(html).toContain('Thin lens geometric ray optics bench');
      expect(html).toContain('Young double-slit light interference pattern');
      expect(html).toContain('Electromagnetic induction sliding conductor rail simulation');
    }
  });
});

describe('P3 Vietnamese HSG VPhO & Modern Physics Contracts', () => {
  it('integrates ODEs accurately using solveOdeRK4', () => {
    const expSamples = solveOdeRK4((_t, y) => [-y[0]], [1], 0, 1, 50);
    expect(expSamples.length).toBe(51);
    expect(expSamples[50].y[0]).toBeCloseTo(Math.exp(-1), 5);

    // Simple harmonic oscillator: x'' = -x => [v, -x]
    const shoSamples = solveOdeRK4((_t, y) => [y[1], -y[0]], [1, 0], 0, Math.PI, 100);
    expect(shoSamples[100].y[0]).toBeCloseTo(-1, 5);
    expect(shoSamples[100].y[1]).toBeCloseTo(0, 5);
  });

  it('renders MechPulleySystem variants, MechCollisionTrack modes, MechRigidBodyPivot, MechCircularMotionRig, MechKeplerOrbit, QuantumEnergyLevelDiagram, and QuantumNuclearDecayView at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <MechPulleySystem variant="atwood" m1={2.0} m2={3.2} />
            <MechPulleySystem variant="movable" m1={2.0} m2={2.5} />
            <MechPulleySystem variant="table-edge" m1={1.8} m2={2.4} frictionCoeff={0.2} />
            <MechCollisionTrack collisionType="elastic" />
            <MechCollisionTrack collisionType="inelastic" />
            <MechRigidBodyPivot
              animateRotation
              forces={[
                {id: 'f1', r: -2.2, angleDeg: -90, magnitude: 2, label: '\\vec{F}_1'},
                {id: 'f2', r: 1.8, angleDeg: -45, magnitude: 2.5, label: '\\vec{F}_2'},
              ]}
            />
            <MechCircularMotionRig angularAccel={0.3} />
            <MechKeplerOrbit eccentricity={0.55} />
            <QuantumEnergyLevelDiagram useVisualSpacing />
            <QuantumNuclearDecayView rows={6} cols={8} halfLifeSec={2.0} />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Pulley system mechanics simulation');
      expect(html).toContain('1D momentum conservation collision track');
      expect(html).toContain('Rigid body torque and lever arm diagram');
      expect(html).toContain('Circular motion and centripetal acceleration simulation');
      expect(html).toContain('Kepler elliptical orbit and equal-area law simulation');
      expect(html).toContain('Bohr atomic energy levels and photon transition diagram');
      expect(html).toContain('Radioactive nuclear decay lattice and exponential curve');
    }
  });
});

describe('P0 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('generates regular polygon vertices and smooth spectral curves deterministically', () => {
    const hex = generatePolygonVertices(200, 200, 6, 100, -90);
    expect(hex.length).toBe(6);
    expect(hex[0].x).toBeCloseTo(200, 4);
    expect(hex[0].y).toBeCloseTo(100, 4);

    const specGauss = sampleSpectralCurve([{center: 50, intensity: 100, width: 5}], [0, 100], 20, 'gaussian');
    expect(specGauss.length).toBe(21);
    expect(specGauss[10].y).toBeCloseTo(100, 4);

    const specLor = sampleSpectralCurve([{center: 50, intensity: 80, width: 10}], [0, 100], 20, 'lorentzian');
    expect(specLor[10].y).toBeCloseTo(80, 4);
  });

  it('renders upgraded Chemistry v2 components and OrgChemStructureBuilder templates at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <OrgChemMoleculeDiagram
              atoms={[
                {id: 'c1', symbol: 'C', skeletalCarbon: true, x: 200, y: 200, formalCharge: '\\delta^+'},
                {id: 'n1', symbol: 'NH_3', rawLatex: true, x: 350, y: 200, lonePairs: 1},
                {id: 'cl', symbol: 'Cl', x: 200, y: 340, lonePairs: 3, formalCharge: '\\delta^-'},
              ]}
              bonds={[
                {from: 'c1', to: 'n1', kind: 'coordinate', state: 'forming'},
                {from: 'c1', to: 'cl', stereo: 'wedge', state: 'breaking'},
              ]}
              curvedArrows={[{from: 'n1', to: 'c1', electrons: 2}]}
            />
            <GenChemBohrAtom
              symbol="Na"
              protons={11}
              shells={[2, 8, 1]}
              highlightValenceShell
              ionCharge={1}
              electronTransition={{fromShell: 3, toShell: 2}}
            />
            <ChemReactionEquation
              arrowType="reversible"
              enthalpyLatex="\Delta_r H^\circ_{298} = -92\text{ kJ}"
              reactants={[{latex: '\\text{N}_2', state: 'g', oxidationNumber: '0'}]}
              products={[{coeff: '2', latex: '\\text{NH}_3', state: 'g', gas: true, oxidationNumber: '-3'}]}
              oxidationSteps={[{fromSpeciesIdx: 0, toSpeciesIdx: 0, electronDeltaLabel: '+6e'}]}
            />
            <ChemEnergyProfile
              reactantEnergy={50}
              activationPeak={140}
              catalystActivationPeak={105}
              productEnergy={20}
              intermediates={[{energy: 70, peakBefore: 120, label: 'I_1'}]}
            />
            <ChemBeakerVessel
              effervescence
              heating
              precipitate={{color: '#ffffff', label: '\\text{BaSO}_4'}}
              electrodeStrip={{label: '\\text{Fe}', coatingColor: '#d97706'}}
            />
            <OrgChemStructureBuilder
              template="naphthalene"
              showNumbering
              substituents={[{position: 1, groupLatex: 'SO_3H', highlight: true}]}
            />
            <OrgChemStructureBuilder
              template="zigzag-chain"
              chainLength={5}
              doubleBonds={[2]}
              substituents={[{position: 1, groupLatex: 'COOH', stereo: 'dash'}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('2D molecular structure diagram');
      expect(html).toContain('Bohr model of Na');
      expect(html).toContain('Reversible reaction arrow');
      expect(html).toContain('Reaction energy profile diagram');
      expect(html).toContain('Laboratory beaker vessel');
      expect(html).toContain('Automated organic molecular structure diagram');
    }
  });
});

describe('P1 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('renders GenChemOrbitalDiagram, GenChemPeriodicTable, ChemTitrationBench, and AppChemElectrochemicalCell cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <GenChemOrbitalDiagram mode="both" aoShape="dz2" />
            <GenChemOrbitalDiagram mode="shapes" aoShape="dx2y2" />
            <GenChemPeriodicTable mode="compact" trendOverlay="radius" zoomAtomicNumber={17} />
            <GenChemPeriodicTable mode="full" trendOverlay="metallic" zoomAtomicNumber={79} />
            <ChemTitrationBench mode="strong-acid-strong-base" indicator="methyl-orange" />
            <ChemTitrationBench mode="weak-acid-strong-base" indicator="phenolphthalein" pKa={4.76} />
            <AppChemElectrochemicalCell cellType="galvanic" />
            <AppChemElectrochemicalCell cellType="electrolysis" currentAmps={5.0} anodeGas cathodeGas />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Atomic orbital box diagram and wavefunction shape');
      expect(html).toContain('Periodic table element and trend explorer');
      expect(html).toContain('Acid-base titration bench and pH curve simulation');
      expect(html).toContain('Electrochemical galvanic or Faraday electrolysis cell');
    }
  });
});

describe('P2 Vietnamese THPT & HSG Chemistry Contracts', () => {
  it('renders ChemPhaseDiagramPT, ChemReactionKineticsView, ChemEquilibriumShiftLab, and all ChemSpectrumAnalyzer modes cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <ChemPhaseDiagramPT
              substance="H2O"
              showRegions
              showSpecialPoints
              stateTrajectory={[
                {p: 0.004, t: 260, label: 'A'},
                {p: 1.0, t: 273, label: 'B'},
                {p: 1.0, t: 373, label: 'C'},
              ]}
              animateTracer
            />
            <ChemPhaseDiagramPT substance="CO2" />
            <ChemReactionKineticsView
              temperatureK={480}
              compareTemperatureK={300}
              activationEnergyKJ={50}
              catalystActivationKJ={36}
            />
            <ChemEquilibriumShiftLab disturbance="increase-pressure" />
            <ChemEquilibriumShiftLab disturbance="increase-temp" enthalpySign="exothermic" />
            <ChemEquilibriumShiftLab disturbance="catalyst" />
            <ChemSpectrumAnalyzer
              mode="ir"
              peaks={[
                {position: 3340, intensity: 78, width: 240, labelLatex: '\\text{O-H}'},
                {position: 1715, intensity: 88, width: 45, labelLatex: '\\text{C=O}'},
              ]}
            />
            <ChemSpectrumAnalyzer
              mode="ms"
              molecularIonMz={60}
              peaks={[
                {position: 15, intensity: 28},
                {position: 43, intensity: 100, labelLatex: '43'},
                {position: 60, intensity: 45, labelLatex: 'M^+ = 60'},
              ]}
            />
            <ChemSpectrumAnalyzer
              mode="atomic-line"
              lineKind="emission"
              peaks={[
                {position: 656.3, intensity: 95, labelLatex: 'H_\\alpha'},
                {position: 486.1, intensity: 78, labelLatex: 'H_\\beta'},
              ]}
            />
            <ChemSpectrumAnalyzer
              mode="atomic-line"
              lineKind="absorption"
              peaks={[{position: 589.0, intensity: 90, labelLatex: 'Na_D'}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Pressure-temperature phase diagram');
      expect(html).toContain('Reaction kinetics collision chamber and Maxwell-Boltzmann distribution');
      expect(html).toContain('Le Chatelier chemical equilibrium shift concentration lab');
      expect(html).toContain('Infrared spectroscopy analyzer');
      expect(html).toContain('Mass spectrometry analyzer');
      expect(html).toContain('Atomic optical line spectrum analyzer');
    }
  });
});

describe('P3 Vietnamese HSG VChO & Solid-State Chemistry Contracts', () => {
  it('renders InorgChemCrystalLattice3D presets, ChemHessCycleDiagram variants, and ChemLabApparatus presets cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <InorgChemCrystalLattice3D latticeType="sc" atomRadiiMode="space-filling" />
            <InorgChemCrystalLattice3D latticeType="bcc" highlightUnitSlice />
            <InorgChemCrystalLattice3D latticeType="fcc" highlightUnitSlice />
            <InorgChemCrystalLattice3D latticeType="nacl" highlightUnitSlice />
            <InorgChemCrystalLattice3D latticeType="diamond" highlightUnitSlice />
            <ChemHessCycleDiagram variant="hess" />
            <ChemHessCycleDiagram variant="born-haber" highlightRoute="auto" />
            <ChemLabApparatus preset="distillation" />
            <ChemLabApparatus preset="separatory-extraction" />
            <ChemLabApparatus preset="gas-collection" collectionMethod="water-displacement" />
            <ChemLabApparatus preset="gas-collection" collectionMethod="upward-air" />
            <ChemLabApparatus preset="gas-collection" collectionMethod="downward-air" />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('3D crystal unit cell lattice visualization');
      expect(html).toContain('Thermochemical Hess and Born-Haber cycle diagram');
      expect(html).toContain('Modular laboratory chemistry apparatus');
    }
  });
});

describe('P1 STEM Charts & Tables Contracts', () => {
  it('computes histogram bins, quartiles/outliers, linear regression, and quadratic regression accurately', () => {
    const bins = computeHistogramBins([
      {from: 0, to: 5, count: 4},
      {from: 5, to: 15, count: 6},
    ]);
    expect(bins.length).toBe(2);
    expect(bins[0].relativeFrequency).toBeCloseTo(0.4, 5);
    expect(bins[1].density).toBeCloseTo(0.6, 5);
    expect(bins[1].cumulativeCount).toBe(10);

    const autoBins = binNumericValues([1, 2, 3, 4, 5, 6], {min: 0, max: 6, step: 2});
    expect(autoBins.map((b) => b.count)).toEqual([1, 2, 3]);

    const q = computeQuartiles([2, 4, 5, 6, 7, 8, 9, 25]);
    expect(q.median).toBeCloseTo(6.5, 5);
    expect(q.q1).toBeCloseTo(4.5, 5);
    expect(q.q3).toBeCloseTo(8.5, 5);
    expect(q.iqr).toBeCloseTo(4, 5);
    expect(q.outliers).toEqual([25]);

    const lin = computeLinearRegression([
      {x: 1, y: 3},
      {x: 2, y: 5},
      {x: 3, y: 7},
    ]);
    expect(lin.slope).toBeCloseTo(2, 5);
    expect(lin.intercept).toBeCloseTo(1, 5);
    expect(lin.r2).toBeCloseTo(1, 5);

    const quad = computeQuadraticRegression([
      {x: 0, y: 1},
      {x: 1, y: 2},
      {x: 2, y: 5},
      {x: 3, y: 10},
    ]);
    expect(quad.a).toBeCloseTo(1, 4);
    expect(quad.b).toBeCloseTo(0, 4);
    expect(quad.c).toBeCloseTo(1, 4);
    expect(quad.r2).toBeCloseTo(1, 4);
  });

  it('renders StatHistogram, StatBoxPlot, StatScatterRegression, and TraceTruthTable (both modes) cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <StatHistogram
              title="Histogram"
              showPolygon
              showOgive
              bins={[
                {from: 0, to: 2, count: 4},
                {from: 2, to: 6, count: 8},
              ]}
            />
            <StatHistogram values={[1, 2, 3, 4, 5, 6, 7, 8]} intervalNotation />
            <StatBoxPlot
              orientation="vertical"
              showIqrBracket
              referenceLine={{value: 5, label: 'Target'}}
              groups={[
                {id: 'a', label: 'A', values: [2, 4, 5, 6, 7, 8, 20]},
                {id: 'b', label: 'B', stats: {min: 3, q1: 4.5, median: 6, q3: 7.5, max: 9}},
              ]}
            />
            <StatBoxPlot
              orientation="horizontal"
              groups={[{id: 'h', labelLatex: 'X_1', values: [1, 2, 3, 4, 5]}]}
            />
            <StatScatterRegression
              regression="quadratic"
              showResiduals
              showConfidenceBand
              xLabelLatex="x"
              yLabelLatex="y"
              points={[
                {x: 0, y: 1.1, xErr: 0.1, yErr: 0.2},
                {x: 1, y: 2.0, xErr: 0.1, yErr: 0.2},
                {x: 2, y: 4.9, xErr: 0.1, yErr: 0.2},
                {x: 3, y: 10.1, xErr: 0.1, yErr: 0.2},
              ]}
            />
            <StatScatterRegression
              series={[
                {
                  id: 'exp',
                  label: 'Decay',
                  regression: 'exponential',
                  points: [
                    {x: 0, y: 10},
                    {x: 1, y: 5},
                    {x: 2, y: 2.5},
                  ],
                },
              ]}
            />
            <TraceTruthTable
              mode="trace"
              title="Binary Search Trace"
              columns={[
                {key: 'low', label: 'low', role: 'pointer'},
                {key: 'mid', label: 'mid', role: 'pointer'},
              ]}
              rows={[
                {
                  stepLabel: 'S1',
                  values: {low: 0, mid: 3},
                  cellStates: {mid: 'write'},
                  note: 'Update mid',
                },
              ]}
            />
            <TraceTruthTable
              mode="truth"
              title="XOR Gate Truth Table"
              columnGroups={[
                {label: 'Inputs', colSpan: 2, accent: 'input'},
                {label: 'Output', colSpan: 1, accent: 'output'},
              ]}
              columns={[
                {key: 'a', label: 'A', role: 'input'},
                {key: 'b', label: 'B', role: 'input'},
                {key: 'out', label: <Latex latex="A \oplus B" fontSize={18} />, role: 'output'},
              ]}
              rows={[
                {values: {a: 0, b: 0, out: 0}},
                {values: {a: 0, b: 1, out: 1}, rowState: 'match'},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Grouped frequency histogram chart');
      expect(html).toContain('Box and whisker quartile distribution chart');
      expect(html).toContain('Experimental scatter and regression chart');
      expect(html).toContain('Algorithm execution trace table');
      expect(html).toContain('Logic truth table');
    }
  });
});

describe('P2 Multidimensional Charts Contracts', () => {
  it('renders HeatmapMatrix scales, ComboChart dual-axis bars+lines, and RadarChart polygon/circle cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <HeatmapMatrix
              title="Confusion Matrix"
              colorScale="confusion"
              rowLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}
              colLabels={[{label: 'C0', labelLatex: 'C_0'}, 'C1']}
              values={[
                [42, 3],
                [1, 39],
              ]}
              highlightCells={[{row: 0, col: 0}]}
            />
            <HeatmapMatrix
              colorScale="diverging"
              rowLabels={['X', 'Y']}
              colLabels={['X', 'Y']}
              values={[
                [1.0, -0.75],
                [-0.75, null],
              ]}
              nullLabel="∞"
            />
            <ComboChart
              title="Revenue & Growth"
              categories={['Q1', 'Q2', 'Q3', 'Q4']}
              leftAxis={{labelLatex: 'R\\;(\\text{B})'}}
              rightAxis={{label: 'Growth', unit: '%'}}
              barSeries={[
                {id: 'r1', label: 'Product A', values: [12, 18, 22, 29]},
                {id: 'r2', label: 'Product B', values: [8, 11, 14, 17]},
              ]}
              lineSeries={[
                {id: 'g1', label: 'YoY', values: [8.5, 14.2, 12.1, 19.4], smooth: true},
              ]}
              showBarValues
            />
            <RadarChart
              title="Model Benchmark"
              gridShape="polygon"
              showValues
              axes={[
                {key: 'a', label: 'Speed'},
                {key: 'b', labelLatex: 'F_1'},
                {key: 'c', label: 'RAM'},
                {key: 'd', label: 'Latency'},
              ]}
              series={[
                {id: 'm1', label: 'V1', values: {a: 80, b: 90, c: 70, d: 85}},
                {id: 'm2', label: 'V2', values: [92, 84, 76, 88], dashed: true},
              ]}
            />
            <RadarChart
              gridShape="circle"
              axes={[
                {key: 'x', label: 'X'},
                {key: 'y', label: 'Y'},
                {key: 'z', label: 'Z'},
              ]}
              series={[{id: 'c1', label: 'CircleGrid', values: [50, 75, 90]}]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('2D heatmap and confusion matrix');
      expect(html).toContain('Dual-axis combo bar and line chart');
      expect(html).toContain('Multi-axis radar spider chart');
    }
  });
});

describe('P3 Financial & Infographic Charts Contracts', () => {
  it('renders WaterfallChart, FunnelChart (both shapes), and KpiStatCard cleanly at frame 0 and 120', () => {
    for (const frame of [0, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
            <WaterfallChart
              title="Profit Bridge"
              yLabelLatex="\\Delta\\;(\\text{USD})"
              items={[
                {id: 'start', label: 'Base', value: 100, kind: 'start'},
                {id: 'add', label: 'Sales', value: 40, kind: 'delta'},
                {id: 'sub', label: 'Costs', value: -55, kind: 'delta'},
                {id: 'net', labelLatex: '\\text{Net}', kind: 'total'},
              ]}
            />
            <FunnelChart
              title="Conversion Funnel"
              shape="trapezoid"
              stages={[
                {id: 'v', label: 'Visits', value: 1000, sublabel: 'All users'},
                {id: 's', label: 'Signups', value: 400},
                {id: 'p', label: 'Paid', value: 120},
              ]}
            />
            <FunnelChart
              shape="bar-centered"
              stages={[
                {id: 'a', label: 'Step 1', value: 500},
                {id: 'b', label: 'Step 2', value: 250},
              ]}
            />
            <KpiStatCard
              label="Latency"
              badge="API"
              value={38.5}
              suffix=" ms"
              decimalPlaces={1}
              delta={-18.2}
              deltaInvertColor
              deltaLabel="vs baseline"
              targetLabel="SLA < 50ms"
              sparkline={[55, 50, 46, 41, 38.5]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Cumulative waterfall bridge chart');
      expect(html).toContain('Conversion funnel stage chart');
      expect(html).toContain('Quantitative KPI stat card');
    }
  });
});

describe('P0 Code Walkthrough v2 & Multi-Language Contracts', () => {
  it('tokenizes Python, C++, SQL, HTML, and JS URL strings accurately without comment bleed', () => {
    const dark = VIDEO_THEMES.modern.colors;
    const light = VIDEO_THEMES.editorial.colors;
    const jsTokens = tokenizeJsTs('const url = "https://example.com"; // trailing', dark);
    const urlTok = jsTokens.find((t) => t.text.includes('https://example.com'));
    const commentTok = jsTokens.find((t) => t.text.includes('// trailing'));
    expect(urlTok?.color).toBe(dark.tones.success.ink);
    expect(commentTok?.color).toBe(dark.textSecondary);

    const pyTokens = tokenizePython('def f(x): # compute', dark);
    expect(pyTokens.find((t) => t.text === 'def')?.color).toBe(dark.accent);
    expect(pyTokens.find((t) => t.text === '# compute')?.color).toBe(dark.textSecondary);

    const cppTokens = tokenizeCpp('#include <vector>', dark);
    expect(cppTokens.find((t) => t.text.includes('#include'))?.color).toBe(dark.accent);
    expect(cppTokens.find((t) => t.text === '<vector>')?.color).toBe(dark.tones.success.ink);

    const sqlTokens = tokenizeSql('select COUNT(*) from users -- active', light);
    expect(sqlTokens.find((t) => t.text === 'select')?.color).toBe(light.accent);
    expect(sqlTokens.find((t) => t.text === 'COUNT')?.color).toBe(light.tones.info.ink);
    expect(sqlTokens.find((t) => t.text === '-- active')?.color).toBe(light.textSecondary);

    const htmlTokens = tokenizeHtml('<div class="card">Hi</div>', dark);
    expect(htmlTokens.find((t) => t.text === '<div')?.color).toBe(dark.accent);
    expect(htmlTokens.find((t) => t.text === 'class')?.color).toBe(dark.secondary);

    expect(inferCodeLanguage('solution.cpp')).toBe('cpp');
    expect(inferCodeLanguage('queries.sql')).toBe('sql');
    expect(inferCodeLanguage(undefined, 'Python 3.12')).toBe('python');
    expect(tokenizeCodeLine('SELECT 1;', dark, 'sql')[0]?.color).toBe(dark.accent);
  });

  it('preserves full-line token colors when slicing partial typewriter prefixes', () => {
    const dark = VIDEO_THEMES.modern.colors;
    const full = tokenizePython('print("Xin chao")', dark);
    const partial = sliceTokensToLength(full, 10);
    expect(partial.map((t) => t.text).join('')).toBe('print("Xin');
    expect(partial[partial.length - 1]?.color).toBe(dark.tones.success.ink);
  });

  it('hides CodeReveal lines cleanly before delayFrames and supports revealGroups + indent guides', () => {
    const lines = ['def f(n):', '    for i in range(n):', '        print(i)'];
    const beforeHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <CodeWindow filename="test.py">
          <CodeReveal lines={lines} delayFrames={20} showIndentGuides indentSize={4} />
        </CodeWindow>
      </StaticFrameProvider>
    );
    expect(beforeHtml).toContain('opacity:0');
    expect(beforeHtml).not.toContain('opacity:1');

    const groupedHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={25} fps={30}>
        <CodeWindow filename="test.py">
          <CodeReveal
            lines={lines}
            delayFrames={20}
            framesPerStep={10}
            revealGroups={[[1], [2, 3]]}
            showIndentGuides
            indentSize={4}
          />
        </CodeWindow>
      </StaticFrameProvider>
    );
    expect(groupedHtml).toContain('left:0ch');
  });

  it('supports multi-step CodeLineHighlighter, focusRanges, inlineHighlights, CodeAnnotation sides/braces, and Split CodeDiff at frames 0 and 120', () => {
    const lines = [
      'def solve(a):',
      '    ans = 0',
      '    for x in a:',
      '        ans += x * x',
      '    return ans',
    ];

    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.modern}>
            <CodeWindow
              width={900}
              showWindowControls
              maxVisibleLines={4}
              scrollToLine={4}
              tabs={[
                {id: 'a', filename: 'solve.py', languageLabel: 'Python', modified: true},
                {id: 'b', filename: 'schema.sql', languageLabel: 'SQL'},
              ]}
              activeTabId="a"
              footer={<span>O(n)</span>}
            >
              <CodeLineHighlighter
                lines={lines}
                showIndentGuides
                indentSize={4}
                steps={[
                  {range: [1, 2], startFrame: 0},
                  {range: [3, 4], startFrame: 20, extraRanges: [[1, 1]], color: '#fbbf24'},
                  {range: [5, 5], startFrame: 60, color: '#34d399'},
                ]}
                inlineHighlights={[{line: 4, match: 'x * x', color: '#fbbf24'}]}
              />
              <CodeAnnotation
                targetRange={[3, 4]}
                side="bottom"
                maxWidth={420}
                text="Vòng lặp cộng dồn bình phương"
                latex="\\sum x^2"
                delayFrames={6}
              />
              <CodeAnnotation
                targetLine={2}
                side="left"
                text="Khởi tạo"
                delayFrames={4}
              />
            </CodeWindow>

            <CodeWindow filename="refactor.py" width={1280}>
              <CodeDiff
                layout="split"
                rows={[
                  {type: 'unchanged', text: 'def area(x):'},
                  {type: 'removed', text: '    return x * x'},
                  {type: 'added', text: '    return (x * x * x) / 3'},
                ]}
              />
            </CodeWindow>
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('solve.py');
      expect(html).toContain('schema.sql');
      expect(html).toContain('Vòng lặp cộng dồn bình phương');
      expect(html).toContain('Khởi tạo');
      expect(html).toContain('grid-template-columns:minmax(0, 1fr) minmax(0, 1fr)');
    }
  });
});

describe('P1 Code Walkthrough Execution & Algorithm Visualization Contracts', () => {
  it('renders CodeTerminalConsole, CodePseudocodeBlock, and CodeExecutionWatchPanel deterministically at frames 0, 35, and 120', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.modern}>
            <CodeTerminalConsole
              title="Terminal — python3 solve.py"
              shellLabel="Python 3.12"
              maxVisibleLines={4}
              lines={[
                {kind: 'command', prompt: '$ ', text: 'python3 solve.py', startFrame: 0},
                {kind: 'stdin', prompt: 'n = ', text: '29', startFrame: 15},
                {kind: 'stdout', text: 'Checking...', startFrame: 25},
                {kind: 'success', text: 'Prime', startFrame: 40},
                {kind: 'stderr', text: 'Warning: demo error', startFrame: 60},
              ]}
              footer={<span>Exit 0</span>}
            />

            <CodePseudocodeBlock
              algorithmNumber="Thuật toán 1"
              title="Binary Search"
              inputLatex="A[0..n-1], x"
              outputLatex="k"
              lines={[
                'while $l \\le r$ do',
                {text: 'Set $mid \\leftarrow \\lfloor (l+r)/2 \\rfloor$', indent: 1, commentLatex: 'O(\\log n)'},
                {text: 'if $A[mid] = x$ then return $mid$', indent: 1},
              ]}
              steps={[
                {range: [1, 1], startFrame: 0},
                {range: [2, 3], startFrame: 30, color: '#fbbf24'},
              ]}
            />

            <CodeExecutionWatchPanel
              title="Trace"
              snapshots={[
                {
                  startFrame: 0,
                  line: 2,
                  label: 'Init',
                  variables: [
                    {name: 'l', latexName: 'l', value: 0, type: 'int'},
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},
                  ],
                  arrayState: {
                    name: 'a',
                    values: [2, 5, 9, 13, 18, 24],
                    pointers: [
                      {name: 'l', index: 0},
                      {name: 'r', index: 5},
                    ],
                  },
                  callStack: [{fn: 'binary_search', args: 'a, 13', state: 'active'}],
                },
                {
                  startFrame: 30,
                  line: 4,
                  label: 'Found',
                  variables: [
                    {name: 'l', latexName: 'l', value: 3, type: 'int'},
                    {name: 'r', latexName: 'r', value: 5, type: 'int'},
                  ],
                  arrayState: {
                    name: 'a',
                    values: [2, 5, 9, 13, 18, 24],
                    sortedIndices: [3],
                    pointers: [
                      {name: 'mid', index: 3, color: '#34d399'},
                      {name: 'l', index: 3},
                      {name: 'r', index: 5},
                    ],
                  },
                  callStack: [
                    {fn: 'binary_search', args: 'a, 13', state: 'returning', returnValue: 3},
                  ],
                },
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Terminal console output');
      expect(html).toContain('Binary Search');
      expect(html).toContain('katex');
      expect(html).toContain('Execution memory and call stack watch panel');
      expect(html).toContain('binary_search(a, 13)');
    }
  });

  it('renders CodeTerminalConsole, CodePseudocodeBlock, and CodeExecutionWatchPanel cleanly in VIDEO_THEMES.editorial outside Player', () => {
    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <CodeTerminalConsole
          lines={[{kind: 'command', text: 'echo ok'}, {kind: 'success', text: 'ok'}]}
        />
        <CodePseudocodeBlock lines={['return $x^2$']} />
        <CodeExecutionWatchPanel
          variables={[{name: 'x', value: 4}]}
          arrayState={{values: [1, 4, 9], highlightedIndices: [1]}}
          callStack={[{fn: 'sq', args: '2', state: 'returning', returnValue: 4}]}
        />
      </VideoThemeProvider>
    );

    expect(html).toContain('echo ok');
    expect(html).toContain('katex');
    expect(html).toContain('sq(2)');
  });
});

describe('P2 Code Walkthrough IDE & Notebook Ecosystem Contracts', () => {
  it('renders CodeFileTreeExplorer with dynamic folder expansion, activeSteps, and status badges across frames', () => {
    const nodes = [
      {name: 'index.html', kind: 'file' as const, status: 'modified' as const},
      {
        name: 'scripts',
        kind: 'folder' as const,
        expandAtFrame: 20,
        children: [{name: 'app.js', kind: 'file' as const, status: 'added' as const}],
      },
    ];

    const earlyHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <CodeFileTreeExplorer
            nodes={nodes}
            activeSteps={[
              {path: 'index.html', startFrame: 0},
              {path: 'scripts/app.js', startFrame: 25},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(earlyHtml).toContain('index.html');
    expect(earlyHtml).not.toContain('app.js');

    const lateHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={120} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <CodeFileTreeExplorer
            nodes={nodes}
            activeSteps={[
              {path: 'index.html', startFrame: 0},
              {path: 'scripts/app.js', startFrame: 25},
            ]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(lateHtml).toContain('app.js');
    expect(lateHtml).toContain('Project file tree explorer');
  });

  it('renders CodeNotebookCell cleanly with stdout, LaTeX, and table output across frames and outside Player', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.modern}>
            <CodeNotebookCell
              executionCount={2}
              title="Harmonic Oscillator"
              language="python"
              code={['import math', 'omega = math.sqrt(9.81)', 'print(omega)']}
              outputText="3.1321"
              outputLatex="\\omega = \\sqrt{\\frac{g}{L}}"
              outputTable={{
                columns: ['t', 'x'],
                rows: [
                  [0, 1],
                  [0.5, 0],
                ],
              }}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('In [2]:');
      expect(html).toContain('Out [2]:');
      expect(html).toContain('katex');
      expect(html).toContain('<table');
    }

    const staticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <CodeNotebookCell code="print(42)" outputText="42" />
      </VideoThemeProvider>
    );
    expect(staticHtml).toContain('42');
  });
});

describe('P3 Code Walkthrough Orchestration & DevRel API Contracts', () => {
  it('renders CodeStepPlayer synchronizing CodeWindow, CodeLineHighlighter, CodeAnnotation, CodeExecutionWatchPanel, and CodeTerminalConsole across frames', () => {
    for (const frame of [0, 35, 120]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={frame} fps={30}>
          <VideoThemeProvider theme={VIDEO_THEMES.modern}>
            <CodeStepPlayer
              filename="gcd.py"
              language="python"
              maxVisibleLines={4}
              lines={[
                'def gcd(a, b):',
                '    if b == 0:',
                '        return a',
                '    return gcd(b, a % b)',
                'print(gcd(48, 18))',
              ]}
              walkthroughSteps={[
                {
                  startFrame: 0,
                  title: 'Call gcd',
                  focusRange: [5, 5],
                  annotation: {targetLine: 5, text: 'Entry point', latex: '\\gcd(48,18)'},
                  variables: [{name: 'a', value: 48}],
                  callStack: [{fn: 'gcd', args: '48, 18', state: 'active'}],
                },
                {
                  startFrame: 30,
                  title: 'Base case',
                  focusRange: [2, 3],
                  color: '#34d399',
                  variables: [{name: 'a', value: 6}],
                  callStack: [{fn: 'gcd', args: '6, 0', state: 'returning', returnValue: 6}],
                },
              ]}
              terminalLines={[
                {kind: 'command', text: 'python3 gcd.py', startFrame: 0},
                {kind: 'success', text: '6', startFrame: 50},
              ]}
            />
          </VideoThemeProvider>
        </StaticFrameProvider>
      );

      expect(html).toContain('Synchronized code walkthrough player');
      expect(html).toContain('Step ');
      expect(html).toContain('Execution memory and call stack watch panel');
      expect(html).toContain('Terminal console output');
    }
  });

  it('renders CodeHttpApiPlayground cleanly across split/stacked layouts, pending/resolved states, and VIDEO_THEMES.editorial', () => {
    const pendingHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={5} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <CodeHttpApiPlayground
            method="POST"
            url="https://api.example.com/v1/scores"
            responseDelayFrames={20}
            statusCode={201}
            statusText="Created"
            requestBody={{id: 1}}
            responseBody={{ok: true, id: 1}}
            highlightResponseLines={[2]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    expect(pendingHtml).toContain('Pending...');
    expect(pendingHtml).toContain('POST');

    const resolvedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <CodeHttpApiPlayground
          layout="stacked"
          method="GET"
          url="https://api.example.com/v1/health"
          statusCode={200}
          statusText="OK"
          latencyMs={19}
          responseBody={{status: 'healthy'}}
        />
      </VideoThemeProvider>
    );
    expect(resolvedHtml).toContain('200 OK');
    expect(resolvedHtml).toContain('19 ms');
    expect(resolvedHtml).toContain('healthy');
  });

  it('matches Remotion useCurrentFrame() across multi-sequence timelines where from exceeds sequence duration', () => {
    const FrameProbe: React.FC<{label: string}> = ({label}) => {
      const remotionFrame = useCurrentFrame();
      const safeFrame = useSafeFrame();
      return <div data-probe={`${label}:${remotionFrame}:${safeFrame}`} />;
    };

    const MultiSequenceComp: React.FC = () => (
      <>
        <Sequence from={0} durationInFrames={120}>
          <FrameProbe label="s1" />
        </Sequence>
        <Sequence from={120} durationInFrames={180}>
          <FrameProbe label="s2" />
        </Sequence>
        <Sequence from={300} durationInFrames={210}>
          <FrameProbe label="s3" />
        </Sequence>
        <Sequence from={510} durationInFrames={180}>
          <FrameProbe label="s4" />
        </Sequence>
      </>
    );

    const checkpoints = [
      {frame: 40, expected: 's1:40:40'},
      {frame: 210, expected: 's2:90:90'},
      {frame: 380, expected: 's3:80:80'},
      {frame: 600, expected: 's4:90:90'},
    ];

    for (const cp of checkpoints) {
      const html = renderToStaticMarkup(
        <Thumbnail
          component={MultiSequenceComp}
          durationInFrames={1260}
          compositionWidth={1920}
          compositionHeight={1080}
          fps={30}
          frameToDisplay={cp.frame}
        />
      );
      expect(html).toContain(`data-probe="${cp.expected}"`);
    }
  });

  it('renders all 7 slides of ProbabilityStatisticsPresentation visibly across the timeline', () => {
    const slideFrames = [
      {frame: 40, marker: 'Xác suất &amp; Thống kê'},
      {frame: 180, marker: 'Slide 2/7'},
      {frame: 380, marker: 'Slide 3/7'},
      {frame: 580, marker: 'Slide 4/7'},
      {frame: 760, marker: 'Slide 5/7'},
      {frame: 950, marker: 'Slide 6/7'},
      {frame: 1140, marker: 'Slide 7/7'},
    ];

    for (const {frame, marker} of slideFrames) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <Thumbnail
            component={ProbabilityStatisticsPresentation}
            durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
            compositionWidth={1920}
            compositionHeight={1080}
            fps={30}
            frameToDisplay={frame}
          />
        </VideoThemeProvider>
      );
      expect(html).toContain(marker);
      if (frame >= 120) {
        expect(html).toContain('position:absolute;inset:0;opacity:1');
      }
    }
  });
});

describe('Core P0 Motion, Timeline & Attention Effects Contracts', () => {
  it('provides full VideoTheme.effects tokens and feeds them to attention effects', () => {
    expect(VIDEO_THEMES.modern.effects.glowStrength).toBeGreaterThan(0);
    expect(VIDEO_THEMES.editorial.effects.glowStrength).toBeLessThan(VIDEO_THEMES.modern.effects.glowStrength);

    const Probe: React.FC = () => {
      const {progress} = useMotionProgress({delayFrames: 0, durationFrames: 20, easing: 'easeOutExpo'});
      return (
        <VideoHighlighterSweep variant="marker">
          <span data-progress={progress.toFixed(3)}>Override</span>
        </VideoHighlighterSweep>
      );
    };

    const html = renderToStaticMarkup(
      <VideoThemeProvider
        theme={{
          ...VIDEO_THEMES.editorial,
          colors: {...VIDEO_THEMES.editorial.colors, highlightSoft: 'rgba(16, 185, 129, 0.35)'},
        }}
      >
        <StaticFrameProvider frame={10} fps={30}>
          <Probe />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(html).toContain('rgba(16, 185, 129, 0.35)');
  });

  it('respects explicit StaticFrameProvider scrubbing vs implicit static settled fallback in useMotionProgress', () => {
    const MotionProbe: React.FC = () => {
      const {progress, isSettled} = useMotionProgress({
        delayFrames: 140,
        durationFrames: 30,
        easing: 'easeOutCubic',
        staticBehavior: 'final',
      });
      return <div data-progress={progress.toFixed(2)} data-settled={String(isSettled)} />;
    };

    const implicitStaticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <MotionProbe />
      </VideoThemeProvider>
    );
    expect(implicitStaticHtml).toContain('data-progress="1.00"');
    expect(implicitStaticHtml).toContain('data-settled="true"');

    const pinnedEarlyHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={140} fps={30}>
          <MotionProbe />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(pinnedEarlyHtml).toContain('data-progress="0.00"');
    expect(pinnedEarlyHtml).toContain('data-settled="false"');
  });

  it('renders ScalePop and StaggerGroup deterministically across orders and layouts', () => {
    const Tree = () => (
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <ScalePop fromScale={0.75} delayFrames={4} durationFrames={20} easing="spring">
          <div>Pop Card</div>
        </ScalePop>
        <StaggerGroup layout="grid" columns={2} order="center-out" effect="scale-pop" staggerFrames={6}>
          <div>A</div>
          <div>B</div>
          <div>C</div>
          <div>D</div>
        </StaggerGroup>
      </VideoThemeProvider>
    );

    const pass1 = renderToStaticMarkup(
      <StaticFrameProvider frame={18} fps={30}>
        <Tree />
      </StaticFrameProvider>
    );
    const pass2 = renderToStaticMarkup(
      <StaticFrameProvider frame={18} fps={30}>
        <Tree />
      </StaticFrameProvider>
    );

    expect(pass1).toBe(pass2);
    expect(pass1).toContain('Pop Card');
    expect(pass1).toContain('scale(');
    expect(pass1).toContain('grid-template-columns:repeat(2, minmax(0, 1fr))');
  });

  it('interpolates VideoSpotlightMask across targets and avoids SVG mask/filter ID collisions', () => {
    const DualSpotlights = () => (
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <VideoSpotlightMask
          unit="percent"
          featherPx={10}
          transitionFrames={20}
          targets={[
            {atFrame: 0, x: 25, y: 50, width: 20, height: 30, shape: 'rect'},
            {atFrame: 40, x: 75, y: 50, width: 24, height: 32, shape: 'circle'},
          ]}
        />
        <VideoSpotlightMask
          unit="px"
          quality="fast"
          targets={[{atFrame: 0, x: 960, y: 540, width: 400, height: 240, shape: 'pill'}]}
        />
      </VideoThemeProvider>
    );

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30}>
        <DualSpotlights />
      </StaticFrameProvider>
    );

    const maskIds = [...html.matchAll(/id="(spotlight-mask-[^"]+)"/g)].map((m) => m[1]);
    expect(maskIds.length).toBe(2);
    expect(maskIds[0]).not.toBe(maskIds[1]);
    expect(html).toContain('spotlight-blur-');
  });

  it('renders all VideoHighlighterSweep variants cleanly with KaTeX under Dark and Light themes', () => {
    const variants = ['marker', 'underline', 'double-underline', 'circle', 'bracket'] as const;
    for (const theme of [VIDEO_THEMES.modern, VIDEO_THEMES.editorial]) {
      const html = renderToStaticMarkup(
        <StaticFrameProvider frame={28} fps={30}>
          <VideoThemeProvider theme={theme}>
            <div>
              {variants.map((variant) => (
                <VideoHighlighterSweep key={variant} variant={variant} seed={`seed-${variant}`}>
                  <Latex latex="P(A \mid B)" fontSize={28} />
                </VideoHighlighterSweep>
              ))}
            </div>
          </VideoThemeProvider>
        </StaticFrameProvider>
      );
      expect(html).toContain('katex');
      expect(html).toContain('stroke-dashoffset');
    }
  });

  it('renders VideoPulseWave and VideoSvgPulseWave in loop and impulse modes deterministically', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <VideoPulseWave rings={3} maxRadius={80} mode="loop">
            <span>Beacon</span>
          </VideoPulseWave>
          <svg width={200} height={200} viewBox="0 0 200 200">
            <VideoSvgPulseWave cx={100} cy={100} rings={2} mode="impulse" durationFrames={40} />
          </svg>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Beacon');
    expect(html).toContain('<circle');
  });

  it('enforces pure deterministic inline-style/SVG hygiene across all src/lib/core files', () => {
    const collectFiles = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...collectFiles(full));
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const coreFiles = collectFiles(path.join(LIBS_ROOT, 'core'));
    expect(coreFiles.length).toBeGreaterThanOrEqual(15);

    for (const filePath of coreFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).not.toMatch(/Math\.random\s*\(/);
      expect(content).not.toMatch(/Date\.now\s*\(/);
      expect(content).not.toMatch(/\bclassName=/);
      for (const domain of DOMAIN_LIBS) {
        expect(content).not.toMatch(new RegExp(`from\\s+['"]@lib/${domain}['"]`));
      }
    }
  });
});

describe('Core P2 Generative Backdrops, Depth & Temporal Echo Contracts', () => {
  it('renders VideoAuroraMeshBackdrop deterministically across Dark and Light themes without blur filters', () => {
    for (const theme of [VIDEO_THEMES.modern, VIDEO_THEMES.editorial]) {
      const renderOnce = () =>
        renderToStaticMarkup(
          <StaticFrameProvider frame={64} fps={30}>
            <VideoThemeProvider theme={theme}>
              <VideoAuroraMeshBackdrop periodFrames={180} intensity={0.9} quality="high" />
            </VideoThemeProvider>
          </StaticFrameProvider>
        );
      const html1 = renderOnce();
      const html2 = renderOnce();
      expect(html1).toBe(html2);
      expect(html1).toContain('radial-gradient');
      expect(html1).not.toContain('filter:blur');
    }
  });

  it('renders VideoDotGridBackdrop across pattern/ripple/radar modes with collision-safe pattern IDs', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={32} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <VideoDotGridBackdrop variant="pattern" shape="dot" />
          <VideoDotGridBackdrop variant="pattern" shape="cross" />
          <VideoDotGridBackdrop variant="ripple" shape="dot" spacing={180} />
          <VideoDotGridBackdrop variant="radar" shape="cross" spacing={180} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const patternIds = [...html.matchAll(/id="(dot-grid-pattern-[^"]+)"/g)].map((m) => m[1]);
    expect(patternIds.length).toBe(2);
    expect(patternIds[0]).not.toBe(patternIds[1]);
    expect(html).toContain('<circle');
    expect(html).toContain('<path');
  });

  it('renders VideoParticleField presets seek-safely and enforces quality particle caps', () => {
    const presets = ['dust', 'sparks', 'confetti', 'electrons'] as const;
    for (const preset of presets) {
      const renderAt75 = () =>
        renderToStaticMarkup(
          <StaticFrameProvider frame={75} fps={30}>
            <VideoThemeProvider theme={VIDEO_THEMES.modern}>
              <VideoParticleField preset={preset} count={120} quality="fast" seed={`p-${preset}`} />
            </VideoThemeProvider>
          </StaticFrameProvider>
        );

      const pass1 = renderAt75();
      const pass2 = renderAt75();
      expect(pass1).toBe(pass2);

      const countTag = preset === 'confetti' ? /<rect/g : /<circle/g;
      const renderedCount = (pass1.match(countTag) ?? []).length;
      expect(renderedCount).toBeLessThanOrEqual(16);
    }
  });

  it('renders VideoFilmGrainOverlay with unique SVG filter IDs and disables cleanly in fast mode', () => {
    const fastHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <VideoFilmGrainOverlay quality="fast" />
      </VideoThemeProvider>
    );
    expect(fastHtml).toBe('');

    const highHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={40} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <VideoFilmGrainOverlay animated holdFrames={4} quality="high" />
          <VideoFilmGrainOverlay animated={false} quality="balanced" />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const filterIds = [...highHtml.matchAll(/id="(film-grain-[^"]+)"/g)].map((m) => m[1]);
    expect(filterIds.length).toBe(2);
    expect(filterIds[0]).not.toBe(filterIds[1]);
    expect(highHtml).toContain('feTurbulence');
  });

  it('renders VideoTiltCard3D in float and entrance modes with glass surface and specular sheen', () => {
    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <VideoTiltCard3D mode="entrance" glass showSheen>
            <span>Card Entrance</span>
          </VideoTiltCard3D>
          <VideoTiltCard3D mode="float" maxRotateX={6} maxRotateY={8}>
            <span>Card Float</span>
          </VideoTiltCard3D>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).toContain('Card Entrance');
    expect(html).toContain('Card Float');
    expect(html).toContain('perspective:1200px');
    expect(html).toContain('rotateX(');
  });

  it('evaluates VideoMotionBlurTrail ghost layers at historical StaticFrameProvider frames', () => {
    const FrameProbe: React.FC = () => {
      const f = useSafeFrame();
      return <span data-probe-frame={f}>{f}</span>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={20} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <VideoMotionBlurTrail ghostCount={3} stepFrames={3}>
            <FrameProbe />
          </VideoMotionBlurTrail>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const probedFrames = [...html.matchAll(/data-probe-frame="(\d+)"/g)].map((m) => Number(m[1]));
    expect(probedFrames).toEqual([11, 14, 17, 20]);

    const restStaticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <VideoMotionBlurTrail ghostCount={4} staticBehavior="rest">
          <FrameProbe />
        </VideoMotionBlurTrail>
      </VideoThemeProvider>
    );
    const restProbes = [...restStaticHtml.matchAll(/data-probe-frame="(\d+)"/g)];
    expect(restProbes).toHaveLength(1);
  });

  it('exposes Wave 1 core colorUtils, useSvgId, series tokens, and VideoPulseWave BaseEffectProps', () => {
    expect(parseHexRgb('#38bdf8')).toEqual([56, 189, 248]);
    expect(parseHexRgb('#abc')).toEqual([170, 187, 204]);
    expect(parseHexRgb('invalid')).toBeNull();
    expect(toRgba('#38bdf8', 0.5)).toBe('rgba(56, 189, 248, 0.5)');
    expect(toRgba('rgb(10, 20, 30)', 0.25)).toBe('rgba(10, 20, 30, 0.25)');
    expect(lerpRgbColor('#000000', '#ffffff', 0.5)).toBe('rgb(128, 128, 128)');
    expect(isBrightColor('#f8fafc')).toBe(true);
    expect(isBrightColor('#0f172a')).toBe(false);
    expect(VIDEO_THEMES.modern.colors.series.length).toBeGreaterThanOrEqual(5);
    expect(VIDEO_THEMES.editorial.colors.series.length).toBeGreaterThanOrEqual(5);

    const SvgIdProbe: React.FC = () => {
      const id = useSvgId('test-grad');
      return <span data-svg-id={id}>{id}</span>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={24} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <SvgIdProbe />
          <VideoPulseWave rings={5} quality="fast" seed="beacon-1" style={{marginTop: 4}}>
            <span>Fast Beacon</span>
          </VideoPulseWave>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const idMatch = html.match(/data-svg-id="([^"]+)"/);
    expect(idMatch?.[1]).toMatch(/^test-grad-[a-zA-Z0-9_-]+$/);
    expect(idMatch?.[1]).not.toContain(':');
    // quality='fast' caps rings at 2
    expect((html.match(/<circle/g) ?? []).length).toBeLessThanOrEqual(3);
  });

  it('supports canonical durationFrames and staggerFrames aliases with backward compatibility (Wave 2)', () => {
    const durationHtmlCanonical = renderToStaticMarkup(
      <StaticFrameProvider frame={10} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <ChemEnergyProfile reactantEnergy={30} activationPeak={90} productEnergy={15} durationFrames={80} />
          <LineChart
            durationFrames={80}
            series={[{id: 's1', label: 'S1', color: '#38bdf8', points: [{x: 0, y: 1}, {x: 2, y: 5}]}]}
          />
          <ComboChart
            durationFrames={80}
            categories={['A', 'B']}
            barSeries={[{id: 'b', label: 'B', values: [10, 20]}]}
            lineSeries={[{id: 'l', label: 'L', values: [1, 2]}]}
          />
          <StatHistogram
            durationFrames={80}
            showPolygon
            bins={[{from: 0, to: 5, count: 4}, {from: 5, to: 10, count: 8}]}
          />
          <StatScatterRegression
            durationFrames={80}
            staggerFrames={6}
            regression="linear"
            points={[{x: 1, y: 2}, {x: 2, y: 4}, {x: 3, y: 6}]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const staggerHtmlCanonical = renderToStaticMarkup(
      <StaticFrameProvider frame={25} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
          <CalcSignTable
            staggerFrames={12}
            xValues={['-\\infty', '1', '+\\infty']}
            rows={[
              {label: 'x - 1', marks: ['0'], signs: ['-', '+']},
              {label: 'x + 1', marks: ['0'], signs: ['+', '+']},
            ]}
          />
          <ComparisonMatrix
            staggerFrames={10}
            headers={['Old', 'New']}
            items={[{feature: 'Typed', values: [false, true]}]}
          />
          <DataTable
            staggerFrames={8}
            columns={[{key: 'k', label: 'K'}]}
            rows={[{k: 'row-1'}, {k: 'row-2'}]}
          />
          <TraceTruthTable
            staggerFrames={10}
            mode="trace"
            columns={[{key: 'i', label: 'i'}]}
            rows={[{stepLabel: '1', values: {i: 0}}, {stepLabel: '2', values: {i: 1}}]}
          />
          <AlgModularCircle modulus={7} staggerFrames={8} />
          <AlgStepDerivation
            staggerFrames={10}
            steps={[
              {id: '1', left: 'a', relation: '=', right: 'b'},
              {id: '2', left: 'b', relation: '=', right: 'c'},
            ]}
          />
          <StatProbabilityTree
            staggerFrames={10}
            branches={[{id: 'A', label: 'A', children: [{id: 'B', label: 'B'}]}]}
          />
          <CodeTerminalConsole
            staggerFrames={10}
            lines={[{kind: 'command', text: 'npm test'}, {kind: 'stdout', text: 'passed'}]}
          />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(durationHtmlCanonical).toContain('<svg');
    expect(staggerHtmlCanonical).toContain('row-2');
    expect(staggerHtmlCanonical).toContain('npm test');
  });

  it('propagates root style prop across domain libraries and marks helper SVGs responsive (Wave 2)', () => {
    const customStyle: React.CSSProperties = {
      borderRadius: 14,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={45} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <BarChart data={[{label: 'A', value: 10}]} style={customStyle} />
          <PieDonutChart slices={[{label: 'A', value: 10, color: '#38bdf8'}]} style={customStyle} />
          <CalcCoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} style={customStyle} />
          <StatVennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} style={customStyle} />
          <PhysicsStage style={customStyle} />
          <MechKeplerOrbit style={customStyle} />
          <ChemBeakerVessel style={customStyle} />
          <GenChemBohrAtom symbol="C" shells={[2, 4]} style={customStyle} />
          <AlgTermGrouping groups={[{id: 'g1', latex: 'a + b', annotation: 'Sum'}]} />
          <ChemReactionEquation reactants={[{latex: 'H_2'}]} products={[{latex: 'H_2O'}]} arrowType="reversible" />
          <ComparisonMatrix headers={['A', 'B']} items={[{feature: 'Ok', values: [true, false]}]} />
          <CodeWindow filename="sample.ts" languageLabel="TS">
            <CodeReveal lines={['const x = 1;', 'const y = 2;']} />
            <CodeAnnotation targetLine={1} text="var x" />
          </CodeWindow>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const borderRadiusMatches = html.match(/border-radius:14px/g) ?? [];
    expect(borderRadiusMatches.length).toBeGreaterThanOrEqual(8);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('max-width:100%');
  });

  it('ensures zero raw useId calls remain in src/libs and all SVG defs IDs are colon-free (Wave 2)', () => {
    const walkTsx = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...walkTsx(full));
        } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const libFiles = walkTsx(LIBS_ROOT);
    for (const filePath of libFiles) {
      if (filePath.endsWith(`${path.sep}useSvgId.ts`)) continue;
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content).not.toMatch(/\buseId\s*\(/);
    }

    const svgDefsHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <CalcCoordinatePlane xDomain={[-2, 2]} yDomain={[-2, 2]} />
          <StatVennDiagram sets={[{id: 'A', label: 'A'}, {id: 'B', label: 'B'}]} highlightRegion="A_AND_B" />
          <CalcNumberLine domain={[0, 4]} ticks={[{value: 1, latex: '1'}]} intervals={[{from: 1, to: 3, leftBracket: '(', mode: 'keep'}]} />
          <PhysicsStage />
          <MechKeplerOrbit />
          <MechPulleySystem variant="atwood" />
          <ChemBeakerVessel />
          <ChemTitrationBench />
          <ChemSpectrumAnalyzer mode="ir" peaks={[{position: 1710, intensity: 80}]} />
          <InorgChemCrystalLattice3D latticeType="fcc" />
          <KpiStatCard label="Revenue" value={120} sparkline={[10, 20, 30]} />
          <VideoSpotlightMask targets={[{atFrame: 0, x: 500, y: 300, width: 200, height: 100}]} />
          <VideoDotGridBackdrop variant="pattern" />
          <VideoFilmGrainOverlay quality="balanced" />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    const defsIds = [...svgDefsHtml.matchAll(/<(?:clipPath|mask|filter|pattern|linearGradient|radialGradient|marker)[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
    expect(defsIds.length).toBeGreaterThanOrEqual(10);
    for (const id of defsIds) {
      expect(id).not.toContain(':');
      expect(id).toMatch(/^[a-zA-Z0-9_-]+$/);
    }
    expect(svgDefsHtml).not.toMatch(/url\(#[^)]*:[^)]*\)/);
  });
});

describe('Wave 3 Consistency Lock & Automated Source Hygiene Contracts', () => {
  const walkLibFiles = (dir: string, exts: string[]): string[] => {
    const entries = fs.readdirSync(dir, {withFileTypes: true});
    const out: string[] = [];
    for (const entry of entries) {
      if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
        continue;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...walkLibFiles(full, exts));
      } else if (exts.some((ext) => entry.name.endsWith(ext)) && !entry.name.endsWith('.d.ts')) {
        out.push(full);
      }
    }
    return out;
  };

  const PACKAGE_DIRS = ['core', ...DOMAIN_LIBS].map((d) => path.join(LIBS_ROOT, d));

  it('requires every component file in src/lib packages (except *Context.tsx) to export <FileName>Props and React.FC<<FileName>Props>', () => {
    const componentFiles = PACKAGE_DIRS.flatMap((dir) => walkLibFiles(dir, ['.tsx'])).filter(
      (f) => !f.endsWith('Context.tsx')
    );
    expect(componentFiles.length).toBeGreaterThanOrEqual(120);

    for (const filePath of componentFiles) {
      const name = path.basename(filePath, '.tsx');
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} must export ${name}Props`).toMatch(
        new RegExp(`export\\s+(interface|type)\\s+${name}Props\\b`)
      );
      expect(content, `${filePath} must export const ${name}: React.FC`).toMatch(
        new RegExp(`export\\s+const\\s+${name}\\s*:\\s*React\\.FC\\b`)
      );
    }
  });

  it('forbids wildcard barrel re-exports (export *) across all 7 package index.ts files', () => {
    const indexFiles = PACKAGE_DIRS.flatMap((dir) => walkLibFiles(dir, ['index.ts'])).filter(
      (f) => path.basename(f) === 'index.ts'
    );
    expect(indexFiles.length).toBeGreaterThanOrEqual(7);

    for (const filePath of indexFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} must not use export *`).not.toMatch(/\bexport\s+\*/);
    }
  });

  it('requires all SVG <defs> elements across src/lib/* to use sanitized useSvgId() IDs with zero static IDs', () => {
    const tsxFiles = walkLibFiles(LIBS_ROOT, ['.tsx']);
    const svgDefTagPattern =
      /<(mask|clipPath|filter|pattern|linearGradient|radialGradient|marker)\b([^>]*)>/g;

    for (const filePath of tsxFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      const defMatches = [...content.matchAll(svgDefTagPattern)];
      if (defMatches.length === 0) continue;

      for (const match of defMatches) {
        const attrs = match[2];
        expect(attrs, `${filePath} has static SVG def id in ${match[0]}`).not.toMatch(
          /\bid\s*=\s*["']/
        );
        expect(attrs, `${filePath} SVG def tag missing dynamic id in ${match[0]}`).toMatch(
          /\bid\s*=\s*\{/
        );
      }

      expect(content, `${filePath} must use useSvgId() for SVG <defs>`).toMatch(/\buseSvgId\s*\(/);
      expect(content, `${filePath} must not call raw useId()`).not.toMatch(/\buseId\s*\(/);
    }
  });

  it('forbids hardcoded core UI surface/text hex colors outside tokens.ts and ThemeContext.tsx', () => {
    const sourceFiles = PACKAGE_DIRS.flatMap((dir) => walkLibFiles(dir, ['.ts', '.tsx'])).filter(
      (f) =>
        !f.endsWith(`${path.sep}tokens.ts`) &&
        !f.endsWith(`${path.sep}ThemeContext.tsx`)
    );
    expect(sourceFiles.length).toBeGreaterThanOrEqual(130);

    for (const filePath of sourceFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(
        content,
        `${filePath} contains hardcoded base UI hex color (#0f172a/#1e293b/#f8fafc/#ffffff)`
      ).not.toMatch(/#(0f172a|1e293b|f8fafc|ffffff)\b/i);
    }
  });

  it('supports canonical Sec aliases, Code style props, ChemPhaseDiagramPT LaTeX note, and domain MotionTimingProps inheritance', () => {
    const domainFiles = PACKAGE_DIRS.flatMap((dir) => walkLibFiles(dir, ['.tsx'])).filter(
      (f) =>
        !f.includes(`${path.sep}lib${path.sep}core${path.sep}`) &&
        !f.endsWith('Context.tsx')
    );
    let inheritedCount = 0;
    for (const filePath of domainFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      if (/extends\s+MotionTimingProps\b/.test(content)) {
        inheritedCount += 1;
      } else {
        const hasDelay = /\bdelayFrames\??\s*:/.test(content);
        const hasDur = /\bdurationFrames\??\s*:/.test(content);
        expect(
          hasDelay && hasDur,
          `${filePath} defines both delayFrames and durationFrames without extending MotionTimingProps`
        ).toBe(false);
      }
    }
    expect(inheritedCount).toBeGreaterThanOrEqual(27);

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={45} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <PhysicsStage>
            <MechTrajectoryMotion positionAt={(t) => [t * 2, t * (4 - t)]} maxTimeSec={2.5} />
          </PhysicsStage>
          <ThermoCycleDiagram
            cyclePeriodSec={3}
            states={[
              {id: '1', label: '1', x: 1, y: 4},
              {id: '2', label: '2', x: 3, y: 4},
              {id: '3', label: '3', x: 3, y: 1},
            ]}
            processes={[
              {from: '1', to: '2', kind: 'isobaric'},
              {from: '2', to: '3', kind: 'isochoric'},
              {from: '3', to: '1', kind: 'linear'},
            ]}
          />
          <ChemPhaseDiagramPT
            substance="CO2"
            cyclePeriodSec={3}
            stateTrajectory={[
              {t: 200, p: 1, label: 'A'},
              {t: 280, p: 20, label: 'B'},
            ]}
          />
          <CodeReveal lines={['const a = 1;']} style={{letterSpacing: '0.02em'}} />
          <CodeLineHighlighter lines={['const b = 2;']} focusRange={[1, 1]} style={{letterSpacing: '0.03em'}} />
          <CodeDiff rows={[{type: 'added', text: 'const c = 3;'}]} style={{letterSpacing: '0.04em'}} />
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(html).not.toContain('CO₂');
    expect(html).toContain('letter-spacing:0.02em');
    expect(html).toContain('letter-spacing:0.03em');
    expect(html).toContain('letter-spacing:0.04em');
  });
});

describe('Phase F1: Dual-Unit Timing, Remotion Bridge Isolation, RenderCapabilities & WCAG Color', () => {
  it('isolates all remotion.Internals usage strictly inside src/lib/core/timeline/remotionBridge.ts', () => {
    const walkSrc = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, {withFileTypes: true});
      const files: string[] = [];
      for (const entry of entries) {
        if (entry.name === 'dist' || entry.name === 'node_modules' || entry.name === '__tests__') {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...walkSrc(full));
        } else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.endsWith('.d.ts')) {
          files.push(full);
        }
      }
      return files;
    };

    const libFiles = walkSrc(LIBS_ROOT);
    const internalsConsumers = libFiles.filter((filePath) =>
      /\bInternals\b/.test(fs.readFileSync(filePath, 'utf8'))
    );
    expect(internalsConsumers.length).toBe(1);
    expect(internalsConsumers[0].replace(/\\/g, '/')).toMatch(
      /src\/lib\/core\/timeline\/remotionBridge\.ts$/
    );
  });

  it('resolves FPS-independent *Sec timing consistently between 30fps and 60fps', () => {
    expect(resolveTimingFrames({seconds: 1, fps: 30})).toBe(30);
    expect(resolveTimingFrames({seconds: 1, fps: 60})).toBe(60);
    expect(resolveTimingFrames({frames: 12, seconds: 1, fps: 60})).toBe(12);
    expect(resolveTimingFrames({fps: 60, fallbackFrames: 24})).toBe(24);

    let result30: ReturnType<typeof useMotionProgress> | null = null;
    let result60: ReturnType<typeof useMotionProgress> | null = null;
    let time60: ReturnType<typeof useSafeTime> | null = null;

    // Delay 0.5s (15@30fps, 30@60fps) + elapsed 0.5s into 1.0s duration => t = 1.0s
    const ProbeAligned: React.FC<{target: '30' | '60'}> = ({target}) => {
      const m = useMotionProgress({
        delaySec: 0.5,
        durationSec: 1.0,
        easing: 'easeOutCubic',
      });
      const t = useSafeTime();
      if (target === '30') {
        result30 = m;
      } else {
        result60 = m;
        time60 = t;
      }
      return <span>{m.progress.toFixed(4)}</span>;
    };

    renderToStaticMarkup(
      <StaticFrameProvider frame={30} fps={30} durationInFrames={90}>
        <ProbeAligned target="30" />
      </StaticFrameProvider>
    );
    renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={60} durationInFrames={180}>
        <ProbeAligned target="60" />
      </StaticFrameProvider>
    );

    expect(result30).not.toBeNull();
    expect(result60).not.toBeNull();
    expect(result30!.delayFrames).toBe(15);
    expect(result30!.durationFrames).toBe(30);
    expect(result60!.delayFrames).toBe(30);
    expect(result60!.durationFrames).toBe(60);
    expect(result30!.rawProgress).toBeCloseTo(0.5, 5);
    expect(result60!.rawProgress).toBeCloseTo(0.5, 5);
    expect(result30!.progress).toBeCloseTo(result60!.progress, 5);
    expect(time60!.seconds).toBeCloseTo(1.0, 5);
    expect(time60!.durationSec).toBeCloseTo(3.0, 5);
  });

  it('propagates RenderCapabilitiesProvider quality, staticBehavior, environment, and reducedMotion down to primitives and effects', () => {
    let innerCaps: ReturnType<typeof useRenderCapabilities> | null = null;
    let settledMotion: ReturnType<typeof useMotionProgress> | null = null;

    const CapProbe: React.FC = () => {
      innerCaps = useRenderCapabilities();
      settledMotion = useMotionProgress({delayFrames: 0, durationSec: 2});
      return <div>{innerCaps.environment}</div>;
    };

    const html = renderToStaticMarkup(
      <StaticFrameProvider frame={6} fps={30}>
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <RenderCapabilitiesProvider reducedMotion environment="player" quality="high">
            <RenderCapabilitiesProvider quality="fast">
              <CapProbe />
              <Fade inFrames={30}>
                <span>fade-content</span>
              </Fade>
              <SpringSlide fromX={48} fromY={32}>
                <span>slide-content</span>
              </SpringSlide>
              <ClipWipe durationFrames={30}>
                <span>wipe-content</span>
              </ClipWipe>
              <VideoMotionBlurTrail ghostCount={6}>
                <span>trail-content</span>
              </VideoMotionBlurTrail>
              <VideoTiltCard3D mode="float" maxRotateX={12} maxRotateY={15}>
                <span>tilt-content</span>
              </VideoTiltCard3D>
              <VideoFilmGrainOverlay animated />
              <VideoDotGridBackdrop variant="radar" />
            </RenderCapabilitiesProvider>
          </RenderCapabilitiesProvider>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );

    expect(innerCaps!.quality).toBe('fast');
    expect(innerCaps!.reducedMotion).toBe(true);
    expect(innerCaps!.environment).toBe('player');
    expect(settledMotion!.progress).toBe(1);
    expect(settledMotion!.isSettled).toBe(true);

    // Fade snaps to opacity:1 cleanly under reducedMotion
    expect(html).toContain('opacity:1');
    // SpringSlide removes spatial translation under reducedMotion
    expect(html).toContain('translate3d(0.00px, 0.00px, 0)');
    // ClipWipe reveals fully immediately when active under reducedMotion
    expect(html).toContain('clip-path:inset(0% 0.00% 0% 0%)');
    // VideoMotionBlurTrail suppresses ghost duplicates (trail-content rendered only once)
    expect(html.match(/trail-content/g)?.length).toBe(1);
    // VideoTiltCard3D removes kinetic tilt wobble under reducedMotion
    expect(html).toContain('rotateX(0.00deg) rotateY(0.00deg)');
    // VideoFilmGrainOverlay returns null when inherited quality === 'fast'
    expect(html).not.toContain('feTurbulence');
    // VideoDotGridBackdrop falls back to <pattern> when quality === 'fast' or reducedMotion
    expect(html).toContain('<pattern');
  });

  it('computes WCAG 2.1 luminance, contrast ratios, and readable text color accurately', () => {
    expect(parseRgbColor('#38bdf8')).toEqual([56, 189, 248]);
    expect(parseRgbColor('rgba(15, 23, 42, 0.9)')).toEqual([15, 23, 42]);
    expect(getRelativeLuminance('#000000')).toBeCloseTo(0, 6);
    expect(getRelativeLuminance('#ffffff')).toBeCloseTo(1, 6);
    expect(getContrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 3);
    expect(getContrastRatio('#38bdf8', '#0f172a')).toBeCloseTo(
      getContrastRatio('#0f172a', '#38bdf8'),
      5
    );
    expect(pickReadableTextColor(VIDEO_THEMES.modern.colors.background)).toBe(
      VIDEO_THEMES.modern.colors.textPrimary
    );
    expect(pickReadableTextColor(VIDEO_THEMES.editorial.colors.background)).toBe(
      VIDEO_THEMES.editorial.colors.textPrimary
    );
    expect(pickReadableTextColor('#fbbf24')).toBe(VIDEO_THEMES.editorial.colors.textPrimary);
  });
});

describe('Phase F2: Multi-Aspect StageContext, Safe Zones, Layout Tokens, Presets & SeedContext', () => {
  it('computes StageContext orientation, scaleFrom1080p, safeInsets, and adapts SplitFrame on 9:16 portrait canvases', () => {
    let landscapeStage: ReturnType<typeof useStageContext> | null = null;
    let portraitStage: ReturnType<typeof useStageContext> | null = null;

    const StageProbe: React.FC<{mode: 'landscape' | 'portrait'}> = ({mode}) => {
      const ctx = useStageContext();
      if (mode === 'landscape') {
        landscapeStage = ctx;
      } else {
        portraitStage = ctx;
      }
      return <span>{ctx.orientation}</span>;
    };

    const landscapeHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1920} height={1080} fps={30}>
        <VideoStageLayout safeArea="broadcast-title" showSafeGuides>
          <StageProbe mode="landscape" />
          <VideoSafeAreaBox>
            <SplitFrame primary={<span>L</span>} secondary={<span>R</span>} />
          </VideoSafeAreaBox>
        </VideoStageLayout>
      </StaticFrameProvider>
    );

    const portraitHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1080} height={1920} fps={30}>
        <VideoStageLayout safeArea="social-vertical" showSafeGuides>
          <StageProbe mode="portrait" />
          <VideoSafeAreaBox>
            <SplitFrame primary={<span>L</span>} secondary={<span>R</span>} />
          </VideoSafeAreaBox>
        </VideoStageLayout>
      </StaticFrameProvider>
    );

    expect(landscapeStage!.orientation).toBe('landscape');
    expect(landscapeStage!.scaleFrom1080p).toBeCloseTo(1, 5);
    expect(landscapeStage!.safeInsets).toEqual(
      computeStageSafeInsets(1920, 1080, 'broadcast-title')
    );
    expect(landscapeStage!.zLayers).toEqual(STAGE_Z_LAYERS);

    expect(portraitStage!.orientation).toBe('portrait');
    expect(portraitStage!.isPortrait).toBe(true);
    expect(portraitStage!.scaleFrom1080p).toBeCloseTo(1080 / 1920, 5);
    expect(portraitStage!.safeInsets.bottom).toBeGreaterThan(portraitStage!.safeInsets.top);

    expect(landscapeHtml).toContain('flex-direction:row');
    expect(landscapeHtml).toContain('data-stage-safe-guides="broadcast-title"');
    expect(landscapeHtml).toContain('data-safe-area-box="broadcast-title"');
    expect(landscapeHtml).toContain('data-safe-area-content=""');
    expect(portraitHtml).toContain('flex-direction:column');
    expect(portraitHtml).toContain('data-stage-safe-guides="social-vertical"');

    let squareStage: ReturnType<typeof useStageContext> | null = null;
    const SquareProbe: React.FC = () => {
      squareStage = useStageContext();
      return null;
    };
    const squareHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} width={1080} height={1080} fps={30}>
        <VideoStageLayout safeArea="broadcast-action">
          <SquareProbe />
          <SplitFrame direction="column" respectSafeArea primary={<span>A</span>} secondary={<span>B</span>} />
        </VideoStageLayout>
      </StaticFrameProvider>
    );
    expect(squareStage!.orientation).toBe('square');
    expect(squareStage!.isSquare).toBe(true);
    expect(squareStage!.safeInsets).toEqual(
      computeStageSafeInsets(1080, 1080, 'broadcast-action')
    );
    expect(squareHtml).toContain('flex-direction:column');
  });

  it('provides VideoTheme.layout tokens and WCAG AA contrast across all 4 theme presets', () => {
    const presets = Object.values(VIDEO_THEMES);

    for (const preset of presets) {
      expect(preset.radius.sm).toBeGreaterThan(0);
      expect(preset.stroke.emphasis).toBeGreaterThan(preset.stroke.axis);
      expect(preset.textSizes.subtitle).toBeGreaterThan(preset.textSizes.body);
      expect(preset.textSizes.caption).toBeLessThan(preset.textSizes.body);

      // Verify WCAG AA (>= 4.5:1) for text tokens on both background and surface
      for (const fg of [
        preset.colors.textPrimary,
        preset.colors.textSecondary,
        preset.colors.textSecondary,
      ]) {
        expect(getContrastRatio(fg, preset.colors.background)).toBeGreaterThanOrEqual(4.5);
        expect(getContrastRatio(fg, preset.colors.surface)).toBeGreaterThanOrEqual(4.5);
      }
    }

    // Verify VIDEO_THEMES.editorial & VIDEO_THEMES.blueprint accent badges meet WCAG AA too
    expect(
      getContrastRatio(VIDEO_THEMES.editorial.colors.textOnAccent, VIDEO_THEMES.editorial.colors.accent)
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      getContrastRatio(VIDEO_THEMES.blueprint.colors.textOnAccent, VIDEO_THEMES.blueprint.colors.accent)
    ).toBeGreaterThanOrEqual(4.5);

    const calloutHtml = renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={30}>
        <VideoThemeProvider theme="editorial">
          <VideoCallout title="Proof">
            <span>Layout token stroke</span>
          </VideoCallout>
          <VideoCallout title="Proof" variant="subtle">
            <span>Layout token radius</span>
          </VideoCallout>
          <VideoSpotlightMask targets={[{atFrame: 0, x: 400, y: 300, width: 220, height: 120}]} />
          <VideoHighlighterSweep variant="underline">
            <span>Layout token stroke</span>
          </VideoHighlighterSweep>
        </VideoThemeProvider>
      </StaticFrameProvider>
    );
    const {radius, stroke} = VIDEO_THEMES.editorial;
    expect(calloutHtml).toContain(`border-radius:${radius.md}px`);
    expect(calloutHtml).toContain(`border-left:${stroke.emphasis}px solid`);
    // VideoSpotlightMask reads radius.lg & stroke.primary
    expect(calloutHtml).toContain(`rx="${radius.lg}"`);
    expect(calloutHtml).toContain(`stroke-width="${stroke.primary}"`);
    // VideoHighlighterSweep reads stroke.emphasis
    expect(calloutHtml).toContain(`stroke-width="${stroke.emphasis}"`);
  });

  it('produces distinct yet reproducible seeds for sibling SeedProvider / VideoParticleField / VideoHighlighterSweep instances', () => {
    let siblingSeeds: string[] = [];
    const SeedProbe: React.FC = () => {
      const s = useDeterministicSeed(undefined, 'test');
      siblingSeeds.push(s);
      return <span>{s}</span>;
    };

    const renderTree = () => {
      siblingSeeds = [];
      return renderToStaticMarkup(
        <StaticFrameProvider frame={30} fps={30}>
          <SeedProvider seed="scene-1">
            <SeedProbe />
            <SeedProbe />
            <VideoParticleField count={6} />
            <VideoParticleField count={6} />
            <VideoHighlighterSweep variant="underline">
              <span>First formula</span>
            </VideoHighlighterSweep>
            <VideoHighlighterSweep variant="underline">
              <span>Second formula</span>
            </VideoHighlighterSweep>
          </SeedProvider>
        </StaticFrameProvider>
      );
    };

    const firstHtml = renderTree();
    const firstSeeds = [...siblingSeeds];
    const secondHtml = renderTree();
    const secondSeeds = [...siblingSeeds];

    const highlightPaths = Array.from(firstHtml.matchAll(/<path d="([^"]+)"/g)).map((m) => m[1]);
    expect(highlightPaths.length).toBe(2);
    expect(highlightPaths[0]).not.toBe(highlightPaths[1]);

    expect(firstSeeds.length).toBe(2);
    expect(firstSeeds[0]).not.toBe(firstSeeds[1]);
    expect(firstSeeds[0]).toContain('scene-1:');
    expect(firstSeeds).toEqual(secondSeeds);
    expect(firstHtml).toBe(secondHtml);
  });
});

describe('Phase F3: Scientific Math Backend, Colorized LaTeX, Headless Font Guard & Sub-Timeline', () => {
  it('colorizes LaTeX safely with theme series/semantic keys without clobbering commands or unsafe colors', () => {
    const out = colorizeLatex(
      '\\text{max} + \\exp(x) + x^2 + \\textcolor{#111}{y} + x',
      {
        'x^2': 0,
        x: 'accent',
        y: 'danger',
        '\\text{max}': 'red; background:url(javascript:alert(1))',
      },
      VIDEO_THEMES.modern
    );

    expect(out).toContain(`\\textcolor{${VIDEO_THEMES.modern.colors.series[0]}}{x^2}`);
    expect(out).toContain(`\\textcolor{${VIDEO_THEMES.modern.colors.accent}}{x}`);
    // Existing \textcolor must stay intact and not be re-wrapped
    expect(out).toContain('\\textcolor{#111}{y}');
    // Command names like \text{max} and \exp must remain intact
    expect(out).toContain('\\text{max}');
    expect(out).toContain('\\exp(');
    expect(out).not.toContain('javascript:');

    const seriesIndexed = colorizeLatex('a + b', {a: 'series:1', b: 'success'}, VIDEO_THEMES.editorial);
    expect(seriesIndexed).toBe(
      `\\textcolor{${VIDEO_THEMES.editorial.colors.series[1]}}{a} + \\textcolor{${VIDEO_THEMES.editorial.colors.tones.success.ink}}{b}`
    );

    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <Latex
          latex="\int_0^2 x^2 \, dx"
          colorMap={{'x^2': 0, dx: 'success'}}
          spokenLabel="Integral of x squared from 0 to 2"
        />
      </VideoThemeProvider>
    );
    expect(html).toContain('role="math"');
    expect(html).toContain('aria-label="Integral of x squared from 0 to 2"');
    expect(html).toContain('data-math-backend="katex-dom"');
    expect(html).toContain(`color:${VIDEO_THEMES.modern.colors.series[0]}`);
    expect(html).toContain(`color:${VIDEO_THEMES.modern.colors.tones.success.ink}`);
  });

  it('supports pluggable pure-SVG MathRenderBackend via MathBackendProvider without <foreignObject>', () => {
    const pureSvgBackend: MathRenderBackend = {
      id: 'mock-mathjax-svg',
      supportsPureSvg: true,
      render: ({latex, color}) => ({
        kind: 'svg',
        viewBox: '0 0 200 48',
        widthPx: 200,
        heightPx: 48,
        svgMarkup: `<path data-latex="${latex}" fill="${color}" d="M0 0 L10 10" />`,
      }),
    };

    const defaultSvgHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <svg viewBox="0 0 400 120">
          <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />
        </svg>
      </VideoThemeProvider>
    );
    expect(defaultSvgHtml).toContain('<foreignObject');
    expect(defaultSvgHtml).toContain(`data-math-backend="${KATEX_DOM_BACKEND.id}"`);
    expect(defaultSvgHtml).toContain('aria-label="E equals m c squared"');

    const pureSvgHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <MathBackendProvider backend={pureSvgBackend}>
          <svg viewBox="0 0 400 120">
            <SvgLatex latex="E = mc^2" x={200} y={60} spokenLabel="E equals m c squared" />
          </svg>
        </MathBackendProvider>
      </VideoThemeProvider>
    );
    expect(pureSvgHtml).not.toContain('<foreignObject');
    expect(pureSvgHtml).toContain('role="img"');
    expect(pureSvgHtml).toContain('aria-label="E equals m c squared"');
    expect(pureSvgHtml).toContain('data-math-backend="mock-mathjax-svg"');
    expect(pureSvgHtml).toContain('viewBox="0 0 200 48"');
    expect(pureSvgHtml).toContain('data-latex="E = mc^2"');
  });

  it('provides headless font readiness helpers safely across SSR, ready, missing, and timeout scenarios', async () => {
    const fullSpecs = getThemeFontSpecs(VIDEO_THEMES.modern, true);
    const noKatexSpecs = getThemeFontSpecs(VIDEO_THEMES.modern, false);
    expect(fullSpecs.length).toBe(noKatexSpecs.length + DEFAULT_KATEX_FONT_SPECS.length);
    expect(fullSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(true);
    expect(noKatexSpecs.some((s) => s.family === 'KaTeX_Main')).toBe(false);

    // SSR/Node safe immediate resolution
    const ssrRes = await waitForCoreFonts({fontSet: null});
    expect(ssrRes).toEqual({
      ready: true,
      environment: 'ssr',
      loaded: [],
      missing: [],
      timedOut: false,
    });

    const describeLoadedFace = (descriptor: string) => {
      const [style, weight] = descriptor.split(' ');
      return {style, weight};
    };
    // Mock browser FontFaceSet where every font loads
    const readyFontSet: FontFaceSetLike = {
      ready: Promise.resolve(),
      load: async (descriptor) => [describeLoadedFace(descriptor)],
    };
    const readyRes = await waitForCoreFonts({theme: VIDEO_THEMES.modern, fontSet: readyFontSet});
    expect(readyRes.ready).toBe(true);
    expect(readyRes.environment).toBe('browser');
    expect(readyRes.missing).toEqual([]);
    expect(readyRes.loaded).toContain('KaTeX_Main');

    // Mock FontFaceSet with missing KaTeX face
    const partialFontSet: FontFaceSetLike = {
      ready: Promise.resolve(),
      load: async (descriptor) => (descriptor.includes('KaTeX_Math') ? [] : [describeLoadedFace(descriptor)]),
    };
    const partialRes = await waitForCoreFonts({theme: VIDEO_THEMES.modern, fontSet: partialFontSet});
    expect(partialRes.ready).toBe(false);
    expect(partialRes.missing).toContain('KaTeX_Math');

    // Mock hanging FontFaceSet guarded by timeoutMs
    const hangingFontSet: FontFaceSetLike = {
      ready: new Promise(() => {}),
      load: () => new Promise(() => {}),
    };
    const timedOutRes = await waitForCoreFonts({
      theme: VIDEO_THEMES.modern,
      fontSet: hangingFontSet,
      timeoutMs: 25,
    });
    expect(timedOutRes.timedOut).toBe(true);
    expect(timedOutRes.ready).toBe(false);
  });

  it('transforms sub-timelines via offsetFrames, playbackRate, and loopFrames without double-transforming pinned frames', () => {
    expect(computeSubTimelineFrame(40, {offsetFrames: 10})).toBe(30);
    expect(computeSubTimelineFrame(40, {offsetFrames: 10, playbackRate: 0.5})).toBe(15);
    expect(computeSubTimelineFrame(60, {offsetFrames: 10, loopFrames: 30})).toBe(20);
    expect(computeSubTimelineFrame(5, {offsetFrames: 10, loopFrames: 30})).toBe(25);

    const readings: Record<string, {frame: number; isStatic: boolean}> = {};
    const FrameProbe: React.FC<{id: string}> = ({id}) => {
      const frame = useSafeFrame();
      const {isStatic} = useSafeVideoConfig();
      readings[id] = {frame, isStatic};
      return <span>{`${id}:${frame}`}</span>;
    };

    renderToStaticMarkup(
      <StaticFrameProvider frame={60} fps={30}>
        <FrameProbe id="root" />
        <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>
          <FrameProbe id="slow" />
          <StaticFrameProvider loopFrames={20}>
            <FrameProbe id="nested-loop" />
          </StaticFrameProvider>
          {/* Explicit pinned frame (e.g. VideoMotionBlurTrail ghost) must NOT be double-transformed */}
          <StaticFrameProvider frame={12}>
            <FrameProbe id="pinned-inner" />
          </StaticFrameProvider>
        </StaticFrameProvider>
      </StaticFrameProvider>
    );

    expect(readings['root']).toEqual({frame: 60, isStatic: true});
    expect(readings['slow']).toEqual({frame: 25, isStatic: true}); // (60 - 10) * 0.5
    expect(readings['nested-loop']).toEqual({frame: 5, isStatic: true}); // 25 % 20
    expect(readings['pinned-inner']).toEqual({frame: 12, isStatic: true});

    // Inside a real Remotion <Thumbnail>, sub-timeline preserves isStatic: false while transforming frame
    const RemotionSubScene: React.FC = () => (
      <StaticFrameProvider offsetFrames={10} playbackRate={0.5}>
        <FrameProbe id="remotion-sub" />
      </StaticFrameProvider>
    );
    renderToStaticMarkup(
      <Thumbnail
        component={RemotionSubScene}
        compositionWidth={640}
        compositionHeight={360}
        durationInFrames={120}
        fps={30}
        frameToDisplay={50}
      />
    );
    expect(readings['remotion-sub']).toEqual({frame: 20, isStatic: false}); // (50 - 10) * 0.5
  });
});

describe('Phase M1: Motion Grammar, Perceptual Springs, Analytical Math & Core Motion v2', () => {
  it('solves perceptual springs, exact critically damped zero-overshoot, and FPS-consistent analytical velocities', () => {
    const crit = resolvePerceptualSpring({durationSec: 0.5, bounce: 0});
    expect(crit.zeta).toBeCloseTo(1.0, 6);

    // Critically damped spring never overshoots 1.0 across dense time grid
    for (let t = 0; t <= 1.2; t += 0.02) {
      const sample = evaluateAnalyticalSpring(t, crit);
      expect(sample.value).toBeGreaterThanOrEqual(0);
      expect(sample.value).toBeLessThanOrEqual(1.0001);
      expect(sample.velocity).toBeGreaterThanOrEqual(0);
    }

    const bouncy = resolvePerceptualSpring({durationSec: 0.5, bounce: 0.35});
    expect(bouncy.zeta).toBeLessThan(1);
    const peakSample = evaluateAnalyticalSpring(0.28, bouncy);
    expect(peakSample.value).toBeGreaterThan(0.8);

    const heavy = resolvePerceptualSpring({durationSec: 0.6, bounce: -0.25});
    expect(heavy.zeta).toBeGreaterThan(1);
    expect(evaluateAnalyticalSpring(0.3, heavy).velocity).toBeGreaterThan(0);

    // Identical physical time (t=0.25s) on 30fps and 60fps produces identical progress and velocity
    let m30: ReturnType<typeof useMotionProgress> | null = null;
    let m60: ReturnType<typeof useMotionProgress> | null = null;
    const SpringProbe: React.FC<{target: '30' | '60'}> = ({target}) => {
      const res = useMotionProgress({easing: 'spring', springPreset: 'bouncy', durationSec: 0.5});
      if (target === '30') m30 = res;
      else m60 = res;
      return <span>{res.progress.toFixed(4)}</span>;
    };
    renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={7.5} fps={30}>
          <SpringProbe target="30" />
        </StaticFrameProvider>
        <StaticFrameProvider frame={15} fps={60}>
          <SpringProbe target="60" />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(m30!.inProgress).toBeCloseTo(m60!.inProgress, 5);
    expect(m30!.velocity).toBeCloseTo(m60!.velocity, 5);
  });

  it('provides cubicBezier curves, Manim rate functions, arc-length Bezier LUT, and theme.motion deep merging', () => {
    const editorial = cubicBezier(0.16, 1, 0.3, 1);
    expect(editorial(0)).toBe(0);
    expect(editorial(1)).toBe(1);
    expect(editorial(0.25)).toBeGreaterThan(0.65);

    expect(EASING_PRESETS.anticipate(0)).toBe(0);
    expect(EASING_PRESETS.anticipate(0.15)).toBeLessThan(0);
    expect(EASING_PRESETS.anticipate(1)).toBe(1);

    expect(applyEasing(0.5, 'editorialOut')).toBeCloseTo(editorial(0.5), 6);
    expect(applyRateFunction(0, 'thereAndBack')).toBeCloseTo(0, 6);
    expect(applyRateFunction(0.5, 'thereAndBack')).toBeCloseTo(1, 6);
    expect(applyRateFunction(1, 'thereAndBack')).toBeCloseTo(0, 6);
    expect(RATE_FUNCTIONS.wiggle(0)).toBeCloseTo(0, 6);
    expect(RATE_FUNCTIONS.wiggle(1)).toBeCloseTo(0, 6);
    expect(RATE_FUNCTIONS.doubleSmooth(0.5)).toBeCloseTo(0.5, 6);

    // Arc-length sampler produces uniform segment distances along a curved quadratic Bezier
    const sampler = sampleArcLengthQuadraticBezier({x: 0, y: 0}, {x: 150, y: -120}, {x: 300, y: 0}, 64);
    const q1 = sampler.sampleAt(0.25);
    const q2 = sampler.sampleAt(0.5);
    const q3 = sampler.sampleAt(0.75);
    expect(q2.y).toBeCloseTo(-60, 1);
    expect(q2.tangentAngleDeg).toBeCloseTo(0, 1);
    const directMid = evaluateQuadraticBezierArc({x: 0, y: 0}, {x: 150, y: -120}, {x: 300, y: 0}, 0.5, 64);
    expect(directMid.x).toBeCloseTo(q2.x, 5);
    expect(q3.x - q2.x).toBeCloseTo(q2.x - q1.x, 1);

    // Theme motion presets differ by personality
    expect(VIDEO_THEMES.editorial.motion.springs.spatial.bounce).toBe(0);
    expect(VIDEO_THEMES.modern.motion.springs.spatial.bounce).toBeGreaterThan(0);

  });

  it('supports dual-phase exit envelopes in useMotionProgress and upgraded M1 Fade, SpringSlide, ClipWipe, ScalePop, and StaggerGroup', () => {
    const phases: string[] = [];
    const EnvelopeProbe: React.FC = () => {
      const m = useMotionProgress({
        delayFrames: 5,
        durationFrames: 20,
        easing: 'editorialOut',
        totalFrames: 60,
        exit: 'auto',
      });
      phases.push(`${m.frame}:${m.phase}:${m.progress.toFixed(2)}`);
      return <span>{m.phase}</span>;
    };

    for (const f of [0, 10, 30, 52, 65]) {
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={f} fps={30}>
            <EnvelopeProbe />
          </StaticFrameProvider>
        </VideoThemeProvider>
      );
    }

    expect(phases[0]).toContain('0:before:0.00');
    expect(phases[1]).toContain('10:entering:');
    expect(phases[2]).toContain('30:holding:1.00');
    expect(phases[3]).toContain('52:exiting:');
    expect(phases[4]).toContain('65:exited:0.00');

    const primitivesHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={6} fps={30}>
          <Fade inFrames={30} fromOpacity={0.2} toOpacity={0.9} blurPx={8}>
            <span>fade-v2</span>
          </Fade>
          <SpringSlide fromX={100} fromY={40} arcHeight={-40} springPreset="bouncy" fromOpacity={0}>
            <span>slide-v2</span>
          </SpringSlide>
          <ClipWipe direction="ltr" durationFrames={30} featherPx={16}>
            <span>wipe-feathered</span>
          </ClipWipe>
          <ClipWipe direction="center-x" durationFrames={30}>
            <span>wipe-center</span>
          </ClipWipe>
          <ClipWipe direction="circle" durationFrames={30}>
            <span>wipe-circle</span>
          </ClipWipe>
          <ClipWipe direction="diagonal" durationFrames={30}>
            <span>wipe-diagonal</span>
          </ClipWipe>
          <ScalePop springPreset="bouncy" squashStretch={0.18} fromScale={0.5}>
            <span>pop-squash</span>
          </ScalePop>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(primitivesHtml).toContain('blur(');
    expect(primitivesHtml).toContain('circle(');
    expect(primitivesHtml).toContain('polygon(');
    expect(primitivesHtml).toContain('linear-gradient(to right');
    expect(primitivesHtml).toMatch(/scale\([0-9.]+, [0-9.]+\)/);

    // StaggerGroup bounded totalStaggerFrames + lagRatio + grid-radial bounds every child delay inside total window
    const gridHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={38} fps={30}>
          <StaggerGroup
            layout="grid"
            columns={3}
            order="grid-radial"
            gridOrigin="center"
            distribution="easeOut"
            totalStaggerFrames={36}
            lagRatio={0.25}
            initialDelayFrames={2}
            effect="blur-fade"
          >
            {Array.from({length: 9}, (_, idx) => (
              <span key={idx}>{`cell-${idx}`}</span>
            ))}
          </StaggerGroup>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    // At frame = 38 (= initialDelay 2 + totalStagger 36), all 9 cells must have reached settled opacity:1
    const settledMatches = gridHtml.match(/opacity:1/g) ?? [];
    expect(settledMatches.length).toBe(9);
  });
});

describe('Phase M2: Expressive DOM, 3D Flip & SVG-Native Motion Primitives', () => {
  it('renders SvgMotionGroup and StrokeDraw as pure SSR-safe SVG with zero <div> wrappers and suppresses round-cap dot at frame 0', () => {
    const svgFrame0 = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={0} fps={30}>
          <svg viewBox="0 0 400 300">
            <SvgMotionGroup origin={[200, 150]} fromScale={0.5} fromRotateDeg={-45} fromOpacity={0} durationFrames={30}>
              <circle cx={200} cy={150} r={40} fill="none" stroke="#38bdf8" strokeWidth={4} />
            </SvgMotionGroup>
            <StrokeDraw direction="forward" durationFrames={30} fillFadeRatio={0.3}>
              <polygon points="200,50 300,250 100,250" fill="#38bdf8" stroke="#ffffff" strokeWidth={4} />
            </StrokeDraw>
            <StrokeDraw direction="center-out" durationFrames={30}>
              <path d="M 50 150 L 350 150" fill="none" stroke="#f59e0b" strokeWidth={4} strokeLinecap="round" />
            </StrokeDraw>
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(svgFrame0).not.toContain('<div');
    expect(svgFrame0).toContain('pathLength="1"');
    expect(svgFrame0).toContain('stroke-opacity="0"');
    expect(svgFrame0).toContain('fill-opacity="0"');
    expect(svgFrame0).toContain('translate(200.000, 150.000)');

    const svgMid = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={15} fps={30}>
          <svg viewBox="0 0 400 300">
            <StrokeDraw direction="reverse" durationFrames={30}>
              <path d="M 0 0 L 100 0" stroke="#fff" fill="none" />
            </StrokeDraw>
            <StrokeDraw direction="center-out" durationFrames={30}>
              <path d="M 0 20 L 100 20" stroke="#fff" fill="none" />
            </StrokeDraw>
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(svgMid).toContain('stroke-opacity="1"');
    // Reverse uses negative strokeDashoffset; center-out uses `<len> 2` dasharray
    expect(svgMid).toMatch(/stroke-dashoffset="-0\./);
    expect(svgMid).toMatch(/stroke-dasharray="0\.\d+ 2"/);

    const svgSettled = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={30} fps={30}>
          <svg viewBox="0 0 400 300">
            <StrokeDraw direction="forward" durationFrames={30} fillFadeRatio={0.3} targetFillOpacity={0.5}>
              <polygon points="0,0 100,0 50,100" fill="#38bdf8" stroke="#fff" />
            </StrokeDraw>
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(svgSettled).toContain('stroke-dashoffset="0"');
    expect(svgSettled).toContain('fill-opacity="0.5"');
  });

  it('switches FlipCard3D and EmphasisImpulse cleanly to semantic accessibility fallbacks under reducedMotion', () => {
    const normalFlip = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={18} fps={30}>
          <FlipCard3D delayFrames={10} durationFrames={20} front={<span>Front</span>} back={<span>Back</span>} />
          <EmphasisImpulse type="jello-squash" atFrame={5} durationFrames={24}>
            <span>ImpulseTarget</span>
          </EmphasisImpulse>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(normalFlip).toContain('perspective:1200px');
    expect(normalFlip).toContain('rotateY(');
    expect(normalFlip).toContain('scale(');

    const reducedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={18} fps={30}>
            <FlipCard3D delayFrames={10} durationFrames={20} front={<span>Front</span>} back={<span>Back</span>} />
            <EmphasisImpulse type="wiggle" atFrame={5} durationFrames={24}>
              <span>WiggleTarget</span>
            </EmphasisImpulse>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(reducedHtml).not.toContain('rotateY(');
    expect(reducedHtml).not.toContain('rotateX(');
    expect(reducedHtml).toContain('Front');
    expect(reducedHtml).toContain('Back');
    expect(reducedHtml).toContain('translate3d(0.00px, 0.00px, 0)');
    expect(reducedHtml).toContain('box-shadow:');
  });

  it('renders MaskedRise, BlurFocusReveal (quality-aware), and ArcMotion (autoOrient + ghost path) deterministically', () => {
    const expressiveHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={12} fps={30}>
          <MaskedRise direction="up" tiltDeg={2.4} overflowPadding="0.2em" durationFrames={24}>
            <span>Đạo hàm &amp; Tích phân xác định</span>
          </MaskedRise>
          <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={24} quality="high">
            <span>HighQualityFocus</span>
          </BlurFocusReveal>
          <BlurFocusReveal fromBlurPx={14} fromScale={0.94} durationFrames={24} quality="fast">
            <span>FastQualityFocus</span>
          </BlurFocusReveal>
          <ArcMotion
            from={{x: 100, y: 400}}
            to={{x: 500, y: 400}}
            curvature={0.3}
            autoOrient
            showGhostPath
            durationFrames={30}
          >
            <span>ArcItem</span>
          </ArcMotion>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(expressiveHtml).toContain('overflow:hidden');
    expect(expressiveHtml).toContain('padding:0.2em');
    expect(expressiveHtml).toContain('Đạo hàm');
    expect(expressiveHtml).toContain('blur(');
    expect(expressiveHtml).toContain('stroke-dasharray="8 8"');
    expect(expressiveHtml).toContain('rotate(');

    const fastBlurHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={12} fps={30}>
          <BlurFocusReveal fromBlurPx={14} durationFrames={24} quality="fast">
            <span>FastOnly</span>
          </BlurFocusReveal>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(fastBlurHtml).not.toContain('blur(');
  });
});

describe('Phase M3: VideoKineticText, VideoAnimatedNumber, MorphContainer & MotionChoreography', () => {
  it('segments Vietnamese grapheme clusters identically on NFC and NFD input with WCAG aria-label', () => {
    const sampleNfc = 'Đạo hàm & Tích phân xác định — Tiếp tuyến ế ệ ư ờ';
    const sampleNfd = sampleNfc.normalize('NFD');
    expect(sampleNfd).not.toBe(sampleNfc);

    const segNfc = segmentKineticText(sampleNfc, 'grapheme');
    const segNfd = segmentKineticText(sampleNfd, 'grapheme');
    expect(segNfd.normalized).toBe(sampleNfc);
    expect(segNfd.segments.map((s) => s.text)).toEqual(
      segNfc.segments.map((s) => s.text)
    );
    // Ensure combined diacritics never become standalone tokens
    const nonSpaceTokens = segNfd.segments.filter((s) => !s.isWhitespace).map((s) => s.text);
    expect(nonSpaceTokens).toContain('Đ');
    expect(nonSpaceTokens).toContain('ạ');
    expect(nonSpaceTokens).toContain('ế');
    expect(nonSpaceTokens).toContain('ệ');
    expect(nonSpaceTokens).toContain('ư');
    expect(nonSpaceTokens).toContain('ờ');

    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={18} fps={30}>
          <VideoKineticText
            text={sampleNfd}
            splitBy="grapheme"
            preset="mask-up"
            totalRevealFrames={24}
          />
          <VideoKineticText
            text="I = 8/3"
            splitBy="grapheme"
            preset="typewriter"
            durationFrames={2}
            staggerFrames={2}
          />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(html).toContain(`aria-label="${sampleNfc.replace(/&/g, '&amp;')}"`);
    expect(html).toContain('aria-hidden="true"');
  });

  it('guards VideoAnimatedNumber against NaN, enforces tabular-nums, and settles at `to` when static without explicit frame', () => {
    const nanSafeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={10} fps={30}>
          <VideoAnimatedNumber from={Number.NaN} to={Number.POSITIVE_INFINITY} decimals={2} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(nanSafeHtml).not.toContain('NaN');
    expect(nanSafeHtml).toContain('font-variant-numeric:tabular-nums');

    const staticUnpinnedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider>
          <VideoAnimatedNumber from={0} to={42.75} decimals={2} suffix="%" />
          <VideoAnimatedNumber from={0} to={2847} mode="odometer" />
          <VideoAnimatedNumber from={0} to={8} formatLatex={(v) => `x = ${v.toFixed(1)}`} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(staticUnpinnedHtml).toContain('42.75%');
    expect(staticUnpinnedHtml).toContain('aria-label="2847"');
    expect(staticUnpinnedHtml).toContain('katex');

    // Odometer degrades cleanly to interpolate under reducedMotion
    const reducedOdometer = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={15} fps={30}>
            <VideoAnimatedNumber from={0} to={512} mode="odometer" durationFrames={30} />
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(reducedOdometer).toContain('512');
    expect(reducedOdometer).not.toContain('aria-hidden="true"');
  });

  it('interpolates MorphContainer geometry & RGB colors deterministically and syncs MotionChoreography with 0 frame drift across Remotion & Static React', () => {
    const morphMidHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={30}>
          <MorphContainer
            states={[
              {
                atFrame: 0,
                x: 0,
                y: 0,
                width: 100,
                height: 100,
                borderRadius: 10,
                backgroundColor: '#000000',
                borderColor: '#ffffff',
              },
              {
                atFrame: 40,
                x: 200,
                y: 100,
                width: 300,
                height: 200,
                borderRadius: 30,
                backgroundColor: '#ffffff',
                borderColor: '#38bdf8',
              },
            ]}
          >
            {(curr) => <span>{`state:${curr.stateIndex}:${Math.round(curr.width)}`}</span>}
          </MorphContainer>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(morphMidHtml).toContain('state:0:');
    expect(morphMidHtml).toContain('rgb(');
    expect(morphMidHtml).toContain('translate3d(');

    // Compare MotionChoreography beat local frames between Remotion <Thumbnail> (isStatic:false) and <StaticFrameProvider frame={...}> (isStatic:true)
    const staticBeats: Record<string, {frame: number; isStatic: boolean}> = {};
    const remotionBeats: Record<string, {frame: number; isStatic: boolean}> = {};

    const BeatProbe: React.FC<{
      bucket: Record<string, {frame: number; isStatic: boolean}>;
      id: string;
    }> = ({bucket, id}) => {
      const f = useSafeFrame();
      const {isStatic} = useSafeVideoConfig();
      bucket[id] = {frame: f, isStatic};
      return <span>{`${id}:${f}`}</span>;
    };

    const makeChoreography = (
      bucket: Record<string, {frame: number; isStatic: boolean}>
    ) => (
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <VideoStageLayout>
          <MotionChoreography defaultOverlapRatio={0.25}>
            <MotionBeat durationFrames={40}>
              <BeatProbe bucket={bucket} id="beat1" />
            </MotionBeat>
            <MotionBeat durationFrames={30}>
              <BeatProbe bucket={bucket} id="beat2" />
            </MotionBeat>
            <MotionBeat durationFrames={20} gapFrames={5}>
              <BeatProbe bucket={bucket} id="beat3" />
            </MotionBeat>
          </MotionChoreography>
        </VideoStageLayout>
      </VideoThemeProvider>
    );

    const evalFrame = 45;
    renderToStaticMarkup(
      <StaticFrameProvider frame={evalFrame} fps={30} width={1080} height={1920}>
        {makeChoreography(staticBeats)}
      </StaticFrameProvider>
    );

    const RemotionChoreographyScene: React.FC = () => makeChoreography(remotionBeats);
    renderToStaticMarkup(
      <Thumbnail
        component={RemotionChoreographyScene}
        compositionWidth={1080}
        compositionHeight={1920}
        durationInFrames={120}
        fps={30}
        frameToDisplay={evalFrame}
      />
    );

    // Beat 1 starts at 0 (local=45); Beat 2 starts at 40*(1-0.25)=30 (local=15); Beat 3 starts at 30+round(30*0.75)=53 (before start -> local clamped 0)
    expect(staticBeats['beat1']).toEqual({frame: 45, isStatic: true});
    expect(remotionBeats['beat1']).toEqual({frame: 45, isStatic: false});
    expect(staticBeats['beat2']).toEqual({frame: 15, isStatic: true});
    expect(remotionBeats['beat2']).toEqual({frame: 15, isStatic: false});
    expect(Math.abs(staticBeats['beat1'].frame - remotionBeats['beat1'].frame)).toBe(0);
    expect(Math.abs(staticBeats['beat2'].frame - remotionBeats['beat2'].frame)).toBe(0);
  });
});

describe('Phase E1: Optical Tokens, OpticsMath, Upgraded Attention & VideoLeaderCallout / VideoEquationSweep', () => {
  it('defines WCAG-compliant glass surface and elevationShadows across all 4 themes', () => {
    for (const theme of Object.values(VIDEO_THEMES)) {
      expect(theme.effects.elevationShadows.sm).toBeTruthy();
      expect(theme.effects.elevationShadows.md).toBeTruthy();
      expect(theme.effects.elevationShadows.lg).toBeTruthy();
      expect(theme.effects.elevationShadows.floating).toBeTruthy();
      expect(theme.colors.axis).toBeTruthy();
      expect(
        getContrastRatio(theme.colors.textPrimary, theme.colors.surface)
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('computes callout elbow routing, 1D vertical label relaxation, parallax, Fresnel sheen, and damped camera shake deterministically', () => {
    const elbow = computeElbowCalloutPath({
      anchorX: 100,
      anchorY: 300,
      labelX: 320,
      labelY: 180,
      routing: 'elbow-45',
    });
    expect(elbow.isRightward).toBe(true);
    expect(elbow.elbowPoints.length).toBe(3);
    expect(elbow.pathD).toContain('M 100.00 300.00');

    const relaxed = relaxVerticalCalloutPositions(
      [
        {id: 'a', y: 200, side: 'right'},
        {id: 'b', y: 210, side: 'right'},
        {id: 'c', y: 215, side: 'right'},
      ],
      {minGapPx: 60, minY: 50, maxY: 600}
    );
    expect(relaxed[1].relaxedY - relaxed[0].relaxedY).toBeGreaterThanOrEqual(60);
    expect(relaxed[2].relaxedY - relaxed[1].relaxedY).toBeGreaterThanOrEqual(60);

    const fg = computeParallaxLayerTransform({z: 240, perspectivePx: 1200, cameraOffsetX: 100, cameraOffsetY: 0});
    const bg = computeParallaxLayerTransform({z: -600, perspectivePx: 1200, cameraOffsetX: 100, cameraOffsetY: 0});
    expect(fg.parallaxGain).toBeCloseTo(1.25, 4);
    expect(bg.parallaxGain).toBeCloseTo(1200 / 1800, 4);
    expect(fg.translateX).toBeGreaterThan(bg.translateX);

    expect(computeDofBlurPx(0, 0)).toBe(0);
    expect(computeDofBlurPx(600, 0)).toBeGreaterThan(0);

    const fresnel = computeFresnelSheenParams(8, -10);
    expect(fresnel.fresnelRim).toBeGreaterThan(0);
    expect(fresnel.specularIntensity).toBeGreaterThanOrEqual(0);

    const camTf = computeCameraViewportTransform({
      canvasWidth: 1920,
      canvasHeight: 1080,
      focusX: 960,
      focusY: 540,
      zoom: 2,
    });
    expect(camTf).toContain('scale(2.0000)');

    const s0 = evaluateCameraShake({elapsedSec: 0.02, durationSec: 0.4, amplitudePx: 12});
    const sLate = evaluateCameraShake({elapsedSec: 0.35, durationSec: 0.4, amplitudePx: 12});
    expect(Math.hypot(s0.x, s0.y)).toBeGreaterThan(0);
    expect(Math.hypot(sLate.x, sLate.y)).toBeLessThan(Math.hypot(s0.x, s0.y));
    expect(evaluateCameraShake({elapsedSec: 0.5, durationSec: 0.4, amplitudePx: 12})).toEqual({x: 0, y: 0});
  });

  it('supports simultaneous multi-target groups, zero-blur radialGradient circles, and badges in VideoSpotlightMask v2', () => {
    const html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={30}>
          <VideoSpotlightMask
            blurMode="gradient"
            featherPx={16}
            targets={[
              {atSec: 0, group: 'pair', shape: 'circle', x: 400, y: 500, width: 200, height: 200, label: {text: 'Target A'}},
              {atSec: 0, group: 'pair', shape: 'circle', x: 1400, y: 500, width: 200, height: 200, label: {latex: 'B_1'}},
            ]}
          />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(html).toContain('<radialGradient');
    expect(html).not.toContain('feGaussianBlur');
    expect(html).toContain('Target A');
    expect(html).toContain('katex');
    const circleMatches = html.match(/<circle /g) ?? [];
    // 2 cutouts inside <mask> + 2 visible spotlight rings = 4 <circle> elements
    expect(circleMatches.length).toBe(4);
  });

  it('renders VideoHighlighterSweep v2 cross/strikethrough/box/wave with dual-phase exit and VideoPulseWave v2 rect & crosshair shapes', () => {
    const frame0Html = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={0} fps={30}>
          <VideoHighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>
            <span>2x</span>
          </VideoHighlighterSweep>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(frame0Html).toContain('stroke-opacity="0"');

    const activeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={25} fps={30}>
          <VideoHighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>
            <span>2x</span>
          </VideoHighlighterSweep>
          <VideoHighlighterSweep variant="strikethrough" durationFrames={20}>
            <span>old</span>
          </VideoHighlighterSweep>
          <VideoHighlighterSweep variant="box" durationFrames={20}>
            <span>key</span>
          </VideoHighlighterSweep>
          <VideoHighlighterSweep variant="underline-wave" durationFrames={20}>
            <span>warn</span>
          </VideoHighlighterSweep>
          <VideoPulseWave shape="rect" boxWidth={200} boxHeight={80} maxRadius={48}>
            <span>RectCard</span>
          </VideoPulseWave>
          <svg viewBox="0 0 200 200">
            <VideoSvgPulseWave cx={100} cy={100} shape="crosshair" minRadius={8} maxRadius={48} />
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(activeHtml).toContain('stroke-opacity="1"');
    expect(activeHtml).toContain('<rect');
    expect(activeHtml).toContain('<line');

    const exitedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={65} fps={30}>
          <VideoHighlighterSweep variant="cross" durationFrames={20} exit="auto" totalFrames={60}>
            <span>2x</span>
          </VideoHighlighterSweep>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(exitedHtml).not.toContain('stroke-opacity="1"');
  });

  it('renders pure-SVG VideoSvgLeaderCallout without <div> wrapper, de-overlaps VideoLeaderCalloutGroup, and renders VideoEquationSweep safely', () => {
    const svgFrame0 = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={0} fps={30}>
          <svg viewBox="0 0 800 400">
            <VideoSvgLeaderCallout
              anchorX={300}
              anchorY={200}
              placement="top-right"
              title="Đỉnh parabol"
              durationFrames={24}
            />
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(svgFrame0).not.toContain('<div');

    const settledSvg = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={30} fps={30}>
          <svg viewBox="0 0 800 400">
            <VideoSvgLeaderCallout
              anchorX={300}
              anchorY={200}
              placement="top-right"
              routing="elbow-45"
              marker="arrow"
              halo
              title="Cực đại"
              subtitle="f'(x)=0"
              durationFrames={24}
            />
          </svg>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(settledSvg).not.toContain('<div');
    expect(settledSvg).toContain('Cực đại');
    expect(settledSvg).toContain('stroke-dashoffset="0"');

    const groupHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={36} fps={30}>
          <VideoLeaderCalloutGroup
            width={1920}
            height={1080}
            minGapPx={80}
            items={[
              {id: 'l1', anchorX: 500, anchorY: 400, labelX: 700, labelY: 400, title: 'Nhãn 1'},
              {id: 'l2', anchorX: 520, anchorY: 405, labelX: 700, labelY: 405, latex: 'y = x^2'},
            ]}
          />
          <VideoLeaderCallout anchorX={200} anchorY={200} title="Đơn lẻ" routing="straight" />
          <VideoEquationSweep latex="\\int_0^1 x\\,dx = \\frac{1}{2}" displayMode mode="reveal" durationFrames={30} />
          <VideoEquationSweep latex="E = mc^2" mode="sweep-highlight" durationFrames={30} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(groupHtml).toContain('Nhãn 1');
    expect(groupHtml).toContain('Đơn lẻ');
    expect(groupHtml).toContain('katex');
    expect(groupHtml).toContain('clip-path:inset(');
  });
});

describe('Phase E2: Liquid Glass, VideoShimmerSheen, VideoTiltCard3D v2, VideoDepthParallaxStack & VideoAtmosphericVignette', () => {
  it('implements E2 VideoSurfaceCard contrast-safe fast fallback across all 4 themes and quality-gates frostNoiseOpacity', () => {
    const themes = Object.values(VIDEO_THEMES);
    for (const t of themes) {
      expect(getContrastRatio(t.colors.textPrimary, t.colors.surface)).toBeGreaterThanOrEqual(4.5);
    }

    const balancedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={20} fps={30}>
          <VideoSurfaceCard elevation="lg" rimLight frostNoiseOpacity={0.08} quality="balanced">
            <span>Balanced Glass</span>
          </VideoSurfaceCard>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(balancedHtml).toContain('backdrop-filter:blur(14px)');
    expect(balancedHtml).toContain('inset 1px 1px 0');
    expect(balancedHtml).not.toContain('feTurbulence');

    const fastHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={30}>
          <VideoSurfaceCard elevation="md" rimLight frostNoiseOpacity={0.08} quality="fast">
            <span>Fast Glass</span>
          </VideoSurfaceCard>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(fastHtml).not.toContain('backdrop-filter');
    expect(fastHtml).not.toContain('feTurbulence');
    expect(fastHtml).toContain(`background-color:${VIDEO_THEMES.modern.colors.surface}`);

    const highHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={30}>
          <VideoSurfaceCard elevation="floating" frostNoiseOpacity={0.06} quality="high">
            <span>High Frost Glass</span>
          </VideoSurfaceCard>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(highHtml).toContain('feTurbulence');
  });

  it('renders E2 VideoShimmerSheen (loop & impulse) and VideoTiltCard3D v2 with theme elevationShadows and reducedMotion guard', () => {
    const activeShimmer = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={24} fps={30}>
          <VideoShimmerSheen mode="loop" periodFrames={90} pauseRatio={0.4}>
            <span>Sheen Active</span>
          </VideoShimmerSheen>
          <VideoShimmerSheen mode="impulse" delayFrames={10} durationFrames={30}>
            <span>Impulse Active</span>
          </VideoShimmerSheen>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(activeShimmer).toContain('data-shimmer-sheen-active="true"');
    expect(activeShimmer).toContain('translate3d(');

    const pausedOrReduced = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={24} fps={30}>
            <VideoShimmerSheen mode="loop" periodFrames={90} pauseRatio={0.4}>
              <span>Sheen Suppressed</span>
            </VideoShimmerSheen>
            <VideoTiltCard3D mode="float" elevation="floating" shimmer>
              <span>Tilt v2 Reduced</span>
            </VideoTiltCard3D>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(pausedOrReduced).not.toContain('data-shimmer-sheen-active');
    expect(pausedOrReduced).toContain('rotateX(0.00deg) rotateY(0.00deg)');
    expect(pausedOrReduced).toContain(VIDEO_THEMES.modern.effects.elevationShadows.floating.replace(/,\s+/g, ', '));
  });

  it('implements E2 VideoDepthParallaxStack with proportional f/(f-z) offsets, preserveSize, quality-gated DoF, CameraContext link, and VideoAtmosphericVignette', () => {
    const parallaxHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={30} fps={30}>
          <CameraContextProvider
            value={{
              isActive: true,
              panOffsetX: -120,
              panOffsetY: 0,
              zoom: 1,
              rotationDeg: 0,
              shakeX: 0,
              shakeY: 0,
            }}
          >
            <VideoDepthParallaxStack
              perspectivePx={1200}
              focusZ={0}
              dofBlurMaxPx={6}
              quality="balanced"
              linkCamera
            >
              <ParallaxLayer z={-600} atmosphericFade={0.3}>
                <span>Far Layer</span>
              </ParallaxLayer>
              <ParallaxLayer z={0}>
                <span>Focal Layer</span>
              </ParallaxLayer>
              <ParallaxLayer z={300}>
                <span>Near Layer</span>
              </ParallaxLayer>
            </VideoDepthParallaxStack>
          </CameraContextProvider>
          <VideoAtmosphericVignette focusCenter={[35, 50]} cornerGlowColor={VIDEO_THEMES.editorial.colors.accent} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    // At z=-600, f=1200 => gain = 1200/1800 = 0.6667 => tx = +120 * 0.6667 = +80px
    expect(parallaxHtml).toContain('translate3d(80.00px, 0.00px, 0) scale(1.0000)');
    // At z=+300, f=1200 => gain = 1200/900 = 1.3333 => tx = +120 * 1.3333 = +160px
    expect(parallaxHtml).toContain('translate3d(160.00px, 0.00px, 0) scale(1.0000)');
    // Balanced quality caps DoF blur to <= 3px
    expect(parallaxHtml).toContain('filter:blur(3.00px)');
    // VideoAtmosphericVignette renders Tier-1 radial-gradient with zero SVG filters
    expect(parallaxHtml).toContain('data-atmospheric-vignette="true"');
    expect(parallaxHtml).toContain('radial-gradient(ellipse at 35% 50%');
    expect(parallaxHtml).not.toContain('<feGaussianBlur');

    const fastAndReducedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <RenderCapabilitiesProvider quality="fast" reducedMotion>
          <StaticFrameProvider frame={30} fps={30}>
            <VideoDepthParallaxStack cameraOffsetX={200} dofBlurMaxPx={8}>
              <ParallaxLayer z={-600} preserveSize={false}>
                <span>Safe Layer</span>
              </ParallaxLayer>
            </VideoDepthParallaxStack>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(fastAndReducedHtml).toContain('translate3d(0.00px, 0.00px, 0) scale(1.0000)');
    expect(fastAndReducedHtml).not.toContain('filter:blur');
  });
});

describe('Phase E3: Virtual VideoCameraRig, PrismSplitReveal & VideoMotionBlurTrail v2', () => {
  it('centers VideoCameraRig target (75%, 30%) at zoom=2 within <0.5px error across 16:9, 9:16, and 1:1 canvases and couples to VideoDepthParallaxStack', () => {
    const dimensions: Array<[number, number]> = [
      [1920, 1080],
      [1080, 1920],
      [1080, 1080],
    ];

    for (const [w, h] of dimensions) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={45} fps={30} width={w} height={h}>
            <VideoCameraRig
              unit="percent"
              keyframes={[
                {atSec: 0, x: 50, y: 50, zoom: 1},
                {atSec: 1.5, x: 75, y: 30, zoom: 2},
              ]}
            >
              <VideoDepthParallaxStack linkCamera perspectivePx={1200}>
                <ParallaxLayer z={-400}>
                  <span>Coupled Background</span>
                </ParallaxLayer>
              </VideoDepthParallaxStack>
            </VideoCameraRig>
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

      const expectedPreX = (-0.75 * w).toFixed(2);
      const expectedPreY = (-0.3 * h).toFixed(2);
      const expectedPostX = (w * 0.5).toFixed(2);
      const expectedPostY = (h * 0.5).toFixed(2);
      expect(html).toContain(
        `translate3d(${expectedPostX}px, ${expectedPostY}px, 0) scale(2.0000) rotate(0.000deg) translate3d(${expectedPreX}px, ${expectedPreY}px, 0)`
      );
      // Verify coupled background shifted in opposite direction of pan (+0.25W, -0.20H) scaled by 1200/(1200+400)=0.75
      const expectedParallaxX = (-0.25 * w * 0.75).toFixed(2);
      const expectedParallaxY = (0.2 * h * 0.75).toFixed(2);
      expect(html).toContain(`translate3d(${expectedParallaxX}px, ${expectedParallaxY}px, 0)`);
    }
  });

  it('applies damped VideoCameraRig shakes normally and disables 100% of shakes, rotation, and tilt under reducedMotion', () => {
    const activeShakeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={32} fps={30} width={1920} height={1080}>
          <VideoCameraRig
            unit="percent"
            perspectivePx={1000}
            keyframes={[
              {atFrame: 0, x: 50, y: 50, zoom: 1, rotationDeg: 0, tiltXDeg: 0},
              {atFrame: 30, x: 50, y: 50, zoom: 1.2, rotationDeg: 6, tiltXDeg: 4},
            ]}
            shakes={[
              {atFrame: 30, durationFrames: 12, amplitudePx: 14, direction: [1, 0], seed: 'impact'},
            ]}
          >
            <div>Impact Scene</div>
          </VideoCameraRig>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(activeShakeHtml).toContain('rotate(6.000deg)');
    expect(activeShakeHtml).toContain('rotateX(4.00deg)');

    const reducedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={32} fps={30} width={1920} height={1080}>
            <VideoCameraRig
              unit="percent"
              perspectivePx={1000}
              keyframes={[
                {atFrame: 0, x: 50, y: 50, zoom: 1, rotationDeg: 0, tiltXDeg: 0},
                {atFrame: 30, x: 50, y: 50, zoom: 1.2, rotationDeg: 6, tiltXDeg: 4},
              ]}
              shakes={[
                {atFrame: 30, durationFrames: 12, amplitudePx: 14, direction: [1, 0], seed: 'impact'},
              ]}
            >
              <div>Impact Scene</div>
            </VideoCameraRig>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(reducedHtml).toContain('translate3d(960.00px, 540.00px, 0) scale(1.2000) rotate(0.000deg)');
    expect(reducedHtml).not.toContain('rotateX(');
  });

  it('renders PrismSplitReveal chromatic convergence at mid-flight, settles with 0 ghosts, and falls back under reducedMotion', () => {
    const midFlight = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={6} fps={30}>
          <PrismSplitReveal spreadPx={24} durationFrames={24}>
            <span>Spectral Line</span>
          </PrismSplitReveal>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(midFlight).toContain('data-prism-split="active"');
    expect(midFlight).toContain('data-prism-channel="0"');
    expect(midFlight).toContain('data-prism-channel="1"');
    expect(midFlight).toContain('mix-blend-mode:screen');

    const settled = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={40} fps={30}>
          <PrismSplitReveal spreadPx={24} durationFrames={24}>
            <span>Spectral Line</span>
          </PrismSplitReveal>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(settled).toContain('data-prism-split="settled"');
    expect(settled).not.toContain('data-prism-channel');

    const reduced = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={6} fps={30}>
            <PrismSplitReveal spreadPx={24} durationFrames={24}>
              <span>Spectral Line</span>
            </PrismSplitReveal>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(reduced).toContain('data-prism-split="reduced"');
    expect(reduced).not.toContain('data-prism-channel');
  });

  it('gates VideoMotionBlurTrail v2 ghosts cleanly via activeEndFrame and applies chromatic tintMode & stepSec', () => {
    const FrameProbe: React.FC = () => {
      const f = useSafeFrame();
      return <span data-trail-probe={f}>{f}</span>;
    };

    const activeChromaticHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={60}>
          <VideoMotionBlurTrail
            ghostCount={3}
            stepSec={0.05}
            activeStartFrame={0}
            activeEndFrame={40}
            tintMode="chromatic"
          >
            <FrameProbe />
          </VideoMotionBlurTrail>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    // stepSec=0.05 at 60fps => stepFrames=3 => ghosts at 11, 14, 17, plus live frame 20
    const activeFrames = [...activeChromaticHtml.matchAll(/data-trail-probe="(\d+)"/g)].map((m) =>
      Number(m[1])
    );
    expect(activeFrames).toEqual([11, 14, 17, 20]);
    expect(activeChromaticHtml).toContain('data-trail-tint="chromatic"');
    expect(activeChromaticHtml).toContain('mix-blend-mode:screen');

    // Beyond activeEndFrame={40}, at frame={60} there must be ZERO trailing ghost duplicates in DOM
    const gatedOutHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={60} fps={30}>
          <VideoMotionBlurTrail ghostCount={4} stepFrames={2} activeEndFrame={40}>
            <FrameProbe />
          </VideoMotionBlurTrail>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    const settledFrames = [...gatedOutHtml.matchAll(/data-trail-probe="(\d+)"/g)].map((m) =>
      Number(m[1])
    );
    expect(settledFrames).toEqual([60]);
    expect(gatedOutHtml).toContain('data-trail-ghosts="0"');
    expect(gatedOutHtml).not.toContain('data-trail-ghost=');
  });
});

describe('Phase B1: Pure BackdropMath Kernel & Upgraded Generative Backdrops v2', () => {
  it('provides exact 2*pi periodicity, NaN-free contour/ribbon/flow/horizon geometry, and quiet-zone edge fades in backdropMath.ts', () => {
    const f0 = evaluateToroidalHarmonicField(0.37, 0.62, 0, 1.5, 1.2);
    const f2Pi = evaluateToroidalHarmonicField(0.37, 0.62, Math.PI * 2, 1.5, 1.2);
    expect(Math.abs(f0 - f2Pi)).toBeLessThan(1e-12);

    const bands = sampleContourIsolines({
      width: 1920,
      height: 1080,
      cols: 20,
      rows: 12,
      levels: 5,
      theta: 0.9,
    });
    expect(bands.length).toBeGreaterThanOrEqual(2);
    for (const band of bands) {
      expect(band.pathD).toMatch(/^M\s/);
      expect(band.pathD).not.toContain('NaN');
    }

    const ribbon = sampleHarmonicRibbonPath({
      width: 1920,
      height: 1080,
      levelIndex: 1,
      totalLevels: 4,
      theta: 1.2,
    });
    expect(ribbon.pathD).toMatch(/^M\s/);
    expect(ribbon.skirtPathD).toContain('Z');
    expect(ribbon.pathD).not.toContain('NaN');

    const streams = traceAmbientFlowStreams({
      width: 1920,
      height: 1080,
      count: 10,
      theta: 0.7,
    });
    expect(streams.length).toBeGreaterThanOrEqual(5);
    expect(streams[0].pathD).not.toContain('NaN');

    const net = buildConstellationNetwork({
      width: 1920,
      height: 1080,
      count: 18,
      theta: 0.4,
    });
    expect(net.nodes).toHaveLength(18);
    expect(Array.isArray(net.edges)).toBe(true);

    const grid = projectHorizonFloorGrid({
      width: 1920,
      height: 1080,
      travelPhase: 0.35,
    });
    expect(grid.radialLines.length).toBeGreaterThanOrEqual(5);
    expect(grid.horizontalLines.length).toBeGreaterThanOrEqual(3);

    expect(computeEdgeFadeOpacity(0, 540, 1920, 1080, 64)).toBe(0);
    expect(computeEdgeFadeOpacity(960, 540, 1920, 1080, 64)).toBe(1);
    const centerAtten = computeQuietZoneAttenuation(960, 540, 1920, 1080, 0.7, 0.42);
    const edgeAtten = computeQuietZoneAttenuation(40, 40, 1920, 1080, 0.7, 0.42);
    expect(centerAtten).toBeCloseTo(0.3, 4);
    expect(edgeAtten).toBe(1);
  });

  it('upgrades VideoAuroraMeshBackdrop v2 to GPU-only translate3d coordinates and supports ribbons, spotlight-wash & quietCenter', () => {
    const renderRibbonAt = (frame: number) =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={frame} fps={30}>
            <VideoAuroraMeshBackdrop
              variant="ribbons"
              angleDeg={-20}
              quietCenter={0.65}
              periodFrames={180}
              quality="high"
            />
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

    const ribbon0 = renderRibbonAt(0);
    const ribbon45 = renderRibbonAt(45);
    expect(ribbon0).toContain('data-aurora-variant="ribbons"');
    expect(ribbon0).toContain('left:0;top:0');
    expect(ribbon0).toContain('translate3d(');
    expect(ribbon0).toContain('rotate(');
    expect(ribbon0).not.toBe(ribbon45);
    // Zero animated layout top/left percentages
    expect(ribbon0).not.toMatch(/left:[1-9][0-9.]*%/);

    const washHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={20} fps={30}>
          <VideoAuroraMeshBackdrop variant="spotlight-wash" />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(washHtml).toContain('data-aurora-variant="spotlight-wash"');
  });

  it('uses GPU <mask> mode in VideoDotGridBackdrop v2 to keep DOM nodes <= 16 on dense grids and supports new shapes & fades', () => {
    const denseRippleHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={30} fps={30}>
          <VideoDotGridBackdrop
            variant="ripple"
            shape="hex"
            spacing={32}
            edgeFadePct={15}
            quietCenter={0.5}
            quality="balanced"
          />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    const markerCount = (denseRippleHtml.match(/<(circle|path|polygon|rect)\b/g) ?? []).length;
    expect(markerCount).toBeLessThanOrEqual(16);
    expect(denseRippleHtml).toContain('dot-grid-wavemask-');
    expect(denseRippleHtml).toContain('dot-grid-hipat-');
    expect(denseRippleHtml).toContain('<path');

    const plusMaskHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={24} fps={30}>
          <VideoDotGridBackdrop variant="wave-mask" shape="plus" spacing={40} quality="balanced" />
          <VideoDotGridBackdrop variant="pattern" shape="diamond" spacing={40} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(plusMaskHtml).toContain('dot-grid-wavemask-');
    expect(plusMaskHtml).toContain('<path');
  });

  it('supports VideoParticleField v2 seamlessLoop across durationInFrames, flow preset, streak shapes & strata', () => {
    const renderLoopFrame = (frame: number) =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={frame} durationInFrames={120} fps={30}>
            <VideoParticleField
              preset="flow"
              shape="streak"
              count={24}
              depthStrata={3}
              edgeFadePx={64}
              avoidCenterPct={0.65}
              seamlessLoop
              quality="high"
            />
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

    const f0 = renderLoopFrame(0);
    const f120 = renderLoopFrame(120);
    const coords0 = [...f0.matchAll(/<rect[^>]*transform="([^"]+)"/g)].map((m) => m[1]);
    const coords120 = [...f120.matchAll(/<rect[^>]*transform="([^"]+)"/g)].map((m) => m[1]);
    expect(coords0.length).toBeGreaterThanOrEqual(10);
    expect(coords0).toEqual(coords120);
    expect(f0).not.toContain('NaN');

    const starHexHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={25} durationInFrames={120} fps={30}>
          <VideoParticleField preset="dust" shape="star" count={8} />
          <VideoParticleField preset="electrons" shape="hexagon" count={8} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(starHexHtml).toContain('<path');
    expect(starHexHtml).toContain('<polygon');
  });

  it('caches VideoFilmGrainOverlay v2 in a 256x256 tiled <pattern> in balanced quality and applies multiply blend for paper-fibers', () => {
    const paperHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={10} fps={30}>
          <VideoFilmGrainOverlay variant="paper-fibers" quality="balanced" tiled tileSizePx={256} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(paperHtml).toContain('film-tile-');
    expect(paperHtml).toContain('width="256" height="256"');
    expect(paperHtml).toContain('mix-blend-mode:multiply');
    expect(paperHtml).toContain('data-film-grain-variant="paper-fibers"');
  });
});

describe('Phase B2: VideoBlueprintGridBackdrop & VideoContourWaveBackdrop', () => {
  it('renders VideoBlueprintGridBackdrop graph-paper via nested patterns (< 15 SVG nodes) and adapts across StageContext 16:9 / 9:16 & themes', () => {
    const landscapeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={20} fps={30} width={1920} height={1080}>
          <VideoStageLayout>
            <VideoBlueprintGridBackdrop variant="graph-paper" majorStepPx={120} subdivisions={5} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    const portraitHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={20} fps={30} width={1080} height={1920}>
          <VideoStageLayout>
            <VideoBlueprintGridBackdrop variant="graph-paper" majorStepPx={120} subdivisions={5} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(landscapeHtml).toContain('data-blueprint-variant="graph-paper"');
    expect(landscapeHtml).toContain('bp-minor-');
    expect(landscapeHtml).toContain('bp-major-');
    const svgNodes = (landscapeHtml.match(/<(pattern|rect|path|circle|line)\b/g) ?? []).length;
    expect(svgNodes).toBeLessThan(15);

    expect(portraitHtml).toContain('viewBox="0 0 1080 1920"');
    expect(portraitHtml).toContain('data-blueprint-variant="graph-paper"');
  });

  it('renders VideoBlueprintGridBackdrop polar radar sweep and horizon-3d perspective grid cleanly across aspect ratios', () => {
    const polarHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={36} fps={30}>
          <VideoBlueprintGridBackdrop variant="polar" radialDivisions={12} periodFrames={120} />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(polarHtml).toContain('data-blueprint-variant="polar"');
    expect(polarHtml).toContain('bp-radar-grad-');
    expect(polarHtml).toContain('<circle');
    expect(polarHtml).toContain('<line');

    const horizonLandscape = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.blueprint}>
        <StaticFrameProvider frame={15} fps={30} width={1920} height={1080}>
          <VideoStageLayout>
            <VideoBlueprintGridBackdrop variant="horizon-3d" radialDivisions={14} periodFrames={120} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    const horizonPortrait = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={15} fps={30} width={1080} height={1920}>
          <VideoStageLayout>
            <VideoBlueprintGridBackdrop variant="horizon-3d" radialDivisions={14} periodFrames={120} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(horizonLandscape).toContain('data-blueprint-variant="horizon-3d"');
    expect(horizonLandscape).toContain('bp-horizon-grad-');
    expect(horizonPortrait).toContain('viewBox="0 0 1080 1920"');
  });

  it('renders VideoContourWaveBackdrop topographic isolines & silks with zero-NaN paths and exact periodFrames closure', () => {
    const renderTopo = (frame: number) =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={frame} fps={30}>
            <VideoContourWaveBackdrop
              variant="topographic"
              levels={6}
              quietCenter={0.5}
              periodFrames={180}
              quality="balanced"
            />
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

    const topo0 = renderTopo(0);
    const topo45 = renderTopo(45);
    const topo180 = renderTopo(180);

    expect(topo0).toContain('data-contour-variant="topographic"');
    expect(topo0).toContain('<path');
    expect(topo0).not.toContain('NaN');
    expect(topo0).toContain('cw-quiet-mask-');
    expect(topo0).not.toBe(topo45);

    const extractPaths = (html: string) =>
      [...html.matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);
    expect(extractPaths(topo0)).toEqual(extractPaths(topo180));

    const silksHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={30} fps={30}>
          <VideoContourWaveBackdrop
            variant="silks"
            levels={5}
            filledBands
            quietCenter={0.45}
            periodFrames={180}
            quality="high"
          />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(silksHtml).toContain('data-contour-variant="silks"');
    expect(silksHtml).toContain('cw-silk-grad-');
    expect(silksHtml).not.toContain('NaN');
  });

  it('freezes VideoBlueprintGridBackdrop and VideoContourWaveBackdrop at a clean static phase when reducedMotion is enabled', () => {
    const renderReduced = (frame: number) =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <RenderCapabilitiesProvider reducedMotion>
            <StaticFrameProvider frame={frame} fps={30}>
              <VideoBlueprintGridBackdrop variant="polar" periodFrames={120} />
              <VideoBlueprintGridBackdrop variant="horizon-3d" periodFrames={120} />
              <VideoContourWaveBackdrop variant="topographic" periodFrames={120} />
            </StaticFrameProvider>
          </RenderCapabilitiesProvider>
        </VideoThemeProvider>
      );

    const r0 = renderReduced(0);
    const r60 = renderReduced(60);
    expect(r0).toContain('data-blueprint-frozen="true"');
    expect(r0).toContain('data-contour-frozen="true"');
    expect(r0).toBe(r60);
  });
});

describe('Phase B3: VideoConstellationBackdrop & VideoCompositeBackdrop Orchestrator', () => {
  it('enforces VideoConstellationBackdrop quality node caps (fast <= 14, balanced <= 26, high <= 42) and distance threshold', () => {
    const caps = [
      ['fast', 14],
      ['balanced', 26],
      ['high', 42],
    ] as const;

    for (const [tier, maxAllowed] of caps) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={25} fps={30}>
            <VideoConstellationBackdrop
              variant="network"
              count={80}
              connectRadiusPx={180}
              quality={tier}
              showPulse={false}
            />
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

      const nodeAttr = html.match(/data-constellation-nodes="(\d+)"/);
      expect(Number(nodeAttr?.[1])).toBeLessThanOrEqual(maxAllowed);
      const circleCount = (html.match(/<circle\b/g) ?? []).length;
      expect(circleCount).toBeLessThanOrEqual(maxAllowed);
      expect(html).not.toContain('NaN');
    }

    const net = buildConstellationNetwork({
      width: 1920,
      height: 1080,
      count: 24,
      theta: 0.5,
      connectRadiusPx: 200,
    });
    for (const edge of net.edges) {
      expect(Math.hypot(edge.x2 - edge.x1, edge.y2 - edge.y1)).toBeLessThan(200);
    }

    const flowHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={40} fps={30}>
          <VideoConstellationBackdrop variant="flow-streams" count={18} showPulse quality="balanced" />
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(flowHtml).toContain('data-constellation-variant="flow-streams"');
    expect(flowHtml).toContain('stroke-dasharray="24 140"');
    expect(flowHtml).not.toContain('NaN');
  });

  it('freezes VideoConstellationBackdrop coordinates identically across frames under reducedMotion', () => {
    const renderAt = (frame: number) =>
      renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <RenderCapabilitiesProvider reducedMotion>
            <StaticFrameProvider frame={frame} fps={30}>
              <VideoConstellationBackdrop variant="network" count={24} periodFrames={180} />
              <VideoConstellationBackdrop variant="flow-streams" count={16} periodFrames={180} />
            </StaticFrameProvider>
          </RenderCapabilitiesProvider>
        </VideoThemeProvider>
      );

    const f0 = renderAt(0);
    const f60 = renderAt(60);
    expect(f0).toContain('data-constellation-frozen="true"');
    expect(f0).toBe(f60);
  });

  it('renders VideoCompositeBackdrop synchronously across all 7 presets and all 4 themes with quietCenter protection', () => {
    const presets: BackdropStagePreset[] = [
      'studio-aurora',
      'engineering-blueprint',
      'academic-notebook',
      'quantum-mesh',
      'topographic-zen',
      'cyber-constellation',
      'horizon-stage',
    ];
    const themes = Object.values(VIDEO_THEMES);

    for (const theme of themes) {
      for (const preset of presets) {
        const html = renderToStaticMarkup(
          <VideoThemeProvider theme={theme}>
            <StaticFrameProvider frame={30} fps={30}>
              <VideoCompositeBackdrop preset={preset} quietCenter="strong">
                <span data-stage-child="ok">Foreground Title</span>
              </VideoCompositeBackdrop>
            </StaticFrameProvider>
          </VideoThemeProvider>
        );
        expect(html).toContain(`data-backdrop-stage-preset="${preset}"`);
        expect(html).toContain('data-backdrop-quiet="strong"');
        expect(html).toContain('data-backdrop-quiet-scrim="true"');
        expect(html).toContain('Foreground Title');
        expect(html).not.toContain('NaN');
      }
    }
  });
});

describe('Phase L1: layoutMath, VideoTitleCard v2 & SplitFrame v2', () => {
  it('computes aspect-aware layout scale, title measure, optical center lift, and Bento grid reflow purely', () => {
    const scale1080p = computeLayoutScale({width: 1920, height: 1080});
    expect(scale1080p.orientation).toBe('landscape');
    expect(scale1080p.typeScale).toBeCloseTo(1, 4);

    const scalePortrait = computeLayoutScale({width: 1080, height: 1920});
    expect(scalePortrait.orientation).toBe('portrait');
    expect(scalePortrait.geoScale).toBeCloseTo(0.5625, 4);
    expect(scalePortrait.typeScale).toBeCloseTo(0.78, 4);
    expect(Math.round(96 * scalePortrait.typeScale)).toBeGreaterThanOrEqual(60);

    const scaleSquare = computeLayoutScale({width: 1080, height: 1080});
    expect(scaleSquare.orientation).toBe('square');
    expect(scaleSquare.typeScale).toBeCloseTo(0.75, 4);

    expect(computeTitleMeasurePx(1600, 'landscape')).toBe(1312);
    expect(computeTitleMeasurePx(900, 'portrait')).toBe(828);
    expect(computeOpticalCenterOffsetPx(1000)).toBe(-25);

    const intrinsicPortrait = computeSplitLayoutMetrics({
      width: 1080,
      height: 1920,
      orientation: 'portrait',
      ratio: [1.3, 1],
      swapOnPortrait: true,
    });
    expect(intrinsicPortrait.isHorizontal).toBe(false);
    expect(intrinsicPortrait.verticalSizing).toBe('intrinsic');
    expect(intrinsicPortrait.primaryFlex).toBe('0 0 auto');
    expect(intrinsicPortrait.secondaryFlex).toBe('0 0 auto');
    expect(intrinsicPortrait.paneOrder).toEqual(['secondary', 'primary']);

    const weightedPortrait = computeSplitLayoutMetrics({
      width: 1080,
      height: 1920,
      orientation: 'portrait',
      portraitRatio: [1.5, 1],
    });
    expect(weightedPortrait.verticalSizing).toBe('weighted');
    expect(weightedPortrait.primaryFlex).toBe(1.5);
    expect(weightedPortrait.secondaryFlex).toBe(1);

    const bentoPortrait = resolveBentoGridLayout({
      itemCount: 3,
      columns: 3,
      spans: [{colSpan: 2, rowSpan: 2}, {colSpan: 1}, {colSpan: 3}],
      orientation: 'portrait',
    });
    expect(bentoPortrait.columns).toBe(1);
    expect(bentoPortrait.items.every((item) => item.colSpan === 1 && item.rowSpan === 1)).toBe(
      true
    );
  });

  it('renders VideoTitleCard v2 across all 5 variants, ReactNode/LaTeX, VideoCompositeBackdrop, and keeps portrait font >= 60px', () => {
    const variants: VideoTitleCardVariant[] = [
      'centered',
      'editorial',
      'chapter',
      'split-hero',
      'glass-card',
    ];

    for (const variant of variants) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={VIDEO_THEMES.modern}>
          <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>
            <VideoStageLayout safeArea="broadcast-title">
              <VideoTitleCard
                variant={variant}
                motionPreset={variant === 'editorial' ? 'kinetic' : 'masked-rise'}
                backdropPreset={variant === 'glass-card' ? 'studio-aurora' : undefined}
                eyebrow="CHƯƠNG 02 · GIẢI TÍCH"
                chapterNumber={2}
                title={
                  variant === 'editorial' ? (
                    'Đạo hàm & Cực trị'
                  ) : (
                    <span>
                      Tích phân <Latex latex="\int_0^2 x^2\,dx" fontSize={48} />
                    </span>
                  )
                }
                subtitle="Trực quan hóa theo chuẩn sân khấu 16:9 và 9:16"
                meta="30 fps · Remotion STEM"
                showAccentRule
                fadeInFrames={12}
                totalFrames={120}
              />
            </VideoStageLayout>
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

      expect(html).toContain(`data-title-card-variant="${variant}"`);
      expect(html).toContain('data-title-accent-rule="true"');
      expect(html).toContain('CHƯƠNG 02');
      if (variant === 'chapter') {
        expect(html).toContain('data-title-chapter-number="02"');
      }
      if (variant === 'glass-card') {
        expect(html).toContain('data-glass-surface="lg"');
        expect(html).toContain('data-backdrop-stage-preset="studio-aurora"');
      }
    }

    const portraitHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>
          <VideoStageLayout safeArea="social-vertical">
            <VideoTitleCard title="Portrait Title" subtitle="9:16 Readable Scale" totalFrames={120} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    const titleSizeAttr = portraitHtml.match(/data-title-size="(\d+)"/);
    expect(Number(titleSizeAttr?.[1])).toBeGreaterThanOrEqual(60);
  });

  it('renders SplitFrame v2 with header/footer, gradient divider, glass surfaces, swapOnPortrait, and reducedMotion safety', () => {
    const landscapeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={24} fps={30} width={1920} height={1080}>
          <VideoStageLayout>
            <SplitFrame
              header={<div data-test="hdr">Slide Header</div>}
              footer={<div data-test="ftr">Slide Footer</div>}
              divider="gradient"
              paneSurface="glass"
              animate
              swapOnPortrait
              primary={<div data-test="left-pane">Left Visual</div>}
              secondary={<div data-test="right-pane">Right Text</div>}
            />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(landscapeHtml).toContain('data-split-direction="row"');
    expect(landscapeHtml).toContain('data-split-order="primary,secondary"');
    expect(landscapeHtml).toContain('data-split-divider="gradient"');
    expect(landscapeHtml).toContain('data-glass-surface="md"');
    expect(landscapeHtml).toContain('Slide Header');
    expect(landscapeHtml).toContain('Slide Footer');

    const portraitSwappedHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.blueprint}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>
            <VideoStageLayout safeArea="social-vertical">
              <SplitFrame
                divider="hairline"
                paneSurface="card"
                swapOnPortrait
                animate
                respectSafeArea
                primary={<div data-test="left-pane">Visual</div>}
                secondary={<div data-test="right-pane">Formula</div>}
              />
            </VideoStageLayout>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );

    expect(portraitSwappedHtml).toContain('data-split-direction="column"');
    expect(portraitSwappedHtml).toContain('data-split-vertical-sizing="intrinsic"');
    expect(portraitSwappedHtml).toContain('data-split-order="secondary,primary"');
    expect(portraitSwappedHtml).toContain('data-split-divider="hairline"');
    expect(portraitSwappedHtml.indexOf('data-test="right-pane"')).toBeLessThan(
      portraitSwappedHtml.indexOf('data-test="left-pane"')
    );
  });
});

describe('Phase L2: VideoFrame & BentoGridFrame', () => {
  it('renders VideoFrame with VideoCompositeBackdrop, VideoSafeAreaBox, step counter, and exact slide progress bar ratio across all 4 themes', () => {
    const themes = Object.values(VIDEO_THEMES);

    for (const theme of themes) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={theme}>
          <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>
            <VideoStageLayout safeArea="broadcast-action">
              <VideoFrame
                header="Dao động điều hòa"
                step={3}
                slideNumber={3}
                totalSlides={6}
                showProgressBar
                backdropPreset="topographic-zen"
                footer="Vật lý 11"
              >
                <div data-slide-child="ok">Body Content</div>
              </VideoFrame>
            </VideoStageLayout>
          </StaticFrameProvider>
        </VideoThemeProvider>
      );

      expect(html).toContain('data-backdrop-stage-preset="topographic-zen"');
      expect(html).toContain('data-safe-area-box="broadcast-action"');
      expect(html).toContain('data-slide-step="03"');
      expect(html).toContain('data-slide-counter="03 / 06"');
      expect(html).toContain('data-slide-progress="0.5000"');
      expect(html).toContain('width:50.00%');
      expect(html).toContain('Body Content');
    }
  });

  it('reflows BentoGridFrame cleanly from 3 columns (16:9) -> 2 columns (1:1) -> 1 column (9:16) with glass/card/muted/outline surfaces & reducedMotion', () => {
    const sampleItems = [
      {
        id: 'hero-cell',
        colSpan: 2,
        rowSpan: 2,
        eyebrow: 'CHÍNH',
        title: 'Khối chính',
        content: <span>Main visual</span>,
        footer: 'Footer note',
      },
      {
        id: 'side-1',
        title: 'Thẻ phụ 1',
        content: <span>Card 1</span>,
      },
      {
        id: 'side-2',
        title: 'Thẻ phụ 2',
        content: <span>Card 2</span>,
      },
    ];

    const landscapeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>
          <VideoStageLayout>
            <BentoGridFrame columns={3} items={sampleItems} itemSurface={{'hero-cell': 'glass', 'side-2': 'outline'}} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(landscapeHtml).toContain('data-bento-columns="3"');
    expect(landscapeHtml).toContain('grid-template-columns:repeat(3, minmax(0, 1fr))');
    expect(landscapeHtml).toContain('data-bento-colspan="2"');
    expect(landscapeHtml).toContain('data-glass-surface="md"');

    const squareHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1080}>
          <VideoStageLayout>
            <BentoGridFrame columns={3} items={sampleItems} itemSurface={{'hero-cell': 'glass', 'side-2': 'outline'}} />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(squareHtml).toContain('data-bento-columns="2"');
    expect(squareHtml).toContain('grid-template-columns:repeat(2, minmax(0, 1fr))');

    const portraitHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>
            <VideoStageLayout safeArea="social-vertical">
              <BentoGridFrame columns={3} items={sampleItems} itemSurface={{'hero-cell': 'glass', 'side-2': 'outline'}} respectSafeArea />
            </VideoStageLayout>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );
    expect(portraitHtml).toContain('data-bento-columns="1"');
    expect(portraitHtml).toContain('grid-template-columns:repeat(1, minmax(0, 1fr))');
    expect(portraitHtml).toContain('data-bento-colspan="1"');
    expect(portraitHtml).toContain('data-bento-rowspan="1"');
  });
});

describe('Phase L3: ComparisonFrame, FocusInsetFrame & Full Layout Frames Matrix', () => {
  it('renders ComparisonFrame across 2-3 semantic columns and flips arrow connector from horizontal (→) on 16:9 to vertical (↓) on 9:16', () => {
    const columns = [
      {
        badge: 'CÁCH CŨ',
        title: 'Phương pháp Cổ điển',
        tone: 'danger' as const,
        content: <span>O(n^2)</span>,
        summary: 'Chậm với dữ liệu lớn',
      },
      {
        badge: 'TỐI ƯU',
        title: 'Chia để trị',
        tone: 'success' as const,
        content: <span>O(n log n)</span>,
        summary: 'Nhanh gấp nhiều lần',
      },
      {
        badge: 'ĐẶC BIỆT',
        title: 'Tuyến tính',
        tone: 'info' as const,
        content: <span>O(n)</span>,
      },
    ];

    const landscapeHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={36} fps={30} width={1920} height={1080}>
          <VideoStageLayout>
            <ComparisonFrame
              left={columns[0]}
              right={columns[1]}
              others={columns.slice(2)}
              connector="arrow"
              columnSurface="glass"
            />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(landscapeHtml).toContain('data-comparison-direction="row"');
    expect(landscapeHtml).toContain('data-comparison-count="3"');
    expect(landscapeHtml).toContain('data-comparison-connector="arrow"');
    expect(landscapeHtml).toContain('data-comparison-connector-orientation="horizontal"');
    expect(landscapeHtml).toContain('data-comparison-connector-symbol="→"');
    expect(landscapeHtml).toContain('data-glass-surface="md"');

    const portraitHtml = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <RenderCapabilitiesProvider reducedMotion>
          <StaticFrameProvider frame={0} fps={30} width={1080} height={1920}>
            <VideoStageLayout safeArea="social-vertical">
              <ComparisonFrame
                left={columns[0]}
                right={columns[1]}
                connector="arrow"
                columnSurface="card"
                respectSafeArea
              />
            </VideoStageLayout>
          </StaticFrameProvider>
        </RenderCapabilitiesProvider>
      </VideoThemeProvider>
    );

    expect(portraitHtml).toContain('data-comparison-direction="column"');
    expect(portraitHtml).toContain('data-comparison-connector-orientation="vertical"');
    expect(portraitHtml).toContain('data-comparison-connector-symbol="↓"');
  });

  it('renders FocusInsetFrame in marginalia (70/30 -> column on 9:16) and pip modes respecting social-vertical safeInsets', () => {
    const marginaliaLandscape = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.editorial}>
        <StaticFrameProvider frame={30} fps={30} width={1920} height={1080}>
          <VideoStageLayout safeArea="broadcast-action">
            <FocusInsetFrame
              mode="marginalia"
              side="left"
              asideTitle="Ghi chú Tufte"
              focus={<div data-test="primary-stage">Primary Graph</div>}
              aside={<div data-test="rail-note">Marginalia Note</div>}
            />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(marginaliaLandscape).toContain('data-focus-mode="marginalia"');
    expect(marginaliaLandscape).toContain('data-focus-direction="row"');
    expect(marginaliaLandscape).toContain('data-focus-side="left"');
    expect(marginaliaLandscape.indexOf('data-test="rail-note"')).toBeLessThan(
      marginaliaLandscape.indexOf('data-test="primary-stage"')
    );

    const marginaliaPortrait = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.modern}>
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>
          <VideoStageLayout safeArea="social-vertical">
            <FocusInsetFrame
              mode="marginalia"
              side="left"
              focus={<div data-test="primary-stage">Primary Graph</div>}
              aside={<div data-test="rail-note">Marginalia Note</div>}
            />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );
    expect(marginaliaPortrait).toContain('data-focus-direction="column"');
    expect(marginaliaPortrait.indexOf('data-test="primary-stage"')).toBeLessThan(
      marginaliaPortrait.indexOf('data-test="rail-note"')
    );

    const pipPortraitSocial = renderToStaticMarkup(
      <VideoThemeProvider theme={VIDEO_THEMES.blueprint}>
        <StaticFrameProvider frame={30} fps={30} width={1080} height={1920}>
          <VideoStageLayout safeArea="social-vertical">
            <FocusInsetFrame
              mode="pip"
              pipCorner="bottom-right"
              pipMarginPx={28}
              asideSurface="glass"
              asideTitle="Live Formula"
              focus={<div>Full Bleed Simulation</div>}
              aside={<Latex latex="E = mc^2" fontSize={28} />}
            />
          </VideoStageLayout>
        </StaticFrameProvider>
      </VideoThemeProvider>
    );

    expect(pipPortraitSocial).toContain('data-focus-mode="pip"');
    expect(pipPortraitSocial).toContain('data-focus-pip-corner="bottom-right"');
    expect(pipPortraitSocial).toContain('data-glass-surface="floating"');
    // On 1080x1920 social-vertical, bottom safeInset is round(1920*0.28)=538 plus scaled margin > 538
    const pipBottomMatch = pipPortraitSocial.match(/data-focus-pip-bottom="(\d+)"/);
    const pipRightMatch = pipPortraitSocial.match(/data-focus-pip-right="(\d+)"/);
    expect(Number(pipBottomMatch?.[1])).toBeGreaterThan(538);
    expect(Number(pipRightMatch?.[1])).toBeGreaterThan(162);
  });

  it('renders all 6 Layout Frames synchronously across all 4 themes under StaticFrameProvider & reducedMotion without NaN', () => {
    const themes = Object.values(VIDEO_THEMES);

    for (const theme of themes) {
      const html = renderToStaticMarkup(
        <VideoThemeProvider theme={theme}>
          <RenderCapabilitiesProvider reducedMotion>
            <StaticFrameProvider frame={18} fps={30} width={1920} height={1080}>
              <VideoStageLayout safeArea="broadcast-action">
                <VideoTitleCard variant="chapter" chapterNumber={1} title="Layout Matrix" />
                <SplitFrame divider="gradient" paneSurface="subtle" primary={<span>L</span>} secondary={<span>R</span>} />
                <VideoFrame header="Slide" slideNumber={1} totalSlides={4}>
                  <BentoGridFrame
                    columns={2}
                    items={[
                      {id: '1', title: 'B1', content: <span>C1</span>},
                      {id: '2', title: 'B2', content: <span>C2</span>},
                    ]}
                  />
                </VideoFrame>
                <ComparisonFrame
                  left={{title: 'X', tone: 'success', content: <span>1</span>}}
                  right={{title: 'Y', tone: 'warning', content: <span>2</span>}}
                />
                <FocusInsetFrame
                  mode="pip"
                  focus={<span>Primary</span>}
                  aside={<span>Inset</span>}
                />
              </VideoStageLayout>
            </StaticFrameProvider>
          </RenderCapabilitiesProvider>
        </VideoThemeProvider>
      );

      expect(html).toContain('data-title-card-variant="chapter"');
      expect(html).toContain('data-split-divider="gradient"');
      expect(html).toContain('data-slide-counter="01 / 04"');
      expect(html).toContain('data-bento-grid-frame="true"');
      expect(html).toContain('data-comparison-frame="true"');
      expect(html).toContain('data-focus-mode="pip"');
      expect(html).not.toContain('NaN');
    }
  });
});








import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  useVideoTheme,
  useSafeFrame,
} from '@lib/core';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {
  CalcCoordinatePlane,
  CalcAnimatedCurve,
  CalcShadedArea,
  CalcVector,
  AlgFormulaReveal,
  CalcPointMarker,
  CalcVariationTable,
  CalcSignTable,
  CalcNumberLine,
  AlgStepDerivation,
  CalcAsymptoteLine,
  CalcTangentLine,
  CalcHalfPlaneRegion,
  CalcUnitCircle,
  GeometryCanvas,
  GeoPolygon,
  GeoSegment,
  GeoAngle,
  GeoPoint,
  GeoCircle,
  GeoLine,
  GeoArc,
  GeoSector,
  GeoSegmentMark,
  GeoTheoremBadge,
  GeoConic,
  GeoTransformMorph,
  GeoLocus,
  GeoSweep,
  Space3DCanvas,
  SpaceSphere,
  SpaceOxyzAxes,
  SpacePlane,
  SpaceVector3D,
  CalcIntervalSetVisualizer,
  CalcLinearProgramSweep,
  CalcSequencePlot,
  CalcComplexPlane,
  CalcComplexVector,
  CalcPolarGrid,
  CalcPolarCurve,
  CalcTaylorApproximation,
  CalcSlopeField,
  CalcDistributionCurve,
  CalcAlgebraicTransformBoard,
  GraphAlgorithmView,
  GraphMinHeapView,
  GraphFlowNetworkView,
  GraphBipartiteView,
  GraphTreeHierarchyView,
  GraphDisjointSetView,
  GraphTwoSatView,
  GraphGridTilingView,
  StatProbabilityTree,
  SpacePolyhedron3D,
  SpaceSegment,
  SpacePlaneSlice,
  SpaceDihedralAngleMarker,
  CalcRiemannSum,
  CalcCobwebPlot,
  StatVennDiagram,
  AlgTermGrouping,
  CalcSolidOfRevolution,
  StatCombinatorialGrid,
  AlgModularCircle,
} from '@lib/math';

export const CoordinatePlaneDemo: React.FC = () => (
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

export const AnimatedCurveDemo: React.FC = () => (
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

export const ShadedAreaDemo: React.FC = () => (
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

export const VectorArrowDemo: React.FC = () => (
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

export const FormulaRevealDemo: React.FC = () => (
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

export const PointMarkerDemo: React.FC = () => (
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

export const VariationTableDemo: React.FC = () => {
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

export const SignTableDemo: React.FC = () => {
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

export const NumberLineDemo: React.FC = () => {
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

export const StepDerivationDemo: React.FC = () => (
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

export const AsymptoteLineDemo: React.FC = () => (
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

export const TangentLineDemo: React.FC = () => (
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

export const HalfPlaneRegionDemo: React.FC = () => (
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

export const UnitCircleDemo: React.FC = () => (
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

export const GeometryCanvasDemo: React.FC = () => (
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

export const GeoCircleDemo: React.FC = () => (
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

export const GeoArcDemo: React.FC = () => (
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

export const GeoSectorDemo: React.FC = () => (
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

export const GeoSegmentMarkDemo: React.FC = () => (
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

export const TheoremAssertionBadgeDemo: React.FC = () => (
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

export const GeoConicDemo: React.FC = () => (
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

export const GeoTransformMorphDemo: React.FC = () => (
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

export const GeoLocusDemo: React.FC = () => {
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

export const GeoSweepDemo: React.FC = () => {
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

export const SpaceSphereDemo: React.FC = () => (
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

export const SpacePlaneDemo: React.FC = () => (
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

export const SpaceVector3DDemo: React.FC = () => (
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

export const IntervalSetVisualizerDemo: React.FC = () => (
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

export const LinearProgramSweepDemo: React.FC = () => (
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

export const SequencePlotDemo: React.FC = () => {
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

export const ComplexPlaneDemo: React.FC = () => (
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

export const PolarCurveDemo: React.FC = () => (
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

export const TaylorApproximationDemo: React.FC = () => (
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

export const SlopeFieldDemo: React.FC = () => {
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

export const DistributionCurveDemo: React.FC = () => (
  <VideoStageLayout>
    <CalcCoordinatePlane xDomain={[-3.5,
  3.5]} yDomain={[-0.08,
  0.5]} width={880} height={660}>
      <CalcDistributionCurve mean={0} stdDev={1} shadeRange={[-1,
  1.5]} showSigmaMarkers durationFrames={46} />
    </CalcCoordinatePlane>
  </VideoStageLayout>
);

export const AlgebraicTransformBoardDemo: React.FC = () => (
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

export const GraphCanvasDemo: React.FC = () => {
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

export const MinHeapQueueViewDemo: React.FC = () => (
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

export const FlowNetworkViewDemo: React.FC = () => (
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

export const BipartiteGraphViewDemo: React.FC = () => (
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

export const TreeHierarchyViewDemo: React.FC = () => (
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

export const DisjointSetVisualizerDemo: React.FC = () => (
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

export const TwoSatImplicationViewDemo: React.FC = () => (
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

export const GridTilingBoardDemo: React.FC = () => (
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

export const GeoAngleDemo: React.FC = () => (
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

export const ProbabilityTreeDemo: React.FC = () => (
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

export const Space3DCanvasDemo: React.FC = () => (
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

export const Polyhedron3DDemo: React.FC = () => (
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

export const SpaceSegmentDemo: React.FC = () => (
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

export const SpacePlaneSliceDemo: React.FC = () => (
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

export const DihedralAngleMarkerDemo: React.FC = () => (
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

export const OxyzAxesDemo: React.FC = () => {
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

export const RiemannSumDemo: React.FC = () => (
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

export const CobwebPlotDemo: React.FC = () => (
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

export const VennDiagramDemo: React.FC = () => (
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

export const TermGroupingDemo: React.FC = () => (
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

export const SolidOfRevolutionDemo: React.FC = () => (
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

export const CombinatorialGridDemo: React.FC = () => (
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

export const ModularCircleDemo: React.FC = () => (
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

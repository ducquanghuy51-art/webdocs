import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  Fade,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  GeoPolygon,
  GeoSegment,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createLine,
  createMidpoint,
  createPoint,
  createSpecialCircle,
  createTheoremLine,
  createTriangle,
  createTriangleCenter,
  isCollinear,
  projectPointOnLine,
} from 'fastgeo';

export const EULER_LINE_DURATION_FRAMES = 240;

const EulerScene: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  // Static Union Bounding Box across C's motion from (0.55, 2.45) to (1.75, 2.05)
  const unionEntities = useMemo<GeoBoundableInput[]>(() => {
    const pA = createPoint('A', -2.4, -1.4);
    const pB = createPoint('B', 2.6, -1.2);
    const samples: GeoBoundableInput[] = [
      [0.55, 2.45],
      [1.15, 2.25],
      [1.75, 2.05],
    ].flatMap(([sx, sy], idx) => {
      const pC = createPoint(`Cs${idx}`, sx, sy);
      const tri = createTriangle(`Ts${idx}`, pA, pB, pC);
      return [
        tri,
        createSpecialCircle(`Os${idx}`, tri, 'circumcircle'),
        createTriangleCenter(`Hs${idx}`, tri, 'orthocenter'),
      ];
    });
    return samples;
  }, []);

  // Base vertices A, B fixed; C shifts smoothly so triangle stays scalene (O, G, N9, H distinct)
  const cx = interpolate(frame, [95, 175], [0.55, 1.75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cy = interpolate(frame, [95, 175], [2.45, 2.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const {
    ptA,
    ptB,
    ptC,
    ptO,
    ptG,
    ptH,
    ptN9,
    ptMa,
    ptHa,
    ptHb,
    triangle,
    circum,
    ninePt,
    eulerLine,
    collinearVerified,
    ghOverOg,
  } = useMemo(() => {
    const pA = createPoint('A', -2.4, -1.4);
    const pB = createPoint('B', 2.6, -1.2);
    const pC = createPoint('C', cx, cy);
    const tri = createTriangle('ABC', pA, pB, pC);

    const circumCircle = createSpecialCircle('circum', tri, 'circumcircle');
    const ninePtCircle = createSpecialCircle('ninept', tri, 'nine-point');

    const pO = circumCircle.center;
    const pG = createTriangleCenter('G', tri, 'centroid');
    const pH = createTriangleCenter('H', tri, 'orthocenter');
    const pN9 = ninePtCircle.center;

    const pMa = createMidpoint('Ma', pB, pC);
    const lineBC = createLine('BC', pB, pC);
    const lineCA = createLine('CA', pC, pA);
    const pHa = projectPointOnLine('Ha', pA, lineBC);
    const pHb = projectPointOnLine('Hb', pB, lineCA);

    const euler = createTheoremLine('euler', tri, 'euler');
    const dOG = computeDistance(pO, pG).value ?? 1;
    const dGH = computeDistance(pG, pH).value ?? 2;

    return {
      ptA: pA,
      ptB: pB,
      ptC: pC,
      ptO: pO,
      ptG: pG,
      ptH: pH,
      ptN9: pN9,
      ptMa: pMa,
      ptHa: pHa,
      ptHb: pHb,
      triangle: tri,
      circum: circumCircle,
      ninePt: ninePtCircle,
      eulerLine: euler,
      collinearVerified: isCollinear(pO, pG, pH) && isCollinear(pO, pN9, pH),
      ghOverOg: dGH / dOG,
    };
  }, [cx, cy]);

  const derivationSteps: DerivationStep[] = useMemo(
    () => [
      {
        id: 'step-o',
        left: 'O',
        relation: ':',
        right: '\\text{Tâm đường tròn ngoại tiếp } \\triangle ABC',
        note: 'Giao điểm 3 đường trung trực (circumcircle)',
        delayFrames: 8,
      },
      {
        id: 'step-g-h',
        left: 'G,\\; H',
        relation: ':',
        right: '\\text{Trọng tâm và Trực tâm}',
        note: 'G là giao 3 trung tuyến; H là giao 3 đường cao',
        delayFrames: 34,
      },
      {
        id: 'step-euler',
        left: 'O, G, N_9, H',
        relation: '\\in',
        right: 'd_E\\text{ (Đường thẳng Euler)}',
        note: 'N₉ là tâm đường tròn 9 điểm (trung điểm OH)',
        accent: 'highlight',
        delayFrames: 58,
      },
      {
        id: 'step-ratio',
        left: '\\overrightarrow{OH} = 3\\overrightarrow{OG}',
        relation: '\\Rightarrow',
        right: 'GH = 2\\,OG',
        note: 'Tỉ số vàng trên đường thẳng Euler luôn bất biến',
        accent: 'result',
        delayFrames: 80,
      },
    ],
    [],
  );

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={unionEntities}
            paddingRatio={0.14}
            width={920}
            height={720}
            ariaLabel="Euler line passing through O, G, N9, and H computed with fastgeo"
          >
            {/* Circumcircle (O, R) */}
            <GeoCircle
              circle={circum}
              stroke={theme.colors.accent}
              strokeWidth={2.4}
              delayFrames={6}
              durationFrames={26}
              label="(O)"
            />

            {/* Nine-point circle (N9, R/2) */}
            <GeoCircle
              circle={ninePt}
              dashed
              stroke={theme.colors.tones.success.ink}
              strokeWidth={2}
              delayFrames={52}
              durationFrames={24}
            />

            {/* Triangle ABC */}
            <GeoPolygon
              triangle={triangle}
              stroke={theme.colors.textPrimary}
              strokeWidth={3.2}
              delayFrames={0}
              durationFrames={24}
            />

            {/* Median A-Ma and altitudes A-Ha, B-Hb */}
            <GeoSegment
              from={ptA}
              to={ptMa}
              dashed
              color={theme.colors.textSecondary}
              strokeWidth={1.6}
              delayFrames={28}
              durationFrames={18}
            />
            <GeoSegment
              from={ptA}
              to={ptHa}
              dashed
              color={theme.colors.series[1]}
              strokeWidth={1.6}
              delayFrames={34}
              durationFrames={18}
            />
            <GeoSegment
              from={ptB}
              to={ptHb}
              dashed
              color={theme.colors.series[1]}
              strokeWidth={1.6}
              delayFrames={38}
              durationFrames={18}
            />

            {/* Euler Line through O, G, N9, H */}
            <GeoLine
              line={eulerLine}
              color={theme.colors.tones.warning.ink}
              strokeWidth={3.5}
              delayFrames={62}
              durationFrames={24}
              label="d_E"
            />

            {/* Triangle vertices */}
            <GeoPoint at={ptA} label="A" labelAngleDeg={215} delayFrames={4} />
            <GeoPoint at={ptB} label="B" labelAngleDeg={-35} delayFrames={8} />
            <GeoPoint at={ptC} label="C" labelAngleDeg={75} delayFrames={12} />

            {/* Euler line centers */}
            <GeoPoint
              at={ptO}
              label="O"
              labelAngleDeg={-120}
              color={theme.colors.accent}
              radius={6.5}
              delayFrames={24}
            />
            <GeoPoint
              at={ptG}
              label="G"
              labelAngleDeg={-110}
              color={theme.colors.tones.warning.ink}
              radius={6.5}
              delayFrames={44}
            />
            <GeoPoint
              at={ptN9}
              label="N_9"
              labelAngleDeg={135}
              color={theme.colors.tones.success.ink}
              radius={5.5}
              delayFrames={56}
            />
            <GeoPoint
              at={ptH}
              label="H"
              labelAngleDeg={40}
              color={theme.colors.series[1]}
              radius={6.5}
              delayFrames={48}
            />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingRight: 24}}>
          <AlgStepDerivation
            steps={derivationSteps}
            fontSize={27}
            alignRelations={false}
            focusMode="active-bright"
          />
          <Fade delayFrames={76} inFrames={16}>
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                border: `1px solid ${theme.colors.border}`,
                backgroundColor: theme.colors.surface,
                fontFamily: theme.fonts.body,
                fontSize: 18,
                lineHeight: 1.6,
                color: theme.colors.textSecondary,
              }}
            >
              <div>
                <span>fastgeo: </span>
                <strong style={{color: theme.colors.tones.success.ink}}>
                  isCollinear(O, G, N₉, H) = {String(collinearVerified)}
                </strong>
              </div>
              <div>
                <span>Tỉ số bất biến: </span>
                <strong style={{color: theme.colors.tones.warning.ink}}>
                  GH / OG = {ghOverOg.toFixed(2)}
                </strong>
                <span> · C = ({cx.toFixed(2)}, {cy.toFixed(2)})</span>
              </div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const EulerLine: React.FC = () => {
  return (
    <VideoStageLayout>
      {/* Scene 1 (frames 0-54): Title card */}
      <Sequence from={0} durationInFrames={55}>
        <VideoTitleCard
          title="Đường thẳng Euler"
          subtitle="Tâm ngoại tiếp O, trọng tâm G, tâm 9 điểm N₉ và trực tâm H luôn thẳng hàng"
          fadeInFrames={16}
          outFrames={10}
          totalFrames={55}
        />
      </Sequence>

      {/* Scene 2 (frames 55-239): GeometryCanvas + AlgStepDerivation */}
      <Sequence from={55} durationInFrames={185}>
        <EulerScene />
      </Sequence>
    </VideoStageLayout>
  );
};

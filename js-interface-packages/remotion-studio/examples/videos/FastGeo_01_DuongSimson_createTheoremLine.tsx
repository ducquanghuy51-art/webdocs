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
  GeoAngle,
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
  isConcyclic,
  isPointOnSegment,
  projectPointOnLine,
  rotate,
  type PointEntity,
} from 'fastgeo';

export const SIMSON_LINE_DURATION_FRAMES = 240;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `getSegmentExtension(proj, end1, end2)`: Xác định đoạn nối dài `[closer, proj]`
 *   từ đầu mút gần nhất tới hình chiếu khi `proj` nằm ngoài đoạn `[end1, end2]`.
 *   Lý do: `fastgeo` cung cấp `isPointOnSegment` và `computeDistance` nhưng chưa có
 *   hàm dựng trực tiếp đoạn nối dài nét đứt tới hình chiếu ngoài đoạn.
 */
function getSegmentExtension(
  proj: PointEntity,
  end1: PointEntity,
  end2: PointEntity,
): [PointEntity, PointEntity] | null {
  if (isPointOnSegment(proj, end1, end2)) return null;
  const d1 = computeDistance(proj, end1).value ?? 0;
  const d2 = computeDistance(proj, end2).value ?? 0;
  const closer = d1 <= d2 ? end1 : end2;
  return [closer, proj];
}

const SimsonScene: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  // Base geometry & static Union Bounding Box across sweep [28°, 108°]
  const {
    ptA,
    ptB,
    ptC,
    ptH,
    circum,
    lineBC,
    lineCA,
    lineAB,
    triangle,
    unionEntities,
  } = useMemo(() => {
    const pA = createPoint('A', -2.3, -1.5);
    const pB = createPoint('B', 2.5, -1.3);
    const pC = createPoint('C', 0.5, 2.5);
    const tri = createTriangle('ABC', pA, pB, pC);
    const circumCircle = createSpecialCircle('circum', tri, 'circumcircle');
    const ortho = createTriangleCenter('H', tri, 'orthocenter');
    const lBC = createLine('BC', pB, pC);
    const lCA = createLine('CA', pC, pA);
    const lAB = createLine('AB', pA, pB);

    // Sample sweep angles to guarantee no pedal point or extension leaves the frame
    const sweepSnapshots: GeoBoundableInput[] = [28, 68, 108].flatMap((deg) => {
      const p = rotate(pC, (deg * Math.PI) / 180, circumCircle.center);
      return [
        p,
        projectPointOnLine('Ds', p, lBC),
        projectPointOnLine('Es', p, lCA),
        projectPointOnLine('Fs', p, lAB),
      ];
    });

    return {
      ptA: pA,
      ptB: pB,
      ptC: pC,
      ptH: ortho,
      circum: circumCircle,
      lineBC: lBC,
      lineCA: lCA,
      lineAB: lAB,
      triangle: tri,
      unionEntities: [tri, circumCircle, ortho, ...sweepSnapshots] as GeoBoundableInput[],
    };
  }, []);

  // Sweep point P along circumcircle arc CA by rotating vertex C around circumcenter O
  const deltaDeg = interpolate(frame, [95, 175], [28, 108], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const {
    ptP,
    ptD,
    ptE,
    ptF,
    ptM,
    extBC,
    extCA,
    extAB,
    simsonLine,
    concyclicVerified,
    collinearVerified,
    midpointOnSimson,
  } = useMemo(() => {
    const p = rotate(ptC, (deltaDeg * Math.PI) / 180, circum.center);
    const d = projectPointOnLine('D', p, lineBC);
    const e = projectPointOnLine('E', p, lineCA);
    const f = projectPointOnLine('F', p, lineAB);
    const m = createMidpoint('M', p, ptH);
    const simson = createTheoremLine('simson', {triangle, point: p}, 'simson');

    return {
      ptP: p,
      ptD: d,
      ptE: e,
      ptF: f,
      ptM: m,
      extBC: getSegmentExtension(d, ptB, ptC),
      extCA: getSegmentExtension(e, ptC, ptA),
      extAB: getSegmentExtension(f, ptA, ptB),
      simsonLine: simson,
      concyclicVerified: isConcyclic(ptA, ptB, ptC, p),
      collinearVerified: isCollinear(d, e, f),
      midpointOnSimson: isCollinear(d, e, m),
    };
  }, [deltaDeg, ptA, ptB, ptC, ptH, circum.center, lineBC, lineCA, lineAB, triangle]);

  const derivationSteps: DerivationStep[] = useMemo(
    () => [
      {
        id: 'step-circle',
        left: 'A, B, C, P',
        relation: '\\in',
        right: '(O, R)',
        note: 'Điểm P trượt trên đường tròn ngoại tiếp △ABC',
        delayFrames: 8,
      },
      {
        id: 'step-proj',
        left: 'PD \\perp BC,\\; PE \\perp CA',
        relation: ',',
        right: 'PF \\perp AB',
        note: 'Hạ các hình chiếu vuông góc D, E, F (projectPointOnLine)',
        delayFrames: 34,
      },
      {
        id: 'step-simson',
        left: 'D, E, F',
        relation: '\\text{thẳng hàng}',
        right: '\\text{(Đường thẳng Simson)}',
        note: 'Các tứ giác PDCE, PFAE nội tiếp ⇒ tổng góc bằng 180°',
        accent: 'highlight',
        delayFrames: 60,
      },
      {
        id: 'step-steiner',
        left: 'M = \\text{trung điểm } PH',
        relation: '\\in',
        right: 'd_S',
        note: 'Đường thẳng Simson luôn đi qua trung điểm M của PH (H: trực tâm)',
        accent: 'result',
        delayFrames: 82,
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
            ariaLabel="Simson line and Steiner midpoint property computed with fastgeo"
          >
            {/* Circumcircle (O) */}
            <GeoCircle
              circle={circum}
              showCenter
              stroke={theme.colors.accent}
              strokeWidth={2.6}
              delayFrames={6}
              durationFrames={28}
              label="(O)"
            />

            {/* Triangle ABC */}
            <GeoPolygon
              triangle={triangle}
              stroke={theme.colors.textPrimary}
              strokeWidth={3.2}
              delayFrames={0}
              durationFrames={24}
            />

            {/* Side extensions when pedal point falls outside segment */}
            {extBC && (
              <GeoSegment
                from={extBC[0]}
                to={extBC[1]}
                dashed
                color={theme.colors.textSecondary}
                strokeWidth={1.8}
                delayFrames={30}
                durationFrames={14}
              />
            )}
            {extCA && (
              <GeoSegment
                from={extCA[0]}
                to={extCA[1]}
                dashed
                color={theme.colors.textSecondary}
                strokeWidth={1.8}
                delayFrames={30}
                durationFrames={14}
              />
            )}
            {extAB && (
              <GeoSegment
                from={extAB[0]}
                to={extAB[1]}
                dashed
                color={theme.colors.textSecondary}
                strokeWidth={1.8}
                delayFrames={30}
                durationFrames={14}
              />
            )}

            {/* Perpendicular segments PD, PE, PF */}
            <GeoSegment
              from={ptP}
              to={ptD}
              dashed
              color={theme.colors.series[1]}
              strokeWidth={2.2}
              delayFrames={32}
              durationFrames={20}
            />
            <GeoSegment
              from={ptP}
              to={ptE}
              dashed
              color={theme.colors.series[1]}
              strokeWidth={2.2}
              delayFrames={36}
              durationFrames={20}
            />
            <GeoSegment
              from={ptP}
              to={ptF}
              dashed
              color={theme.colors.series[1]}
              strokeWidth={2.2}
              delayFrames={40}
              durationFrames={20}
            />

            {/* Segment PH connecting P to orthocenter H */}
            <GeoSegment
              from={ptP}
              to={ptH}
              dashed
              color={theme.colors.textSecondary}
              strokeWidth={1.6}
              delayFrames={74}
              durationFrames={16}
            />

            {/* Right angle markers at D, E, F */}
            <GeoAngle
              vertex={ptD}
              rayA={ptP}
              rayB={ptB}
              isRightAngle
              radiusPx={14}
              color={theme.colors.series[1]}
              delayFrames={48}
              durationFrames={12}
            />
            <GeoAngle
              vertex={ptE}
              rayA={ptP}
              rayB={ptC}
              isRightAngle
              radiusPx={14}
              color={theme.colors.series[1]}
              delayFrames={48}
              durationFrames={12}
            />
            <GeoAngle
              vertex={ptF}
              rayA={ptP}
              rayB={ptA}
              isRightAngle
              radiusPx={14}
              color={theme.colors.series[1]}
              delayFrames={48}
              durationFrames={12}
            />

            {/* Simson Line through D, E, F, and M */}
            <GeoLine
              line={simsonLine}
              color={theme.colors.tones.warning.ink}
              strokeWidth={3.4}
              delayFrames={64}
              durationFrames={24}
              label="d_S"
            />

            {/* Vertices & derived points */}
            <GeoPoint at={ptA} label="A" labelAngleDeg={215} delayFrames={4} />
            <GeoPoint at={ptB} label="B" labelAngleDeg={-35} delayFrames={8} />
            <GeoPoint at={ptC} label="C" labelAngleDeg={80} delayFrames={12} />
            <GeoPoint
              at={ptH}
              label="H"
              labelAngleDeg={-45}
              color={theme.colors.textSecondary}
              radius={5}
              delayFrames={70}
            />
            <GeoPoint
              at={ptP}
              label="P"
              labelAngleDeg={90 + deltaDeg}
              color={theme.colors.accent}
              radius={7}
              delayFrames={24}
            />
            <GeoPoint
              at={ptD}
              label="D"
              labelAngleDeg={-70}
              color={theme.colors.tones.warning.ink}
              radius={5.5}
              delayFrames={44}
            />
            <GeoPoint
              at={ptE}
              label="E"
              labelAngleDeg={145}
              color={theme.colors.tones.warning.ink}
              radius={5.5}
              delayFrames={48}
            />
            <GeoPoint
              at={ptF}
              label="F"
              labelAngleDeg={-125}
              color={theme.colors.tones.warning.ink}
              radius={5.5}
              delayFrames={52}
            />
            <GeoPoint
              at={ptM}
              label="M"
              labelAngleDeg={35}
              color={theme.colors.tones.success.ink}
              radius={5.5}
              delayFrames={80}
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
                  isConcyclic(A, B, C, P) = {String(concyclicVerified)}
                </strong>
                <span> · Δθ = {deltaDeg.toFixed(0)}°</span>
              </div>
              <div>
                <strong style={{color: theme.colors.tones.success.ink}}>
                  isCollinear(D, E, F) = {String(collinearVerified)}
                </strong>
                <span> · </span>
                <strong style={{color: theme.colors.tones.success.ink}}>
                  M ∈ d_S = {String(midpointOnSimson)}
                </strong>
              </div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const SimsonLine: React.FC = () => {
  return (
    <VideoStageLayout>
      {/* Scene 1 (frames 0-54): Title card */}
      <Sequence from={0} durationInFrames={55}>
        <VideoTitleCard
          title="Đường thẳng Simson"
          subtitle="Hình chiếu của P ∈ (O) xuống 3 cạnh △ABC thẳng hàng và đi qua trung điểm PH"
          fadeInFrames={16}
          outFrames={10}
          totalFrames={55}
        />
      </Sequence>

      {/* Scene 2 (frames 55-239): GeometryCanvas + AlgStepDerivation */}
      <Sequence from={55} durationInFrames={185}>
        <SimsonScene />
      </Sequence>
    </VideoStageLayout>
  );
};

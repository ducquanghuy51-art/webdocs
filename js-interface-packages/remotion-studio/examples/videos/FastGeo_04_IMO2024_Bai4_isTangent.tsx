import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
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
  GeoSegment,
  AlgStepDerivation,
  type DerivationStep,
} from '@lib/math';
import {
  computeAngle,
  computeDistance,
  computeParallelTangents,
  createLine,
  createMidpoint,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  intersectLines,
  intersectLineCircle,
  isTangent,
  projectPointOnLine,
  type CircleEntity,
} from 'fastgeo';

export const IMO2024_GEOMETRY_DURATION_FRAMES = 300;

const IMO2024GeometryScene: React.FC = () => {
  const theme = useVideoTheme();
  const geometry = useMemo(() => {
    // AB=5 < AC=sqrt(41) < BC=8; this is one concrete model of IMO 2024 Problem 4.
    const A = createPoint('A', 0, 4);
    const B = createPoint('B', -3, 0);
    const C = createPoint('C', 5, 0);
    const triangle = createTriangle('ABC', A, B, C);
    const incircle: CircleEntity = createSpecialCircle('omega', triangle, 'incircle');
    const I = createTriangleCenter('I', triangle, 'incenter');
    const circumcircle = createSpecialCircle('circumcircle', triangle, 'circumcircle');
    const lineAB = createLine('AB', A, B);
    const lineAC = createLine('AC', A, C);
    const lineBC = createLine('BC', B, C);

    // The second parallel tangent is 2r across the incircle from each side; pick the one farthest from A.
    const oppositeTangent = (id: string, side: ReturnType<typeof createLine>) => {
      const candidates = computeParallelTangents(side, incircle, {idPrefix: id});
      const [first, second] = candidates;
      if (!first) return side;
      if (!second) return first;
      const d1 = computeDistance(A, projectPointOnLine(`${id}_p1`, A, first)).value ?? 0;
      const d2 = computeDistance(A, projectPointOnLine(`${id}_p2`, A, second)).value ?? 0;
      return d1 >= d2 ? first : second;
    };
    const tangentToAC = oppositeTangent('parallelAC_tangent', lineAC);
    const tangentToAB = oppositeTangent('parallelAB_tangent', lineAB);
    const X = intersectLines('X', tangentToAC, lineBC);
    const Y = intersectLines('Y', tangentToAB, lineBC);
    const AI = createLine('AI', A, I);
    const P = intersectLineCircle(AI, circumcircle, {otherThan: A, idPrefix: 'P'})[0]!;
    const K = createMidpoint('K', A, C);
    const L = createMidpoint('L', A, B);
    const tangentX = isTangent(tangentToAC, incircle);
    const tangentY = isTangent(tangentToAB, incircle);
    const angleKIL = computeAngle(K, I, L, {unit: 'deg'}).value ?? 0;
    const angleYPX = computeAngle(Y, P, X, {unit: 'deg'}).value ?? 0;
    const footX = projectPointOnLine('TX', I, tangentToAC);
    const footY = projectPointOnLine('TY', I, tangentToAB);

    return {
      points: {A, B, C, I, X, Y, P, K, L},
      incircle,
      circumcircle,
      lines: {
        AI,
        tangentAC: tangentToAC,
        tangentAB: tangentToAB,
      },
      rightAngles: [[I, footX], [I, footY]] as const,
      bounds: [triangle, incircle, circumcircle, AI, tangentToAC, tangentToAB, X, Y, P, K, L],
      tangentX,
      tangentY,
      angleKIL,
      angleYPX,
      angleSum: angleKIL + angleYPX,
      residual: Math.abs(angleKIL + angleYPX - 180),
      lengths: [computeDistance(A, B).value, computeDistance(A, C).value, computeDistance(B, C).value],
    };
  }, []);

  const steps: DerivationStep[] = [
    {id: 'triangle', left: 'AB<AC<BC', relation: '', right: 'I,\\;\\omega', note: 'Dựng tam giác và tâm nội tiếp bằng fastgeo-ver-2; bộ điểm minh họa có độ dài 5 < √41 < 8.', delayFrames: 8},
    {id: 'tangents', left: 'X,Y\\in BC', relation: ',\\quad XY\\parallel', right: 'AC,AB', note: 'Tính hai tiếp tuyến song song với AC, AB ở phía đối diện; X,Y là giao điểm với BC.', delayFrames: 42},
    {id: 'points', left: 'P=AI\\cap(ABC)', relation: ',\\quad K,L', right: '\\text{trung điểm }AC,AB', note: 'Lấy P là giao điểm thứ hai của phân giác AI với đường tròn ngoại tiếp, rồi dựng trung điểm K,L.', accent: 'highlight', delayFrames: 76},
    {id: 'result', left: '\\angle KIL+\\angle YPX', relation: '=', right: '180^\\circ', note: 'fastgeo tính hai góc và kiểm tra tổng trên cấu hình số; đây là minh họa tính toán, không thay cho chứng minh tổng quát.', accent: 'result', delayFrames: 112},
  ];

  const palette = theme.colors.series;
  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={geometry.bounds} width={920} height={720} ariaLabel="Mô hình bài hình học IMO 2024 Problem 4 với hai tiếp tuyến song song và tổng góc 180 độ">
            <GeoCircle circle={geometry.circumcircle} stroke={theme.colors.textSecondary} strokeWidth={1.8} dashed delayFrames={4} durationFrames={30} />
            <GeoCircle circle={geometry.incircle} stroke={palette[1]} strokeWidth={2.4} delayFrames={20} durationFrames={30} label="ω" />
            <GeoSegment from={geometry.points.A} to={geometry.points.B} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} />
            <GeoSegment from={geometry.points.A} to={geometry.points.C} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={8} durationFrames={24} />
            <GeoSegment from={geometry.points.B} to={geometry.points.C} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={12} durationFrames={24} />
            <GeoLine line={geometry.lines.AI} color={theme.colors.tones.warning.ink} strokeWidth={2} delayFrames={28} durationFrames={24} label="AI" />
            <GeoLine line={geometry.lines.tangentAC} color={palette[0]} strokeWidth={2.4} delayFrames={48} durationFrames={24} label="∥ AC" />
            <GeoLine line={geometry.lines.tangentAB} color={palette[2]} strokeWidth={2.4} delayFrames={54} durationFrames={24} label="∥ AB" />
            <GeoSegment from={geometry.rightAngles[0][0]} to={geometry.rightAngles[0][1]} dashed color={theme.colors.textSecondary} strokeWidth={1.5} delayFrames={76} durationFrames={18} />
            <GeoSegment from={geometry.rightAngles[1][0]} to={geometry.rightAngles[1][1]} dashed color={theme.colors.textSecondary} strokeWidth={1.5} delayFrames={80} durationFrames={18} />
            <GeoAngle vertex={geometry.points.I} rayA={geometry.points.K} rayB={geometry.points.L} color={theme.colors.tones.warning.ink} label="∠KIL" delayFrames={98} />
            <GeoAngle vertex={geometry.points.P} rayA={geometry.points.Y} rayB={geometry.points.X} color={theme.colors.tones.success.ink} label="∠YPX" delayFrames={106} />
            {Object.entries(geometry.points).map(([label, at]) => (
              <GeoPoint key={label} at={at} label={label} color={label === 'P' ? theme.colors.tones.success.ink : label === 'I' ? theme.colors.tones.warning.ink : theme.colors.textPrimary} radius={label === 'I' || label === 'P' ? 7 : 5} delayFrames={label === 'P' ? 76 : 36} />
            ))}
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={118} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 17, lineHeight: 1.7}}>
              <div>IMO 2024 · Bài 4 · mô hình số bằng fastgeo-ver-2</div>
              <strong style={{color: theme.colors.tones.success.ink}}>∠KIL + ∠YPX = {geometry.angleSum.toFixed(6)}°</strong>
              <div>Sai số so với 180°: {geometry.residual.toExponential(2)}</div>
              <div>isTangent(∥AC, ω) = {String(geometry.tangentX)} · isTangent(∥AB, ω) = {String(geometry.tangentY)}</div>
              <div>AB={geometry.lengths[0]?.toFixed(2)}, AC={geometry.lengths[1]?.toFixed(2)}, BC={geometry.lengths[2]?.toFixed(2)}</div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const IMO2024Geometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard title="IMO 2024 · Hình học · Bài 4" subtitle="Hai tiếp tuyến với đường tròn nội tiếp và một hệ thức tổng góc" fadeInFrames={16} outFrames={10} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={IMO2024_GEOMETRY_DURATION_FRAMES - 60}>
      <IMO2024GeometryScene />
    </Sequence>
  </VideoStageLayout>
);

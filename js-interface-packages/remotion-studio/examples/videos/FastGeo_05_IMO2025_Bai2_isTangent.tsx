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
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  GeoSegment,
  AlgStepDerivation,
  type DerivationStep,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createCircleFromPoints,
  createLine,
  createParallelLine,
  createPoint,
  createTriangle,
  createTriangleCenter,
  intersectCircles,
  intersectLineCircle,
  isTangent,
  projectPointOnLine,
  type CircleEntity,
} from 'fastgeo';

export const IMO2025_GEOMETRY_DURATION_FRAMES = 300;

const IMO2025GeometryScene: React.FC = () => {
  const theme = useVideoTheme();
  const scene = useMemo(() => {
    // A representative configuration of IMO 2025 Problem 2: r < R and |R-r| < MN < R+r.
    const M = createPoint('M', 0, 0);
    const N = createPoint('N', 3, 0);
    const omega: CircleEntity = createCircle('Omega', M, 2);
    const gamma: CircleEntity = createCircle('Gamma', N, 3);
    const intersections = intersectCircles(omega, gamma, {which: 'all', idPrefix: 'AB'});
    const A = intersections.find((point) => point.y > 0)!;
    const B = intersections.find((point) => point.y < 0)!;
    const C = createPoint('C', -2, 0);
    const D = createPoint('D', 6, 0);

    const circleACD = createCircleFromPoints('circleACD', A, C, D);
    const P = circleACD.center;
    const lineAP = createLine('AP', A, P);
    const E = intersectLineCircle(lineAP, omega, {otherThan: A, idPrefix: 'E'})[0]!;
    const F = intersectLineCircle(lineAP, gamma, {otherThan: A, idPrefix: 'F'})[0]!;
    const trianglePMN = createTriangle('PMN', P, M, N);
    const H = createTriangleCenter('H', trianglePMN, 'orthocenter');
    const tangent = createParallelLine('throughH_parallel_AP', lineAP, H);
    const circleBEF = createCircleFromPoints('circleBEF', B, E, F);
    const T = projectPointOnLine('T', circleBEF.center, tangent);
    const radiusToT = computeDistance(circleBEF.center, T).value ?? 0;

    return {
      points: {A, B, C, D, M, N, P, E, F, H, T, K: circleBEF.center},
      omega,
      gamma,
      circleBEF,
      lines: {
        centers: createLine('centers', M, N),
        secant: lineAP,
        tangent,
      },
      bounds: [omega, gamma, circleBEF, circleACD, trianglePMN, lineAP, tangent, A, B, C, D, E, F, H, T],
      tangentVerified: isTangent(tangent, circleBEF),
      radiusResidual: Math.abs(radiusToT - circleBEF.radius),
      radii: {small: omega.radius, large: gamma.radius, beF: circleBEF.radius},
    };
  }, []);

  const steps: DerivationStep[] = [
    {id: 'setup', left: '\\Omega(M,2),\\;\\Gamma(N,3)', relation: '', right: 'MN=3', note: 'Dựng cấu hình hai đường tròn giao nhau, bán kính Ω nhỏ hơn Γ; C,M,N,D thẳng hàng theo thứ tự.', delayFrames: 8},
    {id: 'chord', left: 'P=O_{ACD}', relation: ',\\quad E,F\\in AP', right: 'A,E\\in\\Omega;\\;A,F\\in\\Gamma', note: 'FastGeo tính giao điểm A,B; tâm ngoại tiếp P; rồi lấy giao điểm thứ hai E,F của AP với hai đường tròn.', delayFrames: 38},
    {id: 'orthocenter', left: 'H=H_{\\triangle PMN}', relation: ',\\quad HT\\parallel AP', right: '', note: 'Dựng trực tâm H và đường thẳng qua H song song AP bằng createParallelLine.', accent: 'highlight', delayFrames: 72},
    {id: 'claim', left: 'K=O_{BEF}', relation: '\\Longrightarrow', right: 'KT\\perp HT,\\quad KT=R_{BEF}', note: 'T là hình chiếu của K lên đường qua H. Điều cần chứng minh: HT tiếp xúc đường tròn ngoại tiếp △BEF tại T.', accent: 'result', delayFrames: 108},
  ];
  const palette = theme.colors.series;

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={scene.bounds} width={920} height={720} ariaLabel="Mô hình bài hình học IMO 2025 Problem 2: đường thẳng qua trực tâm tiếp xúc đường tròn BEF">
            <GeoCircle circle={scene.omega} stroke={palette[0]} strokeWidth={2.3} delayFrames={8} durationFrames={34} label="Ω" />
            <GeoCircle circle={scene.gamma} stroke={palette[1]} strokeWidth={2.3} delayFrames={14} durationFrames={34} label="Γ" />
            <GeoCircle circle={scene.circleBEF} stroke={palette[2]} strokeWidth={2.1} dashed delayFrames={78} durationFrames={38} label="(BEF)" />
            <GeoSegment from={scene.points.C} to={scene.points.D} color={theme.colors.textSecondary} strokeWidth={2} delayFrames={0} durationFrames={20} />
            <GeoLine line={scene.lines.secant} color={theme.colors.tones.warning.ink} strokeWidth={2.3} delayFrames={34} durationFrames={28} label="AP" />
            <GeoLine line={scene.lines.tangent} color={theme.colors.tones.success.ink} strokeWidth={3.2} delayFrames={78} durationFrames={30} label="ℓ" />
            <GeoSegment from={scene.points.K} to={scene.points.T} dashed color={theme.colors.textSecondary} strokeWidth={1.8} delayFrames={94} durationFrames={20} />
            {Object.entries(scene.points).map(([label, at]) => (
              <GeoPoint key={label} at={at} label={label} color={label === 'T' ? theme.colors.tones.success.ink : label === 'H' ? theme.colors.tones.warning.ink : label === 'A' || label === 'B' ? palette[3] : theme.colors.textPrimary} radius={label === 'T' || label === 'H' ? 7 : 5} delayFrames={label === 'T' ? 110 : 52} />
            ))}
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={112} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 17, lineHeight: 1.7}}>
              <div>IMO 2025 · Bài 2 · mô hình số với fastgeo-ver-2</div>
              <strong style={{color: scene.tangentVerified ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink}}>
                isTangent(ℓ, (BEF)) = {String(scene.tangentVerified)}
              </strong>
              <div>Độ lệch |KT − R| = {scene.radiusResidual.toExponential(2)}</div>
              <div>Tham số kiểm chứng: r={scene.radii.small}, R={scene.radii.large}, MN=3</div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const IMO2025Geometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="IMO 2025 · Hình học · Bài 2"
        subtitle="Đường qua trực tâm song song AP tiếp xúc đường tròn ngoại tiếp BEF"
        fadeInFrames={16}
        outFrames={10}
        totalFrames={60}
      />
    </Sequence>
    <Sequence from={60} durationInFrames={IMO2025_GEOMETRY_DURATION_FRAMES - 60}>
      <IMO2025GeometryScene />
    </Sequence>
  </VideoStageLayout>
);

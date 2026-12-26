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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createLine,
  createMidpoint,
  createPoint,
  intersectLineCircle,
  intersectLines,
  rotate,
} from 'fastgeo';

export const OLY_BUTTERFLY_DURATION_FRAMES = 230;

const OlyButterflyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const circle = createCircle('omega', O, R);

    // Dây PQ nằm ngang tại y = -0.7, M là trung điểm PQ
    const yPQ = -0.7;
    const xPQ = Math.sqrt(R * R - yPQ * yPQ);
    const P = createPoint('P', -xPQ, yPQ);
    const Q = createPoint('Q', xPQ, yPQ);
    const M = createMidpoint('M', P, Q);

    // Hai dây AB và CD đi qua M
    const hitAB = intersectLineCircle(createLine('AB', M, createPoint('d1', M.x + 1.0, M.y + 1.4)), circle, {idPrefix: 'ab'});
    const hitCD = intersectLineCircle(createLine('CD', M, createPoint('d2', M.x - 1.1, M.y + 1.2)), circle, {idPrefix: 'cd'});

    const A = hitAB[0] ?? rotate(P, 0.8, O);
    const B = hitAB[1] ?? rotate(Q, -0.8, O);
    const C = hitCD[0] ?? rotate(P, -0.6, O);
    const D = hitCD[1] ?? rotate(Q, 0.6, O);

    const linePQ = createLine('PQ', P, Q);
    const X = intersectLines('X', createLine('AD', A, D), linePQ);
    const Y = intersectLines('Y', createLine('BC', B, C), linePQ);

    const mx = computeDistance(M, X).value ?? 0;
    const my = computeDistance(M, Y).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle];
    return {O, P, Q, M, A, B, C, D, X, Y, circle, bounds, mx, my};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'chords',
      left: 'M = \\text{trung điểm }PQ,\\; AB\\cap CD = \\{M\\}',
      relation: '',
      right: '',
      note: 'AD và BC cắt dây PQ lần lượt tại X và Y.',
      delayFrames: 8,
    },
    {
      id: 'butterfly',
      left: 'MX',
      relation: '=',
      right: 'MY',
      note: `Đo trực tiếp bằng fastgeo: MX = ${model.mx.toFixed(3)}, MY = ${model.my.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Con Bướm bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.P} to={model.Q} color={palette[0]} strokeWidth={2.6} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.A} to={model.B} color={palette[2]} strokeWidth={2.2} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[2]} strokeWidth={2.2} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.A} to={model.D} color={palette[1]} strokeWidth={2.2} delayFrames={36} durationFrames={20} />
            <GeoSegment from={model.B} to={model.C} color={palette[1]} strokeWidth={2.2} delayFrames={38} durationFrames={20} />

            <GeoPoint at={model.M} label="M" color={theme.colors.tones.warning.ink} radius={6} delayFrames={14} />
            <GeoPoint at={model.X} label="X" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.Y} label="Y" color={palette[1]} radius={6} delayFrames={44} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Định lý Con Bướm (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>MX = {model.mx.toFixed(4)} = MY ({model.my.toFixed(4)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyButterfly: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Con Bướm (Butterfly)" subtitle="Hai dây AB, CD qua trung điểm M của PQ tạo nên MX = MY" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_BUTTERFLY_DURATION_FRAMES - 50}>
      <OlyButterflyScene />
    </Sequence>
  </VideoStageLayout>
);

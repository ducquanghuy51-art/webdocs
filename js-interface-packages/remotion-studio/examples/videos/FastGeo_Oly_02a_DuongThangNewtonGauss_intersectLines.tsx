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
  GeoLine,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createLine, createMidpoint, createPoint, intersectLines, isCollinear} from 'fastgeo';

export const OLY_NEWTON_GAUSS_DURATION_FRAMES = 230;

const OlyNewtonGaussScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -1.4, 1.5);
    const B = createPoint('B', 1.2, 1.8);
    const C = createPoint('C', 2.2, -1.0);
    const D = createPoint('D', -2.2, -1.2);

    const E = intersectLines('E', createLine('AB', A, B), createLine('CD', C, D));
    const F = intersectLines('F', createLine('AD', A, D), createLine('BC', B, C));

    const M1 = createMidpoint('M1', A, C);
    const M2 = createMidpoint('M2', B, D);
    const M3 = createMidpoint('M3', E, F);

    const ngLine = createLine('NewtonGauss', M1, M3);
    const collinear = isCollinear(M1, M2, M3);

    const bounds: GeoBoundableInput[] = [A, B, C, D, E, F];
    return {A, B, C, D, E, F, M1, M2, M3, ngLine, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'midpts',
      left: 'M_1, M_2, M_3',
      relation: '=',
      right: '\\text{trung điểm } AC, BD, EF',
      note: 'Tứ giác toàn phần ABCDEF có 3 đường chéo AC, BD, EF.',
      delayFrames: 8,
    },
    {
      id: 'ng',
      left: 'M_1, M_2, M_3',
      relation: '\\in',
      right: '\\text{đường thẳng Newton–Gauss}',
      note: `Kiểm chứng bằng fastgeo: isCollinear(M₁, M₂, M₃) = ${String(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa đường thẳng Newton-Gauss bằng fastgeo">
            <GeoSegment from={model.A} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={4} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={6} durationFrames={18} />
            <GeoSegment from={model.A} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={8} durationFrames={18} />
            <GeoSegment from={model.B} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={10} durationFrames={18} />
            <GeoSegment from={model.A} to={model.C} color={palette[0]} dashed strokeWidth={1.7} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.B} to={model.D} color={palette[0]} dashed strokeWidth={1.7} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} dashed strokeWidth={1.7} delayFrames={20} durationFrames={18} />
            <GeoLine line={model.ngLine} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} label="Newton–Gauss" />

            <GeoPoint at={model.M1} label="M₁" color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.M2} label="M₂" color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.M3} label="M₃" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.E} label="E" color={theme.colors.textSecondary} radius={5} delayFrames={12} />
            <GeoPoint at={model.F} label="F" color={theme.colors.textSecondary} radius={5} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.2 Đường thẳng Newton–Gauss (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>M₁, M₂, M₃ thẳng hàng: {String(model.collinear)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyNewtonGauss: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Đường thẳng Newton–Gauss" subtitle="Trung điểm 3 đường chéo của tứ giác toàn phần thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_NEWTON_GAUSS_DURATION_FRAMES - 50}>
      <OlyNewtonGaussScene />
    </Sequence>
  </VideoStageLayout>
);

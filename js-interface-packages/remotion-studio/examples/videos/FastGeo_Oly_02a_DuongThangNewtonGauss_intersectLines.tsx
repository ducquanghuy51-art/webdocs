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
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoLine,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createLine, createMidpoint, createPoint, intersectLines, isCollinear} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_NEWTON_GAUSS_DURATION_FRAMES = 230;

const OlyNewtonGaussScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.7, 1.6);
    const B = createPoint('B', 1.8, -1.9);
    const C = createPoint('C', -0.6, -2.8);
    const D = createPoint('D', -2.5, -2.3);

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
      note: `Kiểm tra số: M₁, M₂, M₃ thẳng hàng là ${yesNo(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Đường thẳng Newton–Gauss'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa đường thẳng Newton-Gauss">
            <GeoSegment from={model.A} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={4} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={6} durationFrames={18} />
            <GeoSegment from={model.A} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={8} durationFrames={18} />
            <GeoSegment from={model.B} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.7} delayFrames={10} durationFrames={18} />
            <GeoSegment from={model.A} to={model.C} color={palette[0]} dashed strokeWidth={1.7} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.B} to={model.D} color={palette[0]} dashed strokeWidth={1.7} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} dashed strokeWidth={1.7} delayFrames={20} durationFrames={18} />
            <GeoLine line={model.ngLine} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} label="Newton–Gauss" labelAt={0.1} />

            <GeoPoint at={model.M1} label="M₁" color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.M2} label="M₂" color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.M3} label="M₃" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.E} label="E" color={theme.colors.textSecondary} radius={5} delayFrames={12} />
            <GeoPoint at={model.F} label="F" color={theme.colors.textSecondary} radius={5} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>M₁, M₂, M₃ thẳng hàng: {yesNo(model.collinear)}</div>
        </>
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

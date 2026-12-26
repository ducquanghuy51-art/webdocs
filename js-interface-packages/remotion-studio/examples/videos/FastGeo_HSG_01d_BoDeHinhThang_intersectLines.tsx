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
import {
  createLine,
  createMidpoint,
  createPoint,
  intersectLines,
  isCollinear,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const HSG_TRAPEZOID_LEMMA_DURATION_FRAMES = 230;

const HsgTrapezoidLemmaScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -1.2, 1.4);
    const B = createPoint('B', 1.3, 1.4);
    const C = createPoint('C', 2.8, -1.6);
    const D = createPoint('D', -2.5, -1.6);

    const O = intersectLines('O', createLine('AC', A, C), createLine('BD', B, D));
    const P = intersectLines('P', createLine('AD', A, D), createLine('BC', B, C));
    const M = createMidpoint('M', A, B);
    const N = createMidpoint('N', C, D);
    const axis = createLine('PM', P, N);
    const collinearAll = isCollinear(P, M, O) && isCollinear(P, O, N);

    const bounds: GeoBoundableInput[] = [A, B, C, D, P];
    return {A, B, C, D, O, P, M, N, axis, bounds, collinearAll};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'points',
      left: 'P = AD\\cap BC,\\; O = AC\\cap BD',
      relation: '',
      right: '',
      note: 'M, N lần lượt là trung điểm hai đáy AB và CD của hình thang ABCD.',
      delayFrames: 8,
    },
    {
      id: 'collinear',
      left: 'P, M, O, N',
      relation: '\\in',
      right: '\\text{một đường thẳng}',
      note: `Bổ đề hình thang: P, M, O, N thẳng hàng là ${yesNo(model.collinearAll)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Bổ đề hình thang'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa bổ đề hình thang">
            <GeoSegment from={model.A} to={model.B} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.P} to={model.D} color={theme.colors.textSecondary} strokeWidth={2.0} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.P} to={model.C} color={theme.colors.textSecondary} strokeWidth={2.0} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.A} to={model.C} color={palette[0]} dashed strokeWidth={1.8} delayFrames={20} durationFrames={20} />
            <GeoSegment from={model.B} to={model.D} color={palette[0]} dashed strokeWidth={1.8} delayFrames={22} durationFrames={20} />
            <GeoLine line={model.axis} color={palette[1]} strokeWidth={2.4} delayFrames={56} durationFrames={22} />

            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.O} label="O" color={palette[0]} radius={6} delayFrames={26} />
            <GeoPoint at={model.N} label="N" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>P, M, O, N thẳng hàng: {yesNo(model.collinearAll)}</div>
        </>
      }
    />
  );
};

export const HsgTrapezoidLemma: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Bổ đề hình thang" subtitle="Giao 2 cạnh bên, giao 2 đường chéo và trung điểm 2 đáy thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_TRAPEZOID_LEMMA_DURATION_FRAMES - 50}>
      <HsgTrapezoidLemmaScene />
    </Sequence>
  </VideoStageLayout>
);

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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createMidpoint, createPoint} from 'fastgeo';
import {ProofScene} from './shared/ProofScene';

export const OLY_HARMONIC_RANGE_DURATION_FRAMES = 220;

const OlyHarmonicRangeScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // Hàng điểm điều hòa (A, B; C, D) = -1: A(-2, 0), B(2, 0), C(1, 0), D(4, 0) -> CA/CB = 3/1, DA/DB = 6/2 = 3
    const A = createPoint('A', -2, 0);
    const B = createPoint('B', 2, 0);
    const C = createPoint('C', 1, 0);
    const D = createPoint('D', 4, 0);
    const I = createMidpoint('I', A, B);
    const O = createPoint('O', 0.2, 2.5); // Tâm chùm điều hòa O(AB; CD)

    const ca = computeDistance(C, A).value ?? 0;
    const cb = computeDistance(C, B).value ?? 1;
    const da = computeDistance(D, A).value ?? 0;
    const db = computeDistance(D, B).value ?? 1;
    const ia = computeDistance(I, A).value ?? 0;
    const ic = computeDistance(I, C).value ?? 0;
    const id = computeDistance(I, D).value ?? 0;

    const bounds: GeoBoundableInput[] = [A, D, O];
    return {A, B, C, D, I, O, bounds, ratio1: ca / cb, ratio2: da / db, iaSq: ia * ia, icId: ic * id};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'cross-ratio',
      left: '(A, B; C, D) = -1',
      relation: '\\iff',
      right: '\\frac{CA}{CB} = \\frac{DA}{DB}',
      note: `CA/CB = ${model.ratio1.toFixed(2)}, DA/DB = ${model.ratio2.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'newton',
      left: 'IA^2',
      relation: '=',
      right: 'IC \\cdot ID',
      note: `Hệ thức Newton (I trung điểm AB): IA² = ${model.iaSq.toFixed(2)}, IC·ID = ${model.icId.toFixed(2)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Hàng điểm & Chùm điều hòa'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa hàng điểm điều hòa và chùm điều hòa">
            <GeoSegment from={model.A} to={model.D} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={20} />
            <GeoSegment from={model.O} to={model.A} color={palette[0]} strokeWidth={2.0} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.O} to={model.B} color={palette[0]} strokeWidth={2.0} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.O} to={model.C} color={palette[1]} strokeWidth={2.0} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.O} to={model.D} color={palette[1]} strokeWidth={2.0} delayFrames={20} durationFrames={20} />

            <GeoPoint at={model.O} label="O" color={palette[2]} radius={6} delayFrames={12} />
            <GeoPoint at={model.A} label="A" color={palette[0]} radius={6} delayFrames={8} />
            <GeoPoint at={model.I} label="I" color={theme.colors.tones.warning.ink} radius={5} delayFrames={40} />
            <GeoPoint at={model.C} label="C" color={palette[1]} radius={6} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={6} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={6} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>CA/CB = DA/DB = {model.ratio1.toFixed(2)} · IA² = IC·ID = {model.iaSq.toFixed(2)}</div>
        </>
      }
    />
  );
};

export const OlyHarmonicRange: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Hàng điểm điều hòa & Chùm điều hòa" subtitle="(A, B; C, D) = −1 & Hệ thức Newton IA² = IC·ID" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_HARMONIC_RANGE_DURATION_FRAMES - 50}>
      <OlyHarmonicRangeScene />
    </Sequence>
  </VideoStageLayout>
);

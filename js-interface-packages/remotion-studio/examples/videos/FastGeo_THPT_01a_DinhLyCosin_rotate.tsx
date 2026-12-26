import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {sideLabelPosition, THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoAngle,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  computeDistance,
  createPoint,
  createTriangle,
  rotate,
} from 'fastgeo';

export const THPT_COSINE_LAW_DURATION_FRAMES = 220;

const ThptCosineLawScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const angleADeg = interpolate(frame, [65, 145], [48, 108], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const A = createPoint('Ab', -1.8, -1.3);
    const C = createPoint('Cb', 2.6, -1.3);
    const B1 = rotate(createPoint('B1b', 1.4, -1.3), (48 * Math.PI) / 180, A);
    const B2 = rotate(createPoint('B2b', 1.4, -1.3), (108 * Math.PI) / 180, A);
    return [createTriangle('Tb1', A, B1, C), createTriangle('Tb2', A, B2, C)];
  }, []);

  const model = useMemo(() => {
    const A = createPoint('A', -1.8, -1.3);
    const C = createPoint('C', 2.6, -1.3);
    const B = rotate(createPoint('B0', A.x + 3.2, A.y), (angleADeg * Math.PI) / 180, A);
    const triangle = createTriangle('ABC', A, B, C);

    const a = computeDistance(B, C).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const c = computeDistance(A, B).value ?? 0;
    const radA = computeAngle(B, A, C, {unit: 'rad'}).value ?? 0;
    const degA = (radA * 180) / Math.PI;
    const rhs = b * b + c * c - 2 * b * c * Math.cos(radA);

    return {A, B, C, triangle, a, b, c, degA, aSq: a * a, rhs};
  }, [angleADeg]);

  const steps: ThptStep[] = [
    {
      latex: 'a^2 = b^2 + c^2 - 2bc\\cos A',
      note: 'Bình phương một cạnh tính được từ hai cạnh kia và góc xen giữa.',
      delayFrames: 8,
    },
    {
      latex: `a^2 \\approx ${model.aSq.toFixed(2)},\\quad a \\approx ${model.a.toFixed(2)}`,
      note: `b = ${model.b.toFixed(2)}, c = ${model.c.toFixed(2)}, góc A = ${model.degA.toFixed(1)}°. Góc A càng lớn thì cạnh a càng dài.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Hệ thức lượng trong tam giác"
      title="Định lý Cosin"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={unionBounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa định lý Cosin trong tam giác thường"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoAngle vertex={model.A} rayA={model.C} rayB={model.B} color={palette[1]} delayFrames={20} />

            <GeoPoint at={model.A} label="A" labelAngleDeg={215} color={palette[1]} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={100} color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={-35} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            {(
              [['a', model.B, model.C], ['b', model.C, model.A], ['c', model.A, model.B]] as const
            ).map(([name, from, to]) => (
              <GeoPoint
                key={name}
                at={createPoint(`side_${name}`, ...sideLabelPosition(from, to, [model.A, model.B, model.C]))}
                label={name}
                radius={0}
                labelDistance={0}
                delayFrames={26}
              />
            ))}
          </GeometryCanvas>
      }
    />
  );
};

export const ThptCosineLaw: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Cosin"
        subtitle="a² = b² + c² − 2bc·cos A"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_COSINE_LAW_DURATION_FRAMES - 50}>
      <ThptCosineLawScene />
    </Sequence>
  </VideoStageLayout>
);

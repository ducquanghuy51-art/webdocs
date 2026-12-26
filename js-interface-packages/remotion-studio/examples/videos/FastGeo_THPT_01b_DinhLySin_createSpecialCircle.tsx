import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {sideLabelPosition, THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoAngle,
  GeoCircle,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  computeDistance,
  createPoint,
  createSpecialCircle,
  createTriangle,
} from 'fastgeo';

export const THPT_SINE_LAW_DURATION_FRAMES = 220;

const ThptSineLawScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.4);
    const C = createPoint('C', 2.4, -1.2);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');

    const a = computeDistance(B, C).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const c = computeDistance(A, B).value ?? 0;
    const angA = computeAngle(B, A, C, {unit: 'rad'}).value ?? 1;
    const angB = computeAngle(A, B, C, {unit: 'rad'}).value ?? 1;
    const angC = computeAngle(A, C, B, {unit: 'rad'}).value ?? 1;

    const bounds: GeoBoundableInput[] = [triangle, circum];
    return {
      A,
      B,
      C,
      O: circum.center,
      R: circum.radius,
      triangle,
      circum,
      bounds,
      ratioA: a / Math.sin(angA),
      ratioB: b / Math.sin(angB),
      ratioC: c / Math.sin(angC),
      twoR: 2 * circum.radius,
    };
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
      note: 'Tỉ số giữa mỗi cạnh và sin góc đối diện bằng đường kính đường tròn ngoại tiếp.',
      delayFrames: 8,
    },
    {
      latex: `2R \\approx ${model.twoR.toFixed(2)}`,
      note: `a/sin A = ${model.ratioA.toFixed(2)}, b/sin B = ${model.ratioB.toFixed(2)}, c/sin C = ${model.ratioC.toFixed(2)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Hệ thức lượng trong tam giác"
      title="Định lý Sin"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa định lý Sin và bán kính ngoại tiếp R"
          >
            <GeoCircle circle={model.circum} stroke={palette[1]} strokeWidth={2.2} delayFrames={4} durationFrames={26} label="(O; R)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={12} durationFrames={24} />
            <GeoSegment from={model.O} to={model.A} color={palette[1]} dashed strokeWidth={1.8} delayFrames={42} durationFrames={20} />

            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[0]} delayFrames={24} />
            <GeoPoint at={model.O} label="O" color={palette[1]} radius={5} delayFrames={16} />
            <GeoPoint at={model.A} label="A" labelAngleDeg={90} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={215} color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={-35} color={theme.colors.textPrimary} radius={6} delayFrames={16} />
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

export const ThptSineLaw: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Sin"
        subtitle="a/sin A = b/sin B = c/sin C = 2R"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_SINE_LAW_DURATION_FRAMES - 50}>
      <ThptSineLawScene />
    </Sequence>
  </VideoStageLayout>
);

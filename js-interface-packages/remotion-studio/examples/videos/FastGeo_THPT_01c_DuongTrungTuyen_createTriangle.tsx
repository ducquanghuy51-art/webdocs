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
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createMidpoint,
  createPoint,
  createTriangle,
} from 'fastgeo';

export const THPT_MEDIAN_FORMULA_DURATION_FRAMES = 220;

const ThptMedianFormulaScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.8, 2.5);
    const B = createPoint('B', -2.7, -1.4);
    const C = createPoint('C', 2.8, -1.4);
    const triangle = createTriangle('ABC', A, B, C);
    const Ma = createMidpoint('Ma', B, C);

    const a = computeDistance(B, C).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const c = computeDistance(A, B).value ?? 0;
    const ma = computeDistance(A, Ma).value ?? 0;
    const formulaVal = (2 * (b * b + c * c) - a * a) / 4;

    const bounds: GeoBoundableInput[] = [triangle];
    return {A, B, C, Ma, triangle, bounds, a, b, c, ma, maSq: ma * ma, formulaVal};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: 'm_a^2 = \\frac{2(b^2 + c^2) - a^2}{4}',
      note: 'M là trung điểm BC, AM là trung tuyến ứng với cạnh a.',
      delayFrames: 8,
    },
    {
      latex: `AM^2 = m_a^2 \\approx ${model.maSq.toFixed(2)}`,
      note: `a = ${model.a.toFixed(2)}, b = ${model.b.toFixed(2)}, c = ${model.c.toFixed(2)}, suy ra AM = ${model.ma.toFixed(2)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Hệ thức lượng trong tam giác"
      title="Công thức đường trung tuyến"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa công thức đường trung tuyến"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.A} to={model.Ma} color={palette[1]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />

            <GeoPoint at={model.A} label="A" labelAngleDeg={90} color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={215} color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={-35} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.Ma} label="M" labelAngleDeg={40} color={palette[1]} radius={6} delayFrames={24} />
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

export const ThptMedianFormula: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Công thức đường trung tuyến"
        subtitle="mₐ² = (2(b² + c²) − a²) / 4"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_MEDIAN_FORMULA_DURATION_FRAMES - 50}>
      <ThptMedianFormulaScene />
    </Sequence>
  </VideoStageLayout>
);

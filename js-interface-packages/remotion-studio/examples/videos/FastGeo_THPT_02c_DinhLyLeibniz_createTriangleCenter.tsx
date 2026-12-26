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
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createPoint,
  createTriangle,
  createTriangleCenter,
} from 'fastgeo';

export const THPT_LEIBNIZ_DURATION_FRAMES = 220;

const ThptLeibnizScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const mx = interpolate(frame, [65, 145], [-2.8, 2.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const A = createPoint('Ab', -0.6, 2.2);
    const B = createPoint('Bb', -2.4, -1.3);
    const C = createPoint('Cb', 2.4, -1.1);
    const M1 = createPoint('M1b', -2.8, 1.4);
    const M2 = createPoint('M2b', 2.4, 1.4);
    return [createTriangle('Tb', A, B, C), M1, M2];
  }, []);

  const model = useMemo(() => {
    const A = createPoint('A', -0.6, 2.2);
    const B = createPoint('B', -2.4, -1.3);
    const C = createPoint('C', 2.4, -1.1);
    const M = createPoint('M', mx, 1.4);
    const triangle = createTriangle('ABC', A, B, C);
    const G = createTriangleCenter('G', triangle, 'centroid');

    const ma = computeDistance(M, A).value ?? 0;
    const mb = computeDistance(M, B).value ?? 0;
    const mc = computeDistance(M, C).value ?? 0;
    const mg = computeDistance(M, G).value ?? 0;
    const ga = computeDistance(G, A).value ?? 0;
    const gb = computeDistance(G, B).value ?? 0;
    const gc = computeDistance(G, C).value ?? 0;

    const lhs = ma * ma + mb * mb + mc * mc;
    const rhs = 3 * mg * mg + ga * ga + gb * gb + gc * gc;

    return {A, B, C, M, G, triangle, lhs, rhs, mg};
  }, [mx]);

  const steps: ThptStep[] = [
    {
      latex: '\\begin{aligned} & MA^2 + MB^2 + MC^2 \\\\ &= 3MG^2 + GA^2 + GB^2 + GC^2 \\end{aligned}',
      note: 'G là trọng tâm, M là điểm bất kỳ.',
      delayFrames: 8,
    },
    {
      latex: `${model.lhs.toFixed(2)} = ${model.rhs.toFixed(2)}`,
      note: `M di chuyển, MG = ${model.mg.toFixed(2)}: hai vế luôn bằng nhau.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Vectơ trong mặt phẳng"
      title="Định lý Leibniz"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={unionBounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa định lý Leibniz"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.M} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.M} to={model.B} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.M} to={model.C} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={20} durationFrames={20} />
            <GeoSegment from={model.M} to={model.G} color={palette[1]} strokeWidth={2.8} delayFrames={26} durationFrames={22} />

            <GeoPoint at={model.A} label="A" labelAngleDeg={90} color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={215} color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={-35} color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.G} label="G" color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptLeibnizTheorem: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Leibniz"
        subtitle="MA² + MB² + MC² = 3MG² + GA² + GB² + GC²"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_LEIBNIZ_DURATION_FRAMES - 50}>
      <ThptLeibnizScene />
    </Sequence>
  </VideoStageLayout>
);

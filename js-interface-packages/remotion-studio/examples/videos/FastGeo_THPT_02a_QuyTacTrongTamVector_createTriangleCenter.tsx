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
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoPolygon,
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createPoint,
  createTriangle,
  createTriangleCenter,
  createVector,
} from 'fastgeo';

export const THPT_CENTROID_VECTOR_DURATION_FRAMES = 230;

const ThptCentroidVectorScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.6, 2.3);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const M = createPoint('M', -2.8, 1.5);
    const triangle = createTriangle('ABC', A, B, C);
    const G = createTriangleCenter('G', triangle, 'centroid');

    const vGA = createVector('GA', A.x - G.x, A.y - G.y, {origin: G});
    const vGB = createVector('GB', B.x - G.x, B.y - G.y, {origin: G});
    const vGC = createVector('GC', C.x - G.x, C.y - G.y, {origin: G});
    const vMG = createVector('MG', G.x - M.x, G.y - M.y, {origin: M});

    const sumG = Math.hypot(vGA.dx + vGB.dx + vGC.dx, vGA.dy + vGB.dy + vGC.dy);
    const sumMx = (A.x - M.x) + (B.x - M.x) + (C.x - M.x);
    const sumMy = (A.y - M.y) + (B.y - M.y) + (C.y - M.y);

    const bounds: GeoBoundableInput[] = [triangle, M, G];
    return {A, B, C, M, G, triangle, vGA, vGB, vGC, vMG, bounds, sumG, sumMx, sumMy};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}',
      note: 'G là trọng tâm tam giác ABC.',
      delayFrames: 8,
    },
    {
      latex: '\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}',
      note: 'Đúng với mọi điểm M trong mặt phẳng.',
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Vectơ trong mặt phẳng"
      title="Quy tắc trọng tâm"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa quy tắc trọng tâm vector"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} />
            <GeoVector vector={model.vGA} color={palette[0]} strokeWidth={2.5} delayFrames={16} durationFrames={20} label="GA" />
            <GeoVector vector={model.vGB} color={palette[0]} strokeWidth={2.5} delayFrames={20} durationFrames={20} label="GB" />
            <GeoVector vector={model.vGC} color={palette[0]} strokeWidth={2.5} delayFrames={24} durationFrames={20} label="GC" />
            <GeoVector vector={model.vMG} color={palette[1]} strokeWidth={2.8} delayFrames={58} durationFrames={22} label="MG" />

            <GeoPoint at={model.A} label="A" labelAngleDeg={90} color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={215} color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={-35} color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.G} label="G" labelAngleDeg={20} color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" labelAngleDeg={135} color={palette[1]} radius={6} delayFrames={54} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptCentroidVector: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Quy tắc trọng tâm (Vector)"
        subtitle="GA + GB + GC = 0 & MA + MB + MC = 3MG"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_CENTROID_VECTOR_DURATION_FRAMES - 50}>
      <ThptCentroidVectorScene />
    </Sequence>
  </VideoStageLayout>
);

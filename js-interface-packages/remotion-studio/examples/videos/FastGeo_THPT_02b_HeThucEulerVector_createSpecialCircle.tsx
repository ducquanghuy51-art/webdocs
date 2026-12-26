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
  GeoCircle,
  GeoPolygon,
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  createVector,
} from 'fastgeo';

export const THPT_EULER_VECTOR_DURATION_FRAMES = 230;

const ThptEulerVectorScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.2);
    const C = createPoint('C', 2.4, -0.9);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const O = circum.center;
    const G = createTriangleCenter('G', triangle, 'centroid');
    const H = createTriangleCenter('H', triangle, 'orthocenter');

    const vOA = createVector('OA', A.x - O.x, A.y - O.y, {origin: O});
    const vOB = createVector('OB', B.x - O.x, B.y - O.y, {origin: O});
    const vOC = createVector('OC', C.x - O.x, C.y - O.y, {origin: O});
    const vOG = createVector('OG', G.x - O.x, G.y - O.y, {origin: O});
    const vOH = createVector('OH', H.x - O.x, H.y - O.y, {origin: O});

    const bounds: GeoBoundableInput[] = [triangle, circum, H];
    return {A, B, C, O, G, H, triangle, circum, vOA, vOB, vOC, vOG, vOH, bounds};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '\\overrightarrow{OH} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}',
      note: 'O là tâm đường tròn ngoại tiếp, H là trực tâm.',
      delayFrames: 8,
    },
    {
      latex: '\\overrightarrow{OH} = 3\\overrightarrow{OG}',
      note: 'G là trọng tâm, nên O, G, H thẳng hàng (đường thẳng Euler).',
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Vectơ trong mặt phẳng"
      title="Hệ thức Euler"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa hệ thức Euler vector OH = OA + OB + OC = 3OG"
          >
            <GeoCircle circle={model.circum} stroke={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={8} durationFrames={24} />
            <GeoVector vector={model.vOA} color={palette[0]} strokeWidth={2} delayFrames={16} durationFrames={20} />
            <GeoVector vector={model.vOB} color={palette[0]} strokeWidth={2} delayFrames={18} durationFrames={20} />
            <GeoVector vector={model.vOC} color={palette[0]} strokeWidth={2} delayFrames={20} durationFrames={20} />
            <GeoVector vector={model.vOG} color={palette[2]} strokeWidth={3} delayFrames={52} durationFrames={20} />
            <GeoVector vector={model.vOH} color={palette[1]} strokeWidth={2.6} dashed delayFrames={62} durationFrames={22} />

            <GeoPoint at={model.O} label="O" labelAngleDeg={-60} color={palette[2]} radius={6} delayFrames={12} />
            <GeoPoint at={model.G} label="G" labelAngleDeg={10} color={palette[2]} radius={6} delayFrames={52} />
            <GeoPoint at={model.H} label="H" labelAngleDeg={140} color={palette[1]} radius={6} delayFrames={62} />
            {(['A', 'B', 'C'] as const).map((name) => (
              <GeoPoint key={name} at={model[name]} label={name} labelAngleDeg={name === 'A' ? 100 : name === 'B' ? 215 : -20} color={theme.colors.textPrimary} radius={5} />
            ))}
          </GeometryCanvas>
      }
    />
  );
};

export const ThptEulerVector: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hệ thức Euler (Vector)"
        subtitle="OH = OA + OB + OC = 3OG"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_EULER_VECTOR_DURATION_FRAMES - 50}>
      <ThptEulerVectorScene />
    </Sequence>
  </VideoStageLayout>
);

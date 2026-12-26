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
  GeoAngle,
  GeoSegment,
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  computeDotProduct,
  createLine,
  createPoint,
  createVector,
  projectPointOnLine,
} from 'fastgeo';

export const THPT_DOT_PRODUCT_DURATION_FRAMES = 230;

const ThptDotProductScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', -1.8, -1.0);
    const U = createPoint('U', 2.4, -0.4);
    const V = createPoint('V', 0.4, 2.2);
    const W = createPoint('W', -2.4, 3.2); // Vuông góc với OU vì (-0.6, 4.2)·(4.2, 0.6) = 0

    const vecU = createVector('u', U.x - O.x, U.y - O.y, {origin: O});
    const vecV = createVector('v', V.x - O.x, V.y - O.y, {origin: O});
    const vecW = createVector('w', W.x - O.x, W.y - O.y, {origin: O});

    const projV = projectPointOnLine('H', V, createLine('OU', O, U));
    const dotUV = computeDotProduct(vecU, vecV).value ?? 0;
    const dotUW = computeDotProduct(vecU, vecW).value ?? 0;
    const angUV = computeAngle(U, O, V, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [O, U, V, W];
    return {O, U, V, W, projV, vecU, vecV, vecW, bounds, dotUV, dotUW, angUV};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '\\vec{u} \\cdot \\vec{v} = \\lvert\\vec{u}\\rvert\\,\\lvert\\vec{v}\\rvert\\cos(\\vec{u},\\vec{v})',
      note: `u·v ≈ ${model.dotUV.toFixed(2)}, góc giữa hai vectơ ${model.angUV.toFixed(1)}°. OH là hình chiếu của v lên giá của u.`,
      delayFrames: 8,
    },
    {
      latex: '\\vec{u} \\perp \\vec{w} \\iff \\vec{u} \\cdot \\vec{w} = 0',
      note: `Với u, w khác vectơ không. Trên hình u·w = ${Math.abs(model.dotUW).toFixed(2)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Vectơ trong mặt phẳng"
      title="Tích vô hướng"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa tích vô hướng và chiếu vuông góc"
          >
            <GeoSegment from={model.V} to={model.projV} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={24} durationFrames={20} />
            <GeoVector vector={model.vecU} color={palette[0]} strokeWidth={2.8} delayFrames={6} durationFrames={22} label="u" />
            <GeoVector vector={model.vecV} color={palette[1]} strokeWidth={2.8} delayFrames={14} durationFrames={22} label="v" />
            <GeoVector vector={model.vecW} color={palette[2]} strokeWidth={2.6} delayFrames={58} durationFrames={22} label="w" />

            <GeoAngle vertex={model.O} rayA={model.U} rayB={model.V} color={palette[1]} delayFrames={22} />
            <GeoAngle vertex={model.O} rayA={model.U} rayB={model.W} color={palette[2]} isRightAngle delayFrames={66} />
            <GeoAngle vertex={model.projV} rayA={model.V} rayB={model.O} color={theme.colors.textSecondary} isRightAngle delayFrames={30} />

            <GeoPoint at={model.O} label="O" labelAngleDeg={215} color={theme.colors.textPrimary} radius={5} delayFrames={6} />
            <GeoPoint at={model.projV} label="H" labelAngleDeg={-70} color={theme.colors.textSecondary} radius={5} delayFrames={28} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptDotProductProjection: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tích vô hướng & Chiếu vuông góc"
        subtitle="u·v = |u||v|cos(u, v) và điều kiện vuông góc u·w = 0"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_DOT_PRODUCT_DURATION_FRAMES - 50}>
      <ThptDotProductScene />
    </Sequence>
  </VideoStageLayout>
);

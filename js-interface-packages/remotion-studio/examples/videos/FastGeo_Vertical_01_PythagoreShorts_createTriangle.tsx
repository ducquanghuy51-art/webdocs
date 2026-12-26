import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoTitleCard,
} from '@lib/primitives';
import {
  VideoVerticalShortStage,
} from '@lib/video';
import {
  GeoAngle,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createPoint, createTriangle} from 'fastgeo';

export const VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES = 180;

const VerticalPythagoreScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 0, 3);
    const C = createPoint('C', 4, 0);
    const triangle = createTriangle('ABC', A, B, C);
    const c = computeDistance(A, B).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const a = computeDistance(B, C).value ?? 0;
    const bounds: GeoBoundableInput[] = [triangle];
    return {A, B, C, triangle, bounds, a, b, c};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'pyth-1',
      left: 'a^2 + b^2',
      relation: '=',
      right: 'c^2',
      note: `3² + 4² = ${model.c ** 2 + model.b ** 2} = 5² (${model.a ** 2}).`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'pyth-2',
      left: 'BC',
      relation: '=',
      right: '\\sqrt{3^2 + 4^2} = 5',
      note: 'Tự động né vùng HUD của TikTok / Reels / Shorts.',
      accent: 'result',
      delayFrames: 50,
    },
  ];

  return (
    <SplitFrame
      direction="column"
      portraitRatio={[1.15, 1]}
      gap={16}
      primary={
        <Fade inFrames={10}>
          <GeometryCanvas
            entities={model.bounds}
            width={760}
            height={520}
            ariaLabel="Minh họa Pythagore định dạng dọc 9:16 cho TikTok, Reels và Shorts"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={3} delayFrames={4} durationFrames={22} />
            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[1]} isRightAngle delayFrames={16} />
            <GeoPoint at={model.A} label="A" color={palette[1]} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B (3)" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C (4)" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <AlgStepDerivation steps={steps} fontSize={28} alignRelations={false} focusMode="active-bright" />
      }
    />
  );
};

export const VerticalPythagoreShorts: React.FC = () => (
  <VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Định lý Pythagore trong 6 giây">
    <Sequence from={0} durationInFrames={40}>
      <VideoTitleCard
        title="Pythagore 3–4–5"
        subtitle="Định dạng dọc 9:16 (TikTok · Shorts · Reels)"
        fadeInFrames={12}
        outFrames={8}
        totalFrames={40}
      />
    </Sequence>
    <Sequence from={40} durationInFrames={VERTICAL_PYTHAGORE_SHORTS_DURATION_FRAMES - 40}>
      <VerticalPythagoreScene />
    </Sequence>
  </VideoVerticalShortStage>
);

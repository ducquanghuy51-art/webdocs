import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  Fade,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoCircle,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createPoint,
  createTriangle,
  rotate,
} from 'fastgeo';

export const THCS_INEQUALITY_DURATION_FRAMES = 220;

const ThcsInequalityScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  // Điểm A di chuyển trên đường tròn tâm B bán kính c = 3.0 để minh họa độ dài b = AC thay đổi
  const angleDeg = interpolate(frame, [65, 145], [32, 118], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const B = createPoint('Bb', -2.0, -0.8);
    const C = createPoint('Cb', 3.0, -0.8);
    const circB = createCircle('cBb', B, 3.0);
    return [B, C, circB];
  }, []);

  const model = useMemo(() => {
    const B = createPoint('B', -2.0, -0.8);
    const C = createPoint('C', 3.0, -0.8);
    const cLen = 3.0;
    const circleB = createCircle('cB', B, cLen);
    const A = rotate(createPoint('A0', B.x + cLen, B.y), (angleDeg * Math.PI) / 180, B);
    const triangle = createTriangle('ABC', A, B, C);

    const a = computeDistance(B, C).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const c = computeDistance(A, B).value ?? 0;

    return {
      A,
      B,
      C,
      triangle,
      circleB,
      a,
      b,
      c,
      diff: Math.abs(b - c),
      sum: b + c,
    };
  }, [angleDeg]);

  const steps: DerivationStep[] = [
    {
      id: 'sides',
      left: 'a = BC,\\; b = AC,\\; c = AB',
      relation: '',
      right: '',
      note: `Với a = ${model.a.toFixed(2)}, c = ${model.c.toFixed(2)}, khi A quay quanh B thì b = ${model.b.toFixed(2)} thay đổi.`,
      delayFrames: 8,
    },
    {
      id: 'upper',
      left: 'a',
      relation: '<',
      right: 'b + c',
      note: `Tổng hai cạnh luôn lớn hơn cạnh thứ ba: ${model.a.toFixed(2)} < ${model.sum.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'lower',
      left: '\\lvert b - c \\rvert < a',
      relation: '<',
      right: 'b + c',
      note: `Bất đẳng thức tam giác: ${model.diff.toFixed(2)} < ${model.a.toFixed(2)} < ${model.sum.toFixed(2)}.`,
      accent: 'result',
      delayFrames: 82,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={unionBounds}
            width={920}
            height={720}
            ariaLabel="Minh họa bất đẳng thức tam giác bằng fastgeo"
          >
            <GeoCircle circle={model.circleB} stroke={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={8} durationFrames={24} label="(B; c)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />

            <GeoPoint at={model.A} label={`A (b=${model.b.toFixed(2)})`} color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Bất đẳng thức tam giác (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                |b − c| = {model.diff.toFixed(2)} &lt; a = {model.a.toFixed(2)} &lt; b + c = {model.sum.toFixed(2)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsTriangleInequality: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Bất đẳng thức tam giác"
        subtitle="|b − c| < a < b + c"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_INEQUALITY_DURATION_FRAMES - 50}>
      <ThcsInequalityScene />
    </Sequence>
  </VideoStageLayout>
);

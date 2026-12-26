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
  GeoAngle,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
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

  const steps: DerivationStep[] = [
    {
      id: 'formula',
      left: 'a^2',
      relation: '=',
      right: 'b^2 + c^2 - 2bc\\cos A',
      note: 'Định lý Cosin liên hệ 3 cạnh của tam giác thường với cosin góc xen giữa.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'verify',
      left: `BC^2 = ${model.aSq.toFixed(2)}`,
      relation: '=',
      right: `${model.rhs.toFixed(2)}`,
      note: `Với b = ${model.b.toFixed(2)}, c = ${model.c.toFixed(2)}, ∠A = ${model.degA.toFixed(1)}° → a = ${model.a.toFixed(2)}.`,
      accent: 'result',
      delayFrames: 64,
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
            ariaLabel="Minh họa định lý Cosin trong tam giác thường bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoAngle vertex={model.A} rayA={model.C} rayB={model.B} color={palette[1]} label="A" delayFrames={20} />

            <GeoPoint at={model.A} label="A" color={palette[1]} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label={`B (c=${model.c.toFixed(1)})`} color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label={`C (b=${model.b.toFixed(1)})`} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.1 Định lý Cosin (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                a² = {model.aSq.toFixed(2)} = b² + c² − 2bc·cos({model.degA.toFixed(1)}°) = {model.rhs.toFixed(2)}
              </strong>
            </div>
          </Fade>
        </div>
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

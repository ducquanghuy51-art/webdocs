import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoAngle,
  GeoCircle,
  GeoPolygon,
  GeoSegment,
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

  const steps: DerivationStep[] = [
    {
      id: 'sine-law',
      left: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}',
      relation: '=',
      right: '2R',
      note: 'Tỉ số giữa mỗi cạnh và sin góc đối diện luôn bằng đường kính đường tròn ngoại tiếp.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'verify',
      left: `2R = ${model.twoR.toFixed(2)}`,
      relation: '=',
      right: `${model.ratioA.toFixed(2)}`,
      note: `a/sinA = ${model.ratioA.toFixed(2)}, b/sinB = ${model.ratioB.toFixed(2)}, c/sinC = ${model.ratioC.toFixed(2)}.`,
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
            entities={model.bounds}
            width={920}
            height={720}
            ariaLabel="Minh họa định lý Sin và bán kính ngoại tiếp R bằng fastgeo"
          >
            <GeoCircle circle={model.circum} stroke={palette[1]} strokeWidth={2.2} delayFrames={4} durationFrames={26} label="(O; R)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={12} durationFrames={24} />
            <GeoSegment from={model.O} to={model.A} color={palette[1]} dashed strokeWidth={1.8} delayFrames={42} durationFrames={20} />

            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[0]} label="A" delayFrames={24} />
            <GeoPoint at={model.O} label="O" color={palette[1]} radius={5} delayFrames={16} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={16} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.1 Định lý Sin (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                a/sinA = b/sinB = c/sinC = {model.ratioA.toFixed(3)} (= 2R = {model.twoR.toFixed(3)})
              </strong>
            </div>
          </Fade>
        </div>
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

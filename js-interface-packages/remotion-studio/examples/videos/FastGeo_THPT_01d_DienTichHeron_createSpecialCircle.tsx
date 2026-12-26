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
  GeoCircle,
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
  computePolygonArea,
  createPoint,
  createSpecialCircle,
  createTriangle,
} from 'fastgeo';

export const THPT_AREA_HERON_DURATION_FRAMES = 230;

const ThptAreaHeronScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.4);
    const B = createPoint('B', -2.6, -1.4);
    const C = createPoint('C', 2.7, -1.2);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const incircle = createSpecialCircle('incircle', triangle, 'incircle');

    const a = computeDistance(B, C).value ?? 0;
    const b = computeDistance(A, C).value ?? 0;
    const c = computeDistance(A, B).value ?? 0;
    const p = 0.5 * (a + b + c);
    const angC = computeAngle(A, C, B, {unit: 'rad'}).value ?? 0;

    const sPoly = computePolygonArea([A, B, C]).value ?? 0;
    const sSin = 0.5 * a * b * Math.sin(angC);
    const sR = (a * b * c) / (4 * circum.radius);
    const spr = p * incircle.radius;
    const sHeron = Math.sqrt(p * (p - a) * (p - b) * (p - c));

    const bounds: GeoBoundableInput[] = [triangle, circum, incircle];
    return {A, B, C, triangle, circum, incircle, bounds, sPoly, sSin, sR, spr, sHeron};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'sin-R',
      left: 'S',
      relation: '=',
      right: '\\frac{1}{2}ab\\sin C = \\frac{abc}{4R}',
      note: `1/2·ab·sinC = ${model.sSin.toFixed(2)}, abc/(4R) = ${model.sR.toFixed(2)}.`,
      delayFrames: 8,
    },
    {
      id: 'pr',
      left: 'S',
      relation: '=',
      right: 'p \\cdot r',
      note: `Theo bán kính nội tiếp r: p·r = ${model.spr.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 48,
    },
    {
      id: 'heron',
      left: 'S',
      relation: '=',
      right: '\\sqrt{p(p-a)(p-b)(p-c)}',
      note: `Công thức Heron: S = ${model.sHeron.toFixed(2)} (khớp computePolygonArea = ${model.sPoly.toFixed(2)}).`,
      accent: 'result',
      delayFrames: 88,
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
            ariaLabel="Minh họa các công thức diện tích tam giác và Heron bằng fastgeo"
          >
            <GeoCircle circle={model.circum} stroke={palette[2]} dashed strokeWidth={1.8} delayFrames={8} durationFrames={24} label="(O; R)" />
            <GeoCircle circle={model.incircle} stroke={palette[1]} strokeWidth={2.1} delayFrames={42} durationFrames={24} label="(I; r)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={96} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.1 Diện tích tam giác &amp; Heron (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                S = {model.sPoly.toFixed(3)} = p·r ({model.spr.toFixed(3)}) = Heron ({model.sHeron.toFixed(3)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptAreaHeron: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Công thức diện tích & Heron"
        subtitle="S = ½ab sinC = abc/(4R) = pr = √(p(p−a)(p−b)(p−c))"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_AREA_HERON_DURATION_FRAMES - 50}>
      <ThptAreaHeronScene />
    </Sequence>
  </VideoStageLayout>
);

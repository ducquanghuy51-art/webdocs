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
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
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

  const steps: DerivationStep[] = [
    {
      id: 'formula',
      left: 'm_a^2',
      relation: '=',
      right: '\\frac{2(b^2 + c^2) - a^2}{4}',
      note: 'Công thức tính độ dài đường trung tuyến xuất phát từ đỉnh A.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'verify',
      left: `AM_a^2 = ${model.maSq.toFixed(2)}`,
      relation: '=',
      right: `${model.formulaVal.toFixed(2)}`,
      note: `a = ${model.a.toFixed(2)}, b = ${model.b.toFixed(2)}, c = ${model.c.toFixed(2)} → m_a = ${model.ma.toFixed(2)}.`,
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
            ariaLabel="Minh họa công thức đường trung tuyến bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.A} to={model.Ma} color={palette[1]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.Ma} label="Ma" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.1 Công thức đường trung tuyến (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                mₐ² = {model.maSq.toFixed(3)} = (2(b²+c²) − a²)/4 = {model.formulaVal.toFixed(3)}
              </strong>
            </div>
          </Fade>
        </div>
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

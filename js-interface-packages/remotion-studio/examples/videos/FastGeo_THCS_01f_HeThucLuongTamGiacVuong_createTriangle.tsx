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
  createLine,
  createPoint,
  createTriangle,
  projectPointOnLine,
} from 'fastgeo';

export const THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES = 240;

const ThcsRightTriangleMetricsScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 0, 3);
    const C = createPoint('C', 4, 0);
    const triangle = createTriangle('ABC', A, B, C);
    const H = projectPointOnLine('H', A, createLine('BC', B, C));

    const c = computeDistance(A, B).value ?? 0; // 3
    const b = computeDistance(A, C).value ?? 0; // 4
    const a = computeDistance(B, C).value ?? 0; // 5
    const h = computeDistance(A, H).value ?? 0; // 2.4
    const cPrime = computeDistance(B, H).value ?? 0; // 1.8
    const bPrime = computeDistance(C, H).value ?? 0; // 3.2

    const bounds: GeoBoundableInput[] = [triangle, H];
    return {A, B, C, H, triangle, bounds, a, b, c, h, bPrime, cPrime};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'ht1',
      left: 'AB^2',
      relation: '=',
      right: 'BC \\cdot BH',
      note: `AB² = ${(model.c ** 2).toFixed(2)} = BC·BH (${(model.a * model.cPrime).toFixed(2)}).`,
      delayFrames: 8,
    },
    {
      id: 'ht2',
      left: 'AH^2',
      relation: '=',
      right: 'BH \\cdot CH',
      note: `AH² = ${(model.h ** 2).toFixed(2)} = BH·CH (${(model.cPrime * model.bPrime).toFixed(2)}).`,
      delayFrames: 42,
    },
    {
      id: 'ht3',
      left: 'AB \\cdot AC',
      relation: '=',
      right: 'BC \\cdot AH',
      note: `AB·AC = ${(model.b * model.c).toFixed(2)} = BC·AH (${(model.a * model.h).toFixed(2)}).`,
      accent: 'highlight',
      delayFrames: 78,
    },
    {
      id: 'ht4',
      left: '\\frac{1}{AH^2}',
      relation: '=',
      right: '\\frac{1}{AB^2} + \\frac{1}{AC^2}',
      note: `Nghịch đảo bình phương đường cao = ${(1 / model.h ** 2).toFixed(4)} = ${(1 / model.c ** 2 + 1 / model.b ** 2).toFixed(4)}.`,
      accent: 'result',
      delayFrames: 112,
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
            ariaLabel="Minh họa 4 hệ thức lượng trong tam giác vuông bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.A} to={model.H} color={palette[1]} strokeWidth={2.6} delayFrames={20} durationFrames={22} />
            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={theme.colors.textSecondary} isRightAngle delayFrames={14} />
            <GeoAngle vertex={model.H} rayA={model.A} rayB={model.C} color={palette[1]} isRightAngle delayFrames={28} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.H} label="H" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={120} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Hệ thức lượng trong tam giác vuông (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                h = {model.h.toFixed(2)}, c&apos; = BH = {model.cPrime.toFixed(2)}, b&apos; = CH = {model.bPrime.toFixed(2)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsRightTriangleMetrics: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hệ thức lượng trong tam giác vuông"
        subtitle="Bốn hệ thức giữa cạnh, đường cao và hình chiếu"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_RIGHT_TRIANGLE_METRICS_DURATION_FRAMES - 50}>
      <ThcsRightTriangleMetricsScene />
    </Sequence>
  </VideoStageLayout>
);

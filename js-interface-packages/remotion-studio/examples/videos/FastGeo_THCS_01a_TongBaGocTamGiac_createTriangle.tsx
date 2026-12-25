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
  GeoLine,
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
  createParallelLine,
  createPoint,
  createTriangle,
  createLine,
} from 'fastgeo';

export const THCS_ANGLE_SUM_DURATION_FRAMES = 220;

const ThcsAngleSumScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const cx = interpolate(frame, [65, 145], [0.6, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const A = createPoint('Ab', -2.5, -1.2);
    const B = createPoint('Bb', 2.4, -1.2);
    const C1 = createPoint('C1b', 0.6, 2.1);
    const C2 = createPoint('C2b', 2.2, 2.1);
    const X = createPoint('Xb', 3.9, -1.2);
    return [createTriangle('Tb1', A, B, C1), createTriangle('Tb2', A, B, C2), X];
  }, []);

  const model = useMemo(() => {
    const A = createPoint('A', -2.5, -1.2);
    const B = createPoint('B', 2.4, -1.2);
    const C = createPoint('C', cx, 2.1);
    const X = createPoint('X', 3.9, -1.2);
    const triangle = createTriangle('ABC', A, B, C);
    const lineAB = createLine('AB', A, B);
    const parallelC = createParallelLine('dC', lineAB, C);

    const angA = computeAngle(B, A, C, {unit: 'deg'}).value ?? 0;
    const angB = computeAngle(A, B, C, {unit: 'deg'}).value ?? 0;
    const angC = computeAngle(A, C, B, {unit: 'deg'}).value ?? 0;
    const extB = computeAngle(C, B, X, {unit: 'deg'}).value ?? 0;

    return {
      A,
      B,
      C,
      X,
      triangle,
      parallelC,
      angA,
      angB,
      angC,
      sum: angA + angB + angC,
      extB,
      sumAC: angA + angC,
    };
  }, [cx]);

  const steps: DerivationStep[] = [
    {
      id: 'parallel',
      left: 'd \\parallel AB',
      relation: '\\text{qua }',
      right: 'C',
      note: 'Kẻ đường thẳng d qua C song song với AB để tạo các cặp góc so le trong.',
      delayFrames: 8,
    },
    {
      id: 'sum180',
      left: '\\widehat{A} + \\widehat{B} + \\widehat{C}',
      relation: '=',
      right: '180^\\circ',
      note: `Tổng thực đo: ${model.angA.toFixed(1)}° + ${model.angB.toFixed(1)}° + ${model.angC.toFixed(1)}° = ${model.sum.toFixed(1)}°.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'exterior',
      left: '\\widehat{CBx}',
      relation: '=',
      right: '\\widehat{A} + \\widehat{C}',
      note: `Góc ngoài tại B: ${model.extB.toFixed(1)}° = ∠A + ∠C (${model.sumAC.toFixed(1)}°).`,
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
            ariaLabel="Minh họa định lý tổng ba góc trong tam giác và góc ngoài bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoLine line={model.parallelC} color={palette[1]} dashed strokeWidth={2} delayFrames={16} durationFrames={22} label="d ∥ AB" />
            <GeoSegment from={model.B} to={model.X} color={theme.colors.tones.warning.ink} strokeWidth={2.2} dashed delayFrames={68} durationFrames={20} />

            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[0]} label="A" delayFrames={24} />
            <GeoAngle vertex={model.B} rayA={model.A} rayB={model.C} color={palette[2]} label="B" delayFrames={28} />
            <GeoAngle vertex={model.C} rayA={model.A} rayB={model.B} color={palette[1]} label="C" delayFrames={32} />
            <GeoAngle vertex={model.B} rayA={model.C} rayB={model.X} color={theme.colors.tones.warning.ink} label="∠CBx" delayFrames={76} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.X} label="x" color={theme.colors.tones.warning.ink} radius={4} delayFrames={72} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={26} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Tổng ba góc &amp; Góc ngoài (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>∠A + ∠B + ∠C = {model.sum.toFixed(2)}°</strong>
              <div>Góc ngoài ∠CBx = {model.extB.toFixed(1)}° = ∠A + ∠C ({model.sumAC.toFixed(1)}°)</div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsTriangleAngleSum: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tổng ba góc trong tam giác"
        subtitle="Tổng 3 góc bằng 180° & Tính chất góc ngoài"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_ANGLE_SUM_DURATION_FRAMES - 50}>
      <ThcsAngleSumScene />
    </Sequence>
  </VideoStageLayout>
);

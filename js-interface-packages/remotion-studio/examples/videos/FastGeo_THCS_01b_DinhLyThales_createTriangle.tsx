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
  createDivideSegment,
  createLine,
  createPoint,
  createTriangle,
  isParallel,
} from 'fastgeo';

export const THCS_THALES_DURATION_FRAMES = 220;

const ThcsThalesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const ratio = interpolate(frame, [65, 145], [0.35, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const A = createPoint('Ab', -0.4, 2.8);
    const B = createPoint('Bb', -2.8, -1.6);
    const C = createPoint('Cb', 2.9, -1.6);
    return [createTriangle('Tb', A, B, C)];
  }, []);

  const model = useMemo(() => {
    const A = createPoint('A', -0.4, 2.8);
    const B = createPoint('B', -2.8, -1.6);
    const C = createPoint('C', 2.9, -1.6);
    const triangle = createTriangle('ABC', A, B, C);

    // Chia AB và AC theo cùng tỉ số k để tạo D, E sao cho DE // BC
    const D = createDivideSegment('D', A, B, ratio);
    const E = createDivideSegment('E', A, C, ratio);
    const lineDE = createLine('DE', D, E);
    const lineBC = createLine('BC', B, C);
    const parallelCheck = isParallel(lineDE, lineBC);

    const ad = computeDistance(A, D).value ?? 0;
    const ab = computeDistance(A, B).value ?? 1;
    const ae = computeDistance(A, E).value ?? 0;
    const ac = computeDistance(A, C).value ?? 1;
    const de = computeDistance(D, E).value ?? 0;
    const bc = computeDistance(B, C).value ?? 1;

    return {
      A,
      B,
      C,
      D,
      E,
      triangle,
      parallelCheck,
      rAD: ad / ab,
      rAE: ae / ac,
      rDE: de / bc,
    };
  }, [ratio]);

  const steps: DerivationStep[] = [
    {
      id: 'parallel',
      left: 'DE',
      relation: '\\parallel',
      right: 'BC',
      note: `Kiểm chứng song song bằng fastgeo: isParallel(DE, BC) = ${String(model.parallelCheck)}.`,
      delayFrames: 8,
    },
    {
      id: 'thales',
      left: '\\frac{AD}{AB} = \\frac{AE}{AC}',
      relation: '=',
      right: `${model.rAD.toFixed(2)}`,
      note: `Định lý Thales: AD/AB = ${model.rAD.toFixed(3)}, AE/AC = ${model.rAE.toFixed(3)}.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'corollary',
      left: '\\frac{DE}{BC}',
      relation: '=',
      right: '\\frac{AD}{AB}',
      note: `Hệ quả Thales: DE/BC = ${model.rDE.toFixed(3)} = ${model.rAD.toFixed(3)}.`,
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
            ariaLabel="Minh họa định lý Thales thuận, đảo và hệ quả bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.D} to={model.E} color={palette[1]} strokeWidth={2.8} delayFrames={20} durationFrames={24} />
            <GeoSegment from={model.A} to={model.D} color={palette[0]} strokeWidth={3.2} delayFrames={36} durationFrames={18} />
            <GeoSegment from={model.A} to={model.E} color={palette[2]} strokeWidth={3.2} delayFrames={38} durationFrames={18} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={6} delayFrames={22} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={26} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Định lý Thales (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                AD/AB = AE/AC = DE/BC = {model.rAD.toFixed(3)}
              </strong>
              <div>isParallel(DE, BC) = {String(model.parallelCheck)}</div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsThalesTheorem: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Thales (Thuận, Đảo & Hệ quả)"
        subtitle="Đường thẳng song song định ra các đoạn thẳng tương ứng tỉ lệ"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_THALES_DURATION_FRAMES - 50}>
      <ThcsThalesScene />
    </Sequence>
  </VideoStageLayout>
);

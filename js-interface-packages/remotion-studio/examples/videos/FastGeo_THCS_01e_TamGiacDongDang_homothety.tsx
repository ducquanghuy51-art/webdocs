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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  computePolygonArea,
  createPoint,
  createTriangle,
  homothety,
} from 'fastgeo';

export const THCS_SIMILAR_DURATION_FRAMES = 220;

const ThcsSimilarTrianglesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const scaleK = interpolate(frame, [65, 145], [0.45, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('Ob', -3.2, -1.6);
    const A = createPoint('Ab', -1.8, 2.2);
    const B = createPoint('Bb', -2.6, -1.0);
    const C = createPoint('Cb', 2.4, -0.8);
    return [O, createTriangle('Tb', A, B, C)];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', -3.2, -1.6);
    const A = createPoint('A', -1.8, 2.2);
    const B = createPoint('B', -2.6, -1.0);
    const C = createPoint('C', 2.4, -0.8);
    const triABC = createTriangle('ABC', A, B, C);

    // Phép vị tự tâm O tỉ số k tạo tam giác A'B'C' đồng dạng với ABC
    const A1 = homothety(A, O, scaleK);
    const B1 = homothety(B, O, scaleK);
    const C1 = homothety(C, O, scaleK);
    const triA1B1C1 = createTriangle("A'B'C'", A1, B1, C1);

    const ab = computeDistance(A, B).value ?? 1;
    const a1b1 = computeDistance(A1, B1).value ?? 0;
    const areaABC = computePolygonArea([A, B, C]).value ?? 1;
    const areaA1B1C1 = computePolygonArea([A1, B1, C1]).value ?? 0;

    return {
      O,
      A,
      B,
      C,
      A1,
      B1,
      C1,
      triABC,
      triA1B1C1,
      k: scaleK,
      sideRatio: a1b1 / ab,
      areaRatio: areaA1B1C1 / areaABC,
      kSq: scaleK * scaleK,
    };
  }, [scaleK]);

  const steps: DerivationStep[] = [
    {
      id: 'similar',
      left: "\\triangle A'B'C'",
      relation: '\\sim',
      right: '\\triangle ABC',
      note: 'Các góc tương ứng bằng nhau và ba cặp cạnh tương ứng tỉ lệ theo k.',
      delayFrames: 8,
    },
    {
      id: 'side-ratio',
      left: "\\frac{A'B'}{AB} = \\frac{B'C'}{BC} = \\frac{C'A'}{CA}",
      relation: '=',
      right: `${model.k.toFixed(2)}`,
      note: `Tỉ số đồng dạng k = ${model.sideRatio.toFixed(3)}.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'area-ratio',
      left: "\\frac{S_{A'B'C'}}{S_{ABC}}",
      relation: '=',
      right: 'k^2',
      note: `Tỉ số diện tích = ${model.areaRatio.toFixed(3)} = k² = ${model.kSq.toFixed(3)}.`,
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
            ariaLabel="Minh họa hai tam giác đồng dạng và tỉ số diện tích k^2 bằng fastgeo"
          >
            <GeoSegment from={model.O} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.O} to={model.B} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.O} to={model.C} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={12} durationFrames={20} />

            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} />
            <GeoPolygon triangle={model.triA1B1C1} stroke={palette[1]} strokeWidth={2.8} delayFrames={24} durationFrames={24} />

            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.C} color={palette[0]} delayFrames={28} />
            <GeoAngle vertex={model.A1} rayA={model.B1} rayB={model.C1} color={palette[0]} delayFrames={34} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.A1} label="A'" color={palette[1]} radius={5} delayFrames={26} />
            <GeoPoint at={model.B1} label="B'" color={palette[1]} radius={5} delayFrames={28} />
            <GeoPoint at={model.C1} label="C'" color={palette[1]} radius={5} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Tam giác đồng dạng (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                k = {model.sideRatio.toFixed(3)} · S&apos;/S = {model.areaRatio.toFixed(3)} (= k² = {model.kSq.toFixed(3)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsSimilarTriangles: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tam giác đồng dạng"
        subtitle="Ba trường hợp đồng dạng & Tỉ số diện tích bằng k²"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_SIMILAR_DURATION_FRAMES - 50}>
      <ThcsSimilarTrianglesScene />
    </Sequence>
  </VideoStageLayout>
);

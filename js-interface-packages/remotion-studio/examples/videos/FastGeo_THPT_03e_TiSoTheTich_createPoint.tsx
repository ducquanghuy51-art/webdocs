import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeTetrahedronVolume,
  createDivideSegment,
  createPoint,
  type PointEntity,
} from 'fastgeo';

export const THPT_VOLUME_RATIO_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptVolumeRatioScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -2.0, 1.0, 0);
    const B = createPoint('B', -0.4, -1.6, 0);
    const C = createPoint('C', 2.4, 0.2, 0);
    const S = createPoint('S', 0.1, 0.2, 3.2);

    const k1 = 0.5;
    const k2 = 0.65;
    const k3 = 0.45;
    const A1 = createDivideSegment('A1', S, A, k1);
    const B1 = createDivideSegment('B1', S, B, k2);
    const C1 = createDivideSegment('C1', S, C, k3);

    const vFull = computeTetrahedronVolume(S, A, B, C).value ?? 1;
    const vSub = computeTetrahedronVolume(S, A1, B1, C1).value ?? 0;

    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pS = projectIso(S);
    const pA1 = projectIso(A1);
    const pB1 = projectIso(B1);
    const pC1 = projectIso(C1);

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pS];
    return {
      pA,
      pB,
      pC,
      pS,
      pA1,
      pB1,
      pC1,
      bounds,
      k1,
      k2,
      k3,
      prodK: k1 * k2 * k3,
      volRatio: vSub / vFull,
      vFull,
      vSub,
    };
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '\\frac{V_{S.A\'B\'C\'}}{V_{S.ABC}} = \\frac{SA\'}{SA}\\cdot\\frac{SB\'}{SB}\\cdot\\frac{SC\'}{SC}',
      note: `A′, B′, C′ lần lượt thuộc SA, SB, SC. Công thức chỉ dùng cho khối chóp tam giác.`,
      delayFrames: 8,
    },
    {
      latex: `${model.k1} \\times ${model.k2} \\times ${model.k3} \\approx ${model.prodK.toFixed(3)}`,
      note: `Tính trực tiếp hai thể tích cũng được ${model.vSub.toFixed(3)} / ${model.vFull.toFixed(3)} ≈ ${model.volRatio.toFixed(3)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Thể tích khối chóp"
      title="Tỉ số thể tích"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa công thức tỉ số thể tích khối chóp tam giác"
          >
            <GeoSegment from={model.pA} to={model.pC} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.pA} to={model.pB} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pA} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pB} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={18} durationFrames={20} />

            <GeoSegment from={model.pA1} to={model.pC1} color={palette[1]} dashed strokeWidth={2.2} delayFrames={36} durationFrames={20} />
            <GeoSegment from={model.pA1} to={model.pB1} color={palette[1]} strokeWidth={2.8} delayFrames={38} durationFrames={20} />
            <GeoSegment from={model.pB1} to={model.pC1} color={palette[1]} strokeWidth={2.8} delayFrames={40} durationFrames={20} />

            <GeoPoint at={model.pS} label="S" labelAngleDeg={90} color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.pA} label="A" labelAngleDeg={170} color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.pB} label="B" labelAngleDeg={240} color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.pC} label="C" labelAngleDeg={-20} color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.pA1} label="A'" labelAngleDeg={170} color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.pB1} label="B'" labelAngleDeg={-20} color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.pC1} label="C'" labelAngleDeg={30} color={palette[1]} radius={6} delayFrames={40} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptVolumeRatio: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Công thức tỉ số thể tích"
        subtitle="V(S.A'B'C') / V(S.ABC) = (SA'/SA)·(SB'/SB)·(SC'/SC)"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_VOLUME_RATIO_DURATION_FRAMES - 50}>
      <ThptVolumeRatioScene />
    </Sequence>
  </VideoStageLayout>
);

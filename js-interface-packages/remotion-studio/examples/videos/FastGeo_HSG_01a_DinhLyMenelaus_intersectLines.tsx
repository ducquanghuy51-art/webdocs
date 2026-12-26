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
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoLine,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createDivideSegment,
  createLine,
  createPoint,
  createTriangle,
  intersectLines,
  isCollinear,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const HSG_MENELAUS_DURATION_FRAMES = 230;

const HsgMenelausScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.8, 2.4);
    const B = createPoint('B', -2.6, -1.3);
    const C = createPoint('C', 2.2, -1.3);
    const triangle = createTriangle('ABC', A, B, C);

    // Chọn F trên AB (AF/FB = 1/2), E trên AC (AE/EC = 3/2), D = EF ∩ BC
    const F = createDivideSegment('F', A, B, 1 / 3);
    const E = createDivideSegment('E', A, C, 3 / 5);
    const lineEF = createLine('EF', E, F);
    const lineBC = createLine('BC', B, C);
    const D = intersectLines('D', lineEF, lineBC);

    const db = computeDistance(D, B).value ?? 0;
    const dc = computeDistance(D, C).value ?? 1;
    const ec = computeDistance(E, C).value ?? 0;
    const ea = computeDistance(E, A).value ?? 1;
    const fa = computeDistance(F, A).value ?? 0;
    const fb = computeDistance(F, B).value ?? 1;

    const product = (db / dc) * (ec / ea) * (fa / fb);
    const collinear = isCollinear(D, E, F);

    const bounds: GeoBoundableInput[] = [triangle, D, E, F];
    return {A, B, C, D, E, F, triangle, lineEF, bounds, product, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'menelaus-ratio',
      left: '\\frac{DB}{DC}\\cdot\\frac{EC}{EA}\\cdot\\frac{FA}{FB}',
      relation: '=',
      right: `${model.product.toFixed(4)}`,
      note: 'Tích ba tỉ số độ dài trên các cạnh và phần kéo dài bằng 1.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'collinear',
      left: 'D, E, F',
      relation: '\\in',
      right: '\\text{một đường thẳng}',
      note: `Kiểm tra số: D, E, F thẳng hàng là ${yesNo(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Định lý Menelaus'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Menelaus">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.C} to={model.D} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
            <GeoLine line={model.lineEF} color={palette[1]} strokeWidth={2.4} delayFrames={24} durationFrames={24} label="d" />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={6} delayFrames={24} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={6} delayFrames={26} />
            <GeoPoint at={model.F} label="F" color={palette[1]} radius={6} delayFrames={28} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>
                (DB/DC)·(EC/EA)·(FA/FB) = {model.product.toFixed(6)} · D, E, F thẳng hàng: {yesNo(model.collinear)}
              </div>
        </>
      }
    />
  );
};

export const HsgMenelaus: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Menelaus" subtitle="Điều kiện cần và đủ để ba điểm D, E, F thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_MENELAUS_DURATION_FRAMES - 50}>
      <HsgMenelausScene />
    </Sequence>
  </VideoStageLayout>
);

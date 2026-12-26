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
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createPoint,
  createSymmedianFoot,
  createTriangle,
  createTriangleCenter,
} from 'fastgeo';
import {ProofScene} from './shared/ProofScene';

export const HSG_LEMOINE_DURATION_FRAMES = 230;

const HsgSymmedianLemoineScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.4);
    const B = createPoint('B', -2.6, -1.4);
    const C = createPoint('C', 2.7, -1.1);
    const triangle = createTriangle('ABC', A, B, C);

    const Sa = createSymmedianFoot('Sa', triangle, {vertex: 'A'});
    const Sb = createSymmedianFoot('Sb', triangle, {vertex: 'B'});
    const Sc = createSymmedianFoot('Sc', triangle, {vertex: 'C'});
    const K = createTriangleCenter('K', triangle, 'symmedian');

    const bounds: GeoBoundableInput[] = [triangle, K];
    return {A, B, C, Sa, Sb, Sc, K, triangle, bounds};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'symmedian',
      left: 'AS_a, BS_b, CS_c',
      relation: '=',
      right: '\\text{ba đường đối trung}',
      note: 'Mỗi đường đối trung là ảnh đối xứng của đường trung tuyến qua đường phân giác trong.',
      delayFrames: 8,
    },
    {
      id: 'lemoine',
      left: 'AS_a \\cap BS_b \\cap CS_c',
      relation: '=',
      right: '\\{K\\}\\text{ (Điểm Lemoine)}',
      note: `Điểm Lemoine K(${model.K.x.toFixed(2)}, ${model.K.y.toFixed(2)}).`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Đường đối trung & Điểm Lemoine'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa đường đối trung và điểm Lemoine">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.A} to={model.Sa} color={palette[0]} strokeWidth={2.4} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.B} to={model.Sb} color={palette[1]} strokeWidth={2.4} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.C} to={model.Sc} color={palette[2]} strokeWidth={2.4} delayFrames={24} durationFrames={22} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.Sa} label="Sₐ" color={palette[0]} radius={5} delayFrames={18} />
            <GeoPoint at={model.Sb} label="S_b" color={palette[1]} radius={5} delayFrames={22} />
            <GeoPoint at={model.Sc} label="S_c" color={palette[2]} radius={5} delayFrames={26} />
            <GeoPoint at={model.K} label="K" color={theme.colors.tones.warning.ink} radius={7} delayFrames={36} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>K({model.K.x.toFixed(2)}, {model.K.y.toFixed(2)})</div>
        </>
      }
    />
  );
};

export const HsgSymmedianLemoine: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Đường đối trung & Điểm Lemoine" subtitle="Ba đường đối trung đồng quy tại điểm Lemoine K" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_LEMOINE_DURATION_FRAMES - 50}>
      <HsgSymmedianLemoineScene />
    </Sequence>
  </VideoStageLayout>
);

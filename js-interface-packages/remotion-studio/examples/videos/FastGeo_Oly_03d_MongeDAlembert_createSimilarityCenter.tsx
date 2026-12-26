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
  GeoCircle,
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createCircle,
  createLine,
  createPoint,
  createSimilarityCenter,
  isCollinear,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_MONGE_DALEMBERT_DURATION_FRAMES = 230;

const OlyMongeDAlembertScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const c1 = createCircle('c1', createPoint('O1', -2.6, -0.8), 0.5);
    const c2 = createCircle('c2', createPoint('O2', -0.2, 1.8), 1.2);
    const c3 = createCircle('c3', createPoint('O3', 2.4, -0.9), 2.4);

    const E12 = createSimilarityCenter('E12', c1, c2, {kind: 'external'});
    const E23 = createSimilarityCenter('E23', c2, c3, {kind: 'external'});
    const E31 = createSimilarityCenter('E31', c3, c1, {kind: 'external'});

    const mongeLine = createLine('Monge', E12, E23);
    const collinear = isCollinear(E12, E23, E31);

    const bounds: GeoBoundableInput[] = [c1, c2, c3, E12, E23, E31];
    return {c1, c2, c3, E12, E23, E31, mongeLine, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'ext-centers',
      left: 'E_{12}, E_{23}, E_{31}',
      relation: '=',
      right: '\\text{ba tâm vị tự ngoài}',
      note: 'Mỗi cặp đường tròn có một tâm vị tự ngoài.',
      delayFrames: 8,
    },
    {
      id: 'monge',
      left: 'E_{12}, E_{23}, E_{31}',
      relation: '\\in',
      right: '\\text{một đường thẳng}',
      note: `Kiểm tra số: E₁₂, E₂₃, E₃₁ thẳng hàng là ${yesNo(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={"Hình học Olympiad · Định lý Monge–D'Alembert"}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Monge-D'Alembert">
            <GeoCircle circle={model.c1} stroke={palette[0]} strokeWidth={2.4} delayFrames={4} durationFrames={20} />
            <GeoCircle circle={model.c2} stroke={palette[2]} strokeWidth={2.4} delayFrames={8} durationFrames={20} />
            <GeoCircle circle={model.c3} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={12} durationFrames={20} />
            <GeoLine line={model.mongeLine} color={palette[1]} strokeWidth={2.6} delayFrames={46} durationFrames={22} />

<GeoPoint at={model.c1.center} label="O₁" radius={4} />
            <GeoPoint at={model.c2.center} label="O₂" radius={4} />
            <GeoPoint at={model.c3.center} label="O₃" radius={4} />
                        <GeoPoint at={model.E12} label="E₁₂" color={palette[1]} radius={6} delayFrames={30} />
            <GeoPoint at={model.E23} label="E₂₃" color={palette[1]} radius={6} delayFrames={34} />
            <GeoPoint at={model.E31} label="E₃₁" color={palette[1]} radius={6} delayFrames={38} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>E₁₂, E₂₃, E₃₁ thẳng hàng: {yesNo(model.collinear)}</div>
        </>
      }
    />
  );
};

export const OlyMongeDAlembert: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Monge–D'Alembert" subtitle="Ba tâm vị tự ngoài của ba đường tròn luôn thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_MONGE_DALEMBERT_DURATION_FRAMES - 50}>
      <OlyMongeDAlembertScene />
    </Sequence>
  </VideoStageLayout>
);

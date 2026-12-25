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
  GeoLine,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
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

export const OLY_MONGE_DALEMBERT_DURATION_FRAMES = 230;

const OlyMongeDAlembertScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const c1 = createCircle('c1', createPoint('O1', -2.4, -0.6), 0.7);
    const c2 = createCircle('c2', createPoint('O2', 0.1, 1.2), 1.1);
    const c3 = createCircle('c3', createPoint('O3', 2.2, -0.4), 1.6);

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
      note: 'Dựng trực tiếp bằng createSimilarityCenter(..., {type: "external"}).',
      delayFrames: 8,
    },
    {
      id: 'monge',
      left: 'E_{12}, E_{23}, E_{31}',
      relation: '\\in',
      right: '\\text{một đường thẳng}',
      note: `Kiểm chứng bằng fastgeo: isCollinear(E₁₂, E₂₃, E₃₁) = ${String(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Monge-D'Alembert bằng fastgeo">
            <GeoCircle circle={model.c1} stroke={palette[0]} strokeWidth={2.4} delayFrames={4} durationFrames={20} label="(O₁)" />
            <GeoCircle circle={model.c2} stroke={palette[2]} strokeWidth={2.4} delayFrames={8} durationFrames={20} label="(O₂)" />
            <GeoCircle circle={model.c3} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={12} durationFrames={20} label="(O₃)" />
            <GeoLine line={model.mongeLine} color={palette[1]} strokeWidth={2.6} delayFrames={46} durationFrames={22} label="Monge" />

            <GeoPoint at={model.E12} label="E₁₂" color={palette[1]} radius={6} delayFrames={30} />
            <GeoPoint at={model.E23} label="E₂₃" color={palette[1]} radius={6} delayFrames={34} />
            <GeoPoint at={model.E31} label="E₃₁" color={palette[1]} radius={6} delayFrames={38} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Định lý Monge–D&apos;Alembert (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>E₁₂, E₂₃, E₃₁ thẳng hàng: {String(model.collinear)}</strong>
            </div>
          </Fade>
        </div>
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

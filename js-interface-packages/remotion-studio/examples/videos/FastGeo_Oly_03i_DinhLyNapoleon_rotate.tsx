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
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createPoint,
  createTriangle,
  createTriangleCenter,
  rotate,
} from 'fastgeo';

export const OLY_NAPOLEON_DURATION_FRAMES = 230;

const OlyNapoleonScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.5, 1.8);
    const B = createPoint('B', -1.8, -1.0);
    const C = createPoint('C', 2.0, -0.7);
    const triABC = createTriangle('ABC', A, B, C);

    // Dựng 3 tam giác đều ra ngoài trên BC, CA, AB (xoay -60° quanh B, C, A)
    const A_out = rotate(C, -Math.PI / 3, B);
    const B_out = rotate(A, -Math.PI / 3, C);
    const C_out = rotate(B, -Math.PI / 3, A);

    const tri1 = createTriangle('T1', B, C, A_out);
    const tri2 = createTriangle('T2', C, A, B_out);
    const tri3 = createTriangle('T3', A, B, C_out);

    const N1 = createTriangleCenter('N1', tri1, 'centroid');
    const N2 = createTriangleCenter('N2', tri2, 'centroid');
    const N3 = createTriangleCenter('N3', tri3, 'centroid');
    const triNap = createTriangle('Napoleon', N1, N2, N3);

    const d12 = computeDistance(N1, N2).value ?? 0;
    const d23 = computeDistance(N2, N3).value ?? 0;
    const d31 = computeDistance(N3, N1).value ?? 0;

    const bounds: GeoBoundableInput[] = [triABC, tri1, tri2, tri3];
    return {triABC, tri1, tri2, tri3, triNap, N1, N2, N3, bounds, d12, d23, d31};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'equi-out',
      left: '\\triangle BCA_1, \\triangle CAB_1, \\triangle ABC_1',
      relation: '',
      right: '\\text{đều}',
      note: 'Dựng ba tam giác đều ra ngoài trên ba cạnh của △ABC bất kỳ.',
      delayFrames: 8,
    },
    {
      id: 'napoleon',
      left: '\\triangle N_1N_2N_3',
      relation: '',
      right: '\\text{là tam giác đều}',
      note: `Đo cạnh bằng fastgeo: N₁N₂ = ${model.d12.toFixed(3)}, N₂N₃ = ${model.d23.toFixed(3)}, N₃N₁ = ${model.d31.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Napoleon bằng fastgeo">
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={model.tri1} stroke={palette[0]} strokeWidth={1.9} delayFrames={14} durationFrames={20} />
            <GeoPolygon triangle={model.tri2} stroke={palette[0]} strokeWidth={1.9} delayFrames={18} durationFrames={20} />
            <GeoPolygon triangle={model.tri3} stroke={palette[0]} strokeWidth={1.9} delayFrames={22} durationFrames={20} />
            <GeoPolygon triangle={model.triNap} stroke={palette[1]} strokeWidth={3.0} delayFrames={44} durationFrames={22} />

            <GeoPoint at={model.N1} label="N₁" color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.N2} label="N₂" color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.N3} label="N₃" color={palette[1]} radius={6} delayFrames={40} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Định lý Napoleon (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>N₁N₂ = N₂N₃ = N₃N₁ = {model.d12.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyNapoleon: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Napoleon" subtitle="Tâm ba tam giác đều dựng trên 3 cạnh tạo thành tam giác đều" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_NAPOLEON_DURATION_FRAMES - 50}>
      <OlyNapoleonScene />
    </Sequence>
  </VideoStageLayout>
);

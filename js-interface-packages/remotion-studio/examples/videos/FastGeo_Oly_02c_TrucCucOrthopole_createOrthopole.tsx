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
  createLine,
  createOrthopole,
  createPerpendicularLine,
  createPoint,
  createTriangle,
  projectPointOnLine,
} from 'fastgeo';

export const OLY_ORTHOPOLE_DURATION_FRAMES = 230;

const OlyOrthopoleScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.8, 2.2);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const triangle = createTriangle('ABC', A, B, C);
    const d = createLine('d', createPoint('d1', -3, -2.1), createPoint('d2', 3, -1.7));

    const A1 = projectPointOnLine('A1', A, d);
    const B1 = projectPointOnLine('B1', B, d);
    const C1 = projectPointOnLine('C1', C, d);

    const pA = createPerpendicularLine('pA', createLine('BC', B, C), A1);
    const pB = createPerpendicularLine('pB', createLine('CA', C, A), B1);
    const pC = createPerpendicularLine('pC', createLine('AB', A, B), C1);
    const K = createOrthopole('K', triangle, d);

    const bounds: GeoBoundableInput[] = [triangle, A1, B1, C1, K];
    return {A, B, C, A1, B1, C1, K, triangle, d, pA, pB, pC, bounds};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'proj',
      left: "A', B', C' = \\text{hình chiếu của }A, B, C\\text{ lên }d",
      relation: '',
      right: '',
      note: 'Hạ các đường vuông góc từ A, B, C xuống đường thẳng d.',
      delayFrames: 8,
    },
    {
      id: 'orthopole',
      left: "d_A \\perp BC,\\; d_B \\perp CA,\\; d_C \\perp AB",
      relation: '\\Rightarrow',
      right: '\\text{đồng quy tại } K',
      note: `Điểm Orthopole K(${model.K.x.toFixed(2)}, ${model.K.y.toFixed(2)}) dựng bằng createOrthopole.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Orthopole bằng fastgeo">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoLine line={model.d} color={palette[0]} strokeWidth={2.4} delayFrames={10} durationFrames={20} label="d" />
            <GeoSegment from={model.A} to={model.A1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.B} to={model.B1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.C} to={model.C1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={20} durationFrames={18} />
            <GeoLine line={model.pA} color={palette[1]} dashed strokeWidth={1.9} delayFrames={36} durationFrames={20} />
            <GeoLine line={model.pB} color={palette[1]} dashed strokeWidth={1.9} delayFrames={40} durationFrames={20} />
            <GeoLine line={model.pC} color={palette[1]} dashed strokeWidth={1.9} delayFrames={44} durationFrames={20} />

            <GeoPoint at={model.A1} label="A'" color={palette[0]} radius={5} delayFrames={18} />
            <GeoPoint at={model.B1} label="B'" color={palette[0]} radius={5} delayFrames={20} />
            <GeoPoint at={model.C1} label="C'" color={palette[0]} radius={5} delayFrames={22} />
            <GeoPoint at={model.K} label="K" color={theme.colors.tones.warning.ink} radius={7} delayFrames={52} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={21} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.2 Định lý Orthopole (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>Trực cực K({model.K.x.toFixed(2)}, {model.K.y.toFixed(2)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyOrthopole: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Orthopole (Trực cực)" subtitle="Ba đường thẳng qua A', B', C' vuông góc BC, CA, AB đồng quy" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_ORTHOPOLE_DURATION_FRAMES - 50}>
      <OlyOrthopoleScene />
    </Sequence>
  </VideoStageLayout>
);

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
  intersectLines,
} from 'fastgeo';

export const HSG_GERGONNE_DURATION_FRAMES = 230;

const HsgGergonneScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.6, 2.5);
    const B = createPoint('B', -2.6, -1.4);
    const C = createPoint('C', 2.7, -1.1);
    const triangle = createTriangle('ABC', A, B, C);

    const E = createDivideSegment('E', A, C, 0.45);
    const F = createDivideSegment('F', A, B, 0.52);
    const P = intersectLines('P', createLine('BE', B, E), createLine('CF', C, F));
    const D = intersectLines('D', createLine('AP', A, P), createLine('BC', B, C));

    const r1 = (computeDistance(P, D).value ?? 0) / (computeDistance(A, D).value ?? 1);
    const r2 = (computeDistance(P, E).value ?? 0) / (computeDistance(B, E).value ?? 1);
    const r3 = (computeDistance(P, F).value ?? 0) / (computeDistance(C, F).value ?? 1);

    const bounds: GeoBoundableInput[] = [triangle, P, D, E, F];
    return {A, B, C, D, E, F, P, triangle, bounds, r1, r2, r3, sum: r1 + r2 + r3};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'cevian',
      left: 'AD \\cap BE \\cap CF',
      relation: '=',
      right: '\\{P\\}',
      note: 'Ba đường cevian đồng quy tại P nằm trong tam giác.',
      delayFrames: 8,
    },
    {
      id: 'gergonne',
      left: '\\frac{PD}{AD} + \\frac{PE}{BE} + \\frac{PF}{CF}',
      relation: '=',
      right: `${model.sum.toFixed(4)}`,
      note: `${model.r1.toFixed(3)} + ${model.r2.toFixed(3)} + ${model.r3.toFixed(3)} = 1.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Gergonne bằng fastgeo">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.A} to={model.D} color={palette[0]} strokeWidth={2.4} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.B} to={model.E} color={palette[1]} strokeWidth={2.4} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.C} to={model.F} color={palette[2]} strokeWidth={2.4} delayFrames={24} durationFrames={22} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.P} label="P" color={theme.colors.tones.warning.ink} radius={7} delayFrames={28} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.1 Định lý Gergonne (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>PD/AD + PE/BE + PF/CF = {model.sum.toFixed(6)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgGergonne: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Gergonne" subtitle="PD/AD + PE/BE + PF/CF = 1" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_GERGONNE_DURATION_FRAMES - 50}>
      <HsgGergonneScene />
    </Sequence>
  </VideoStageLayout>
);

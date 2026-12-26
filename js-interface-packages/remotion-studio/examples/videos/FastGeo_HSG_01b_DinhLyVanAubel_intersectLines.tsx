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

export const HSG_VAN_AUBEL_DURATION_FRAMES = 230;

const HsgVanAubelScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.4, 2.5);
    const B = createPoint('B', -2.6, -1.4);
    const C = createPoint('C', 2.8, -1.2);
    const triangle = createTriangle('ABC', A, B, C);

    const E = createDivideSegment('E', A, C, 0.42);
    const F = createDivideSegment('F', A, B, 0.55);
    const P = intersectLines('P', createLine('BE', B, E), createLine('CF', C, F));
    const D = intersectLines('D', createLine('AP', A, P), createLine('BC', B, C));

    const paPd = (computeDistance(P, A).value ?? 0) / (computeDistance(P, D).value ?? 1);
    const eaEc = (computeDistance(E, A).value ?? 0) / (computeDistance(E, C).value ?? 1);
    const faFb = (computeDistance(F, A).value ?? 0) / (computeDistance(F, B).value ?? 1);

    const bounds: GeoBoundableInput[] = [triangle, P, D, E, F];
    return {A, B, C, D, E, F, P, triangle, bounds, paPd, eaEc, faFb, rhs: eaEc + faFb};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'concurrent',
      left: 'AD, BE, CF',
      relation: '\\text{đồng quy tại }',
      right: 'P',
      note: 'Ba đường cevian đồng quy tại điểm P nằm trong △ABC.',
      delayFrames: 8,
    },
    {
      id: 'van-aubel',
      left: '\\frac{PA}{PD}',
      relation: '=',
      right: '\\frac{EA}{EC} + \\frac{FA}{FB}',
      note: `PA/PD = ${model.paPd.toFixed(4)} = EA/EC (${model.eaEc.toFixed(3)}) + FA/FB (${model.faFb.toFixed(3)}) = ${model.rhs.toFixed(4)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Van Aubel bằng fastgeo">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.A} to={model.D} color={palette[1]} strokeWidth={2.6} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.B} to={model.E} color={palette[0]} strokeWidth={2.2} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.C} to={model.F} color={palette[2]} strokeWidth={2.2} delayFrames={24} durationFrames={22} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={5} delayFrames={20} />
            <GeoPoint at={model.E} label="E" color={palette[0]} radius={5} delayFrames={22} />
            <GeoPoint at={model.F} label="F" color={palette[2]} radius={5} delayFrames={24} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={7} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.1 Định lý Van Aubel (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>PA/PD = {model.paPd.toFixed(4)} = EA/EC + FA/FB ({model.rhs.toFixed(4)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgVanAubel: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Van Aubel" subtitle="PA/PD = EA/EC + FA/FB" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_VAN_AUBEL_DURATION_FRAMES - 50}>
      <HsgVanAubelScene />
    </Sequence>
  </VideoStageLayout>
);

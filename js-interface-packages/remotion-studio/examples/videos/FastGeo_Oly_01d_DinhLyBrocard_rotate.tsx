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
  GeoPolygon,
  GeoSegment,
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
  createTriangle,
  createTriangleCenter,
  intersectLines,
  rotate,
} from 'fastgeo';

export const OLY_BROCARD_DURATION_FRAMES = 230;

const OlyBrocardScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.0;
    const circle = createCircle('omega', O, R);
    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    const A = ptAt('A', 135);
    const B = ptAt('B', 38);
    const C = ptAt('C', -25);
    const D = ptAt('D', -138);

    const E = intersectLines('E', createLine('AC', A, C), createLine('BD', B, D));
    const F = intersectLines('F', createLine('AB', A, B), createLine('CD', C, D));
    const G = intersectLines('G', createLine('AD', A, D), createLine('BC', B, C));

    const triEFG = createTriangle('EFG', E, F, G);
    const H_EFG = createTriangleCenter('H_EFG', triEFG, 'orthocenter');
    const distOH = Math.hypot(O.x - H_EFG.x, O.y - H_EFG.y);

    const bounds: GeoBoundableInput[] = [circle, triEFG];
    return {O, A, B, C, D, E, F, G, circle, triEFG, bounds, distOH};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'brocard-pts',
      left: 'E=AC\\cap BD,\\; F=AB\\cap CD,\\; G=AD\\cap BC',
      relation: '',
      right: '',
      note: 'Tứ giác ABCD nội tiếp đường tròn tâm O.',
      delayFrames: 8,
    },
    {
      id: 'brocard-ortho',
      left: 'O',
      relation: '=',
      right: '\\text{trực tâm }\\triangle EFG',
      note: `Khoảng cách |O − H_EFG| = ${model.distOH.toExponential(1)} (O là cực/trực tâm chuẩn xác).`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Brocard bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.C} color={palette[0]} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.B} to={model.D} color={palette[0]} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.F} to={model.A} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.F} to={model.D} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={20} durationFrames={20} />
            <GeoSegment from={model.G} to={model.A} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={22} durationFrames={20} />
            <GeoSegment from={model.G} to={model.B} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={24} durationFrames={20} />
            <GeoPolygon triangle={model.triEFG} stroke={palette[1]} strokeWidth={2.4} delayFrames={40} durationFrames={24} />

            <GeoPoint at={model.O} label="O" color={theme.colors.tones.warning.ink} radius={7} delayFrames={48} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={6} delayFrames={26} />
            <GeoPoint at={model.F} label="F" color={palette[1]} radius={6} delayFrames={28} />
            <GeoPoint at={model.G} label="G" color={palette[1]} radius={6} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.1 Định lý Brocard (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>O trùng trực tâm △EFG (sai số = {model.distOH.toExponential(1)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyBrocard: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Brocard" subtitle="Tâm O là trực tâm tam giác đường chéo △EFG" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_BROCARD_DURATION_FRAMES - 50}>
      <OlyBrocardScene />
    </Sequence>
  </VideoStageLayout>
);

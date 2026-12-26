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
  GeoAngle,
  GeoLine,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createLine,
  createMidpoint,
  createPerpendicularLine,
  createPoint,
  createTriangle,
  createTriangleCenter,
  intersectLines,
  isCollinear,
} from 'fastgeo';

export const OLY_DROZ_FARNY_DURATION_FRAMES = 230;

const OlyDrozFarnyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.2);
    const C = createPoint('C', 2.5, -1.0);
    const triangle = createTriangle('ABC', A, B, C);
    const H = createTriangleCenter('H', triangle, 'orthocenter');

    const d1 = createLine('d1', H, createPoint('dir1', H.x + 1, H.y + 0.45));
    const d2 = createPerpendicularLine('d2', d1, H);

    const lBC = createLine('BC', B, C);
    const lCA = createLine('CA', C, A);
    const lAB = createLine('AB', A, B);

    const A1 = intersectLines('A1', d1, lBC);
    const B1 = intersectLines('B1', d1, lCA);
    const C1 = intersectLines('C1', d1, lAB);

    const A2 = intersectLines('A2', d2, lBC);
    const B2 = intersectLines('B2', d2, lCA);
    const C2 = intersectLines('C2', d2, lAB);

    const Ma = createMidpoint('Ma', A1, A2);
    const Mb = createMidpoint('Mb', B1, B2);
    const Mc = createMidpoint('Mc', C1, C2);

    const dfLine = createLine('DrozFarny', Ma, Mc);
    const collinear = isCollinear(Ma, Mb, Mc);

    const bounds: GeoBoundableInput[] = [triangle, Ma, Mb, Mc];
    return {A, B, C, H, Ma, Mb, Mc, triangle, d1, d2, dfLine, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'perp-h',
      left: 'd_1 \\perp d_2\\text{ qua trực tâm }H',
      relation: '',
      right: '',
      note: 'Cắt BC, CA, AB lần lượt tại (A₁, B₁, C₁) và (A₂, B₂, C₂).',
      delayFrames: 8,
    },
    {
      id: 'droz-farny',
      left: 'M_a, M_b, M_c',
      relation: '\\in',
      right: '\\text{đường thẳng Droz–Farny}',
      note: `Kiểm chứng bằng fastgeo: isCollinear(Mₐ, M_b, M_c) = ${String(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Droz-Farny bằng fastgeo">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoLine line={model.d1} color={palette[0]} dashed strokeWidth={1.8} delayFrames={16} durationFrames={20} label="d₁" />
            <GeoLine line={model.d2} color={palette[0]} dashed strokeWidth={1.8} delayFrames={20} durationFrames={20} label="d₂" />
            <GeoAngle vertex={model.H} rayA={model.d1.p2} rayB={model.d2.p2} color={palette[0]} isRightAngle delayFrames={24} />
            <GeoLine line={model.dfLine} color={palette[1]} strokeWidth={2.6} delayFrames={50} durationFrames={22} label="Droz–Farny" />

            <GeoPoint at={model.H} label="H" color={theme.colors.tones.warning.ink} radius={6} delayFrames={14} />
            <GeoPoint at={model.Ma} label="Mₐ" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.Mb} label="M_b" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.Mc} label="M_c" color={palette[1]} radius={6} delayFrames={44} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.2 Định lý Droz–Farny (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>Mₐ, M_b, M_c thẳng hàng: {String(model.collinear)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyDrozFarny: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Droz–Farny" subtitle="Trung điểm A₁A₂, B₁B₂, C₁C₂ của hai đường vuông góc qua H thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_DROZ_FARNY_DURATION_FRAMES - 50}>
      <OlyDrozFarnyScene />
    </Sequence>
  </VideoStageLayout>
);

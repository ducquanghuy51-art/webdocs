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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createLine, createPoint, intersectLines, isCollinear} from 'fastgeo';

export const OLY_PAPPUS_DURATION_FRAMES = 230;

const OlyPappusScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // 3 điểm A, B, C trên d1: y = 0.25x + 1.5
    const A = createPoint('A', -2.4, 0.9);
    const B = createPoint('B', -0.2, 1.45);
    const C = createPoint('C', 2.2, 2.05);
    // 3 điểm A', B', C' trên d2: y = -0.2x - 1.2
    const A1 = createPoint('A1', -2.2, -0.76);
    const B1 = createPoint('B1', 0.2, -1.24);
    const C1 = createPoint('C1', 2.4, -1.68);

    const d1 = createLine('d1', A, C);
    const d2 = createLine('d2', A1, C1);

    const X = intersectLines('X', createLine('AB1', A, B1), createLine('A1B', A1, B));
    const Y = intersectLines('Y', createLine('BC1', B, C1), createLine('B1C', B1, C));
    const Z = intersectLines('Z', createLine('CA1', C, A1), createLine('C1A', C1, A));
    const pappusLine = createLine('Pappus', X, Y);
    const collinear = isCollinear(X, Y, Z);

    const bounds: GeoBoundableInput[] = [A, C, A1, C1, X, Y, Z];
    return {A, B, C, A1, B1, C1, X, Y, Z, d1, d2, pappusLine, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'two-lines',
      left: "A,B,C \\in d_1;\\; A',B',C' \\in d_2",
      relation: '',
      right: '',
      note: 'Ba điểm thẳng hàng trên d₁ và ba điểm thẳng hàng trên d₂.',
      delayFrames: 8,
    },
    {
      id: 'pappus',
      left: "X=AB'\\cap A'B,\\; Y=BC'\\cap B'C,\\; Z=CA'\\cap C'A",
      relation: '\\Rightarrow',
      right: 'X, Y, Z\\text{ thẳng hàng}',
      note: `Kiểm chứng bằng fastgeo: isCollinear(X, Y, Z) = ${String(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Pappus bằng fastgeo">
            <GeoLine line={model.d1} color={theme.colors.textPrimary} strokeWidth={2.2} delayFrames={4} durationFrames={20} label="d₁" />
            <GeoLine line={model.d2} color={theme.colors.textPrimary} strokeWidth={2.2} delayFrames={6} durationFrames={20} label="d₂" />
            <GeoSegment from={model.A} to={model.B1} color={palette[0]} strokeWidth={1.7} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.A1} to={model.B} color={palette[0]} strokeWidth={1.7} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.B} to={model.C1} color={palette[2]} strokeWidth={1.7} delayFrames={20} durationFrames={18} />
            <GeoSegment from={model.B1} to={model.C} color={palette[2]} strokeWidth={1.7} delayFrames={22} durationFrames={18} />
            <GeoSegment from={model.C} to={model.A1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={26} durationFrames={18} />
            <GeoSegment from={model.C1} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={28} durationFrames={18} />
            <GeoLine line={model.pappusLine} color={palette[1]} strokeWidth={2.6} delayFrames={52} durationFrames={22} label="Pappus" />

            <GeoPoint at={model.X} label="X" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.Y} label="Y" color={palette[1]} radius={6} delayFrames={44} />
            <GeoPoint at={model.Z} label="Z" color={palette[1]} radius={6} delayFrames={48} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={20} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.1 Định lý Pappus (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>X, Y, Z thẳng hàng: {String(model.collinear)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyPappus: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Pappus" subtitle="Giao điểm chéo của hai bộ ba điểm thẳng hàng luôn thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_PAPPUS_DURATION_FRAMES - 50}>
      <OlyPappusScene />
    </Sequence>
  </VideoStageLayout>
);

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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createCircle, createLine, createPoint, intersectLines, isCollinear, rotate} from 'fastgeo';

export const OLY_PASCAL_DURATION_FRAMES = 230;

const OlyPascalScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.0;
    const circle = createCircle('omega', O, R);
    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    const A = ptAt('A', 155);
    const B = ptAt('B', 110);
    const C = ptAt('C', 45);
    const D = ptAt('D', -20);
    const E = ptAt('E', -80);
    const F = ptAt('F', -145);

    const P = intersectLines('P', createLine('AB', A, B), createLine('DE', D, E));
    const Q = intersectLines('Q', createLine('BC', B, C), createLine('EF', E, F));
    const S = intersectLines('S', createLine('CD', C, D), createLine('FA', F, A));
    const pascalLine = createLine('Pascal', P, S);
    const collinear = isCollinear(P, Q, S);

    const bounds: GeoBoundableInput[] = [circle, P, Q, S];
    return {A, B, C, D, E, F, P, Q, S, circle, pascalLine, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'hex',
      left: 'A, B, C, D, E, F \\in (O)',
      relation: '',
      right: '',
      note: 'Xét lục giác nội tiếp ABCDEF và giao điểm ba cặp cạnh đối.',
      delayFrames: 8,
    },
    {
      id: 'pascal',
      left: 'P=AB\\cap DE,\\; Q=BC\\cap EF,\\; S=CD\\cap FA',
      relation: '\\Rightarrow',
      right: 'P, Q, S\\text{ thẳng hàng}',
      note: `Kiểm chứng bằng fastgeo: isCollinear(P, Q, S) = ${String(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Pascal bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.1} delayFrames={10} durationFrames={18} />
            <GeoSegment from={model.B} to={model.C} color={palette[0]} strokeWidth={2.1} delayFrames={12} durationFrames={18} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.1} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={palette[0]} strokeWidth={2.1} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} strokeWidth={2.1} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.F} to={model.A} color={palette[0]} strokeWidth={2.1} delayFrames={20} durationFrames={18} />
            <GeoLine line={model.pascalLine} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} label="Pascal" />

            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.S} label="S" color={palette[1]} radius={6} delayFrames={44} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={21} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.1 Định lý Pascal (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>P, Q, S thẳng hàng: {String(model.collinear)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyPascal: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Pascal" subtitle="Giao điểm ba cặp cạnh đối của lục giác nội tiếp thẳng hàng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_PASCAL_DURATION_FRAMES - 50}>
      <OlyPascalScene />
    </Sequence>
  </VideoStageLayout>
);

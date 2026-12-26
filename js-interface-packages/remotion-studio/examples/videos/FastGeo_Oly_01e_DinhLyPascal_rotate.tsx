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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createCircle, createLine, createPoint, intersectLines, isCollinear, rotate} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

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

    const A = ptAt('A', 170);
    const B = ptAt('B', 75);
    const C = ptAt('C', -55);
    const D = ptAt('D', 125);
    const E = ptAt('E', -120);
    const F = ptAt('F', -5);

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
      note: `Kiểm tra số: P, Q, S thẳng hàng là ${yesNo(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Định lý Pascal'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Pascal">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.1} delayFrames={10} durationFrames={18} />
            <GeoSegment from={model.B} to={model.C} color={palette[0]} strokeWidth={2.1} delayFrames={12} durationFrames={18} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.1} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={palette[0]} strokeWidth={2.1} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} strokeWidth={2.1} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.F} to={model.A} color={palette[0]} strokeWidth={2.1} delayFrames={20} durationFrames={18} />
            <GeoLine line={model.pascalLine} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} />

            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.S} label="S" color={palette[1]} radius={6} delayFrames={44} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>P, Q, S thẳng hàng: {yesNo(model.collinear)}</div>
        </>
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

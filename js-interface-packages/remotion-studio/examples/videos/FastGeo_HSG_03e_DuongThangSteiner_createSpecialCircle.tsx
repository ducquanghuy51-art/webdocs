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
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createLine,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  isCollinear,
  reflect,
  rotate,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const HSG_STEINER_LINE_DURATION_FRAMES = 230;

const HsgSteinerLineScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const H = createTriangleCenter('H', triangle, 'orthocenter');

    // Chọn điểm P trên đường tròn ngoại tiếp (ABC)
    const P = rotate(A, (125 * Math.PI) / 180, circum.center);
    const Pa = reflect(P, createLine('BC', B, C));
    const Pb = reflect(P, createLine('CA', C, A));
    const Pc = reflect(P, createLine('AB', A, B));

    const steinerLine = createLine('Steiner', Pa, Pb);
    const collinearCheck = isCollinear(Pa, Pb, Pc) && isCollinear(Pa, Pb, H);

    const bounds: GeoBoundableInput[] = [triangle, circum, Pa, Pb, Pc, H];
    return {A, B, C, P, H, Pa, Pb, Pc, triangle, circum, steinerLine, bounds, collinearCheck};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'reflect',
      left: 'P_a, P_b, P_c',
      relation: '=',
      right: '\\text{đối xứng } P \\text{ qua } BC, CA, AB',
      note: 'Với P nằm trên đường tròn ngoại tiếp (ABC).',
      delayFrames: 8,
    },
    {
      id: 'steiner',
      left: 'P_a, P_b, P_c, H',
      relation: '\\in',
      right: '\\text{đường thẳng Steiner}',
      note: `Kiểm tra số: Pa, Pb, Pc, H thẳng hàng là ${yesNo(model.collinearCheck)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Đường thẳng Steiner'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa đường thẳng Steiner">
            <GeoCircle circle={model.circum} stroke={theme.colors.textSecondary} dashed strokeWidth={1.7} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={8} durationFrames={22} />
            <GeoSegment from={model.P} to={model.Pa} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={24} durationFrames={18} />
            <GeoSegment from={model.P} to={model.Pb} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={26} durationFrames={18} />
            <GeoSegment from={model.P} to={model.Pc} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={28} durationFrames={18} />
            <GeoLine line={model.steinerLine} color={palette[1]} strokeWidth={2.6} delayFrames={52} durationFrames={24} />

            <GeoPoint at={model.P} label="P" color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.H} label="H" color={theme.colors.tones.warning.ink} radius={7} delayFrames={46} />
            <GeoPoint at={model.Pa} label="Pₐ" color={palette[1]} radius={5} delayFrames={30} />
            <GeoPoint at={model.Pb} label="P_b" color={palette[1]} radius={5} delayFrames={32} />
            <GeoPoint at={model.Pc} label="P_c" color={palette[1]} radius={5} delayFrames={34} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>Pa, Pb, Pc, H thẳng hàng: {yesNo(model.collinearCheck)}</div>
        </>
      }
    />
  );
};

export const HsgSteinerLine: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Đường thẳng Steiner" subtitle="Điểm đối xứng của P ∈ (ABC) qua 3 cạnh thẳng hàng và đi qua trực tâm H" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_STEINER_LINE_DURATION_FRAMES - 50}>
      <HsgSteinerLineScene />
    </Sequence>
  </VideoStageLayout>
);

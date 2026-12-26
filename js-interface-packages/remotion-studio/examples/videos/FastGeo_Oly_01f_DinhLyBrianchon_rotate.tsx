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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createCircle,
  createLine,
  createPerpendicularLine,
  createPoint,
  intersectLines,
  isCollinear,
  rotate,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_BRIANCHON_DURATION_FRAMES = 230;

const OlyBrianchonScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 1.9;
    const circle = createCircle('omega', O, R);

    const angles = [150, 95, 35, -30, -85, -145];
    const tangents = angles.map((deg, idx) => {
      const T = rotate(createPoint(`T${idx}0`, R, 0), (deg * Math.PI) / 180, O);
      return createPerpendicularLine(`t${idx}`, createLine(`r${idx}`, O, T), T);
    });

    const V = tangents.map((t, idx) =>
      intersectLines(`V${idx}`, t, tangents[(idx + 1) % 6]!),
    );
    const [A, B, C, D, E, F] = V as [
      ReturnType<typeof createPoint>,
      ReturnType<typeof createPoint>,
      ReturnType<typeof createPoint>,
      ReturnType<typeof createPoint>,
      ReturnType<typeof createPoint>,
      ReturnType<typeof createPoint>,
    ];

    const K = intersectLines('K', createLine('AD', A, D), createLine('BE', B, E));
    const concurrentCheck = isCollinear(K, C, F);

    const bounds: GeoBoundableInput[] = [circle, A, B, C, D, E, F];
    return {A, B, C, D, E, F, K, circle, bounds, concurrentCheck};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'circum-hex',
      left: 'ABCDEF\\text{ ngoại tiếp }(O)',
      relation: '',
      right: '',
      note: 'Sáu cạnh lục giác đều tiếp xúc với đường tròn (O).',
      delayFrames: 8,
    },
    {
      id: 'brianchon',
      left: 'AD \\cap BE \\cap CF',
      relation: '=',
      right: '\\{K\\}',
      note: `Kiểm tra số: K thuộc CF là ${yesNo(model.concurrentCheck)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Định lý Brianchon'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Brianchon">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.2} delayFrames={10} durationFrames={18} />
            <GeoSegment from={model.B} to={model.C} color={palette[0]} strokeWidth={2.2} delayFrames={12} durationFrames={18} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.2} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={palette[0]} strokeWidth={2.2} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} strokeWidth={2.2} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.F} to={model.A} color={palette[0]} strokeWidth={2.2} delayFrames={20} durationFrames={18} />

            <GeoSegment from={model.A} to={model.D} color={palette[1]} dashed strokeWidth={2.2} delayFrames={36} durationFrames={20} />
            <GeoSegment from={model.B} to={model.E} color={palette[1]} dashed strokeWidth={2.2} delayFrames={40} durationFrames={20} />
            <GeoSegment from={model.C} to={model.F} color={palette[1]} dashed strokeWidth={2.2} delayFrames={44} durationFrames={20} />

            <GeoPoint at={model.K} label="K" color={theme.colors.tones.warning.ink} radius={7} delayFrames={52} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>AD, BE, CF đồng quy tại K: {yesNo(model.concurrentCheck)}</div>
        </>
      }
    />
  );
};

export const OlyBrianchon: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Brianchon" subtitle="Ba đường chéo chính của lục giác ngoại tiếp đồng quy" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_BRIANCHON_DURATION_FRAMES - 50}>
      <OlyBrianchonScene />
    </Sequence>
  </VideoStageLayout>
);

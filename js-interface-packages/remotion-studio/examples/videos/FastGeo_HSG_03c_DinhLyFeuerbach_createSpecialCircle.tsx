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
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createPoint, createSpecialCircle, createTriangle, isTangent} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const HSG_FEUERBACH_DURATION_FRAMES = 230;

const HsgFeuerbachScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.4, 2.8);
    const B = createPoint('B', -1.4, -1.0);
    const C = createPoint('C', 1.4, -1.0);
    const triangle = createTriangle('ABC', A, B, C);

    const ninePt = createSpecialCircle('ninept', triangle, 'nine-point');
    const incircle = createSpecialCircle('incircle', triangle, 'incircle');
    const exA = createSpecialCircle('exA', triangle, 'excircle');

    const tanIn = isTangent(ninePt, incircle);
    const tanExA = isTangent(ninePt, exA);

    const bounds: GeoBoundableInput[] = [triangle, ninePt, incircle, exA];
    return {triangle, ninePt, incircle, exA, bounds, tanIn, tanExA};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'inner',
      left: '(N_9)\\text{ tiếp xúc trong }(I)',
      relation: '',
      right: '',
      note: `Đường tròn Euler tiếp xúc đường tròn nội tiếp: ${yesNo(model.tanIn)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'outer',
      left: '(N_9)\\text{ tiếp xúc ngoài }(I_a)',
      relation: '',
      right: '',
      note: `Đường tròn Euler tiếp xúc đường tròn bàng tiếp góc A: ${yesNo(model.tanExA)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Định lý Feuerbach'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Feuerbach">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoCircle circle={model.ninePt} stroke={palette[1]} strokeWidth={2.8} delayFrames={14} durationFrames={24} />
            <GeoCircle circle={model.incircle} stroke={palette[0]} strokeWidth={2.4} delayFrames={24} durationFrames={22} />
            <GeoCircle circle={model.exA} stroke={palette[2]} dashed strokeWidth={2.2} delayFrames={48} durationFrames={24} label="(Iₐ)" />

            <GeoPoint at={model.ninePt.center} label="N₉" labelAngleDeg={135} color={palette[1]} radius={5} delayFrames={16} />
            <GeoPoint at={model.incircle.center} label="I" labelAngleDeg={-45} color={palette[0]} radius={5} delayFrames={26} />
            <GeoPoint at={model.exA.center} label="Iₐ" color={palette[2]} radius={5} delayFrames={50} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>Đường tròn Euler tiếp xúc trong với (I): {yesNo(model.tanIn)}; tiếp xúc ngoài với (Iₐ): {yesNo(model.tanExA)}</div>
        </>
      }
    />
  );
};

export const HsgFeuerbach: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Feuerbach" subtitle="Đường tròn Euler tiếp xúc với đường tròn nội tiếp và 3 đường tròn bàng tiếp" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_FEUERBACH_DURATION_FRAMES - 50}>
      <HsgFeuerbachScene />
    </Sequence>
  </VideoStageLayout>
);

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
  GeoAngle,
  GeoCircle,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createCircleFromPoints,
  createLine,
  createMidpoint,
  createPoint,
  createTriangle,
  createTriangleCenter,
  isConcyclic,
  projectPointOnLine,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_HUMPTY_DUMPTY_DURATION_FRAMES = 230;

const OlyHumptyDumptyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.2);
    const C = createPoint('C', 2.5, -1.0);
    const triangle = createTriangle('ABC', A, B, C);
    const H = createTriangleCenter('H', triangle, 'orthocenter');
    const Ma = createMidpoint('Ma', B, C);

    // Điểm A-Humpty P_A là hình chiếu của H lên trung tuyến AM_a -> P_A thuộc đường tròn (BHC)
    const PA = projectPointOnLine('PA', H, createLine('AMa', A, Ma));
    const circleBHC = createCircleFromPoints('BHC', B, H, C);
    const concyclic = isConcyclic(B, H, C, PA);

    const bounds: GeoBoundableInput[] = [triangle, circleBHC];
    return {A, B, C, H, Ma, PA, triangle, circleBHC, bounds, concyclic};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'humpty-def',
      left: 'P_A = \\text{hình chiếu của }H\\text{ lên }AM_a',
      relation: '',
      right: '',
      note: 'Điểm A-Humpty nằm trên đường tròn đường kính AH và trung tuyến AMₐ.',
      delayFrames: 8,
    },
    {
      id: 'concyclic',
      left: 'P_A \\in (BHC)',
      relation: '',
      right: '',
      note: `Kiểm tra số: B, H, C, Pₐ đồng viên là ${yesNo(model.concyclic)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Điểm Humpty'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa điểm Humpty trên đường tròn (BHC)">
            <GeoCircle circle={model.circleBHC} stroke={palette[1]} dashed strokeWidth={2.0} delayFrames={24} durationFrames={24} label="(BHC)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.A} to={model.Ma} color={palette[0]} strokeWidth={2.3} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.H} to={model.PA} color={palette[2]} dashed strokeWidth={1.8} delayFrames={20} durationFrames={20} />
            <GeoAngle vertex={model.PA} rayA={model.H} rayB={model.A} color={palette[2]} isRightAngle delayFrames={28} />

            <GeoPoint at={model.H} label="H" color={theme.colors.tones.warning.ink} radius={6} delayFrames={12} />
            <GeoPoint at={model.Ma} label="Mₐ" color={palette[0]} radius={5} delayFrames={16} />
            <GeoPoint at={model.PA} label="Pₐ" color={palette[1]} radius={7} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>B, H, C, Pₐ đồng viên: {yesNo(model.concyclic)}</div>
        </>
      }
    />
  );
};

export const OlyHumptyDumpty: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Điểm Humpty & Điểm Dumpty" subtitle="Hình chiếu của trực tâm H lên trung tuyến nằm trên (BHC)" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_HUMPTY_DUMPTY_DURATION_FRAMES - 50}>
      <OlyHumptyDumptyScene />
    </Sequence>
  </VideoStageLayout>
);

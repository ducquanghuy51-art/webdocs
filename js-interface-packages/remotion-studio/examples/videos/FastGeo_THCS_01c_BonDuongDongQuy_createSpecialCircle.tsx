import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoCircle,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createLine,
  createMidpoint,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  projectPointOnLine,
} from 'fastgeo';
import {ThcsLessonScene} from './ThcsLesson';

export const THCS_CENTERS_DURATION_FRAMES = 240;

const ThcsFourCentersScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -2, 2.6);
    const B = createPoint('B', -2.8, -1.4);
    const C = createPoint('C', 3.6, -1.4);
    const triangle = createTriangle('ABC', A, B, C);

    const G = createTriangleCenter('G', triangle, 'centroid');
    const H = createTriangleCenter('H', triangle, 'orthocenter');
    const O = createTriangleCenter('O', triangle, 'circumcenter');
    const I = createTriangleCenter('I', triangle, 'incenter');

    const circumcircle = createSpecialCircle('circum', triangle, 'circumcircle');
    const incircle = createSpecialCircle('incircle', triangle, 'incircle');

    const Ma = createMidpoint('Ma', B, C);
    const Mb = createMidpoint('Mb', C, A);
    const Ha = projectPointOnLine('Ha', A, createLine('BC', B, C));
    const Hb = projectPointOnLine('Hb', B, createLine('CA', C, A));

    const bounds: GeoBoundableInput[] = [triangle, circumcircle, incircle, G, H, O, I];

    return {
      A,
      B,
      C,
      G,
      H,
      O,
      I,
      Ma,
      Mb,
      Ha,
      Hb,
      triangle,
      circumcircle,
      incircle,
      bounds,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'centroid',
      left: 'G',
      relation: '=',
      right: '\\text{Trọng tâm (3 trung tuyến)}',
      note: 'Giao điểm 3 đường trung tuyến; chia mỗi trung tuyến theo tỉ số 2 : 1.',
      delayFrames: 8,
    },
    {
      id: 'orthocenter',
      left: 'H',
      relation: '=',
      right: '\\text{Trực tâm (3 đường cao)}',
      note: 'Giao điểm 3 đường cao hạ từ A, B, C xuống các cạnh đối diện.',
      delayFrames: 42,
    },
    {
      id: 'circumcenter',
      left: 'O',
      relation: '=',
      right: '\\text{Tâm ngoại tiếp (3 trung trực)}',
      note: 'Cách đều ba đỉnh OA = OB = OC = R.',
      accent: 'highlight',
      delayFrames: 78,
    },
    {
      id: 'incenter',
      left: 'I',
      relation: '=',
      right: '\\text{Tâm nội tiếp (3 phân giác)}',
      note: 'Cách đều ba cạnh của tam giác một khoảng bằng bán kính r.',
      accent: 'result',
      delayFrames: 112,
    },
  ];

  return (
    <ThcsLessonScene
      title="Bốn đường đồng quy cơ bản"
      steps={steps}
      figure={
        <GeometryCanvas
          entities={model.bounds}
          ariaLabel="Minh họa bốn điểm đồng quy cơ bản G, H, O, I trong tam giác bằng fastgeo"
        >
          <GeoCircle circle={model.circumcircle} stroke={palette[2]} dashed strokeWidth={1.8} delayFrames={74} durationFrames={26} label="(O)" />
          <GeoCircle circle={model.incircle} stroke={theme.colors.tones.success.ink} strokeWidth={2.1} delayFrames={108} durationFrames={26} />
          <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />

          {/* Trung tuyến -> G */}
          <GeoSegment from={model.A} to={model.Ma} color={palette[0]} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
          <GeoSegment from={model.B} to={model.Mb} color={palette[0]} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
          {/* Đường cao -> H */}
          <GeoSegment from={model.A} to={model.Ha} color={palette[1]} dashed strokeWidth={1.6} delayFrames={44} durationFrames={20} />
          <GeoSegment from={model.B} to={model.Hb} color={palette[1]} dashed strokeWidth={1.6} delayFrames={46} durationFrames={20} />

          <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={6} />
          <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
          <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
          <GeoPoint at={model.G} label="G" labelAngleDeg={-90} color={palette[0]} radius={7} delayFrames={22} />
          <GeoPoint at={model.H} label="H" labelAngleDeg={180} color={palette[1]} radius={7} delayFrames={52} />
          <GeoPoint at={model.O} label="O" labelAngleDeg={0} color={palette[2]} radius={7} delayFrames={84} />
          <GeoPoint at={model.I} label="I" labelAngleDeg={150} color={theme.colors.tones.success.ink} radius={7} delayFrames={116} />
        </GeometryCanvas>
      }
      summary={
        <>
          <div>G, H, O luôn thẳng hàng (đường thẳng Euler): GH = 2·GO</div>
        </>
      }
    />
  );
};

export const ThcsFourCenters: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Bốn đường đồng quy cơ bản"
        subtitle="Trọng tâm (G), Trực tâm (H), Tâm ngoại tiếp (O) & Tâm nội tiếp (I)"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_CENTERS_DURATION_FRAMES - 50}>
      <ThcsFourCentersScene />
    </Sequence>
  </VideoStageLayout>
);

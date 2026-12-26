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
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createPoint,
  createTriangle,
  createVector,
  homothety,
  reflect,
  rotate,
  translate,
} from 'fastgeo';

export const THPT_TRANSFORMATIONS_DURATION_FRAMES = 240;

/** Chỗ đặt số hiệu: tâm của ảnh; ảnh vị tự đặt cạnh đỉnh trên vì tâm trùng vùng ảnh gốc. */
const tagPosition = (vertices: ReadonlyArray<{x: number; y: number}>, index: number): [number, number] => {
  if (index === 4) return [vertices[2]!.x + 0.35, vertices[2]!.y + 0.1];
  return [
    vertices.reduce((sum, p) => sum + p.x, 0) / 3,
    vertices.reduce((sum, p) => sum + p.y, 0) / 3,
  ];
};

const ThptTransformationsScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const A = createPoint('A', 0.6, 0.5);
    const B = createPoint('B', 2.0, 0.5);
    const C = createPoint('C', 1.0, 1.8);
    const triABC = createTriangle('ABC', A, B, C);

    // 1) Phép tịnh tiến theo v = (-3.2, 0.4)
    const vShift = createVector('v', -3.2, 0.4);
    const triTranslated = createTriangle(
      'T_trans',
      translate(A, vShift),
      translate(B, vShift),
      translate(C, vShift),
    );

    // 2) Phép quay tâm O góc 90°
    const triRotated = createTriangle(
      'T_rot',
      rotate(A, Math.PI / 2, O),
      rotate(B, Math.PI / 2, O),
      rotate(C, Math.PI / 2, O),
    );

    // 3) Phép đối xứng tâm O
    const triReflected = createTriangle(
      'T_ref',
      reflect(A, O),
      reflect(B, O),
      reflect(C, O),
    );

    // 4) Phép vị tự tâm O tỉ số k = 1.45
    const triScaled = createTriangle(
      'T_hom',
      homothety(A, O, 1.45),
      homothety(B, O, 1.45),
      homothety(C, O, 1.45),
    );

    const bounds: GeoBoundableInput[] = [
      triABC,
      triTranslated,
      triRotated,
      triReflected,
      triScaled,
      O,
    ];
    return {O, triABC, triTranslated, triRotated, triReflected, triScaled, bounds};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: 'T_{\\vec{v}},\\quad Q_{(O,\\,90^\\circ)},\\quad \\text{Đ}_O',
      note: '1: tịnh tiến, 2: quay 90°, 3: đối xứng tâm O. Cả ba giữ nguyên độ dài.',
      delayFrames: 8,
    },
    {
      latex: 'V_{(O,\\,k)},\\quad k = 1{,}45',
      note: '4: phép vị tự biến tam giác ABC thành tam giác đồng dạng.',
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Phép dời hình và phép đồng dạng"
      title="Phép biến hình phẳng"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa các phép biến hình phẳng"
          >
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={model.triTranslated} stroke={palette[0]} strokeWidth={2.2} delayFrames={20} durationFrames={22} />
            <GeoPolygon triangle={model.triRotated} stroke={palette[1]} strokeWidth={2.2} delayFrames={36} durationFrames={22} />
            <GeoPolygon triangle={model.triReflected} stroke={palette[2]} strokeWidth={2.2} delayFrames={52} durationFrames={22} />
            <GeoPolygon triangle={model.triScaled} stroke={theme.colors.tones.warning.ink} strokeWidth={2.2} delayFrames={72} durationFrames={22} />
            {[model.triABC, model.triTranslated, model.triRotated, model.triReflected, model.triScaled].map((triangle, index) => (
              <GeoPoint
                key={triangle.id}
                at={createPoint(`label${index}`, ...tagPosition(triangle.vertices, index))}
                label={['ABC', '1', '2', '3', '4'][index]}
                radius={0}
                labelDistance={0}
                delayFrames={[14, 32, 48, 66, 86][index]!}
              />
            ))}
            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptPlaneTransformations: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Các phép biến hình phẳng"
        subtitle="Tịnh tiến, Phép quay, Đối xứng & Phép vị tự"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_TRANSFORMATIONS_DURATION_FRAMES - 50}>
      <ThptTransformationsScene />
    </Sequence>
  </VideoStageLayout>
);

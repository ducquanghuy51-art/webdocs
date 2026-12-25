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
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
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

  const steps: DerivationStep[] = [
    {
      id: 'isometries',
      left: 'T_{\\vec{v}},\\; Q_{(O, 90^\\circ)},\\; \\text{Đ}_O',
      relation: '',
      right: '',
      note: 'Tịnh tiến (translate), Phép quay (rotate) và Đối xứng (reflect) bảo toàn khoảng cách.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'homothety',
      left: 'V_{(O, k)}',
      relation: '\\Rightarrow',
      right: "\\triangle A'B'C' \\sim \\triangle ABC",
      note: 'Phép vị tự (homothety) tỉ số k = 1.45 biến tam giác thành tam giác đồng dạng.',
      accent: 'result',
      delayFrames: 72,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={model.bounds}
            width={920}
            height={720}
            ariaLabel="Minh họa các phép biến hình phẳng bằng fastgeo"
          >
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={model.triTranslated} stroke={palette[0]} strokeWidth={2.2} delayFrames={20} durationFrames={22} />
            <GeoPolygon triangle={model.triRotated} stroke={palette[1]} strokeWidth={2.2} delayFrames={36} durationFrames={22} />
            <GeoPolygon triangle={model.triReflected} stroke={palette[2]} strokeWidth={2.2} delayFrames={52} durationFrames={22} />
            <GeoPolygon triangle={model.triScaled} stroke={theme.colors.tones.warning.ink} strokeWidth={2.2} delayFrames={72} durationFrames={22} />
            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={84} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.2 Phép biến hình phẳng (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                translate · rotate · reflect · homothety
              </strong>
            </div>
          </Fade>
        </div>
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

import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  Fade,
  useSafeFrame,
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
  computeDistance,
  createCircle,
  createLine,
  createPoint,
  intersectLines,
  rotate,
} from 'fastgeo';
import {ProofScene} from './shared/ProofScene';

export const HSG_HARUKI_DURATION_FRAMES = 230;

const HsgHarukiScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  // Dây EF di chuyển trên cung lớn AB để minh họa xy/z = const
  const shiftDeg = interpolate(frame, [65, 145], [0, 26], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('Ob', 0, 0);
    return [createCircle('cb', O, 2.4)];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const circle = createCircle('omega', O, R);
    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    // Hai dây AB, CD cố định và không cắt nhau; P chạy trên cung AB không chứa C, D.
    // PD, PC cắt AB tại E, F: AE·BF/EF không đổi khi P di động.
    const A = ptAt('A', 205);
    const B = ptAt('B', 335);
    const C = ptAt('C', 50);
    const D = ptAt('D', 130);
    const P = ptAt('P', 270 + shiftDeg);

    const lAB = createLine('AB', A, B);
    const E = intersectLines('E', lAB, createLine('PD', P, D));
    const F = intersectLines('F', lAB, createLine('PC', P, C));

    const ae = computeDistance(A, E).value ?? 0;
    const bf = computeDistance(B, F).value ?? 0;
    const ef = computeDistance(E, F).value ?? 1;

    return {O, A, B, C, D, E, F, P, circle, ae, bf, ef, val: (ae * bf) / ef};
  }, [shiftDeg]);

  const steps: DerivationStep[] = [
    {
      id: 'haruki',
      left: '\\frac{AE \\cdot BF}{EF}',
      relation: '=',
      right: '\\text{hằng số}',
      note: 'AB, CD là hai dây cố định; PD, PC cắt AB tại E, F.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'measure',
      left: `AE=${model.ae.toFixed(2)},\\; BF=${model.bf.toFixed(2)},\\; EF=${model.ef.toFixed(2)}`,
      relation: '\\Rightarrow',
      right: `\\frac{AE\\cdot BF}{EF} = ${model.val.toFixed(3)}`,
      note: 'P di chuyển, ba độ dài đổi nhưng tỉ số giữ nguyên.',
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Bổ đề Haruki'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={unionBounds} width={760} height={640} ariaLabel="Minh họa bổ đề Haruki">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.4} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[2]} strokeWidth={2.4} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.P} to={model.D} color={palette[1]} strokeWidth={2.4} delayFrames={22} durationFrames={20} />
            <GeoSegment from={model.P} to={model.C} color={palette[1]} strokeWidth={2.4} delayFrames={24} durationFrames={20} />
            <GeoPoint at={model.A} label="A" labelAngleDeg={200} color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.B} label="B" labelAngleDeg={-20} color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" labelAngleDeg={45} color={palette[2]} radius={6} delayFrames={14} />
            <GeoPoint at={model.D} label="D" labelAngleDeg={135} color={palette[2]} radius={6} delayFrames={14} />
            <GeoPoint at={model.P} label="P" labelAngleDeg={270} color={theme.colors.tones.warning.ink} radius={6} delayFrames={22} />
            <GeoPoint at={model.E} label="E" labelAngleDeg={135} color={palette[1]} radius={6} delayFrames={28} />
            <GeoPoint at={model.F} label="F" labelAngleDeg={45} color={palette[1]} radius={6} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>AE·BF / EF = {model.val.toFixed(4)}</div>
        </>
      }
    />
  );
};

export const HsgHaruki: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Bổ đề Haruki" subtitle="Tỉ số AE·BF / EF không đổi khi P chạy trên cung AB" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_HARUKI_DURATION_FRAMES - 50}>
      <HsgHarukiScene />
    </Sequence>
  </VideoStageLayout>
);

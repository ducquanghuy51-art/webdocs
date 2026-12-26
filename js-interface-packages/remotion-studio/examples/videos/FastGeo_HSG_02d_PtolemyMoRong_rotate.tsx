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
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoCircle,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createCircle, createPoint, rotate} from 'fastgeo';

export const HSG_EXTENDED_PTOLEMY_DURATION_FRAMES = 230;

const HsgExtendedPtolemyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  // Điểm C dịch ra ngoài đường tròn (O) để minh họa bất đẳng thức Ptolemy mở rộng > AC·BD
  const offsetR = interpolate(frame, [65, 145], [0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('Ob', 0, 0);
    return [createCircle('cb', O, 2.3), createPoint('Cmax', 3.4, -2.0)];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.3;
    const circle = createCircle('omega', O, R);
    const ptAt = (id: string, deg: number, r = R) =>
      rotate(createPoint(`${id}0`, r, 0), (deg * Math.PI) / 180, O);

    const A = ptAt('A', 135);
    const B = ptAt('B', 30);
    const C = ptAt('C', -35, R + offsetR);
    const D = ptAt('D', -145);

    const ab = computeDistance(A, B).value ?? 0;
    const cd = computeDistance(C, D).value ?? 0;
    const ad = computeDistance(A, D).value ?? 0;
    const bc = computeDistance(B, C).value ?? 0;
    const ac = computeDistance(A, C).value ?? 0;
    const bd = computeDistance(B, D).value ?? 0;

    const lhs = ab * cd + ad * bc;
    const rhs = ac * bd;

    return {A, B, C, D, circle, lhs, rhs, gap: lhs - rhs};
  }, [offsetR]);

  const steps: DerivationStep[] = [
    {
      id: 'ineq',
      left: 'AB\\cdot CD + AD\\cdot BC',
      relation: '\\ge',
      right: 'AC\\cdot BD',
      note: 'Với tứ giác bất kỳ, vế trái luôn lớn hơn hoặc bằng tích hai đường chéo.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'gap',
      left: `\\text{Chênh lệch} = ${model.gap.toFixed(3)}`,
      relation: '\\ge',
      right: '0',
      note: `AB·CD + AD·BC = ${model.lhs.toFixed(2)}, AC·BD = ${model.rhs.toFixed(2)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={unionBounds} width={920} height={720} ariaLabel="Minh họa bất đẳng thức Ptolemy mở rộng bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.4} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.B} to={model.C} color={palette[0]} strokeWidth={2.4} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.4} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.D} to={model.A} color={palette[0]} strokeWidth={2.4} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.A} to={model.C} color={palette[1]} dashed strokeWidth={2.2} delayFrames={36} durationFrames={20} />
            <GeoSegment from={model.B} to={model.D} color={palette[1]} dashed strokeWidth={2.2} delayFrames={38} durationFrames={20} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.2 Bất đẳng thức Ptolemy mở rộng (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>LHS = {model.lhs.toFixed(3)} ≥ RHS = {model.rhs.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgExtendedPtolemy: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Ptolemy mở rộng" subtitle="Bất đẳng thức Ptolemy cho tứ giác bất kỳ" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_EXTENDED_PTOLEMY_DURATION_FRAMES - 50}>
      <HsgExtendedPtolemyScene />
    </Sequence>
  </VideoStageLayout>
);

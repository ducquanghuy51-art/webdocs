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
  GeoAngle,
  GeoCircle,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  createCircle,
  createPoint,
  rotate,
} from 'fastgeo';

export const THCS_CYCLIC_QUAD_DURATION_FRAMES = 230;

const ThcsCyclicQuadrilateralScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const circle = createCircle('omega', O, R);

    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    const A = ptAt('A', 130);
    const B = ptAt('B', 25);
    const C = ptAt('C', -38);
    const D = ptAt('D', -142);

    const angA = computeAngle(D, A, B, {unit: 'deg'}).value ?? 0;
    const angC = computeAngle(B, C, D, {unit: 'deg'}).value ?? 0;
    const angADB = computeAngle(A, D, B, {unit: 'deg'}).value ?? 0;
    const angACB = computeAngle(A, C, B, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle];
    return {
      O,
      A,
      B,
      C,
      D,
      circle,
      bounds,
      angA,
      angC,
      sumAC: angA + angC,
      angADB,
      angACB,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'opp-sum',
      left: '\\widehat{A} + \\widehat{C}',
      relation: '=',
      right: '180^\\circ',
      note: `Tổng hai góc đối: ∠A (${model.angA.toFixed(1)}°) + ∠C (${model.angC.toFixed(1)}°) = ${model.sumAC.toFixed(1)}°.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'same-arc',
      left: '\\widehat{ADB}',
      relation: '=',
      right: '\\widehat{ACB}',
      note: `Hai đỉnh kề D, C cùng nhìn AB dưới góc bằng nhau: ${model.angADB.toFixed(1)}° = ${model.angACB.toFixed(1)}°.`,
      accent: 'result',
      delayFrames: 60,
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
            ariaLabel="Minh họa tứ giác nội tiếp và hai dấu hiệu nhận biết bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.6} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.B} to={model.C} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.D} to={model.A} color={theme.colors.textPrimary} strokeWidth={2.3} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.A} to={model.C} color={palette[1]} dashed strokeWidth={1.8} delayFrames={52} durationFrames={20} />
            <GeoSegment from={model.B} to={model.D} color={palette[1]} dashed strokeWidth={1.8} delayFrames={54} durationFrames={20} />

            <GeoAngle vertex={model.A} rayA={model.D} rayB={model.B} color={palette[2]} label="A" delayFrames={24} />
            <GeoAngle vertex={model.C} rayA={model.B} rayB={model.D} color={palette[2]} label="C" delayFrames={28} />
            <GeoAngle vertex={model.D} rayA={model.A} rayB={model.B} color={palette[1]} label="α" delayFrames={62} />
            <GeoAngle vertex={model.C} rayA={model.A} rayB={model.B} color={palette[1]} label="α" delayFrames={66} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={4} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={6} delayFrames={16} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Tứ giác nội tiếp (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                ∠A + ∠C = {model.sumAC.toFixed(1)}° · ∠ADB = ∠ACB = {model.angADB.toFixed(1)}°
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsCyclicQuadrilateral: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tứ giác nội tiếp"
        subtitle="Tổng hai góc đối bằng 180° & Hai đỉnh kề cùng nhìn một cạnh"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_CYCLIC_QUAD_DURATION_FRAMES - 50}>
      <ThcsCyclicQuadrilateralScene />
    </Sequence>
  </VideoStageLayout>
);

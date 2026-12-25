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
  createLine,
  createPoint,
  intersectLines,
  rotate,
} from 'fastgeo';

export const THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES = 230;

const ThcsInteriorExteriorAngleScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const circle = createCircle('omega', O, R);

    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    const A = ptAt('A', 135);
    const B = ptAt('B', 35);
    const C = ptAt('C', -40);
    const D = ptAt('D', -145);

    // Đỉnh bên trong: I = AC ∩ BD
    const lineAC = createLine('AC', A, C);
    const lineBD = createLine('BD', B, D);
    const I = intersectLines('I', lineAC, lineBD);

    // Đỉnh bên ngoài: E = AB ∩ DC
    const lineAB = createLine('AB', A, B);
    const lineDC = createLine('DC', D, C);
    const E = intersectLines('E', lineAB, lineDC);

    const angAIB = computeAngle(A, I, B, {unit: 'deg'}).value ?? 0;
    const angBEC = computeAngle(B, E, C, {unit: 'deg'}).value ?? 0;
    const arcAB = computeAngle(A, O, B, {unit: 'deg'}).value ?? 0;
    const arcCD = computeAngle(C, O, D, {unit: 'deg'}).value ?? 0;
    const arcAD = computeAngle(A, O, D, {unit: 'deg'}).value ?? 0;
    const arcBC = computeAngle(B, O, C, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle, E];

    return {
      O,
      A,
      B,
      C,
      D,
      I,
      E,
      circle,
      bounds,
      angAIB,
      angBEC,
      halfSum: 0.5 * (arcAB + arcCD),
      halfDiff: 0.5 * Math.abs(arcAD - arcBC),
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'interior',
      left: '\\widehat{AIB}',
      relation: '=',
      right: '\\frac{\\text{sđ}\\wideparen{AB} + \\text{sđ}\\wideparen{CD}}{2}',
      note: `Góc đỉnh bên trong I: ∠AIB = ${model.angAIB.toFixed(1)}° = nửa tổng 2 cung (${model.halfSum.toFixed(1)}°).`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'exterior',
      left: '\\widehat{AED}',
      relation: '=',
      right: '\\frac{\\text{sđ}\\wideparen{AD} - \\text{sđ}\\wideparen{BC}}{2}',
      note: `Góc đỉnh bên ngoài E: ∠AED = ${model.angBEC.toFixed(1)}° = nửa hiệu 2 cung (${model.halfDiff.toFixed(1)}°).`,
      accent: 'result',
      delayFrames: 56,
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
            ariaLabel="Minh họa góc có đỉnh bên trong và bên ngoài đường tròn bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoSegment from={model.A} to={model.C} color={palette[0]} strokeWidth={2.2} delayFrames={14} durationFrames={22} />
            <GeoSegment from={model.B} to={model.D} color={palette[0]} strokeWidth={2.2} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.A} to={model.E} color={palette[1]} strokeWidth={2.2} delayFrames={50} durationFrames={22} />
            <GeoSegment from={model.D} to={model.E} color={palette[1]} strokeWidth={2.2} delayFrames={52} durationFrames={22} />

            <GeoAngle vertex={model.I} rayA={model.A} rayB={model.B} color={palette[0]} label="I" delayFrames={24} />
            <GeoAngle vertex={model.E} rayA={model.A} rayB={model.D} color={palette[1]} label="E" delayFrames={60} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={4} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={14} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={16} />
            <GeoPoint at={model.I} label="I" color={palette[0]} radius={6} delayFrames={22} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={6} delayFrames={58} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Góc bên trong &amp; bên ngoài (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                ∠AIB = {model.angAIB.toFixed(1)}° (nửa tổng = {model.halfSum.toFixed(1)}°) · ∠AED = {model.angBEC.toFixed(1)}° (nửa hiệu = {model.halfDiff.toFixed(1)}°)
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsInteriorExteriorAngles: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Góc đỉnh bên trong & bên ngoài đường tròn"
        subtitle="Nửa tổng và nửa hiệu số đo hai cung bị chắn"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_INTERIOR_EXTERIOR_ANGLE_DURATION_FRAMES - 50}>
      <ThcsInteriorExteriorAngleScene />
    </Sequence>
  </VideoStageLayout>
);

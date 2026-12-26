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
  computeDistance,
  createCircle,
  createLine,
  createPerpendicularLine,
  createPoint,
  intersectLines,
} from 'fastgeo';

export const THCS_TWO_TANGENTS_DURATION_FRAMES = 230;

const ThcsTwoTangentsScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const circle = createCircle('omega', O, R);

    const A = createPoint('A', 1.35, Math.sqrt(R * R - 1.35 * 1.35));
    const B = createPoint('B', 1.35, -Math.sqrt(R * R - 1.35 * 1.35));
    const tanA = createPerpendicularLine('tanA', createLine('OA', O, A), A);
    const tanB = createPerpendicularLine('tanB', createLine('OB', O, B), B);
    const P = intersectLines('P', tanA, tanB);

    const pa = computeDistance(P, A).value ?? 0;
    const pb = computeDistance(P, B).value ?? 0;
    const angAPO = computeAngle(A, P, O, {unit: 'deg'}).value ?? 0;
    const angBPO = computeAngle(B, P, O, {unit: 'deg'}).value ?? 0;
    const angAOP = computeAngle(A, O, P, {unit: 'deg'}).value ?? 0;
    const angBOP = computeAngle(B, O, P, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle, P];
    return {O, A, B, P, circle, bounds, pa, pb, angAPO, angBPO, angAOP, angBOP};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'equal-len',
      left: 'PA',
      relation: '=',
      right: 'PB',
      note: `Điểm cắt hai tiếp tuyến cách đều 2 tiếp điểm: PA = ${model.pa.toFixed(2)}, PB = ${model.pb.toFixed(2)}.`,
      delayFrames: 8,
    },
    {
      id: 'bisect-p',
      left: '\\widehat{APO}',
      relation: '=',
      right: '\\widehat{BPO}',
      note: `PO là tia phân giác ∠APB: ∠APO = ${model.angAPO.toFixed(1)}°, ∠BPO = ${model.angBPO.toFixed(1)}°.`,
      accent: 'highlight',
      delayFrames: 48,
    },
    {
      id: 'bisect-o',
      left: '\\widehat{AOP}',
      relation: '=',
      right: '\\widehat{BOP}',
      note: `OP là tia phân giác ∠AOB: ∠AOP = ${model.angAOP.toFixed(1)}°, ∠BOP = ${model.angBOP.toFixed(1)}°.`,
      accent: 'result',
      delayFrames: 88,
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
            ariaLabel="Minh họa tính chất hai tiếp tuyến cắt nhau bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoSegment from={model.O} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.O} to={model.B} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.O} to={model.P} color={palette[2]} dashed strokeWidth={2.0} delayFrames={42} durationFrames={22} />
            <GeoSegment from={model.P} to={model.A} color={palette[0]} strokeWidth={2.6} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.P} to={model.B} color={palette[0]} strokeWidth={2.6} delayFrames={22} durationFrames={22} />

            <GeoAngle vertex={model.A} rayA={model.O} rayB={model.P} color={theme.colors.textSecondary} isRightAngle delayFrames={26} />
            <GeoAngle vertex={model.B} rayA={model.O} rayB={model.P} color={theme.colors.textSecondary} isRightAngle delayFrames={28} />
            <GeoAngle vertex={model.P} rayA={model.A} rayB={model.O} color={palette[1]} delayFrames={52} />
            <GeoAngle vertex={model.P} rayA={model.O} rayB={model.B} color={palette[1]} delayFrames={56} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.P} label="P" color={palette[0]} radius={6} delayFrames={22} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={96} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Hai tiếp tuyến cắt nhau (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                PA = PB = {model.pa.toFixed(2)} · ∠APO = ∠BPO = {model.angAPO.toFixed(1)}°
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsTwoTangents: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tính chất hai tiếp tuyến cắt nhau"
        subtitle="PA = PB, PO là phân giác ∠APB và OP là phân giác ∠AOB"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_TWO_TANGENTS_DURATION_FRAMES - 50}>
      <ThcsTwoTangentsScene />
    </Sequence>
  </VideoStageLayout>
);

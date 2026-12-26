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
  reflect,
  rotate,
} from 'fastgeo';

export const THCS_CIRCLE_DURATION_FRAMES = 230;

const ThcsInscribedCentralAngleScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const cAngleDeg = interpolate(frame, [65, 145], [85, 155], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('O_b', 0, 0);
    return [createCircle('c_b', O, 2.5)];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.5;
    const circle = createCircle('omega', O, R);

    const A = createPoint('A', 1.6, Math.sqrt(R * R - 1.6 * 1.6));
    const B = createPoint('B', 1.6, -Math.sqrt(R * R - 1.6 * 1.6));
    const C = rotate(createPoint('C0', R, 0), (cAngleDeg * Math.PI) / 180, O);
    // D đối xứng với B qua O -> BD là đường kính, góc BCD chắn nửa đường tròn = 90°
    const D = reflect(B, O);

    const angleAOB = computeAngle(A, O, B, {unit: 'deg'}).value ?? 0;
    const angleACB = computeAngle(A, C, B, {unit: 'deg'}).value ?? 0;
    const angleBCD = computeAngle(B, C, D, {unit: 'deg'}).value ?? 0;

    return {O, A, B, C, D, circle, angleAOB, angleACB, angleBCD};
  }, [cAngleDeg]);

  const steps: DerivationStep[] = [
    {
      id: 'inscribed',
      left: '\\widehat{ACB}',
      relation: '=',
      right: '\\frac{1}{2}\\widehat{AOB}',
      note: `Cùng chắn cung AB: ∠ACB = ${model.angleACB.toFixed(1)}°, góc ở tâm ∠AOB = ${model.angleAOB.toFixed(1)}°.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'semicircle',
      left: 'BD\\text{ là đường kính}',
      relation: '\\Rightarrow',
      right: '\\widehat{BCD} = 90^\\circ',
      note: `Góc nội tiếp chắn nửa đường tròn: ∠BCD = ${model.angleBCD.toFixed(1)}°.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={unionBounds}
            width={920}
            height={720}
            ariaLabel="Minh họa góc ở tâm, góc nội tiếp và góc chắn nửa đường tròn bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={26} label="(O)" />
            <GeoSegment from={model.O} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.B} to={model.D} color={palette[1]} dashed strokeWidth={1.8} delayFrames={56} durationFrames={20} />
            <GeoSegment from={model.C} to={model.A} color={palette[0]} strokeWidth={2.3} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.C} to={model.B} color={palette[0]} strokeWidth={2.3} delayFrames={22} durationFrames={22} />
            <GeoSegment from={model.C} to={model.D} color={palette[1]} strokeWidth={2.3} delayFrames={60} durationFrames={22} />

            <GeoAngle vertex={model.O} rayA={model.A} rayB={model.B} color={palette[2]} label="2α" delayFrames={20} />
            <GeoAngle vertex={model.C} rayA={model.A} rayB={model.B} color={palette[0]} label="α" delayFrames={26} />
            <GeoAngle vertex={model.C} rayA={model.B} rayB={model.D} color={palette[1]} isRightAngle delayFrames={66} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={14} />
            <GeoPoint at={model.C} label="C" color={palette[0]} radius={6} delayFrames={22} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={6} delayFrames={58} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Góc ở tâm &amp; Góc nội tiếp (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                ∠AOB = {model.angleAOB.toFixed(1)}° = 2·∠ACB ({model.angleACB.toFixed(1)}°) · ∠BCD = {model.angleBCD.toFixed(1)}°
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsCircleTheorems: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Góc ở tâm & Góc nội tiếp"
        subtitle="Góc nội tiếp bằng nửa góc ở tâm & Góc chắn nửa đường tròn bằng 90°"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_CIRCLE_DURATION_FRAMES - 50}>
      <ThcsInscribedCentralAngleScene />
    </Sequence>
  </VideoStageLayout>
);

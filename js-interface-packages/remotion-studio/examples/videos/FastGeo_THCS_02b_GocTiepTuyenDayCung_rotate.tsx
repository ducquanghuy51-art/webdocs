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
  rotate,
} from 'fastgeo';

export const THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES = 220;

const ThcsTangentChordAngleScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const cDeg = interpolate(frame, [65, 145], [105, 165], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('Ob', 0, 0.3);
    const Ax = createPoint('Axb', 2.8, -2.2);
    return [createCircle('cb', O, 2.5), Ax];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0.3);
    const R = 2.5;
    const circle = createCircle('omega', O, R);

    // Tiếp điểm A ở đáy (0, 0.3 - R), tiếp tuyến Ax nằm ngang sang phải
    const A = createPoint('A', 0, 0.3 - R);
    const xPt = createPoint('x', 2.8, 0.3 - R);
    const B = rotate(A, (108 * Math.PI) / 180, O);
    const C = rotate(A, (cDeg * Math.PI) / 180, O);

    const angBAx = computeAngle(B, A, xPt, {unit: 'deg'}).value ?? 0;
    const angACB = computeAngle(A, C, B, {unit: 'deg'}).value ?? 0;

    return {O, A, B, C, xPt, circle, angBAx, angACB};
  }, [cDeg]);

  const steps: DerivationStep[] = [
    {
      id: 'tangent',
      left: 'Ax \\perp OA',
      relation: '\\text{tại }',
      right: 'A',
      note: 'Ax là tia tiếp tuyến của đường tròn (O) tại tiếp điểm A.',
      delayFrames: 8,
    },
    {
      id: 'measure',
      left: '\\widehat{BAx}',
      relation: '=',
      right: '\\frac{1}{2}\\text{sđ}\\wideparen{AB}',
      note: `Góc tạo bởi tia tiếp tuyến Ax và dây AB: ∠BAx = ${model.angBAx.toFixed(1)}°.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'equal-inscribed',
      left: '\\widehat{BAx}',
      relation: '=',
      right: '\\widehat{ACB}',
      note: `Cùng chắn cung AB: ∠BAx (${model.angBAx.toFixed(1)}°) = ∠ACB (${model.angACB.toFixed(1)}°).`,
      accent: 'result',
      delayFrames: 82,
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
            ariaLabel="Minh họa góc tạo bởi tia tiếp tuyến và dây cung bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoSegment from={model.O} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.A} to={model.xPt} color={palette[1]} strokeWidth={2.6} delayFrames={14} durationFrames={22} />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.6} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.C} to={model.A} color={palette[2]} strokeWidth={2.1} delayFrames={36} durationFrames={20} />
            <GeoSegment from={model.C} to={model.B} color={palette[2]} strokeWidth={2.1} delayFrames={38} durationFrames={20} />

            <GeoAngle vertex={model.A} rayA={model.B} rayB={model.xPt} color={palette[1]} label="α" delayFrames={30} />
            <GeoAngle vertex={model.C} rayA={model.A} rayB={model.B} color={palette[2]} label="α" delayFrames={44} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={6} delayFrames={20} />
            <GeoPoint at={model.C} label="C" color={palette[2]} radius={6} delayFrames={36} />
            <GeoPoint at={model.xPt} label="x" color={palette[1]} radius={4} delayFrames={16} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Góc tiếp tuyến &amp; dây cung (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>∠BAx = {model.angBAx.toFixed(1)}° = ∠ACB ({model.angACB.toFixed(1)}°)</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsTangentChordAngle: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Góc tạo bởi tia tiếp tuyến & dây cung"
        subtitle="Bằng góc nội tiếp cùng chắn một cung"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_TANGENT_CHORD_ANGLE_DURATION_FRAMES - 50}>
      <ThcsTangentChordAngleScene />
    </Sequence>
  </VideoStageLayout>
);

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
import {
  computeDistance,
  createCircle,
  createLine,
  createPoint,
  intersectLines,
  rotate,
} from 'fastgeo';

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

    // 2 dây cố định AB, CD cắt tại P; dây EF di động cắt AB tại X, CD tại Y (tức 3 dây tạo tam giác)
    // Dạng chuẩn Haruki: 3 dây AB, CD, EF đôi một cắt nhau trên (O): E trên cung nhỏ AC, F trên cung BD...
    const A = ptAt('A', 155);
    const B = ptAt('B', -15);
    const C = ptAt('C', 35);
    const D = ptAt('D', -135);
    const E = ptAt('E', 100 + shiftDeg);
    const F = ptAt('F', -75 + shiftDeg);

    const lAB = createLine('AB', A, B);
    const lCD = createLine('CD', C, D);
    const lEF = createLine('EF', E, F);
    const P = intersectLines('P', lAB, lEF);
    const Q = intersectLines('Q', lCD, lEF);

    // Trên dây EF: độ dài x = EP, z = PQ, y = QF -> xy/z không đổi khi E,F di động sao cho dây khác cố định!
    const x = computeDistance(E, P).value ?? 0;
    const z = computeDistance(P, Q).value ?? 1;
    const y = computeDistance(Q, F).value ?? 0;

    return {O, A, B, C, D, E, F, P, Q, circle, x, y, z, val: (x * y) / z};
  }, [shiftDeg]);

  const steps: DerivationStep[] = [
    {
      id: 'haruki',
      left: '\\frac{EP \\cdot QF}{PQ}',
      relation: '=',
      right: '\\text{hằng số}',
      note: 'Bổ đề Haruki cho ba dây cung cắt nhau trên đường tròn.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'measure',
      left: `x=${model.x.toFixed(2)},\\; y=${model.y.toFixed(2)},\\; z=${model.z.toFixed(2)}`,
      relation: '\\Rightarrow',
      right: `\\frac{xy}{z} = ${model.val.toFixed(3)}`,
      note: 'Đo trực tiếp bằng computeDistance của fastgeo.',
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={unionBounds} width={920} height={720} ariaLabel="Minh họa bổ đề Haruki bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.4} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[2]} strokeWidth={2.4} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.E} to={model.F} color={palette[1]} strokeWidth={2.8} delayFrames={22} durationFrames={20} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={5} delayFrames={22} />
            <GeoPoint at={model.F} label="F" color={palette[1]} radius={5} delayFrames={24} />
            <GeoPoint at={model.P} label="P" color={theme.colors.tones.warning.ink} radius={6} delayFrames={28} />
            <GeoPoint at={model.Q} label="Q" color={theme.colors.tones.warning.ink} radius={6} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.2 Bổ đề Haruki (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>xy / z = {model.val.toFixed(4)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgHaruki: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Bổ đề Haruki" subtitle="Tỉ số xy / z của ba dây cung cắt nhau" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_HARUKI_DURATION_FRAMES - 50}>
      <HsgHarukiScene />
    </Sequence>
  </VideoStageLayout>
);

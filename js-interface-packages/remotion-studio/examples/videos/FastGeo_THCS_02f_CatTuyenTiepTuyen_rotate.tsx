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
  computeDistance,
  createCircle,
  createLine,
  createPerpendicularLine,
  createPoint,
  intersectLineCircle,
  intersectLines,
  rotate,
} from 'fastgeo';

export const THCS_SECANT_TANGENT_DURATION_FRAMES = 240;

const ThcsSecantTangentScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.3;
    const circle = createCircle('omega', O, R);

    const ptAt = (id: string, deg: number) =>
      rotate(createPoint(`${id}0`, R, 0), (deg * Math.PI) / 180, O);

    // 1) Hai dây AB và CD cắt nhau tại P bên trong đường tròn
    const A = ptAt('A', 135);
    const B = ptAt('B', -30);
    const C = ptAt('C', 55);
    const D = ptAt('D', -145);
    const P = intersectLines('P', createLine('AB', A, B), createLine('CD', C, D));

    const pa = computeDistance(P, A).value ?? 0;
    const pb = computeDistance(P, B).value ?? 0;
    const pc = computeDistance(P, C).value ?? 0;
    const pd = computeDistance(P, D).value ?? 0;

    // 2) Tiếp điểm T, điểm Q trên tiếp tuyến tại T, và cát tuyến QEF
    const T = ptAt('T', -75);
    const tanT = createPerpendicularLine('tanT', createLine('OT', O, T), T);
    const Q = intersectLines('Q', tanT, createLine('horiz', createPoint('h1', 0, -2.5), createPoint('h2', 5, -2.5)));
    const secQ = createLine('QE', Q, createPoint('dir', -1.8, 1.4));
    const hits = intersectLineCircle(secQ, circle, {idPrefix: 'qhit'});
    const sorted = [...hits].sort(
      (u, v) => (computeDistance(Q, u).value ?? 0) - (computeDistance(Q, v).value ?? 0),
    );
    const E = sorted[0] ?? A;
    const F = sorted[1] ?? D;

    const qt = computeDistance(Q, T).value ?? 0;
    const qe = computeDistance(Q, E).value ?? 0;
    const qf = computeDistance(Q, F).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle, Q];
    return {
      O,
      A,
      B,
      C,
      D,
      P,
      T,
      Q,
      E,
      F,
      circle,
      bounds,
      paPb: pa * pb,
      pcPd: pc * pd,
      qtSq: qt * qt,
      qeQf: qe * qf,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'chords',
      left: 'PA \\cdot PB',
      relation: '=',
      right: 'PC \\cdot PD',
      note: `Hai dây cắt nhau tại P: PA·PB = ${model.paPb.toFixed(2)}, PC·PD = ${model.pcPd.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'secant-tan',
      left: 'QT^2',
      relation: '=',
      right: 'QE \\cdot QF',
      note: `Tiếp tuyến QT & cát tuyến QEF: QT² = ${model.qtSq.toFixed(2)}, QE·QF = ${model.qeQf.toFixed(2)}.`,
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
            entities={model.bounds}
            width={920}
            height={720}
            ariaLabel="Minh họa hệ thức hai dây cắt nhau và tiếp tuyến cát tuyến bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.3} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.3} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.Q} to={model.T} color={palette[1]} strokeWidth={2.5} delayFrames={56} durationFrames={22} />
            <GeoSegment from={model.Q} to={model.F} color={palette[2]} strokeWidth={2.3} delayFrames={60} durationFrames={22} />
            <GeoSegment from={model.O} to={model.T} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={52} durationFrames={18} />
            <GeoAngle vertex={model.T} rayA={model.O} rayB={model.Q} color={theme.colors.textSecondary} isRightAngle delayFrames={60} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={14} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={16} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={18} />
            <GeoPoint at={model.P} label="P" color={palette[0]} radius={6} delayFrames={22} />
            <GeoPoint at={model.T} label="T" color={palette[1]} radius={6} delayFrames={56} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={6} delayFrames={58} />
            <GeoPoint at={model.E} label="E" color={palette[2]} radius={5} delayFrames={64} />
            <GeoPoint at={model.F} label="F" color={palette[2]} radius={5} delayFrames={66} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={80} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Hệ thức dây cung &amp; cát tuyến (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                PA·PB = {model.paPb.toFixed(2)} (= PC·PD = {model.pcPd.toFixed(2)}) · QT² = {model.qtSq.toFixed(2)} (= QE·QF = {model.qeQf.toFixed(2)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsSecantTangentPower: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hệ thức cát tuyến & tiếp tuyến"
        subtitle="Hai dây cắt nhau PA·PB = PC·PD & Tiếp tuyến QT² = QE·QF"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_SECANT_TANGENT_DURATION_FRAMES - 50}>
      <ThcsSecantTangentScene />
    </Sequence>
  </VideoStageLayout>
);

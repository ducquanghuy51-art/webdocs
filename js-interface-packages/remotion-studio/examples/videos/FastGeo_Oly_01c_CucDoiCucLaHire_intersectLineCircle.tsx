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
  GeoCircle,
  GeoLine,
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
} from 'fastgeo';

export const OLY_POLE_POLAR_DURATION_FRAMES = 230;

const OlyPolePolarScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.1;
    const circle = createCircle('omega', O, R);

    // Điểm P nằm ngoài đường tròn -> dựng 2 tiếp tuyến PT1, PT2 -> đối cực dP = T1T2
    const P = createPoint('P', 3.8, 0.2);
    // Nghịch đảo của P qua (O; R) trên tia OP là H -> đường đối cực đi qua H và ⊥ OP
    const op = computeDistance(O, P).value ?? 1;
    const oh = (R * R) / op;
    const H = createPoint('H', (P.x / op) * oh, (P.y / op) * oh);
    const polarP = createPerpendicularLine('dP', createLine('OP', O, P), H);
    const hits = intersectLineCircle(polarP, circle, {idPrefix: 'T'});
    const T1 = hits[0] ?? H;
    const T2 = hits[1] ?? H;

    // Chọn Q nằm trên đối cực dP -> đối cực dQ đi qua P (Định lý La Hire)
    const Q = createPoint('Q', H.x + 1.2 * polarP.b, H.y - 1.2 * polarP.a);
    const oq = computeDistance(O, Q).value ?? 1;
    const ok = (R * R) / oq;
    const K = createPoint('K', (Q.x / oq) * ok, (Q.y / oq) * ok);
    const polarQ = createPerpendicularLine('dQ', createLine('OQ', O, Q), K);
    const distP_dQ = computeDistance(P, intersectLines('chk', polarQ, createLine('OP_alt', O, P))).value ?? 0;

    const bounds: GeoBoundableInput[] = [circle, P, Q];
    return {O, P, Q, H, K, T1, T2, circle, polarP, polarQ, bounds, opOh: op * oh, rSq: R * R, distP_dQ};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'polar-def',
      left: 'OH \\cdot OP = R^2,\\; d_P \\perp OP',
      relation: '',
      right: '',
      note: `OH·OP = ${model.opOh.toFixed(2)} = R² (${model.rSq.toFixed(2)}).`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'lahire',
      left: 'Q \\in d_P',
      relation: '\\iff',
      right: 'P \\in d_Q',
      note: 'Định lý La Hire: đường đối cực của Q luôn đi qua P.',
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa cực, đối cực và định lý La Hire bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.O} to={model.P} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.P} to={model.T1} color={palette[0]} dashed strokeWidth={1.8} delayFrames={20} durationFrames={18} />
            <GeoSegment from={model.P} to={model.T2} color={palette[0]} dashed strokeWidth={1.8} delayFrames={22} durationFrames={18} />
            <GeoLine line={model.polarP} color={palette[1]} strokeWidth={2.6} delayFrames={28} durationFrames={22} label="d_P" />
            <GeoLine line={model.polarQ} color={palette[2]} strokeWidth={2.4} delayFrames={56} durationFrames={22} label="d_Q" />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.Q} label="Q" color={palette[2]} radius={6} delayFrames={48} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.1 Cực, Đối cực &amp; La Hire (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>OH·OP = {model.opOh.toFixed(2)} = R² ({model.rSq.toFixed(2)}) · P ∈ d_Q</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyPolePolarLaHire: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Cực, Đối cực & Định lý La Hire" subtitle="Q nằm trên đường đối cực của P ⇔ P nằm trên đường đối cực của Q" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_POLE_POLAR_DURATION_FRAMES - 50}>
      <OlyPolePolarScene />
    </Sequence>
  </VideoStageLayout>
);

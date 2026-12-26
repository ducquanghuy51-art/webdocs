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
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createLine,
  createMidpoint,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  projectPointOnLine,
} from 'fastgeo';

export const HSG_NINE_POINT_DURATION_FRAMES = 230;

const HsgNinePointCircleScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.4);
    const B = createPoint('B', -2.6, -1.4);
    const C = createPoint('C', 2.7, -1.2);
    const triangle = createTriangle('ABC', A, B, C);

    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const ninePt = createSpecialCircle('ninept', triangle, 'nine-point');
    const H = createTriangleCenter('H', triangle, 'orthocenter');

    // 3 trung điểm cạnh
    const Ma = createMidpoint('Ma', B, C);
    const Mb = createMidpoint('Mb', C, A);
    const Mc = createMidpoint('Mc', A, B);
    // 3 chân đường cao
    const Ha = projectPointOnLine('Ha', A, createLine('BC', B, C));
    const Hb = projectPointOnLine('Hb', B, createLine('CA', C, A));
    const Hc = projectPointOnLine('Hc', C, createLine('AB', A, B));
    // 3 trung điểm HA, HB, HC
    const Ea = createMidpoint('Ea', H, A);
    const Eb = createMidpoint('Eb', H, B);
    const Ec = createMidpoint('Ec', H, C);

    const bounds: GeoBoundableInput[] = [triangle, circum, ninePt];
    return {
      triangle,
      circum,
      ninePt,
      N9: ninePt.center,
      Ma,
      Mb,
      Mc,
      Ha,
      Hb,
      Hc,
      Ea,
      Eb,
      Ec,
      bounds,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'nine-pts',
      left: '(N_9)\\text{ đi qua } 9\\text{ điểm}',
      relation: '',
      right: '',
      note: '3 trung điểm cạnh (Ma, Mb, Mc), 3 chân đường cao (Ha, Hb, Hc), 3 trung điểm HA, HB, HC (Ea, Eb, Ec).',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'radius',
      left: 'R_9 = \\frac{R}{2},\\; N_9 = \\text{trung điểm }OH',
      relation: '',
      right: '',
      note: `R₉ = ${model.ninePt.radius.toFixed(2)}, R/2 = ${(model.circum.radius / 2).toFixed(2)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa đường tròn Euler 9 điểm bằng fastgeo">
            <GeoCircle circle={model.circum} stroke={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={4} durationFrames={22} label="(O; R)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={8} durationFrames={22} />
            <GeoCircle circle={model.ninePt} stroke={palette[1]} strokeWidth={2.8} delayFrames={24} durationFrames={26} label="(N₉)" />

            <GeoPoint at={model.N9} label="N₉" color={palette[1]} radius={6} delayFrames={26} />
            {[model.Ma, model.Mb, model.Mc].map((p, i) => (
              <GeoPoint key={p.id} at={p} label={p.id} color={palette[0]} radius={5} delayFrames={30 + i * 4} />
            ))}
            {[model.Ha, model.Hb, model.Hc].map((p, i) => (
              <GeoPoint key={p.id} at={p} label={p.id} color={palette[2]} radius={5} delayFrames={42 + i * 4} />
            ))}
            {[model.Ea, model.Eb, model.Ec].map((p, i) => (
              <GeoPoint key={p.id} at={p} label={p.id} color={theme.colors.tones.warning.ink} radius={5} delayFrames={54 + i * 4} />
            ))}
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.3 Đường tròn Euler (9 điểm) (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>R₉ = {model.ninePt.radius.toFixed(3)} = R/2 ({(model.circum.radius / 2).toFixed(3)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgNinePointCircle: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Đường tròn Euler (9 điểm)" subtitle="Đi qua 9 điểm đặc biệt với tâm N₉ và bán kính R/2" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_NINE_POINT_DURATION_FRAMES - 50}>
      <HsgNinePointCircleScene />
    </Sequence>
  </VideoStageLayout>
);

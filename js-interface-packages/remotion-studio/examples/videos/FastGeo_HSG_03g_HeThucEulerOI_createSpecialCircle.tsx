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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createPoint,
  createSpecialCircle,
  createTriangle,
} from 'fastgeo';

export const HSG_EULER_OI_DURATION_FRAMES = 230;

const HsgEulerOIScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.4);
    const B = createPoint('B', -2.6, -1.3);
    const C = createPoint('C', 2.6, -1.1);
    const triangle = createTriangle('ABC', A, B, C);

    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const incircle = createSpecialCircle('incircle', triangle, 'incircle');
    const exA = createSpecialCircle('exA', triangle, 'excircle');

    const O = circum.center;
    const I = incircle.center;
    const Ia = exA.center;
    const R = circum.radius;
    const r = incircle.radius;
    const ra = exA.radius;

    const oi = computeDistance(O, I).value ?? 0;
    const oia = computeDistance(O, Ia).value ?? 0;

    const bounds: GeoBoundableInput[] = [triangle, circum, incircle, Ia];
    return {
      A,
      B,
      C,
      O,
      I,
      Ia,
      triangle,
      circum,
      incircle,
      bounds,
      R,
      r,
      ra,
      oiSq: oi * oi,
      eulerIn: R * R - 2 * R * r,
      oiaSq: oia * oia,
      eulerEx: R * R + 2 * R * ra,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'oi',
      left: 'OI^2',
      relation: '=',
      right: 'R^2 - 2Rr',
      note: `OI² = ${model.oiSq.toFixed(3)}, R² − 2Rr = ${model.eulerIn.toFixed(3)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'oia',
      left: 'OI_a^2',
      relation: '=',
      right: 'R^2 + 2Rr_a',
      note: `Với tâm bàng tiếp Iₐ: OIₐ² = ${model.oiaSq.toFixed(3)}, R² + 2Rrₐ = ${model.eulerEx.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa hệ thức Euler OI² = R² - 2Rr bằng fastgeo">
            <GeoCircle circle={model.circum} stroke={palette[0]} strokeWidth={2.3} delayFrames={4} durationFrames={22} label="(O; R)" />
            <GeoCircle circle={model.incircle} stroke={palette[1]} strokeWidth={2.3} delayFrames={14} durationFrames={22} label="(I; r)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={8} durationFrames={22} />
            <GeoSegment from={model.O} to={model.I} color={palette[1]} strokeWidth={2.8} delayFrames={26} durationFrames={20} />
            <GeoSegment from={model.O} to={model.Ia} color={palette[2]} dashed strokeWidth={2.2} delayFrames={56} durationFrames={20} />

            <GeoPoint at={model.O} label="O" color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.I} label="I" color={palette[1]} radius={6} delayFrames={16} />
            <GeoPoint at={model.Ia} label="Iₐ" color={palette[2]} radius={6} delayFrames={56} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.3 Hệ thức Euler OI (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                OI² = {model.oiSq.toFixed(3)} (= R²−2Rr = {model.eulerIn.toFixed(3)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgEulerOI: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Hệ thức Euler (OI)" subtitle="OI² = R² − 2Rr & OIₐ² = R² + 2Rrₐ" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_EULER_OI_DURATION_FRAMES - 50}>
      <HsgEulerOIScene />
    </Sequence>
  </VideoStageLayout>
);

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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeConicFoci,
  computeFocalRadii,
  computeLocusSamples,
  createConic,
  createPoint,
} from 'fastgeo';

export const THPT_CONICS_DURATION_FRAMES = 240;

const ThptConicSectionsScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const tParam = interpolate(frame, [65, 160], [0.45, 2.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const model = useMemo(() => {
    const a = 3.2;
    const b = 2.0;
    const ellipse = createConic({
      id: 'E',
      conicType: 'ellipse',
      center: createPoint('O', 0, 0),
      semiMajor: a,
      semiMinor: b,
    });
    const foci = computeConicFoci(ellipse, {idPrefix: 'F'});
    const F1 = foci[0] ?? createPoint('F1', -Math.sqrt(a * a - b * b), 0);
    const F2 = foci[1] ?? createPoint('F2', Math.sqrt(a * a - b * b), 0);

    const samples = computeLocusSamples(
      (t) => createPoint(`e_${t.toFixed(2)}`, a * Math.cos(t), b * Math.sin(t)),
      [0, 2 * Math.PI],
      64,
    );
    const M = createPoint('M', a * Math.cos(tParam), b * Math.sin(tParam));
    const radii = computeFocalRadii(ellipse, M);
    const mf1 = radii[0]?.value ?? 0;
    const mf2 = radii[1]?.value ?? 0;
    const eVal = Math.sqrt(a * a - b * b) / a;

    const bounds: GeoBoundableInput[] = [...samples, F1, F2];
    return {a, b, F1, F2, M, samples, bounds, mf1, mf2, sumF: mf1 + mf2, eVal};
  }, [tParam]);

  const steps: DerivationStep[] = [
    {
      id: 'def-ellipse',
      left: 'MF_1 + MF_2',
      relation: '=',
      right: '2a',
      note: `Bán kính qua tiêu: MF₁ (${model.mf1.toFixed(2)}) + MF₂ (${model.mf2.toFixed(2)}) = ${model.sumF.toFixed(2)} = 2a.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'eccentricity',
      left: 'e = \\frac{c}{a}',
      relation: '=',
      right: `${model.eVal.toFixed(3)} < 1`,
      note: 'Tâm sai Elip e < 1 (Parabol e = 1, Hypebol e > 1).',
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
            ariaLabel="Minh họa đường Conic (Elip, tiêu điểm và bán kính qua tiêu) bằng fastgeo"
          >
            {model.samples.slice(0, -1).map((pt, idx) => (
              <GeoSegment
                key={idx}
                from={pt}
                to={model.samples[idx + 1]!}
                color={palette[0]}
                strokeWidth={2.6}
                delayFrames={4}
                durationFrames={24}
              />
            ))}
            <GeoSegment from={model.M} to={model.F1} color={palette[1]} strokeWidth={2.2} delayFrames={24} durationFrames={20} />
            <GeoSegment from={model.M} to={model.F2} color={palette[1]} strokeWidth={2.2} delayFrames={26} durationFrames={20} />

            <GeoPoint at={model.F1} label="F1" color={palette[2]} radius={6} delayFrames={14} />
            <GeoPoint at={model.F2} label="F2" color={palette[2]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.2 Ba đường Conic (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                MF₁ + MF₂ = {model.sumF.toFixed(2)} = 2a ({(2 * model.a).toFixed(2)}) · e = {model.eVal.toFixed(3)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptConicSections: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Ba đường Conic"
        subtitle="Elip (MF₁ + MF₂ = 2a), Hypebol & Parabol"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_CONICS_DURATION_FRAMES - 50}>
      <ThptConicSectionsScene />
    </Sequence>
  </VideoStageLayout>
);

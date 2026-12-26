import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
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
      (t) => createPoint(`e_${Math.round(t * 1000)}`, a * Math.cos(t), b * Math.sin(t)),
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

  const steps: ThptStep[] = [
    {
      latex: 'MF_1 + MF_2 = 2a',
      note: `${model.mf1.toFixed(2)} + ${model.mf2.toFixed(2)} = ${model.sumF.toFixed(2)}, không đổi khi M chạy trên elip.`,
      delayFrames: 8,
    },
    {
      latex: `e = \\frac{c}{a} \\approx ${model.eVal.toFixed(3)} < 1`,
      note: 'Tâm sai: elip có e < 1, parabol e = 1, hypebol e > 1.',
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Ba đường conic"
      title="Elip"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa đường Conic (Elip, tiêu điểm và bán kính qua tiêu)"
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

            <GeoPoint at={model.F1} label="F_1" color={palette[2]} radius={6} delayFrames={14} />
            <GeoPoint at={model.F2} label="F_2" color={palette[2]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptConicSections: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Ba đường Conic"
        subtitle="Elip: MF₁ + MF₂ = 2a và tâm sai e < 1"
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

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
  createLine,
  createMidpoint,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  isTangent,
  projectPointOnLine,
} from 'fastgeo';

export const OLY_MIXTILINEAR_DURATION_FRAMES = 230;

const OlyMixtilinearScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.4);
    const B = createPoint('B', -2.5, -1.3);
    const C = createPoint('C', 2.6, -1.1);
    const triangle = createTriangle('ABC', A, B, C);

    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const mix = createSpecialCircle('mixA', triangle, 'mixtilinear');
    const I = createTriangleCenter('I', triangle, 'incenter');

    const E = projectPointOnLine('E', mix.center, createLine('AB', A, B));
    const F = projectPointOnLine('F', mix.center, createLine('AC', A, C));
    const midEF = createMidpoint('midEF', E, F);

    const tanCheck = isTangent(mix, circum);
    const distIMid = Math.hypot(I.x - midEF.x, I.y - midEF.y);

    const bounds: GeoBoundableInput[] = [triangle, circum, mix];
    return {A, B, C, I, E, F, triangle, circum, mix, bounds, tanCheck, distIMid};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'mix-tan',
      left: '(\\omega_A)\\text{ tiếp xúc }AB, AC\\text{ và }(ABC)',
      relation: '',
      right: '',
      note: `Kiểm chứng tiếp xúc bằng fastgeo: isTangent(mix, circum) = ${String(model.tanCheck)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'mid-i',
      left: 'I',
      relation: '=',
      right: '\\text{trung điểm } EF',
      note: `Tâm nội tiếp I trùng trung điểm đoạn nối 2 tiếp điểm E, F (sai số = ${model.distIMid.toExponential(1)}).`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa đường tròn Mixtilinear bằng fastgeo">
            <GeoCircle circle={model.circum} stroke={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={4} durationFrames={22} label="(ABC)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={8} durationFrames={22} />
            <GeoCircle circle={model.mix} stroke={palette[1]} strokeWidth={2.6} delayFrames={20} durationFrames={24} label="(ωₐ)" />
            <GeoSegment from={model.E} to={model.F} color={palette[0]} strokeWidth={2.4} delayFrames={48} durationFrames={20} />

            <GeoPoint at={model.E} label="E" color={palette[0]} radius={5} delayFrames={44} />
            <GeoPoint at={model.F} label="F" color={palette[0]} radius={5} delayFrames={46} />
            <GeoPoint at={model.I} label="I" color={theme.colors.tones.warning.ink} radius={7} delayFrames={56} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Đường tròn Mixtilinear (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>I là trung điểm EF (sai số = {model.distIMid.toExponential(1)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyMixtilinear: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Đường tròn Mixtilinear" subtitle="Tâm nội tiếp I là trung điểm đoạn nối hai tiếp điểm trên AB, AC" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_MIXTILINEAR_DURATION_FRAMES - 50}>
      <OlyMixtilinearScene />
    </Sequence>
  </VideoStageLayout>
);

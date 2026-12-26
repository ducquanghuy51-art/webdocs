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
import {createPoint, createSpecialCircle, createTriangle, isTangent} from 'fastgeo';

export const HSG_FEUERBACH_DURATION_FRAMES = 230;

const HsgFeuerbachScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const triangle = createTriangle('ABC', A, B, C);

    const ninePt = createSpecialCircle('ninept', triangle, 'nine-point');
    const incircle = createSpecialCircle('incircle', triangle, 'incircle');
    const exA = createSpecialCircle('exA', triangle, 'excircle');

    const tanIn = isTangent(ninePt, incircle);
    const tanExA = isTangent(ninePt, exA);

    const bounds: GeoBoundableInput[] = [triangle, ninePt, incircle, exA];
    return {triangle, ninePt, incircle, exA, bounds, tanIn, tanExA};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'inner',
      left: '(N_9)\\text{ tiếp xúc trong }(I)',
      relation: '',
      right: '',
      note: `Kiểm chứng bằng fastgeo: isTangent(ninePt, incircle) = ${String(model.tanIn)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'outer',
      left: '(N_9)\\text{ tiếp xúc ngoài }(I_a)',
      relation: '',
      right: '',
      note: `Kiểm chứng bằng fastgeo: isTangent(ninePt, excircleA) = ${String(model.tanExA)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Feuerbach bằng fastgeo">
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoCircle circle={model.ninePt} stroke={palette[1]} strokeWidth={2.8} delayFrames={14} durationFrames={24} label="(N₉)" />
            <GeoCircle circle={model.incircle} stroke={palette[0]} strokeWidth={2.4} delayFrames={24} durationFrames={22} label="(I)" />
            <GeoCircle circle={model.exA} stroke={palette[2]} dashed strokeWidth={2.2} delayFrames={48} durationFrames={24} label="(Iₐ)" />

            <GeoPoint at={model.ninePt.center} label="N₉" color={palette[1]} radius={5} delayFrames={16} />
            <GeoPoint at={model.incircle.center} label="I" color={palette[0]} radius={5} delayFrames={26} />
            <GeoPoint at={model.exA.center} label="Iₐ" color={palette[2]} radius={5} delayFrames={50} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.3 Định lý Feuerbach (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                isTangent(N₉, I) = {String(model.tanIn)} · isTangent(N₉, Iₐ) = {String(model.tanExA)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgFeuerbach: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Feuerbach" subtitle="Đường tròn Euler tiếp xúc với đường tròn nội tiếp và 3 đường tròn bàng tiếp" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_FEUERBACH_DURATION_FRAMES - 50}>
      <HsgFeuerbachScene />
    </Sequence>
  </VideoStageLayout>
);

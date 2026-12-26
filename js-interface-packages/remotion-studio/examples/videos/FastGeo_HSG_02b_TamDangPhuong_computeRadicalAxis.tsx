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
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computePower,
  computeRadicalAxis,
  computeRadicalCenter,
  createCircle,
  createPoint,
} from 'fastgeo';

export const HSG_RADICAL_CENTER_DURATION_FRAMES = 230;

const HsgRadicalCenterScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O1 = createPoint('O1', -1.8, -0.8);
    const O2 = createPoint('O2', 1.8, -0.6);
    const O3 = createPoint('O3', 0.1, 1.8);
    const c1 = createCircle('c1', O1, 1.8);
    const c2 = createCircle('c2', O2, 1.6);
    const c3 = createCircle('c3', O3, 1.5);

    const d12 = computeRadicalAxis(c1, c2);
    const d23 = computeRadicalAxis(c2, c3);
    const d31 = computeRadicalAxis(c3, c1);
    const K = computeRadicalCenter(c1, c2, c3);

    const p1 = computePower(K, c1).value ?? 0;
    const p2 = computePower(K, c2).value ?? 0;
    const p3 = computePower(K, c3).value ?? 0;

    const bounds: GeoBoundableInput[] = [c1, c2, c3, K];
    return {O1, O2, O3, K, c1, c2, c3, d12, d23, d31, bounds, p1, p2, p3};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'three-axes',
      left: 'd_{12},\\; d_{23},\\; d_{31}',
      relation: '\\text{đồng quy tại }',
      right: 'K',
      note: 'Ba trục đẳng phương của ba đường tròn đôi một cắt nhau tại tâm đẳng phương K.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'equal-pow',
      left: '\\mathcal{P}_{K/(O_1)} = \\mathcal{P}_{K/(O_2)} = \\mathcal{P}_{K/(O_3)}',
      relation: '=',
      right: `${model.p1.toFixed(2)}`,
      note: `P₁ = ${model.p1.toFixed(2)}, P₂ = ${model.p2.toFixed(2)}, P₃ = ${model.p3.toFixed(2)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa tâm đẳng phương của ba đường tròn bằng fastgeo">
            <GeoCircle circle={model.c1} stroke={palette[0]} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O₁)" />
            <GeoCircle circle={model.c2} stroke={palette[1]} strokeWidth={2.4} delayFrames={8} durationFrames={22} label="(O₂)" />
            <GeoCircle circle={model.c3} stroke={palette[2]} strokeWidth={2.4} delayFrames={12} durationFrames={22} label="(O₃)" />
            <GeoLine line={model.d12} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={28} durationFrames={20} />
            <GeoLine line={model.d23} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={32} durationFrames={20} />
            <GeoLine line={model.d31} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={36} durationFrames={20} />
            <GeoPoint at={model.K} label="K" color={theme.colors.tones.warning.ink} radius={7} delayFrames={48} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.2 Tâm đẳng phương (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>K({model.K.x.toFixed(2)}, {model.K.y.toFixed(2)}) · P = {model.p1.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgRadicalCenter: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Tâm đẳng phương" subtitle="Ba trục đẳng phương đồng quy tại một điểm" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_RADICAL_CENTER_DURATION_FRAMES - 50}>
      <HsgRadicalCenterScene />
    </Sequence>
  </VideoStageLayout>
);

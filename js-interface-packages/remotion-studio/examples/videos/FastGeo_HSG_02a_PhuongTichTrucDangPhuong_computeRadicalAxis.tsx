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
  computePower,
  computeRadicalAxis,
  createCircle,
  createLine,
  createPoint,
  isPerpendicular,
} from 'fastgeo';

export const HSG_POWER_RADICAL_AXIS_DURATION_FRAMES = 230;

const HsgPowerRadicalAxisScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O1 = createPoint('O1', -1.8, 0);
    const O2 = createPoint('O2', 1.6, 0.2);
    const c1 = createCircle('c1', O1, 2.2);
    const c2 = createCircle('c2', O2, 1.8);

    const radicalAxis = computeRadicalAxis(c1, c2);
    const lineCenters = createLine('O1O2', O1, O2);
    const perpCheck = isPerpendicular(radicalAxis, lineCenters);

    // Lấy một điểm P trên trục đẳng phương để kiểm chứng P_(c1)(P) = P_(c2)(P)
    const P = createPoint('P', radicalAxis.p1.x, radicalAxis.p1.y);
    const pow1 = computePower(P, c1).value ?? 0;
    const pow2 = computePower(P, c2).value ?? 0;

    const bounds: GeoBoundableInput[] = [c1, c2, P];
    return {O1, O2, P, c1, c2, radicalAxis, bounds, pow1, pow2, perpCheck};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'power',
      left: '\\mathcal{P}_{P/(O_1)} = \\mathcal{P}_{P/(O_2)}',
      relation: '=',
      right: `${model.pow1.toFixed(2)}`,
      note: `Phương tích tại P trên trục đẳng phương: P₁ = ${model.pow1.toFixed(2)}, P₂ = ${model.pow2.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'perp',
      left: 'd',
      relation: '\\perp',
      right: 'O_1O_2',
      note: `Trục đẳng phương vuông góc đường nối tâm: isPerpendicular = ${String(model.perpCheck)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa phương tích và trục đẳng phương bằng fastgeo">
            <GeoCircle circle={model.c1} stroke={palette[0]} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O₁)" />
            <GeoCircle circle={model.c2} stroke={palette[2]} strokeWidth={2.5} delayFrames={10} durationFrames={24} label="(O₂)" />
            <GeoSegment from={model.O1} to={model.O2} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={20} durationFrames={20} />
            <GeoLine line={model.radicalAxis} color={palette[1]} strokeWidth={2.8} delayFrames={36} durationFrames={24} label="d" />
            <GeoPoint at={model.O1} label="O₁" color={palette[0]} radius={5} delayFrames={8} />
            <GeoPoint at={model.O2} label="O₂" color={palette[2]} radius={5} delayFrames={12} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={48} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.2 Phương tích &amp; Trục đẳng phương (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>P(P/(O₁)) = {model.pow1.toFixed(3)} = P(P/(O₂)) ({model.pow2.toFixed(3)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgPowerRadicalAxis: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Phương tích & Trục đẳng phương" subtitle="PO² − R² & Tập hợp điểm có cùng phương tích" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_POWER_RADICAL_AXIS_DURATION_FRAMES - 50}>
      <HsgPowerRadicalAxisScene />
    </Sequence>
  </VideoStageLayout>
);

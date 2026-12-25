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
  GeoLine,
  GeoPoint,
  GeoSegment,
  GeometryCanvas,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createLine,
  createPoint,
  createTriangle,
  intersectLines,
  isCollinear,
} from 'fastgeo';

export const HSG_CEVA_DURATION_FRAMES = 270;

const CevaScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 8, 0);
    const C = createPoint('C', 2, 6);
    const triangle = createTriangle('ABC', A, B, C);

    // Chọn các điểm chia cạnh sao cho BD/DC = 2, CE/EA = 3/2, AF/FB = 1/3.
    const D = createPoint('D', 4, 4);
    const E = createPoint('E', 0.8, 2.4);
    const F = createPoint('F', 2, 0);
    const AD = createLine('AD', A, D);
    const BE = createLine('BE', B, E);
    const CF = createLine('CF', C, F);

    const P = intersectLines('P', AD, BE);
    const ratios = {
      bdDc: (computeDistance(B, D).value ?? 0) / (computeDistance(D, C).value ?? 1),
      ceEa: (computeDistance(C, E).value ?? 0) / (computeDistance(E, A).value ?? 1),
      afFb: (computeDistance(A, F).value ?? 0) / (computeDistance(F, B).value ?? 1),
    };
    const product = ratios.bdDc * ratios.ceEa * ratios.afFb;
    const concurrent = isCollinear(P, C, F);

    const bounds: GeoBoundableInput[] = [triangle, AD, BE, CF, P];
    return {A, B, C, D, E, F, P, AD, BE, CF, bounds, ratios, product, concurrent};
  }, []);

  const steps: DerivationStep[] = [
    {id: 'construction', left: 'D\\in BC, E\\in CA, F\\in AB', relation: '', right: 'AD, BE, CF', note: 'Đặt ba điểm trên các cạnh và dựng ba đường cevian bằng FastGeo.', delayFrames: 8},
    {id: 'ratios', left: '\\frac{BD}{DC}', relation: '\\cdot\\frac{CE}{EA}\\cdot\\frac{AF}{FB}', right: '= 2\\cdot\\frac32\\cdot\\frac13 = 1', note: 'Tích ba tỉ số cạnh bằng 1, đúng điều kiện Ceva.', delayFrames: 42},
    {id: 'intersection', left: 'P=AD\\cap BE', relation: '\\Longrightarrow', right: 'P\\in CF', note: 'FastGeo tính giao điểm P của hai đường đầu; kiểm tra P, C, F thẳng hàng.', accent: 'highlight', delayFrames: 82},
    {id: 'theorem', left: 'AD, BE, CF', relation: '\\text{đồng quy}', right: '\\text{(Định lý Ceva)}', note: 'Đây là một cấu hình số minh họa định lý và chiều đảo; chứng minh tổng quát dựa trên định lý Ceva.', accent: 'result', delayFrames: 124},
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Ceva với ba đường cevian đồng quy">
            <GeoSegment from={model.A} to={model.B} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} />
            <GeoSegment from={model.B} to={model.C} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={10} />
            <GeoSegment from={model.C} to={model.A} color={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={16} />
            <GeoLine line={model.AD} color={palette[0]} strokeWidth={2.6} delayFrames={34} durationFrames={28} label="AD" />
            <GeoLine line={model.BE} color={palette[1]} strokeWidth={2.6} delayFrames={42} durationFrames={28} label="BE" />
            <GeoLine line={model.CF} color={palette[2]} strokeWidth={2.6} delayFrames={50} durationFrames={28} label="CF" />
            {Object.entries({A: model.A, B: model.B, C: model.C, D: model.D, E: model.E, F: model.F, P: model.P}).map(([label, at]) => (
              <GeoPoint key={label} at={at} label={label} color={label === 'P' ? theme.colors.tones.success.ink : theme.colors.textPrimary} radius={label === 'P' ? 7 : 5} delayFrames={label === 'P' ? 78 : 54} />
            ))}
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={132} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 17, lineHeight: 1.7}}>
              <div>HSG · Ceva thuận và đảo · tính toán bằng fastgeo-ver-2</div>
              <strong style={{color: model.concurrent ? theme.colors.tones.success.ink : theme.colors.tones.danger.ink}}>
                BD/DC · CE/EA · AF/FB = {model.product.toFixed(6)}
              </strong>
              <div>AD ∩ BE = P({model.P.x.toFixed(2)}, {model.P.y.toFixed(2)})</div>
              <div>P, C, F thẳng hàng: {String(model.concurrent)}</div>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HSGCevaGeometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard title="Hình học HSG · Định lý Ceva" subtitle="Tích ba tỉ số cạnh và tính đồng quy của các đường cevian" fadeInFrames={16} outFrames={10} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={HSG_CEVA_DURATION_FRAMES - 60}>
      <CevaScene />
    </Sequence>
  </VideoStageLayout>
);

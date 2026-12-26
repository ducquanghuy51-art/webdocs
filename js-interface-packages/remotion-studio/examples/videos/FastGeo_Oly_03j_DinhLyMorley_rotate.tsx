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
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  computeDistance,
  createLine,
  createPoint,
  createTriangle,
  intersectLines,
  rotate,
} from 'fastgeo';

export const OLY_MORLEY_DURATION_FRAMES = 230;

const OlyMorleyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.7, 2.3);
    const B = createPoint('B', -2.6, -1.2);
    const C = createPoint('C', 2.6, -1.0);
    const triABC = createTriangle('ABC', A, B, C);

    const angA = computeAngle(B, A, C, {unit: 'rad'}).value ?? 0;
    const angB = computeAngle(C, B, A, {unit: 'rad'}).value ?? 0;
    const angC = computeAngle(A, C, B, {unit: 'rad'}).value ?? 0;

    // Tia chia ba kề các cạnh (quay vào trong góc A/3, B/3, C/3)
    const rayAB_1 = createLine('ab1', A, rotate(B, angA / 3, A));
    const rayAC_1 = createLine('ac1', A, rotate(C, -angA / 3, A));
    const rayBC_1 = createLine('bc1', B, rotate(C, angB / 3, B));
    const rayBA_1 = createLine('ba1', B, rotate(A, -angB / 3, B));
    const rayCA_1 = createLine('ca1', C, rotate(A, angC / 3, C));
    const rayCB_1 = createLine('cb1', C, rotate(B, -angC / 3, C));

    const P = intersectLines('P', rayBC_1, rayCB_1); // Gần BC
    const Q = intersectLines('Q', rayCA_1, rayAC_1); // Gần CA
    const R = intersectLines('R', rayAB_1, rayBA_1); // Gần AB
    const triMorley = createTriangle('Morley', P, Q, R);

    const pq = computeDistance(P, Q).value ?? 0;
    const qr = computeDistance(Q, R).value ?? 0;
    const rp = computeDistance(R, P).value ?? 0;

    const bounds: GeoBoundableInput[] = [triABC];
    return {A, B, C, P, Q, R, triABC, triMorley, bounds, pq, qr, rp};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'trisect',
      left: '\\text{Chia ba các góc } \\widehat{A}, \\widehat{B}, \\widehat{C}',
      relation: '',
      right: '',
      note: 'Giao điểm P, Q, R của các cặp tia chia ba góc kề mỗi cạnh.',
      delayFrames: 8,
    },
    {
      id: 'morley',
      left: '\\triangle PQR',
      relation: '',
      right: '\\text{là tam giác đều}',
      note: `Đo cạnh bằng fastgeo: PQ = ${model.pq.toFixed(3)}, QR = ${model.qr.toFixed(3)}, RP = ${model.rp.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Morley bằng fastgeo">
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoSegment from={model.B} to={model.P} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={14} durationFrames={18} />
            <GeoSegment from={model.C} to={model.P} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={16} durationFrames={18} />
            <GeoSegment from={model.C} to={model.Q} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.A} to={model.Q} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={20} durationFrames={18} />
            <GeoSegment from={model.A} to={model.R} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={22} durationFrames={18} />
            <GeoSegment from={model.B} to={model.R} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={24} durationFrames={18} />

            <GeoPolygon triangle={model.triMorley} stroke={palette[1]} strokeWidth={3.0} delayFrames={40} durationFrames={22} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={5} delayFrames={36} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={5} delayFrames={38} />
            <GeoPoint at={model.R} label="R" color={palette[1]} radius={5} delayFrames={40} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Định lý Morley (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>PQ = QR = RP = {model.pq.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyMorley: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Morley" subtitle="Giao điểm các tia chia ba góc kề nhau tạo thành tam giác đều" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_MORLEY_DURATION_FRAMES - 50}>
      <OlyMorleyScene />
    </Sequence>
  </VideoStageLayout>
);

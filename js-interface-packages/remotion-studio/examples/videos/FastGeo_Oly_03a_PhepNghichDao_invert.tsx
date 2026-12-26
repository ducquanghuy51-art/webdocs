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
import {computeDistance, createCircle, createLine, createPoint, invert, isCollinear, rotate, type PointEntity} from 'fastgeo';

export const OLY_INVERSION_DURATION_FRAMES = 230;

const OlyInversionScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', -2.4, 0);
    const R = 1.6;
    const invCircle = createCircle('inv', O, R);

    // Đường tròn (C) đi qua tâm nghịch đảo O: tâm (O.x + 1.1, 0), bán kính 1.1
    const cCenter = createPoint('Cc', O.x + 1.1, 0);
    const targetCircle = createCircle('target', cCenter, 1.1);

    const A = rotate(createPoint('A0', cCenter.x + 1.1, 0), (50 * Math.PI) / 180, cCenter);
    const B = rotate(createPoint('B0', cCenter.x + 1.1, 0), (-75 * Math.PI) / 180, cCenter);
    const C = rotate(createPoint('C0', cCenter.x + 1.1, 0), (110 * Math.PI) / 180, cCenter);

    const A1 = invert(A, invCircle) as PointEntity;
    const B1 = invert(B, invCircle) as PointEntity;
    const C1 = invert(C, invCircle) as PointEntity;

    const imgLine = createLine('img', A1, B1);
    const lineCheck = isCollinear(A1, B1, C1);

    const ab = computeDistance(A, B).value ?? 0;
    const a1b1 = computeDistance(A1, B1).value ?? 0;
    const oa = computeDistance(O, A).value ?? 1;
    const ob = computeDistance(O, B).value ?? 1;
    const formulaVal = (R * R * ab) / (oa * ob);

    const bounds: GeoBoundableInput[] = [invCircle, targetCircle, A1, B1, C1];
    return {O, A, B, C, A1, B1, C1, invCircle, targetCircle, imgLine, bounds, lineCheck, a1b1, formulaVal};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'circle-to-line',
      left: 'I_{(O, R^2)}((C)) = d',
      relation: '',
      right: '',
      note: `Đường tròn (C) qua O biến thành đường thẳng d: isCollinear(A',B',C') = ${String(model.lineCheck)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'dist',
      left: "A'B'",
      relation: '=',
      right: '\\frac{R^2 \\cdot AB}{OA \\cdot OB}',
      note: `A'B' = ${model.a1b1.toFixed(3)}, công thức = ${model.formulaVal.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa phép nghịch đảo bằng fastgeo">
            <GeoCircle circle={model.invCircle} stroke={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={4} durationFrames={22} label="(O; R)" />
            <GeoCircle circle={model.targetCircle} stroke={palette[0]} strokeWidth={2.5} delayFrames={10} durationFrames={22} label="(C)" />
            <GeoLine line={model.imgLine} color={palette[1]} strokeWidth={2.6} delayFrames={36} durationFrames={22} label="d" />
            <GeoSegment from={model.O} to={model.A1} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={24} durationFrames={18} />
            <GeoSegment from={model.O} to={model.B1} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={26} durationFrames={18} />

            <GeoPoint at={model.O} label="O" color={theme.colors.tones.warning.ink} radius={6} delayFrames={6} />
            <GeoPoint at={model.A} label="A" color={palette[0]} radius={5} delayFrames={14} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={5} delayFrames={16} />
            <GeoPoint at={model.A1} label="A'" color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.B1} label="B'" color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.C1} label="C'" color={palette[1]} radius={5} delayFrames={40} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Phép nghịch đảo (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>A&apos;B&apos; = {model.a1b1.toFixed(3)} = R²·AB/(OA·OB) ({model.formulaVal.toFixed(3)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyInversion: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Phép nghịch đảo (Inversion)" subtitle="Biến đường tròn qua O thành đường thẳng & Công thức khoảng cách" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_INVERSION_DURATION_FRAMES - 50}>
      <OlyInversionScene />
    </Sequence>
  </VideoStageLayout>
);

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
  GeoAngle,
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
  createAngleBisectorFoot,
  createLine,
  createPerpendicularLine,
  createPoint,
  createTriangle,
  intersectLines,
} from 'fastgeo';

export const THCS_ANGLE_BISECTOR_DURATION_FRAMES = 230;

const ThcsAngleBisectorScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.7, 2.2);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 1.2, -1.2);
    const triangle = createTriangle('ABC', A, B, C);
    const lineBC = createLine('BC', B, C);

    // Phân giác trong AD và phân giác ngoài AE (vuông góc với AD tại A)
    const D = createAngleBisectorFoot('D', A, B, C);
    const lineAD = createLine('AD', A, D);
    const extBisector = createPerpendicularLine('AE', lineAD, A);
    const E = intersectLines('E', extBisector, lineBC);

    const ab = computeDistance(A, B).value ?? 1;
    const ac = computeDistance(A, C).value ?? 1;
    const db = computeDistance(D, B).value ?? 0;
    const dc = computeDistance(D, C).value ?? 1;
    const eb = computeDistance(E, B).value ?? 0;
    const ec = computeDistance(E, C).value ?? 1;
    const angDAE = computeAngle(D, A, E, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [triangle, D, E];
    return {
      A,
      B,
      C,
      D,
      E,
      triangle,
      bounds,
      ratioSides: ab / ac,
      ratioInner: db / dc,
      ratioOuter: eb / ec,
      angDAE,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'inner',
      left: '\\frac{DB}{DC}',
      relation: '=',
      right: '\\frac{AB}{AC}',
      note: `Phân giác trong AD: DB/DC = ${model.ratioInner.toFixed(3)} = AB/AC (${model.ratioSides.toFixed(3)}).`,
      delayFrames: 8,
    },
    {
      id: 'outer',
      left: '\\frac{EB}{EC}',
      relation: '=',
      right: '\\frac{AB}{AC}',
      note: `Phân giác ngoài AE: EB/EC = ${model.ratioOuter.toFixed(3)} = AB/AC (${model.ratioSides.toFixed(3)}).`,
      accent: 'highlight',
      delayFrames: 50,
    },
    {
      id: 'perp',
      left: 'AD \\perp AE',
      relation: '\\Rightarrow',
      right: '\\widehat{DAE} = 90^\\circ',
      note: `Hai phân giác trong và ngoài vuông góc: ∠DAE = ${model.angDAE.toFixed(1)}°.`,
      accent: 'result',
      delayFrames: 90,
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
            ariaLabel="Minh họa tính chất đường phân giác trong và phân giác ngoài bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.8} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.C} to={model.E} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={42} durationFrames={20} />
            <GeoSegment from={model.A} to={model.D} color={palette[0]} strokeWidth={2.6} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.A} to={model.E} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} />
            <GeoAngle vertex={model.A} rayA={model.D} rayB={model.E} color={palette[1]} isRightAngle delayFrames={84} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={6} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[0]} radius={6} delayFrames={18} />
            <GeoPoint at={model.E} label="E" color={palette[1]} radius={6} delayFrames={52} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={98} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Đường phân giác trong &amp; ngoài (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                DB/DC = {model.ratioInner.toFixed(3)} = EB/EC = {model.ratioOuter.toFixed(3)} = AB/AC ({model.ratioSides.toFixed(3)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsAngleBisector: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tính chất đường phân giác"
        subtitle="Đường phân giác trong & Đường phân giác ngoài"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_ANGLE_BISECTOR_DURATION_FRAMES - 50}>
      <ThcsAngleBisectorScene />
    </Sequence>
  </VideoStageLayout>
);

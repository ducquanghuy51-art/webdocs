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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createLine,
  createPerpendicularLine,
  createPoint,
  intersectLineCircle,
  intersectLines,
  isCollinear,
} from 'fastgeo';

export const OLY_HARMONIC_QUAD_DURATION_FRAMES = 230;

const OlyHarmonicQuadScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.2;
    const circle = createCircle('omega', O, R);

    // Dựng tiếp tuyến tại A và C cắt nhau tại P, rồi vẽ cát tuyến PBD -> ABCD là tứ giác điều hòa
    const A = createPoint('A', 1.2, Math.sqrt(R * R - 1.2 * 1.2));
    const C = createPoint('C', 1.2, -Math.sqrt(R * R - 1.2 * 1.2));
    const tanA = createPerpendicularLine('tanA', createLine('OA', O, A), A);
    const tanC = createPerpendicularLine('tanC', createLine('OC', O, C), C);
    const P = intersectLines('P', tanA, tanC);

    const secLine = createLine('PBD', P, createPoint('dir', -1.8, 1.1));
    const hits = intersectLineCircle(secLine, circle, {idPrefix: 'bd'});
    const B = hits[0] ?? A;
    const D = hits[1] ?? C;

    const ab = computeDistance(A, B).value ?? 0;
    const cd = computeDistance(C, D).value ?? 0;
    const ad = computeDistance(A, D).value ?? 0;
    const bc = computeDistance(B, C).value ?? 0;
    const concurrentCheck = isCollinear(P, B, D);

    const bounds: GeoBoundableInput[] = [circle, P];
    return {O, A, B, C, D, P, circle, bounds, abCd: ab * cd, adBc: ad * bc, concurrentCheck};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'eq-prod',
      left: 'AB \\cdot CD',
      relation: '=',
      right: 'AD \\cdot BC',
      note: `AB·CD = ${model.abCd.toFixed(3)}, AD·BC = ${model.adBc.toFixed(3)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'tangent-conc',
      left: '\\text{Tiếp tuyến tại }A, C\\text{ và }BD',
      relation: '\\text{đồng quy tại }',
      right: 'P',
      note: `Kiểm chứng: P, B, D thẳng hàng = ${String(model.concurrentCheck)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa tứ giác điều hòa bằng fastgeo">
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.4} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.B} to={model.C} color={palette[0]} strokeWidth={2.4} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[0]} strokeWidth={2.4} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.D} to={model.A} color={palette[0]} strokeWidth={2.4} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.P} to={model.A} color={palette[1]} strokeWidth={2.2} delayFrames={26} durationFrames={20} />
            <GeoSegment from={model.P} to={model.C} color={palette[1]} strokeWidth={2.2} delayFrames={28} durationFrames={20} />
            <GeoSegment from={model.P} to={model.D} color={palette[2]} dashed strokeWidth={2.0} delayFrames={36} durationFrames={20} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={14} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={16} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={7} delayFrames={30} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.1 Tứ giác điều hòa (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>AB·CD = {model.abCd.toFixed(4)} = AD·BC ({model.adBc.toFixed(4)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyHarmonicQuad: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Tứ giác điều hòa" subtitle="AB·CD = AD·BC & Tiếp tuyến tại A, C đồng quy với BD" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_HARMONIC_QUAD_DURATION_FRAMES - 50}>
      <OlyHarmonicQuadScene />
    </Sequence>
  </VideoStageLayout>
);

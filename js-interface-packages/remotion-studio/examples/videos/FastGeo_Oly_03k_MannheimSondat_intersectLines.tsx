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
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoAngle,
  GeoLine,
  GeoPolygon,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createLine,
  createPoint,
  createTriangle,
  createTriangleCenter,
  intersectLines,
  isCollinear,
  isPerpendicular,
  projectPointOnLine,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_MANNHEIM_SONDAT_DURATION_FRAMES = 240;

const OlyMannheimSondatScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 1.3, 2.2);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const triABC = createTriangle('ABC', A, B, C);

    const O = createTriangleCenter('O', triABC, 'circumcenter');
    const H = createTriangleCenter('H', triABC, 'orthocenter');

    // Tam giác bàn đạp trực tâm (orthic triangle) △HaHbHc:
    // Vừa thấu xạ với △ABC tại tâm H, vừa trực giao với △ABC theo hai tâm O và H.
    const Ha = projectPointOnLine('Ha', A, createLine('BC', B, C));
    const Hb = projectPointOnLine('Hb', B, createLine('CA', C, A));
    const Hc = projectPointOnLine('Hc', C, createLine('AB', A, B));
    const triOrthic = createTriangle('HaHbHc', Ha, Hb, Hc);

    const X = intersectLines('X', createLine('BC_x', B, C), createLine('HbHc', Hb, Hc));
    const Y = intersectLines('Y', createLine('CA_y', C, A), createLine('HcHa', Hc, Ha));
    const Z = intersectLines('Z', createLine('AB_z', A, B), createLine('HaHb', Ha, Hb));
    const delta = createLine('delta', X, Z);
    const lineOH = createLine('OH', O, H);
    const footSondat = intersectLines('K', lineOH, delta);

    const collinearXYZ = isCollinear(X, Y, Z);
    const perpOA = isPerpendicular(createLine('OA', O, A), createLine('HbHc_p', Hb, Hc));
    const perpSondat = isPerpendicular(lineOH, delta);

    const bounds: GeoBoundableInput[] = [triABC, O, H, X, Y, Z];
    return {
      A,
      B,
      C,
      Ha,
      Hb,
      Hc,
      O,
      H,
      X,
      Y,
      Z,
      footSondat,
      triABC,
      triOrthic,
      delta,
      lineOH,
      bounds,
      collinearXYZ,
      perpOA,
      perpSondat,
    };
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'perspective',
      left: '\\triangle ABC \\stackrel{H}{\\sim} \\triangle H_aH_bH_c',
      relation: '',
      right: '',
      note: `Hai tam giác thấu xạ tại H; X, Y, Z thẳng hàng trên trục thấu xạ Δ: ${yesNo(model.collinearXYZ)}.`,
      delayFrames: 8,
    },
    {
      id: 'orthologic',
      left: 'OA \\perp H_bH_c,\\; HH_a \\perp BC',
      relation: '',
      right: '',
      note: `Hai tam giác trực giao với hai tâm trực giao là O và H (OA ⊥ HbHc: ${yesNo(model.perpOA)}).`,
      accent: 'highlight',
      delayFrames: 50,
    },
    {
      id: 'sondat',
      left: 'OH',
      relation: '\\perp',
      right: '\\Delta',
      note: `Định lý Sondat: đường nối hai tâm trực giao OH vuông góc trục thấu xạ Δ (${yesNo(model.perpSondat)}).`,
      accent: 'result',
      delayFrames: 92,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Định lý Sondat & Mannheim'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={model.bounds}
            width={920}
            height={720}
            ariaLabel="Minh họa Định lý Sondat: đường nối hai tâm trực giao OH vuông góc với trục thấu xạ Δ"
          >
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={model.triOrthic} stroke={palette[0]} strokeWidth={2.2} delayFrames={16} durationFrames={22} />

            <GeoSegment from={model.A} to={model.Ha} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={18} durationFrames={18} />
            <GeoSegment from={model.B} to={model.Hb} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={20} durationFrames={18} />
            <GeoSegment from={model.C} to={model.Hc} color={theme.colors.textSecondary} dashed strokeWidth={1.4} delayFrames={22} durationFrames={18} />
            <GeoSegment from={model.O} to={model.A} color={palette[2]} dashed strokeWidth={1.6} delayFrames={44} durationFrames={18} />

            <GeoLine line={model.delta} color={palette[0]} strokeWidth={2.4} delayFrames={32} durationFrames={22} label="Δ" />
            <GeoLine line={model.lineOH} color={palette[1]} strokeWidth={2.6} delayFrames={82} durationFrames={22} label="OH" />
            <GeoAngle vertex={model.footSondat} rayA={model.O} rayB={model.Z} color={palette[1]} isRightAngle delayFrames={96} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={6} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.Ha} label="Hₐ" color={palette[0]} radius={4} delayFrames={18} />
            <GeoPoint at={model.Hb} label="H_b" color={palette[0]} radius={4} delayFrames={20} />
            <GeoPoint at={model.Hc} label="H_c" color={palette[0]} radius={4} delayFrames={22} />
            <GeoPoint at={model.O} label="O" color={palette[2]} radius={6} delayFrames={46} />
            <GeoPoint at={model.H} label="H" color={theme.colors.tones.warning.ink} radius={6} delayFrames={26} />
            <GeoPoint at={model.X} label="X" color={palette[0]} radius={5} delayFrames={32} />
            <GeoPoint at={model.Y} label="Y" color={palette[0]} radius={5} delayFrames={34} />
            <GeoPoint at={model.Z} label="Z" color={palette[0]} radius={5} delayFrames={36} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>
                X, Y, Z ∈ Δ ({yesNo(model.collinearXYZ)}) · OH ⊥ Δ ({yesNo(model.perpSondat)})
              </div>
        </>
      }
    />
  );
};

export const OlyMannheimSondat: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Mannheim & Sondat"
        subtitle="Hai tam giác trực giao & thấu xạ: đường nối hai tâm trực giao vuông góc trục thấu xạ"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_MANNHEIM_SONDAT_DURATION_FRAMES - 50}>
      <OlyMannheimSondatScene />
    </Sequence>
  </VideoStageLayout>
);

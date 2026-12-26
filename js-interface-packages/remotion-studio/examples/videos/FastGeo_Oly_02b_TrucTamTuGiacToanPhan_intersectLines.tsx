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
  createTriangle,
  createTriangleCenter,
  intersectLines,
  isCollinear,
  isPerpendicular,
} from 'fastgeo';

export const OLY_STEINER_QUAD_DURATION_FRAMES = 230;

const OlySteinerCompleteQuadScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -1.4, 1.4);
    const B = createPoint('B', 1.1, 1.7);
    const C = createPoint('C', 2.1, -1.0);
    const D = createPoint('D', -2.1, -1.1);
    const E = intersectLines('E', createLine('AB', A, B), createLine('CD', C, D));
    const F = intersectLines('F', createLine('AD', A, D), createLine('BC', B, C));

    const H1 = createTriangleCenter('H1', createTriangle('T1', A, B, F), 'orthocenter');
    const H2 = createTriangleCenter('H2', createTriangle('T2', C, D, F), 'orthocenter');
    const H3 = createTriangleCenter('H3', createTriangle('T3', A, D, E), 'orthocenter');
    const H4 = createTriangleCenter('H4', createTriangle('T4', B, C, E), 'orthocenter');

    const steinerLine = createLine('Steiner', H1, H4);
    const ngLine = createLine('NG', createMidpoint('M1', A, C), createMidpoint('M2', B, D));
    const collinearH = isCollinear(H1, H2, H3) && isCollinear(H1, H3, H4);
    const perpNG = isPerpendicular(steinerLine, ngLine);

    const bounds: GeoBoundableInput[] = [A, B, C, D, E, F, H1, H2, H3, H4];
    return {A, B, C, D, E, F, H1, H2, H3, H4, steinerLine, ngLine, bounds, collinearH, perpNG};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'orthocenters',
      left: 'H_1, H_2, H_3, H_4',
      relation: '\\in',
      right: '\\text{đường thẳng Steiner}',
      note: `Bốn trực tâm của 4 tam giác thẳng hàng: ${String(model.collinearH)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'perp-ng',
      left: '\\text{Đường thẳng Steiner}',
      relation: '\\perp',
      right: '\\text{Newton–Gauss}',
      note: `Kiểm chứng vuông góc bằng fastgeo: ${String(model.perpNG)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa trực tâm tứ giác toàn phần (đường thẳng Steiner) bằng fastgeo">
            <GeoSegment from={model.A} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={4} durationFrames={18} />
            <GeoSegment from={model.D} to={model.E} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={6} durationFrames={18} />
            <GeoSegment from={model.A} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={8} durationFrames={18} />
            <GeoSegment from={model.B} to={model.F} color={theme.colors.textSecondary} strokeWidth={1.6} delayFrames={10} durationFrames={18} />
            <GeoLine line={model.ngLine} color={palette[0]} dashed strokeWidth={1.9} delayFrames={24} durationFrames={20} label="Newton–Gauss" />
            <GeoLine line={model.steinerLine} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} label="Steiner" />

            <GeoPoint at={model.H1} label="H₁" color={palette[1]} radius={6} delayFrames={36} />
            <GeoPoint at={model.H2} label="H₂" color={palette[1]} radius={6} delayFrames={38} />
            <GeoPoint at={model.H3} label="H₃" color={palette[1]} radius={6} delayFrames={40} />
            <GeoPoint at={model.H4} label="H₄" color={palette[1]} radius={6} delayFrames={42} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.2 Trực tâm tứ giác toàn phần (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>H₁, H₂, H₃, H₄ thẳng hàng ({String(model.collinearH)}) · ⊥ NG ({String(model.perpNG)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlySteinerCompleteQuad: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Trực tâm tứ giác toàn phần" subtitle="4 trực tâm thẳng hàng trên đường thẳng vuông góc Newton–Gauss" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_STEINER_QUAD_DURATION_FRAMES - 50}>
      <OlySteinerCompleteQuadScene />
    </Sequence>
  </VideoStageLayout>
);

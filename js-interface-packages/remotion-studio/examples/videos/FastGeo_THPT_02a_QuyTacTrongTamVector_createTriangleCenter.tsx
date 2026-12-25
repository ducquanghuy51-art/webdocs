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
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  createPoint,
  createTriangle,
  createTriangleCenter,
  createVector,
} from 'fastgeo';

export const THPT_CENTROID_VECTOR_DURATION_FRAMES = 230;

const ThptCentroidVectorScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.6, 2.3);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const M = createPoint('M', -2.8, 1.5);
    const triangle = createTriangle('ABC', A, B, C);
    const G = createTriangleCenter('G', triangle, 'centroid');

    const vGA = createVector('GA', A.x - G.x, A.y - G.y, {origin: G});
    const vGB = createVector('GB', B.x - G.x, B.y - G.y, {origin: G});
    const vGC = createVector('GC', C.x - G.x, C.y - G.y, {origin: G});
    const vMG = createVector('MG', G.x - M.x, G.y - M.y, {origin: M});

    const sumG = Math.hypot(vGA.dx + vGB.dx + vGC.dx, vGA.dy + vGB.dy + vGC.dy);
    const sumMx = (A.x - M.x) + (B.x - M.x) + (C.x - M.x);
    const sumMy = (A.y - M.y) + (B.y - M.y) + (C.y - M.y);

    const bounds: GeoBoundableInput[] = [triangle, M, G];
    return {A, B, C, M, G, triangle, vGA, vGB, vGC, vMG, bounds, sumG, sumMx, sumMy};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'centroid-zero',
      left: '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}',
      relation: '=',
      right: '\\vec{0}',
      note: `Kiểm chứng độ dài tổng vector tại G: |Σ| = ${model.sumG.toExponential(1)}.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'any-m',
      left: '\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}',
      relation: '=',
      right: '3\\overrightarrow{MG}',
      note: `Tổng = (${model.sumMx.toFixed(2)}, ${model.sumMy.toFixed(2)}) = 3·(${model.vMG.dx.toFixed(2)}, ${model.vMG.dy.toFixed(2)}).`,
      accent: 'result',
      delayFrames: 64,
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
            ariaLabel="Minh họa quy tắc trọng tâm vector bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} />
            <GeoVector vector={model.vGA} color={palette[0]} strokeWidth={2.5} delayFrames={16} durationFrames={20} label="GA" />
            <GeoVector vector={model.vGB} color={palette[0]} strokeWidth={2.5} delayFrames={20} durationFrames={20} label="GB" />
            <GeoVector vector={model.vGC} color={palette[0]} strokeWidth={2.5} delayFrames={24} durationFrames={20} label="GC" />
            <GeoVector vector={model.vMG} color={palette[1]} strokeWidth={2.8} delayFrames={58} durationFrames={22} label="MG" />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.G} label="G" color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={54} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.2 Quy tắc trọng tâm vector (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                |GA + GB + GC| = {model.sumG.toExponential(1)} · 3MG = ({(3 * model.vMG.dx).toFixed(2)}, {(3 * model.vMG.dy).toFixed(2)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptCentroidVector: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Quy tắc trọng tâm (Vector)"
        subtitle="GA + GB + GC = 0 & MA + MB + MC = 3MG"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_CENTROID_VECTOR_DURATION_FRAMES - 50}>
      <ThptCentroidVectorScene />
    </Sequence>
  </VideoStageLayout>
);

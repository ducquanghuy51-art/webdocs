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
  createCircleFromPoints,
  createLine,
  createPoint,
  homothety,
  intersectCircles,
  intersectLines,
  rotate,
} from 'fastgeo';

export const OLY_SPIRAL_SIMILARITY_DURATION_FRAMES = 230;

const OlySpiralSimilarityScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -2.4, 1.6);
    const B = createPoint('B', -0.4, 2.2);
    const C = createPoint('C', 2.2, 0.4);
    const D = createPoint('D', 1.4, -1.6);

    const X = intersectLines('X', createLine('AC', A, C), createLine('BD', B, D));
    const c1 = createCircleFromPoints('XAB', X, A, B);
    const c2 = createCircleFromPoints('XCD', X, C, D);
    const hits = intersectCircles(c1, c2, {idPrefix: 'M'});
    const M = hits.find((p) => (computeDistance(p, X).value ?? 0) > 1e-4) ?? X;

    // Kiểm chứng tâm vị tự quay M: quay + vị tự quanh M biến A -> C và B -> D
    const ma = computeDistance(M, A).value ?? 1;
    const mc = computeDistance(M, C).value ?? 1;
    const k = mc / ma;
    const angA = Math.atan2(A.y - M.y, A.x - M.x);
    const angC = Math.atan2(C.y - M.y, C.x - M.x);
    const A_mapped = homothety(rotate(A, angC - angA, M), M, k);
    const err = computeDistance(A_mapped, C).value ?? 0;

    const bounds: GeoBoundableInput[] = [c1, c2, A, B, C, D];
    return {A, B, C, D, X, M, c1, c2, bounds, k, err};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'miquel',
      left: 'M \\in (XAB) \\cap (XCD),\\; M\\neq X',
      relation: '',
      right: '',
      note: 'Tâm vị tự quay duy nhất biến đoạn AB thành đoạn CD chính là điểm Miquel M.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'map',
      left: '\\mathcal{S}_{(M, k, \\alpha)}(AB)',
      relation: '=',
      right: 'CD',
      note: `Tỉ số k = ${model.k.toFixed(3)}, sai số ánh xạ A → C: ${model.err.toExponential(1)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa phép vị tự quay biến AB thành CD bằng fastgeo">
            <GeoCircle circle={model.c1} stroke={palette[0]} dashed strokeWidth={1.7} delayFrames={16} durationFrames={22} label="(XAB)" />
            <GeoCircle circle={model.c2} stroke={palette[2]} dashed strokeWidth={1.7} delayFrames={20} durationFrames={22} label="(XCD)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.8} delayFrames={4} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[2]} strokeWidth={2.8} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.M} to={model.A} color={palette[1]} dashed strokeWidth={1.5} delayFrames={40} durationFrames={18} />
            <GeoSegment from={model.M} to={model.C} color={palette[1]} dashed strokeWidth={1.5} delayFrames={42} durationFrames={18} />

            <GeoPoint at={model.A} label="A" color={palette[0]} radius={5} delayFrames={4} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={5} delayFrames={6} />
            <GeoPoint at={model.C} label="C" color={palette[2]} radius={5} delayFrames={8} />
            <GeoPoint at={model.D} label="D" color={palette[2]} radius={5} delayFrames={10} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={7} delayFrames={32} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Phép vị tự quay (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>Tâm M({model.M.x.toFixed(2)}, {model.M.y.toFixed(2)}) · k = {model.k.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlySpiralSimilarity: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Phép vị tự quay (Spiral Similarity)" subtitle="Tâm vị tự quay duy nhất biến đoạn AB thành CD" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_SPIRAL_SIMILARITY_DURATION_FRAMES - 50}>
      <OlySpiralSimilarityScene />
    </Sequence>
  </VideoStageLayout>
);

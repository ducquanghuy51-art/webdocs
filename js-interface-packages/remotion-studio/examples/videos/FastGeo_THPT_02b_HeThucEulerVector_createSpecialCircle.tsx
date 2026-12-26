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
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  createVector,
} from 'fastgeo';

export const THPT_EULER_VECTOR_DURATION_FRAMES = 230;

const ThptEulerVectorScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.9, 2.3);
    const B = createPoint('B', -2.5, -1.2);
    const C = createPoint('C', 2.4, -0.9);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const O = circum.center;
    const G = createTriangleCenter('G', triangle, 'centroid');
    const H = createTriangleCenter('H', triangle, 'orthocenter');

    const vOA = createVector('OA', A.x - O.x, A.y - O.y, {origin: O});
    const vOB = createVector('OB', B.x - O.x, B.y - O.y, {origin: O});
    const vOC = createVector('OC', C.x - O.x, C.y - O.y, {origin: O});
    const vOG = createVector('OG', G.x - O.x, G.y - O.y, {origin: O});
    const vOH = createVector('OH', H.x - O.x, H.y - O.y, {origin: O});

    const bounds: GeoBoundableInput[] = [triangle, circum, H];
    return {A, B, C, O, G, H, triangle, circum, vOA, vOB, vOC, vOG, vOH, bounds};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'euler-sum',
      left: '\\overrightarrow{OH}',
      relation: '=',
      right: '\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}',
      note: `OH = (${model.vOH.dx.toFixed(2)}, ${model.vOH.dy.toFixed(2)}) = OA + OB + OC.`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'euler-3og',
      left: '\\overrightarrow{OH}',
      relation: '=',
      right: '3\\overrightarrow{OG}',
      note: `3·OG = (${(3 * model.vOG.dx).toFixed(2)}, ${(3 * model.vOG.dy).toFixed(2)}) → O, G, H thẳng hàng.`,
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
            ariaLabel="Minh họa hệ thức Euler vector OH = OA + OB + OC = 3OG bằng fastgeo"
          >
            <GeoCircle circle={model.circum} stroke={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={8} durationFrames={24} />
            <GeoVector vector={model.vOA} color={palette[0]} strokeWidth={2} delayFrames={16} durationFrames={20} />
            <GeoVector vector={model.vOB} color={palette[0]} strokeWidth={2} delayFrames={18} durationFrames={20} />
            <GeoVector vector={model.vOC} color={palette[0]} strokeWidth={2} delayFrames={20} durationFrames={20} />
            <GeoVector vector={model.vOG} color={palette[2]} strokeWidth={3} delayFrames={52} durationFrames={20} label="OG" />
            <GeoVector vector={model.vOH} color={palette[1]} strokeWidth={2.6} dashed delayFrames={62} durationFrames={22} label="OH" />

            <GeoPoint at={model.O} label="O" color={palette[2]} radius={6} delayFrames={12} />
            <GeoPoint at={model.G} label="G" color={palette[2]} radius={6} delayFrames={52} />
            <GeoPoint at={model.H} label="H" color={palette[1]} radius={6} delayFrames={62} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.2 Hệ thức Euler vector (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                OH = ({model.vOH.dx.toFixed(2)}, {model.vOH.dy.toFixed(2)}) = 3·OG = ({(3 * model.vOG.dx).toFixed(2)}, {(3 * model.vOG.dy).toFixed(2)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptEulerVector: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hệ thức Euler (Vector)"
        subtitle="OH = OA + OB + OC = 3OG"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_EULER_VECTOR_DURATION_FRAMES - 50}>
      <ThptEulerVectorScene />
    </Sequence>
  </VideoStageLayout>
);

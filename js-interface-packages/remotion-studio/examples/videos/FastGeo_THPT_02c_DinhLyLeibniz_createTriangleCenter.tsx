import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  Fade,
  useSafeFrame,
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
  computeDistance,
  createPoint,
  createTriangle,
  createTriangleCenter,
} from 'fastgeo';

export const THPT_LEIBNIZ_DURATION_FRAMES = 220;

const ThptLeibnizScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  const mx = interpolate(frame, [65, 145], [-2.8, 2.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const A = createPoint('Ab', -0.6, 2.2);
    const B = createPoint('Bb', -2.4, -1.3);
    const C = createPoint('Cb', 2.4, -1.1);
    const M1 = createPoint('M1b', -2.8, 1.4);
    const M2 = createPoint('M2b', 2.4, 1.4);
    return [createTriangle('Tb', A, B, C), M1, M2];
  }, []);

  const model = useMemo(() => {
    const A = createPoint('A', -0.6, 2.2);
    const B = createPoint('B', -2.4, -1.3);
    const C = createPoint('C', 2.4, -1.1);
    const M = createPoint('M', mx, 1.4);
    const triangle = createTriangle('ABC', A, B, C);
    const G = createTriangleCenter('G', triangle, 'centroid');

    const ma = computeDistance(M, A).value ?? 0;
    const mb = computeDistance(M, B).value ?? 0;
    const mc = computeDistance(M, C).value ?? 0;
    const mg = computeDistance(M, G).value ?? 0;
    const ga = computeDistance(G, A).value ?? 0;
    const gb = computeDistance(G, B).value ?? 0;
    const gc = computeDistance(G, C).value ?? 0;

    const lhs = ma * ma + mb * mb + mc * mc;
    const rhs = 3 * mg * mg + ga * ga + gb * gb + gc * gc;

    return {A, B, C, M, G, triangle, lhs, rhs, mg};
  }, [mx]);

  const steps: DerivationStep[] = [
    {
      id: 'leibniz',
      left: 'MA^2 + MB^2 + MC^2',
      relation: '=',
      right: '3MG^2 + GA^2 + GB^2 + GC^2',
      note: 'Định lý Leibniz quy tổng bình phương khoảng cách tới 3 đỉnh về trọng tâm G.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'verify',
      left: `${model.lhs.toFixed(2)}`,
      relation: '=',
      right: `${model.rhs.toFixed(2)}`,
      note: `Khi M di chuyển (MG = ${model.mg.toFixed(2)}), hai vế luôn bằng nhau.`,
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
            entities={unionBounds}
            width={920}
            height={720}
            ariaLabel="Minh họa định lý Leibniz bằng fastgeo"
          >
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} />
            <GeoSegment from={model.M} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.M} to={model.B} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.M} to={model.C} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={20} durationFrames={20} />
            <GeoSegment from={model.M} to={model.G} color={palette[1]} strokeWidth={2.8} delayFrames={26} durationFrames={22} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.G} label="G" color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={24} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.2 Định lý Leibniz (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                MA² + MB² + MC² = {model.lhs.toFixed(2)} = 3MG² + GA² + GB² + GC² ({model.rhs.toFixed(2)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptLeibnizTheorem: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Leibniz"
        subtitle="MA² + MB² + MC² = 3MG² + GA² + GB² + GC²"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_LEIBNIZ_DURATION_FRAMES - 50}>
      <ThptLeibnizScene />
    </Sequence>
  </VideoStageLayout>
);

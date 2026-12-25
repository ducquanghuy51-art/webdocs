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
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeAngle,
  computeDistance,
  createPoint,
  createTriangle,
} from 'fastgeo';

export const THCS_TRIANGLE_DURATION_FRAMES = 220;

const ThcsPythagoreScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 0, 3);
    const C = createPoint('C', 4, 0);
    const triangle = createTriangle('ABC', A, B, C);

    const c = computeDistance(A, B).value ?? 0; // AB = 3
    const b = computeDistance(A, C).value ?? 0; // AC = 4
    const a = computeDistance(B, C).value ?? 0; // BC = 5
    const angleA = computeAngle(B, A, C, {unit: 'deg'}).value ?? 0;

    const bounds: GeoBoundableInput[] = [triangle];
    return {A, B, C, triangle, bounds, a, b, c, angleA};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'forward',
      left: 'AB^2 + AC^2',
      relation: '=',
      right: 'BC^2',
      note: `Chiều thuận (∠A = 90°): ${model.c.toFixed(0)}² + ${model.b.toFixed(0)}² = ${(model.c ** 2 + model.b ** 2).toFixed(0)} = ${model.a.toFixed(0)}².`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'converse',
      left: 'BC^2 = AB^2 + AC^2',
      relation: '\\Rightarrow',
      right: '\\widehat{BAC} = 90^\\circ',
      note: `Chiều đảo: bộ ba (${model.c.toFixed(0)}, ${model.b.toFixed(0)}, ${model.a.toFixed(0)}) thỏa 3²+4²=5², kiểm chứng ∠BAC = ${model.angleA.toFixed(1)}°.`,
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
            ariaLabel="Minh họa định lý Pythagore thuận và đảo bằng fastgeo"
          >
            <GeoPolygon
              triangle={model.triangle}
              stroke={theme.colors.textPrimary}
              strokeWidth={3}
              delayFrames={4}
              durationFrames={26}
            />
            <GeoAngle
              vertex={model.A}
              rayA={model.B}
              rayB={model.C}
              color={palette[1]}
              isRightAngle
              delayFrames={24}
            />
            <GeoPoint at={model.A} label="A" color={palette[1]} radius={6} delayFrames={8} />
            <GeoPoint at={model.B} label={`B (c=${model.c.toFixed(0)})`} color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.C} label={`C (b=${model.b.toFixed(0)})`} color={theme.colors.textPrimary} radius={6} delayFrames={12} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Định lý Pythagore thuận &amp; đảo (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                AB={model.c.toFixed(0)}, AC={model.b.toFixed(0)}, BC={model.a.toFixed(0)} · ∠BAC = {model.angleA.toFixed(1)}°
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsTriangleQuadrilateral: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Pythagore (Thuận & Đảo)"
        subtitle="Trong tam giác vuông c² = a² + b² và dấu hiệu nhận biết tam giác vuông"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_TRIANGLE_DURATION_FRAMES - 50}>
      <ThcsPythagoreScene />
    </Sequence>
  </VideoStageLayout>
);

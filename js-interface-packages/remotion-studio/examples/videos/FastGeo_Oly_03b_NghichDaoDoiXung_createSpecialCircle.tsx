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
  GeoCircle,
  GeoLine,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createLine,
  createPoint,
  createSpecialCircle,
  createTriangle,
  createTriangleCenter,
  invert,
  isCollinear,
  reflect,
  type PointEntity,
} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_SQRT_BC_INVERSION_DURATION_FRAMES = 230;

const OlySqrtBcInversionScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -0.8, 2.3);
    const B = createPoint('B', -2.4, -1.2);
    const C = createPoint('C', 2.4, -1.0);
    const triangle = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', triangle, 'circumcircle');
    const I = createTriangleCenter('I', triangle, 'incenter');

    const ab = computeDistance(A, B).value ?? 1;
    const ac = computeDistance(A, C).value ?? 1;
    const kCircle = createCircle('invA', A, Math.sqrt(ab * ac));
    const bisectorAI = createLine('AI', A, I);

    // Phép nghịch đảo đối xứng Ψ(X) = reflect(invert(X, kCircle), bisectorAI)
    const psi = (X: PointEntity) => reflect(invert(X, kCircle) as PointEntity, bisectorAI) as PointEntity;
    const B1 = psi(B);
    const C1 = psi(C);

    // Điểm P trên đường tròn ngoại tiếp (ABC) -> ảnh Ψ(P) nằm trên BC!
    const P = circum.center; // Thử một điểm trên (ABC): lấy điểm đối xứng của A qua tâm O (A_antipode)
    const Aopp = reflect(A, circum.center);
    const P_img = psi(Aopp);
    const onBC = isCollinear(B, C, P_img);

    const bounds: GeoBoundableInput[] = [triangle, circum, kCircle, B1, C1];
    return {A, B, C, I, B1, C1, Aopp, P_img, P, triangle, circum, kCircle, bisectorAI, bounds, onBC};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'psi',
      left: '\\Psi = S_{AI} \\circ I_{(A, \\sqrt{bc})}',
      relation: '',
      right: '',
      note: 'Hợp thành nghịch đảo tâm A bán kính √(bc) và đối xứng qua phân giác AI.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'swap',
      left: '\\Psi(B)=C,\\; \\Psi(C)=B,\\; \\Psi((ABC))=BC',
      relation: '',
      right: '',
      note: `Ảnh của điểm đối xứng A trên (ABC) nằm trên BC: ${yesNo(model.onBC)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Phép nghịch đảo đối xứng'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa phép nghịch đảo đối xứng cực A phương tích bc">
            <GeoCircle circle={model.kCircle} stroke={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={4} durationFrames={20} label="(A; √bc)" />
            <GeoCircle circle={model.circum} stroke={palette[0]} strokeWidth={2.2} delayFrames={8} durationFrames={22} label="(ABC)" />
            <GeoPolygon triangle={model.triangle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={12} durationFrames={22} />
            <GeoLine line={model.bisectorAI} color={palette[2]} dashed strokeWidth={1.8} delayFrames={20} durationFrames={20} label="AI" />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={6} delayFrames={10} />
            <GeoPoint at={model.B} label="B ↔ C'" labelAngleDeg={215} labelDistance={40} color={palette[0]} radius={6} delayFrames={14} />
            <GeoPoint at={model.C} label="C ↔ B'" labelAngleDeg={-25} labelDistance={44} color={palette[0]} radius={6} delayFrames={16} />
            <GeoPoint at={model.Aopp} label="A*" labelAngleDeg={-45} color={palette[1]} radius={5} delayFrames={40} />
            <GeoPoint at={model.P_img} label="Ψ(A*)" labelAngleDeg={100} color={palette[1]} radius={6} delayFrames={48} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>Ảnh của (ABC) là BC; Ψ(A*) thuộc BC: {yesNo(model.onBC)}</div>
        </>
      }
    />
  );
};

export const OlySqrtBcInversion: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Phép nghịch đảo đối xứng" subtitle="Nghịch đảo cực A phương tích bc kết hợp đối xứng qua phân giác AI" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_SQRT_BC_INVERSION_DURATION_FRAMES - 50}>
      <OlySqrtBcInversionScene />
    </Sequence>
  </VideoStageLayout>
);

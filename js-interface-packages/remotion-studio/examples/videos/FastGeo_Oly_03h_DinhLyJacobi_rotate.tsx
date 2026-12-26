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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createLine, createPoint, createTriangle, intersectLines, isCollinear, rotate} from 'fastgeo';

export const OLY_JACOBI_DURATION_FRAMES = 230;

const OlyJacobiScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // Tam giác ABC định hướng ngược chiều kim đồng hồ: A(0, 1.5), B(-1.6, -1.0), C(1.7, -0.8)
    const A = createPoint('A', -0.4, 1.6);
    const B = createPoint('B', -1.7, -1.0);
    const C = createPoint('C', 1.8, -0.8);
    const triABC = createTriangle('ABC', A, B, C);

    // Dựng ra ngoài 3 tam giác có các góc ở đáy bằng nhau từng cặp: α=25° (tại A), β=35° (tại B), γ=30° (tại C)
    const deg = (d: number) => (d * Math.PI) / 180;
    const alpha = deg(25);
    const beta = deg(35);
    const gamma = deg(30);

    // Trên cạnh BC (hướng B->C): tại B góc β ra ngoài (-β), tại C góc γ ra ngoài (+γ)
    const rBC_B = createLine('r1', B, rotate(C, -beta, B));
    const rBC_C = createLine('r2', C, rotate(B, gamma, C));
    const A1 = intersectLines('A1', rBC_B, rBC_C);

    // Trên cạnh CA (hướng C->A): tại C góc γ ra ngoài (-γ), tại A góc α ra ngoài (+α)
    const rCA_C = createLine('r3', C, rotate(A, -gamma, C));
    const rCA_A = createLine('r4', A, rotate(C, alpha, A));
    const B1 = intersectLines('B1', rCA_C, rCA_A);

    // Trên cạnh AB (hướng A->B): tại A góc α ra ngoài (-α), tại B góc β ra ngoài (+β)
    const rAB_A = createLine('r5', A, rotate(B, -alpha, A));
    const rAB_B = createLine('r6', B, rotate(A, beta, B));
    const C1 = intersectLines('C1', rAB_A, rAB_B);

    const J = intersectLines('J', createLine('AA1', A, A1), createLine('BB1', B, B1));
    const concurrent = isCollinear(J, C, C1);

    const bounds: GeoBoundableInput[] = [triABC, A1, B1, C1];
    return {A, B, C, A1, B1, C1, J, triABC, bounds, concurrent};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'ext-tris',
      left: '\\widehat{C_1AB}=\\widehat{B_1AC}=\\alpha,\\; \\widehat{A_1BC}=\\widehat{C_1BA}=\\beta,\\; \\widehat{B_1CA}=\\widehat{A_1CB}=\\gamma',
      relation: '',
      right: '',
      note: 'Dựng ra ngoài ba tam giác có các góc kề đỉnh tương ứng bằng nhau từng cặp.',
      delayFrames: 8,
    },
    {
      id: 'jacobi',
      left: "AA_1 \\cap BB_1 \\cap CC_1",
      relation: '=',
      right: '\\{J\\}',
      note: `Kiểm chứng đồng quy bằng fastgeo: J ∈ CC₁ = ${String(model.concurrent)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Jacobi bằng fastgeo">
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={createTriangle('A1BC', model.A1, model.B, model.C)} stroke={palette[0]} strokeWidth={2.0} delayFrames={16} durationFrames={20} />
            <GeoPolygon triangle={createTriangle('B1CA', model.B1, model.C, model.A)} stroke={palette[0]} strokeWidth={2.0} delayFrames={20} durationFrames={20} />
            <GeoPolygon triangle={createTriangle('C1AB', model.C1, model.A, model.B)} stroke={palette[0]} strokeWidth={2.0} delayFrames={24} durationFrames={20} />

            <GeoSegment from={model.A} to={model.A1} color={palette[1]} strokeWidth={2.4} delayFrames={40} durationFrames={20} />
            <GeoSegment from={model.B} to={model.B1} color={palette[1]} strokeWidth={2.4} delayFrames={44} durationFrames={20} />
            <GeoSegment from={model.C} to={model.C1} color={palette[1]} strokeWidth={2.4} delayFrames={48} durationFrames={20} />

            <GeoPoint at={model.J} label="J" color={theme.colors.tones.warning.ink} radius={7} delayFrames={56} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={19} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Định lý Jacobi (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>AA₁, BB₁, CC₁ đồng quy tại J: {String(model.concurrent)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyJacobi: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Jacobi" subtitle="AA₁, BB₁, CC₁ đồng quy khi các cặp góc dựng ngoài bằng nhau" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_JACOBI_DURATION_FRAMES - 50}>
      <OlyJacobiScene />
    </Sequence>
  </VideoStageLayout>
);

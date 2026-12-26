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
  GeoLine,
  GeoPolygon,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createLine,
  createPerpendicularLine,
  createPoint,
  createTriangle,
  intersectLines,
  projectPointOnLine,
} from 'fastgeo';
import {ProofScene} from './shared/ProofScene';

export const HSG_CARNOT_DURATION_FRAMES = 230;

const HsgCarnotScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // Lấy một điểm P bất kỳ, hạ hình chiếu D, E, F lên BC, CA, AB -> 3 đường qua A,B,C vuông góc EF, FD, DE?
    // Ngược lại chuẩn Carnot: hạ A, B, C? Dễ nhất: P là điểm bất kỳ, D,E,F là hình chiếu của P lên 3 cạnh của △ABC
    // Khi đó 3 đường vuông góc từ D,E,F tới BC,CA,AB đồng quy tại P, và (AB^2...):
    // Tổng quát Carnot: đường qua A⊥EF, B⊥FD, C⊥DE đồng quy <=> (AE^2-AF^2)+(BF^2-BD^2)+(CD^2-CE^2)=0.
    // Chọn D, E, F là chân 3 đường cao của △ABC (hoặc các điểm tiếp xúc đường tròn nội tiếp!) -> 3 đường vuông góc đồng quy tại O hoặc I!
    const A = createPoint('A', -0.8, 2.4);
    const B = createPoint('B', -2.5, -1.3);
    const C = createPoint('C', 2.6, -1.1);
    const triABC = createTriangle('ABC', A, B, C);

    // D, E, F là hình chiếu của P(0.1, 0.2) lên EF? Không, lấy P làm tâm, dựng D,E,F sao cho A,B,C nằm trên các đường vuông góc!
    // Dùng tiếp điểm đường tròn nội tiếp (Gergonne/Incenter): luôn thỏa Carnot với P = I? Chú ý: tiếp điểm của (I) với BC,CA,AB là D,E,F:
    // AE = AF, BF = BD, CD = CE => (AE^2-AF^2)+(BF^2-BD^2)+(CD^2-CE^2) = 0! Và đường qua A ⊥ EF chính là phân giác AI!
    const P0 = createPoint('P0', 0.1, 0.3);
    const D = projectPointOnLine('D', P0, createLine('BC', B, C));
    const E = projectPointOnLine('E', P0, createLine('CA', C, A));
    const F = projectPointOnLine('F', P0, createLine('AB', A, B));

    // Ở đây D, E, F là hình chiếu của P0 lên BC, CA, AB -> đường qua D⊥BC, E⊥CA, F⊥AB đồng quy tại P0, và tổng bình phương đối xứng bằng 0:
    // (PB^2-PC^2)... hoặc dùng chính Carnot trên △DEF và △ABC:
    const perpA = createPerpendicularLine('pA', createLine('EF', E, F), A);
    const perpB = createPerpendicularLine('pB', createLine('FD', F, D), B);
    const perpC = createPerpendicularLine('pC', createLine('DE', D, E), C);
    const Q = intersectLines('Q', perpA, perpB);

    const dist = (u: ReturnType<typeof createPoint>, v: ReturnType<typeof createPoint>) => computeDistance(u, v).value ?? 0;
    const carnotSum =
      (dist(A, E) ** 2 - dist(A, F) ** 2) +
      (dist(B, F) ** 2 - dist(B, D) ** 2) +
      (dist(C, D) ** 2 - dist(C, E) ** 2);

    const bounds: GeoBoundableInput[] = [triABC, D, E, F, Q];
    return {A, B, C, D, E, F, Q, triABC, perpA, perpB, perpC, bounds, carnotSum};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'carnot-eq',
      left: '(AE^2-AF^2)+(BF^2-BD^2)+(CD^2-CE^2)',
      relation: '=',
      right: `${model.carnotSum.toFixed(4)}`,
      note: 'Điều kiện Carnot đối với hai tam giác △ABC và △DEF.',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'carnot-conc',
      left: 'd_A \\perp EF,\\; d_B \\perp FD,\\; d_C \\perp DE',
      relation: '\\Rightarrow',
      right: '\\text{đồng quy tại } Q',
      note: `Ba đường vuông góc đồng quy tại Q(${model.Q.x.toFixed(2)}, ${model.Q.y.toFixed(2)}).`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học HSG · Định lý Carnot'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Carnot">
            <GeoPolygon triangle={model.triABC} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={22} />
            <GeoPolygon triangle={createTriangle('DEF', model.D, model.E, model.F)} stroke={palette[0]} strokeWidth={2.0} delayFrames={16} durationFrames={22} />
            <GeoLine line={model.perpA} color={palette[1]} dashed strokeWidth={1.9} delayFrames={36} durationFrames={20} />
            <GeoLine line={model.perpB} color={palette[1]} dashed strokeWidth={1.9} delayFrames={40} durationFrames={20} />
            <GeoLine line={model.perpC} color={palette[1]} dashed strokeWidth={1.9} delayFrames={44} durationFrames={20} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.D} label="D" color={palette[0]} radius={5} delayFrames={18} />
            <GeoPoint at={model.E} label="E" color={palette[0]} radius={5} delayFrames={20} />
            <GeoPoint at={model.F} label="F" color={palette[0]} radius={5} delayFrames={22} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={7} delayFrames={54} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>Tổng Carnot = {model.carnotSum.toFixed(6)} → đồng quy tại Q</div>
        </>
      }
    />
  );
};

export const HsgCarnot: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Carnot" subtitle="Điều kiện đồng quy của ba đường thẳng vuông góc" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_CARNOT_DURATION_FRAMES - 50}>
      <HsgCarnotScene />
    </Sequence>
  </VideoStageLayout>
);

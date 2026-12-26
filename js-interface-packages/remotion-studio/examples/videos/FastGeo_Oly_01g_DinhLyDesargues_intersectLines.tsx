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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createDivideSegment, createLine, createPoint, createTriangle, intersectLines, isCollinear} from 'fastgeo';
import {ProofScene, yesNo} from './shared/ProofScene';

export const OLY_DESARGUES_DURATION_FRAMES = 230;

const OlyDesarguesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', -2.2, 0.3);
    const A = createPoint('A', 0.8, 1.0);
    const B = createPoint('B', 2.1, -0.1);
    const C = createPoint('C', -2.3, -3.0);

    // Kéo các tia OA, OB, OC theo tỉ lệ khác nhau để tạo △A'B'C' thấu xạ tâm O
    const A1 = createDivideSegment('A1', O, A, 2.1);
    const B1 = createDivideSegment('B1', O, B, 1.45);
    const C1 = createDivideSegment('C1', O, C, 0.5);

    const tri1 = createTriangle('ABC', A, B, C);
    const tri2 = createTriangle('A1B1C1', A1, B1, C1);

    const P = intersectLines('P', createLine('BC', B, C), createLine('B1C1', B1, C1));
    const Q = intersectLines('Q', createLine('CA', C, A), createLine('C1A1', C1, A1));
    const R = intersectLines('R', createLine('AB', A, B), createLine('A1B1', A1, B1));
    const axis = createLine('Desargues', P, R);
    const collinear = isCollinear(P, Q, R);

    const bounds: GeoBoundableInput[] = [O, tri1, tri2, P, Q, R];
    return {O, A, B, C, A1, B1, C1, P, Q, R, tri1, tri2, axis, bounds, collinear};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'perspective',
      left: "AA', BB', CC'\\text{ đồng quy tại }O",
      relation: '',
      right: '',
      note: 'Hai tam giác △ABC và △A\'B\'C\' thấu xạ qua tâm O.',
      delayFrames: 8,
    },
    {
      id: 'axis',
      left: "P=BC\\cap B'C',\\; Q=CA\\cap C'A',\\; R=AB\\cap A'B'",
      relation: '\\Rightarrow',
      right: 'P, Q, R\\text{ thẳng hàng}',
      note: `Kiểm tra số: P, Q, R thẳng hàng là ${yesNo(model.collinear)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <ProofScene
      title={'Hình học Olympiad · Định lý Desargues'}
      figure={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={760} height={640} ariaLabel="Minh họa định lý Desargues">
            <GeoSegment from={model.O} to={model.A1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.O} to={model.B1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.O} to={model.C1} color={theme.colors.textSecondary} dashed strokeWidth={1.5} delayFrames={10} durationFrames={20} />
            <GeoPolygon triangle={model.tri1} stroke={palette[0]} strokeWidth={2.5} delayFrames={14} durationFrames={22} />
            <GeoPolygon triangle={model.tri2} stroke={palette[2]} strokeWidth={2.5} delayFrames={22} durationFrames={22} />
            <GeoLine line={model.axis} color={palette[1]} strokeWidth={2.6} delayFrames={48} durationFrames={22} />

            <GeoPoint at={model.A} label="A" color={palette[0]} radius={5} delayFrames={14} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={5} delayFrames={14} />
            <GeoPoint at={model.C} label="C" color={palette[0]} radius={5} delayFrames={14} />
            <GeoPoint at={model.A1} label="A'" color={palette[2]} radius={5} delayFrames={22} />
            <GeoPoint at={model.B1} label="B'" color={palette[2]} radius={5} delayFrames={22} />
            <GeoPoint at={model.C1} label="C'" color={palette[2]} radius={5} delayFrames={22} />
            <GeoPoint at={model.O} label="O" color={theme.colors.tones.warning.ink} radius={6} delayFrames={6} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={42} />
            <GeoPoint at={model.Q} label="Q" color={palette[1]} radius={6} delayFrames={44} />
            <GeoPoint at={model.R} label="R" color={palette[1]} radius={6} delayFrames={46} />
          </GeometryCanvas>
        </Fade>
      }
      steps={steps}
      verdict={
        <>
          <div>P, Q, R thẳng hàng: {yesNo(model.collinear)}</div>
        </>
      }
    />
  );
};

export const OlyDesargues: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Desargues" subtitle="Hai tam giác thấu xạ qua điểm ⇔ thấu xạ qua đường thẳng" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_DESARGUES_DURATION_FRAMES - 50}>
      <OlyDesarguesScene />
    </Sequence>
  </VideoStageLayout>
);

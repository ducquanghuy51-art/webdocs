import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoTitleCard} from '@lib/primitives';
import {THPT_FIGURE, ThptLessonFrame, type ThptStep} from './ThptLessonFrame';
import {
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createDivideSegment, createPoint, type PointEntity} from 'fastgeo';

export const THPT_SPACE_THALES_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptSpaceThalesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // 3 mặt phẳng song song z = 0, z = 1.4, z = 3.0 cắt 2 cát tuyến AC và DF
    const k = 1.4 / 3.0;
    const A = createPoint('A', -1.8, -0.5, 0);
    const C = createPoint('C', -0.4, 0.8, 3.0);
    const B = createDivideSegment('B', A, C, k);

    const D = createPoint('D', 1.4, -0.8, 0);
    const F = createPoint('F', 2.4, 0.9, 3.0);
    const E = createDivideSegment('E', D, F, k);

    const ab = computeDistance(A, B).value ?? 0;
    const bc = computeDistance(B, C).value ?? 1;
    const de = computeDistance(D, E).value ?? 0;
    const ef = computeDistance(E, F).value ?? 1;

    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pD = projectIso(D);
    const pE = projectIso(E);
    const pF = projectIso(F);

    const planes = [A, B, C].map((point, index) => {
      const z = point.z ?? 0;
      const corners = [[-2.6, -1.3], [2.9, -1.3], [2.9, 1.4], [-2.6, 1.4]].map(([x, y], i) =>
        projectIso(createPoint(`P${index}_${i}`, x!, y!, z)),
      );
      return {name: ['(P)', '(Q)', '(R)'][index]!, corners};
    });

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pD, pE, pF, ...planes.flatMap((plane) => plane.corners)];
    return {pA, pB, pC, pD, pE, pF, bounds, planes, r1: ab / bc, r2: de / ef};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: '(P) \\parallel (Q) \\parallel (R)',
      note: 'Ba mặt phẳng song song cắt hai cát tuyến tại A, B, C và D, E, F.',
      delayFrames: 8,
    },
    {
      latex: '\\frac{AB}{BC} = \\frac{DE}{EF}',
      note: `Trên hình: AB/BC = ${model.r1.toFixed(3)}, DE/EF = ${model.r2.toFixed(3)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Quan hệ song song trong không gian"
      title="Định lý Thales trong không gian"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa định lý Thales trong không gian"
          >
            {model.planes.map((plane) => (
              <React.Fragment key={plane.name}>
                {plane.corners.map((corner, i) => (
                  <GeoSegment key={corner.id} from={corner} to={plane.corners[(i + 1) % 4]!} color={theme.colors.border} strokeWidth={1.4} delayFrames={4} durationFrames={20} />
                ))}
                <GeoPoint at={plane.corners[1]!} label={plane.name} labelAngleDeg={10} labelDistance={34} radius={0} delayFrames={12} />
              </React.Fragment>
            ))}
            <GeoSegment from={model.pA} to={model.pD} color={palette[2]} dashed strokeWidth={1.8} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pE} color={palette[2]} dashed strokeWidth={1.8} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.pC} to={model.pF} color={palette[2]} dashed strokeWidth={1.8} delayFrames={16} durationFrames={20} />

            <GeoSegment from={model.pA} to={model.pC} color={palette[0]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />
            <GeoSegment from={model.pD} to={model.pF} color={palette[1]} strokeWidth={2.8} delayFrames={26} durationFrames={22} />

            <GeoPoint at={model.pA} label="A" labelAngleDeg={200} color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.pB} label="B" labelAngleDeg={180} color={palette[0]} radius={6} delayFrames={14} />
            <GeoPoint at={model.pC} label="C" labelAngleDeg={150} color={palette[0]} radius={6} delayFrames={18} />
            <GeoPoint at={model.pD} label="D" labelAngleDeg={-20} color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.pE} label="E" labelAngleDeg={0} color={palette[1]} radius={6} delayFrames={16} />
            <GeoPoint at={model.pF} label="F" labelAngleDeg={30} color={palette[1]} radius={6} delayFrames={20} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptSpaceThales: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý Thales trong không gian"
        subtitle="Ba mặt phẳng song song chắn các đoạn thẳng tương ứng tỉ lệ"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_SPACE_THALES_DURATION_FRAMES - 50}>
      <ThptSpaceThalesScene />
    </Sequence>
  </VideoStageLayout>
);

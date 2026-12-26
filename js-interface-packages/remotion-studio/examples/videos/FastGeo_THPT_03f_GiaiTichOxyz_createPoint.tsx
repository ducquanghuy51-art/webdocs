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
  GeoVector,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeCrossProduct,
  computeTetrahedronVolume,
  computeTripleProduct,
  createPoint,
  createVector,
  type PointEntity,
} from 'fastgeo';

export const THPT_OXYZ_GEOMETRY_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptOxyzScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0, 0);
    const A = createPoint('A', 2.2, 0.4, 0.2);
    const B = createPoint('B', 0.4, 2.1, 0.3);
    const C = createPoint('C', 0.5, 0.6, 2.4);

    const u = createVector('u', A.x, A.y, A.z ?? 0);
    const v = createVector('v', B.x, B.y, B.z ?? 0);
    const w = createVector('w', C.x, C.y, C.z ?? 0);

    const cross = computeCrossProduct(u, v);
    const N = createPoint('N', cross.dx * 0.55, cross.dy * 0.55, (cross.dz ?? 0) * 0.55);
    const triple = Math.abs(computeTripleProduct(u, v, w).value ?? 0);
    const vol = computeTetrahedronVolume(O, A, B, C).value ?? 0;

    const pO = projectIso(O);
    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pN = projectIso(N);

    const bounds: GeoBoundableInput[] = [pO, pA, pB, pC, pN];
    return {pO, pA, pB, pC, pN, bounds, cross, triple, vol, oneSixthTriple: triple / 6};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: `[\\vec{u}, \\vec{v}] = (${model.cross.dx.toFixed(2)};\\; ${model.cross.dy.toFixed(2)};\\; ${(model.cross.dz ?? 0).toFixed(2)})`,
      note: 'Tích có hướng vuông góc với mặt phẳng (OAB). Hình vẽ rút ngắn vectơ này.',
      delayFrames: 8,
    },
    {
      latex: `V_{O.ABC} = \\frac{1}{6}\\lvert[\\vec{u},\\vec{v}]\\cdot\\vec{w}\\rvert \\approx ${model.vol.toFixed(3)}`,
      note: `Tích hỗn tạp có giá trị tuyệt đối ${model.triple.toFixed(3)}.`,
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Phương pháp tọa độ Oxyz"
      title="Tích có hướng và thể tích"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa tích có hướng và tích hỗn tạp trong không gian Oxyz"
          >
            <GeoSegment from={model.pA} to={model.pB} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.pC} to={model.pA} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />

            <GeoVector from={model.pO} to={model.pA} color={palette[0]} strokeWidth={2.6} delayFrames={6} durationFrames={20} label="u" />
            <GeoVector from={model.pO} to={model.pB} color={palette[0]} strokeWidth={2.6} delayFrames={10} durationFrames={20} label="v" />
            <GeoVector from={model.pO} to={model.pC} color={palette[2]} strokeWidth={2.6} delayFrames={52} durationFrames={20} label="w" />
            <GeoVector from={model.pO} to={model.pN} color={palette[1]} strokeWidth={2.8} delayFrames={24} durationFrames={22} label="[u,v]" />

            <GeoPoint at={model.pO} label="O" labelAngleDeg={215} color={theme.colors.textPrimary} radius={6} delayFrames={6} />
            <GeoPoint at={model.pA} label="A" labelAngleDeg={-20} color={palette[0]} radius={5} delayFrames={8} />
            <GeoPoint at={model.pB} label="B" labelAngleDeg={20} color={palette[0]} radius={5} delayFrames={12} />
            <GeoPoint at={model.pC} label="C" labelAngleDeg={60} color={palette[2]} radius={5} delayFrames={52} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptOxyzGeometry: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Hình học giải tích Oxyz"
        subtitle="Tích có hướng [u, v] & Tích hỗn tạp tính thể tích tứ diện"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_OXYZ_GEOMETRY_DURATION_FRAMES - 50}>
      <ThptOxyzScene />
    </Sequence>
  </VideoStageLayout>
);

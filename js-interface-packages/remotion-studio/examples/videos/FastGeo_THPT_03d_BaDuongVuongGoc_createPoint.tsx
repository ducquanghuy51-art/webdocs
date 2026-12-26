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
  GeoAngle,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDotProduct, createPoint, createVector, type PointEntity} from 'fastgeo';

export const THPT_THREE_PERPENDICULARS_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptThreePerpendicularsScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // SA ⊥ (ABC), AB ⊥ BC => BC ⊥ SB (định lý 3 đường vuông góc)
    const A = createPoint('A', -1.4, 0.8, 0);
    const B = createPoint('B', -1.4, -1.4, 0);
    const C = createPoint('C', 2.2, -1.4, 0);
    const S = createPoint('S', -1.4, 0.8, 2.9);

    const vAB = createVector('vAB', B.x - A.x, B.y - A.y, (B.z ?? 0) - (A.z ?? 0));
    const vBC = createVector('vBC', C.x - B.x, C.y - B.y, (C.z ?? 0) - (B.z ?? 0));
    const vSB = createVector('vSB', B.x - S.x, B.y - S.y, (B.z ?? 0) - (S.z ?? 0));

    const dotProj = computeDotProduct(vAB, vBC).value ?? 0;
    const dotSlant = computeDotProduct(vSB, vBC).value ?? 0;

    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pS = projectIso(S);

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pS];
    return {pA, pB, pC, pS, bounds, dotProj, dotSlant};
  }, []);

  const steps: ThptStep[] = [
    {
      latex: 'SA \\perp (ABC),\\quad BC \\subset (ABC)',
      note: 'AB là hình chiếu của đường xiên SB trên mặt phẳng (ABC).',
      delayFrames: 8,
    },
    {
      latex: 'BC \\perp AB \\iff BC \\perp SB',
      note: 'Đường thẳng trong mặt phẳng vuông góc với đường xiên khi và chỉ khi vuông góc với hình chiếu.',
      delayFrames: 64,
    },
  ];

  return (
    <ThptLessonFrame
      category="Quan hệ vuông góc trong không gian"
      title="Ba đường vuông góc"
      steps={steps}
      figure={
          <GeometryCanvas
            entities={model.bounds}
            {...THPT_FIGURE}
            ariaLabel="Minh họa định lý ba đường vuông góc"
          >
            <GeoSegment from={model.pA} to={model.pC} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.pA} to={model.pB} color={palette[0]} strokeWidth={2.6} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={palette[2]} strokeWidth={2.8} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pA} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={16} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pB} color={palette[1]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />
            <GeoSegment from={model.pS} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.2} delayFrames={26} durationFrames={20} />

            <GeoAngle vertex={model.pA} rayA={model.pS} rayB={model.pB} color={theme.colors.textSecondary} isRightAngle delayFrames={24} />
            <GeoAngle vertex={model.pB} rayA={model.pA} rayB={model.pC} color={palette[0]} isRightAngle delayFrames={36} />
            <GeoAngle vertex={model.pB} rayA={model.pS} rayB={model.pC} color={palette[1]} isRightAngle delayFrames={64} />

            <GeoPoint at={model.pS} label="S" labelAngleDeg={90} color={theme.colors.textPrimary} radius={6} delayFrames={16} />
            <GeoPoint at={model.pA} label="A" labelAngleDeg={30} color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.pB} label="B" labelAngleDeg={215} color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.pC} label="C" labelAngleDeg={-35} color={palette[2]} radius={6} delayFrames={14} />
          </GeometryCanvas>
      }
    />
  );
};

export const ThptThreePerpendiculars: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý ba đường vuông góc"
        subtitle="a ⊥ b ⇔ a ⊥ hình chiếu b' trên mặt phẳng"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_THREE_PERPENDICULARS_DURATION_FRAMES - 50}>
      <ThptThreePerpendicularsScene />
    </Sequence>
  </VideoStageLayout>
);

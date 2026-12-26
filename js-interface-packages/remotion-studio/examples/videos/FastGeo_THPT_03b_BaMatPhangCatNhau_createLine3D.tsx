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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {createPoint, createLine3D, computeDistance, type PointEntity} from 'fastgeo';

export const THPT_THREE_PLANES_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang mặt phẳng 2D cho `GeometryCanvas`.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptThreePlanesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // Hình chóp S.ABC có mặt cắt MNP hoặc 3 mặt phẳng (SAB), (SBC), (SCA) cắt nhau tại SA, SB, SC đồng quy ở S
    const A = createPoint('A', -2.0, 1.0, 0);
    const B = createPoint('B', -0.4, -1.6, 0);
    const C = createPoint('C', 2.4, 0.2, 0);
    const S = createPoint('S', 0.1, 0.2, 3.1);

    // Kéo dài SA, SB, SC để thể hiện 3 giao tuyến đồng quy tại S
    const lineSA = createLine3D({id: 'SA', p1: S, p2: A});
    const distS = computeDistance(S, lineSA.p1).value ?? 0;

    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pS = projectIso(S);

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pS];
    return {pA, pB, pC, pS, bounds, distS};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'three-planes',
      left: '(P)\\cap(Q)=a,\\; (Q)\\cap(R)=b,\\; (R)\\cap(P)=c',
      relation: '',
      right: '',
      note: 'Ba mặt phẳng phân biệt đôi một cắt nhau theo ba giao tuyến a, b, c.',
      delayFrames: 8,
    },
    {
      id: 'concurrent-or-parallel',
      left: 'a, b, c',
      relation: '\\Rightarrow',
      right: '\\text{đồng quy hoặc đôi một song song}',
      note: 'Trên hình chóp S.ABC, ba giao tuyến SA, SB, SC đồng quy tại đỉnh S.',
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
            ariaLabel="Minh họa định lý ba mặt phẳng đôi một cắt nhau"
          >
            <GeoSegment from={model.pA} to={model.pC} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.pA} to={model.pB} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={10} durationFrames={20} />

            <GeoSegment from={model.pS} to={model.pA} color={palette[0]} strokeWidth={2.8} delayFrames={20} durationFrames={22} />
            <GeoSegment from={model.pS} to={model.pB} color={palette[1]} strokeWidth={2.8} delayFrames={24} durationFrames={22} />
            <GeoSegment from={model.pS} to={model.pC} color={palette[2]} strokeWidth={2.8} delayFrames={28} durationFrames={22} />

            <GeoPoint at={model.pS} label="S" color={theme.colors.tones.warning.ink} radius={7} delayFrames={24} />
            <GeoPoint at={model.pA} label="A" color={palette[0]} radius={5} delayFrames={10} />
            <GeoPoint at={model.pB} label="B" color={palette[1]} radius={5} delayFrames={12} />
            <GeoPoint at={model.pC} label="C" color={palette[2]} radius={5} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={22} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.3 Định lý ba mặt phẳng đôi một cắt nhau (3D fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                SA, SB, SC đồng quy tại S (d(S, SA) = {model.distS.toFixed(2)})
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptThreePlanesIntersection: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Ba mặt phẳng đôi một cắt nhau"
        subtitle="Ba giao tuyến hoặc đồng quy, hoặc đôi một song song"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_THREE_PLANES_DURATION_FRAMES - 50}>
      <ThptThreePlanesScene />
    </Sequence>
  </VideoStageLayout>
);

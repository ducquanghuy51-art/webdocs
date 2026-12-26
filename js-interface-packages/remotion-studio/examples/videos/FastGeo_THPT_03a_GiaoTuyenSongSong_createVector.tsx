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
import {createPoint, createVector, computeCrossProduct, type PointEntity} from 'fastgeo';

export const THPT_PARALLEL_INTERSECTION_DURATION_FRAMES = 230;

/**
 * Hàm backend tự đặt ngoài thư viện `fastgeo`:
 * - `projectIso(p)`: Chiếu điểm 3D `(x, y, z)` sang tọa độ 2D để hiển thị trên `GeometryCanvas`.
 *   Lý do: `fastgeo` xử lý tính toán hình học 3D nhưng chưa cung cấp phép chiếu phối cảnh/đẳng cự 2D.
 */
function projectIso(p: PointEntity): PointEntity {
  const z = p.z ?? 0;
  return createPoint(`${p.id}_2d`, p.x + 0.45 * p.y, z + 0.28 * p.y);
}

const ThptParallelIntersectionScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const A = createPoint('A', -1.8, 1.4, 0);
    const B = createPoint('B', 1.2, 1.4, 0);
    const C = createPoint('C', 2.0, -1.2, 0);
    const D = createPoint('D', -2.2, -1.2, 0);
    const S = createPoint('S', -0.4, 0.2, 3.0);
    const X = createPoint('X', 2.6, 0.2, 3.0); // Tia Sx // AB // CD

    // Kiểm chứng Sx // AB bằng tích có hướng = 0
    const vAB = createVector('vAB', B.x - A.x, B.y - A.y, (B.z ?? 0) - (A.z ?? 0));
    const vSX = createVector('vSX', X.x - S.x, X.y - S.y, (X.z ?? 0) - (S.z ?? 0));
    const cross = computeCrossProduct(vAB, vSX);
    const crossNorm = Math.hypot(cross.dx, cross.dy, cross.dz ?? 0);

    const pA = projectIso(A);
    const pB = projectIso(B);
    const pC = projectIso(C);
    const pD = projectIso(D);
    const pS = projectIso(S);
    const pX = projectIso(X);

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pD, pS, pX];
    return {pA, pB, pC, pD, pS, pX, bounds, crossNorm};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'planes',
      left: 'AB \\subset (SAB),\\; CD \\subset (SCD)',
      relation: '',
      right: 'AB \\parallel CD',
      note: 'Hai mặt phẳng (SAB) và (SCD) lần lượt chứa hai đường thẳng song song AB và CD.',
      delayFrames: 8,
    },
    {
      id: 'line-sx',
      left: '(SAB) \\cap (SCD) = Sx',
      relation: '\\Rightarrow',
      right: 'Sx \\parallel AB \\parallel CD',
      note: `Kiểm chứng 3D: |[v_AB, v_Sx]| = ${model.crossNorm.toExponential(1)} → cùng phương.`,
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
            ariaLabel="Minh họa định lý giao tuyến song song trong không gian 3D"
          >
            <GeoSegment from={model.pA} to={model.pB} color={palette[0]} strokeWidth={2.6} dashed delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.pD} to={model.pA} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.pC} to={model.pD} color={palette[0]} strokeWidth={2.8} delayFrames={12} durationFrames={20} />

            <GeoSegment from={model.pS} to={model.pA} color={theme.colors.textSecondary} dashed strokeWidth={1.8} delayFrames={18} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pB} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={20} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pC} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={22} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pD} color={theme.colors.textPrimary} strokeWidth={2.4} delayFrames={24} durationFrames={20} />
            <GeoSegment from={model.pS} to={model.pX} color={palette[1]} strokeWidth={3.0} delayFrames={58} durationFrames={22} />

            <GeoPoint at={model.pS} label="S" color={palette[1]} radius={6} delayFrames={16} />
            <GeoPoint at={model.pX} label="x" color={palette[1]} radius={4} delayFrames={62} />
            <GeoPoint at={model.pA} label="A" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.pB} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={10} />
            <GeoPoint at={model.pC} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={12} />
            <GeoPoint at={model.pD} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.3 Định lý giao tuyến song song (3D fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>Sx ∥ AB ∥ CD (|[AB, Sx]| = {model.crossNorm.toExponential(1)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThptParallelIntersection: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Định lý giao tuyến song song"
        subtitle="Hai mặt phẳng chứa hai đường thẳng song song có giao tuyến song song"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THPT_PARALLEL_INTERSECTION_DURATION_FRAMES - 50}>
      <ThptParallelIntersectionScene />
    </Sequence>
  </VideoStageLayout>
);

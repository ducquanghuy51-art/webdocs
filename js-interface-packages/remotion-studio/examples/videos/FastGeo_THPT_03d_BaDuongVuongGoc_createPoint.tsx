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
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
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

  const steps: DerivationStep[] = [
    {
      id: 'proj',
      left: 'SA \\perp (ABC),\\; AB\\text{ là hình chiếu của }SB',
      relation: '',
      right: '',
      note: 'Đường thẳng a = BC nằm trong (ABC).',
      delayFrames: 8,
    },
    {
      id: 'three-perp',
      left: 'BC \\perp AB',
      relation: '\\iff',
      right: 'BC \\perp SB',
      note: `Kiểm chứng 3D: v_AB·v_BC = ${model.dotProj.toFixed(2)} ⇔ v_SB·v_BC = ${model.dotSlant.toFixed(2)}.`,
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
            ariaLabel="Minh họa định lý ba đường vuông góc bằng fastgeo"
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

            <GeoPoint at={model.pS} label="S" color={theme.colors.textPrimary} radius={6} delayFrames={16} />
            <GeoPoint at={model.pA} label="A" color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.pB} label="B" color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.pC} label="C" color={palette[2]} radius={6} delayFrames={14} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.3 Định lý ba đường vuông góc (3D fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                AB·BC = {model.dotProj.toFixed(2)} ⇔ SB·BC = {model.dotSlant.toFixed(2)}
              </strong>
            </div>
          </Fade>
        </div>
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

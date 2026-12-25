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
  GeoCircle,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {computeDistance, createCircle, createPoint, rotate} from 'fastgeo';

export const HSG_CASEY_DURATION_FRAMES = 230;

const HsgCaseyScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const bigCircle = createCircle('O', O, R);

    // Bốn đường tròn nhỏ tiếp xúc ngoài với (O) tại 4 điểm trên (O)
    const specs: Array<{id: string; deg: number; r: number}> = [
      {id: '1', deg: 135, r: 0.45},
      {id: '2', deg: 35, r: 0.55},
      {id: '3', deg: -45, r: 0.4},
      {id: '4', deg: -140, r: 0.5},
    ];

    const smallCircles = specs.map((s) => {
      const center = rotate(createPoint(`c${s.id}`, R + s.r, 0), (s.deg * Math.PI) / 180, O);
      return createCircle(`omega${s.id}`, center, s.r);
    });

    // Độ dài tiếp tuyến chung ngoài t_ij = sqrt(d(Ci, Cj)^2 - (ri - rj)^2)
    const extTan = (i: number, j: number) => {
      const ci = smallCircles[i]!;
      const cj = smallCircles[j]!;
      const d = computeDistance(ci.center, cj.center).value ?? 0;
      const dr = ci.radius - cj.radius;
      return Math.sqrt(Math.max(0, d * d - dr * dr));
    };

    const t12 = extTan(0, 1);
    const t34 = extTan(2, 3);
    const t23 = extTan(1, 2);
    const t41 = extTan(3, 0);
    const t13 = extTan(0, 2);
    const t24 = extTan(1, 3);

    const lhs = t12 * t34 + t23 * t41;
    const rhs = t13 * t24;

    const bounds: GeoBoundableInput[] = [bigCircle, ...smallCircles];
    return {O, bigCircle, smallCircles, bounds, lhs, rhs};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'casey',
      left: 't_{12}t_{34} + t_{23}t_{41}',
      relation: '=',
      right: 't_{13}t_{24}',
      note: 'Định lý Casey: mở rộng định lý Ptolemy cho 4 đường tròn tiếp xúc (O).',
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'verify',
      left: `${model.lhs.toFixed(3)}`,
      relation: '=',
      right: `${model.rhs.toFixed(3)}`,
      note: 'Kiểm chứng tích độ dài các đoạn tiếp tuyến chung ngoài bằng fastgeo.',
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa định lý Casey bằng fastgeo">
            <GeoCircle circle={model.bigCircle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={24} label="(O)" />
            {model.smallCircles.map((c, idx) => (
              <GeoCircle
                key={c.id}
                circle={c}
                stroke={palette[idx % palette.length]!}
                strokeWidth={2.4}
                delayFrames={16 + idx * 8}
                durationFrames={20}
                label={`(O${idx + 1})`}
              />
            ))}
            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học HSG · 3.2 Định lý Casey (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>t₁₂t₃₄ + t₂₃t₄₁ = {model.lhs.toFixed(4)} = t₁₃t₂₄ ({model.rhs.toFixed(4)})</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const HsgCasey: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Định lý Casey" subtitle="t₁₂t₃₄ + t₂₃t₄₁ = t₁₃t₂₄ cho 4 đường tròn tiếp xúc (O)" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={HSG_CASEY_DURATION_FRAMES - 50}>
      <HsgCaseyScene />
    </Sequence>
  </VideoStageLayout>
);

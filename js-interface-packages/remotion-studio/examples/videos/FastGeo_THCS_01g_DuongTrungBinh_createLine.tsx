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
import {
  computeDistance,
  createLine,
  createMidpoint,
  createPoint,
  isParallel,
} from 'fastgeo';

export const THCS_MIDSEGMENT_DURATION_FRAMES = 230;

const ThcsMidsegmentScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    // Hình thang ABCD có đáy nhỏ AB // đáy lớn CD
    const A = createPoint('A', -1.5, 2.0);
    const B = createPoint('B', 1.7, 2.0);
    const C = createPoint('C', 3.0, -1.6);
    const D = createPoint('D', -2.8, -1.6);

    const M = createMidpoint('M', A, D);
    const N = createMidpoint('N', B, C);
    const P = createMidpoint('P', A, C); // Trung điểm đường chéo AC

    const ab = computeDistance(A, B).value ?? 0;
    const cd = computeDistance(C, D).value ?? 0;
    const mp = computeDistance(M, P).value ?? 0;
    const pn = computeDistance(P, N).value ?? 0;
    const mn = computeDistance(M, N).value ?? 0;
    const parallelMN_CD = isParallel(createLine('MN', M, N), createLine('CD', C, D));

    const bounds: GeoBoundableInput[] = [A, B, C, D];
    return {A, B, C, D, M, N, P, bounds, ab, cd, mp, pn, mn, parallelMN_CD};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'tri-mid',
      left: 'MP = \\frac{1}{2}CD,\\; PN = \\frac{1}{2}AB',
      relation: '',
      right: '',
      note: `Đường trung bình tam giác △ADC và △CAB: MP = ${model.mp.toFixed(2)}, PN = ${model.pn.toFixed(2)}.`,
      delayFrames: 8,
    },
    {
      id: 'trap-parallel',
      left: 'MN \\parallel AB',
      relation: '\\parallel',
      right: 'CD',
      note: `Kiểm chứng song song: isParallel(MN, CD) = ${String(model.parallelMN_CD)}.`,
      accent: 'highlight',
      delayFrames: 48,
    },
    {
      id: 'trap-length',
      left: 'MN',
      relation: '=',
      right: '\\frac{AB + CD}{2}',
      note: `Đường trung bình hình thang: MN = ${model.mn.toFixed(2)} = (${model.ab.toFixed(1)} + ${model.cd.toFixed(1)}) / 2.`,
      accent: 'result',
      delayFrames: 88,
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
            ariaLabel="Minh họa đường trung bình tam giác và đường trung bình hình thang bằng fastgeo"
          >
            <GeoSegment from={model.A} to={model.B} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={20} />
            <GeoSegment from={model.B} to={model.C} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={6} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.D} to={model.A} color={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.A} to={model.C} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={16} durationFrames={20} />

            <GeoSegment from={model.M} to={model.P} color={palette[0]} strokeWidth={2.8} delayFrames={24} durationFrames={22} />
            <GeoSegment from={model.P} to={model.N} color={palette[2]} strokeWidth={2.8} delayFrames={36} durationFrames={22} />

            <GeoPoint at={model.A} label="A" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.B} label="B" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.C} label="C" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.D} label="D" color={theme.colors.textPrimary} radius={5} delayFrames={8} />
            <GeoPoint at={model.M} label="M" color={palette[0]} radius={6} delayFrames={24} />
            <GeoPoint at={model.P} label="P" color={palette[1]} radius={6} delayFrames={28} />
            <GeoPoint at={model.N} label="N" color={palette[2]} radius={6} delayFrames={36} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={24} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={96} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.1 Đường trung bình tam giác &amp; hình thang (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>
                AB = {model.ab.toFixed(2)}, CD = {model.cd.toFixed(2)} · MN = {model.mn.toFixed(2)}
              </strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsMidsegment: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tính chất đường trung bình"
        subtitle="Đường trung bình của tam giác và hình thang"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_MIDSEGMENT_DURATION_FRAMES - 50}>
      <ThcsMidsegmentScene />
    </Sequence>
  </VideoStageLayout>
);

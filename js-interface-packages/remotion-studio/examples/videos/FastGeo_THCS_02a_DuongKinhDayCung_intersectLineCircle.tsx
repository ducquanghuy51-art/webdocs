import React, {useMemo} from 'react';
import {
  interpolate,
  Sequence} from 'remotion';
import {
  Fade,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  GeoAngle,
  GeoCircle,
  GeoLine,
  GeoSegment,
  GeometryCanvas,
  GeoPoint,
  AlgStepDerivation,
  type DerivationStep,
  type GeoBoundableInput,
} from '@lib/math';
import {
  computeDistance,
  createCircle,
  createLine,
  createPoint,
  intersectLineCircle,
  projectPointOnLine,
} from 'fastgeo';

export const THCS_DIAMETER_CHORD_DURATION_FRAMES = 220;

const ThcsDiameterChordScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;
  const frame = useSafeFrame();

  // Dây cung AB dịch chuyển theo phương ngang để minh họa OH ⊥ AB <=> HA = HB
  const chordY = interpolate(frame, [65, 145], [1.4, -0.9], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const unionBounds = useMemo<GeoBoundableInput[]>(() => {
    const O = createPoint('Ob', 0, 0);
    return [createCircle('cb', O, 2.6)];
  }, []);

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.6;
    const circle = createCircle('omega', O, R);

    const chordLine = createLine('AB_line', createPoint('p1', -3, chordY), createPoint('p2', 3, chordY));
    const hits = intersectLineCircle(chordLine, circle, {idPrefix: 'chord'});
    const sorted = [...hits].sort((u, v) => u.x - v.x);
    const A = sorted[0] ?? createPoint('A', -2, chordY);
    const B = sorted[1] ?? createPoint('B', 2, chordY);

    const C = createPoint('C', 0, R);
    const D = createPoint('D', 0, -R);
    const diameterCD = createLine('CD', C, D);
    const H = projectPointOnLine('H', O, chordLine);

    const ha = computeDistance(H, A).value ?? 0;
    const hb = computeDistance(H, B).value ?? 0;
    const oh = computeDistance(O, H).value ?? 0;

    return {O, A, B, C, D, H, circle, diameterCD, ha, hb, oh, R};
  }, [chordY]);

  const steps: DerivationStep[] = [
    {
      id: 'perp',
      left: 'CD \\perp AB',
      relation: '\\text{tại }',
      right: 'H',
      note: 'Đường kính CD vuông góc với dây cung AB không đi qua tâm tại H.',
      delayFrames: 8,
    },
    {
      id: 'midpoint',
      left: 'HA',
      relation: '=',
      right: 'HB',
      note: `H là trung điểm AB: HA = ${model.ha.toFixed(2)}, HB = ${model.hb.toFixed(2)}.`,
      accent: 'highlight',
      delayFrames: 42,
    },
    {
      id: 'pythagore-oh',
      left: 'OH^2 + HA^2',
      relation: '=',
      right: 'R^2',
      note: `Kiểm chứng: OH = ${model.oh.toFixed(2)}, OH² + HA² = ${(model.oh * model.oh + model.ha * model.ha).toFixed(2)} = R² (${(model.R * model.R).toFixed(2)}).`,
      accent: 'result',
      delayFrames: 82,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas
            entities={unionBounds}
            width={920}
            height={720}
            ariaLabel="Minh họa quan hệ vuông góc giữa đường kính và dây cung bằng fastgeo"
          >
            <GeoCircle circle={model.circle} stroke={theme.colors.textPrimary} strokeWidth={2.6} delayFrames={4} durationFrames={24} label="(O)" />
            <GeoLine line={model.diameterCD} color={palette[1]} dashed strokeWidth={1.8} delayFrames={14} durationFrames={20} />
            <GeoSegment from={model.C} to={model.D} color={palette[1]} strokeWidth={2.4} delayFrames={16} durationFrames={22} />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />
            <GeoSegment from={model.O} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={48} durationFrames={18} />
            <GeoAngle vertex={model.H} rayA={model.C} rayB={model.B} color={palette[1]} isRightAngle delayFrames={28} />

            <GeoPoint at={model.O} label="O" color={theme.colors.textSecondary} radius={5} delayFrames={8} />
            <GeoPoint at={model.C} label="C" color={palette[1]} radius={5} delayFrames={16} />
            <GeoPoint at={model.D} label="D" color={palette[1]} radius={5} delayFrames={18} />
            <GeoPoint at={model.A} label="A" color={palette[0]} radius={6} delayFrames={22} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={6} delayFrames={24} />
            <GeoPoint at={model.H} label="H" color={theme.colors.tones.warning.ink} radius={6} delayFrames={28} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={90} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THCS · 1.2 Đường kính &amp; Dây cung (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>HA = HB = {model.ha.toFixed(2)} · OH = {model.oh.toFixed(2)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const ThcsDiameterChord: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Đường kính & Dây cung"
        subtitle="Đường kính vuông góc với dây cung thì đi qua trung điểm dây ấy"
        fadeInFrames={15}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={THCS_DIAMETER_CHORD_DURATION_FRAMES - 50}>
      <ThcsDiameterChordScene />
    </Sequence>
  </VideoStageLayout>
);

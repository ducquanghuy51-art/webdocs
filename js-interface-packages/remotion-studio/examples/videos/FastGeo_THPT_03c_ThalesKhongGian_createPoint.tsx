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

    const bounds: GeoBoundableInput[] = [pA, pB, pC, pD, pE, pF];
    return {pA, pB, pC, pD, pE, pF, bounds, r1: ab / bc, r2: de / ef};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'planes-parallel',
      left: '(P) \\parallel (Q) \\parallel (R)',
      relation: '',
      right: '',
      note: 'Ba mặt phẳng song song cắt hai cát tuyến bất kỳ tại (A, B, C) và (D, E, F).',
      delayFrames: 8,
    },
    {
      id: 'space-thales',
      left: '\\frac{AB}{BC}',
      relation: '=',
      right: '\\frac{DE}{EF}',
      note: `Tỉ số 3D đo bằng fastgeo: AB/BC = ${model.r1.toFixed(3)}, DE/EF = ${model.r2.toFixed(3)}.`,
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
            ariaLabel="Minh họa định lý Thales trong không gian bằng fastgeo"
          >
            <GeoSegment from={model.pA} to={model.pD} color={palette[2]} dashed strokeWidth={1.8} delayFrames={8} durationFrames={20} />
            <GeoSegment from={model.pB} to={model.pE} color={palette[2]} dashed strokeWidth={1.8} delayFrames={12} durationFrames={20} />
            <GeoSegment from={model.pC} to={model.pF} color={palette[2]} dashed strokeWidth={1.8} delayFrames={16} durationFrames={20} />

            <GeoSegment from={model.pA} to={model.pC} color={palette[0]} strokeWidth={2.8} delayFrames={22} durationFrames={22} />
            <GeoSegment from={model.pD} to={model.pF} color={palette[1]} strokeWidth={2.8} delayFrames={26} durationFrames={22} />

            <GeoPoint at={model.pA} label="A" color={palette[0]} radius={6} delayFrames={10} />
            <GeoPoint at={model.pB} label="B" color={palette[0]} radius={6} delayFrames={14} />
            <GeoPoint at={model.pC} label="C" color={palette[0]} radius={6} delayFrames={18} />
            <GeoPoint at={model.pD} label="D" color={palette[1]} radius={6} delayFrames={12} />
            <GeoPoint at={model.pE} label="E" color={palette[1]} radius={6} delayFrames={16} />
            <GeoPoint at={model.pF} label="F" color={palette[1]} radius={6} delayFrames={20} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={25} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học THPT · 2.3 Định lý Thales trong không gian (3D fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>AB/BC = {model.r1.toFixed(3)} = DE/EF ({model.r2.toFixed(3)})</strong>
            </div>
          </Fade>
        </div>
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

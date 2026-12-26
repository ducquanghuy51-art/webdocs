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
  createPoint,
  isCollinear,
  isTangent,
  rotate,
} from 'fastgeo';

export const OLY_ARCHIMEDES_DURATION_FRAMES = 230;

const OlyArchimedesScene: React.FC = () => {
  const theme = useVideoTheme();
  const palette = theme.colors.series;

  const model = useMemo(() => {
    const O = createPoint('O', 0, 0);
    const R = 2.4;
    const bigCircle = createCircle('omega', O, R);

    // Dây AB nằm ngang tại y = -0.6; cung trên có điểm chính giữa N(0, -R) (cung không chứa T ở trên!)
    const yChord = -0.6;
    const xChord = Math.sqrt(R * R - yChord * yChord);
    const A = createPoint('A', -xChord, yChord);
    const B = createPoint('B', xChord, yChord);
    const N = createPoint('N', 0, -R); // Điểm chính giữa cung AB không chứa T

    // Chọn tiếp điểm T ở cung trên, bán kính đường tròn nhỏ r sao cho tiếp xúc với dây y = yChord và cung (O; R)
    // Với góc θ của T: tâm C = ((R-r)cosθ, (R-r)sinθ) và (R-r)sinθ - r = yChord => r = ((R)*sinθ - yChord)/(1 + sinθ)
    const theta = (68 * Math.PI) / 180;
    const sinT = Math.sin(theta);
    const r = (R * sinT - yChord) / (1 + sinT);
    const T = rotate(createPoint('T0', R, 0), theta, O);
    const C = createPoint('C', (R - r) * Math.cos(theta), (R - r) * sinT);
    const smallCircle = createCircle('small', C, r);
    const M = createPoint('M', C.x, yChord);

    const collinearTMN = isCollinear(T, M, N);
    const tanCheck = isTangent(bigCircle, smallCircle);
    const na = computeDistance(N, A).value ?? 0;
    const nm = computeDistance(N, M).value ?? 0;
    const nt = computeDistance(N, T).value ?? 0;

    const bounds: GeoBoundableInput[] = [bigCircle];
    return {O, A, B, T, M, N, bigCircle, smallCircle, bounds, collinearTMN, tanCheck, naSq: na * na, nmNt: nm * nt};
  }, []);

  const steps: DerivationStep[] = [
    {
      id: 'collinear',
      left: 'T, M, N',
      relation: '\\in',
      right: '\\text{một đường thẳng}',
      note: `TM đi qua điểm chính giữa N của cung AB: ${String(model.collinearTMN)} (tiếp xúc: ${String(model.tanCheck)}).`,
      accent: 'highlight',
      delayFrames: 8,
    },
    {
      id: 'power',
      left: 'NA^2',
      relation: '=',
      right: 'NM \\cdot NT',
      note: `NA² = ${model.naSq.toFixed(3)}, NM·NT = ${model.nmNt.toFixed(3)}.`,
      accent: 'result',
      delayFrames: 64,
    },
  ];

  return (
    <SplitFrame
      ratio={[1.2, 1]}
      primary={
        <Fade inFrames={12}>
          <GeometryCanvas entities={model.bounds} width={920} height={720} ariaLabel="Minh họa bổ đề Archimedes bằng fastgeo">
            <GeoCircle circle={model.bigCircle} stroke={theme.colors.textPrimary} strokeWidth={2.5} delayFrames={4} durationFrames={22} label="(O)" />
            <GeoCircle circle={model.smallCircle} stroke={palette[1]} strokeWidth={2.5} delayFrames={16} durationFrames={22} label="(C)" />
            <GeoSegment from={model.A} to={model.B} color={palette[0]} strokeWidth={2.5} delayFrames={10} durationFrames={20} />
            <GeoSegment from={model.T} to={model.N} color={palette[2]} strokeWidth={2.3} delayFrames={36} durationFrames={22} />
            <GeoSegment from={model.N} to={model.A} color={theme.colors.textSecondary} dashed strokeWidth={1.6} delayFrames={56} durationFrames={18} />

            <GeoPoint at={model.A} label="A" color={palette[0]} radius={5} delayFrames={10} />
            <GeoPoint at={model.B} label="B" color={palette[0]} radius={5} delayFrames={12} />
            <GeoPoint at={model.T} label="T" color={palette[1]} radius={6} delayFrames={20} />
            <GeoPoint at={model.M} label="M" color={palette[1]} radius={6} delayFrames={24} />
            <GeoPoint at={model.N} label="N" color={palette[2]} radius={6} delayFrames={36} />
          </GeometryCanvas>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <AlgStepDerivation steps={steps} fontSize={23} alignRelations={false} focusMode="active-bright" />
          <Fade delayFrames={76} inFrames={18}>
            <div style={{padding: '14px 18px', borderRadius: 12, border: `1px solid ${theme.colors.border}`, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary, fontFamily: theme.fonts.body, fontSize: 16, lineHeight: 1.65}}>
              <div>Hình học Olympiad · 4.3 Bổ đề Archimedes (100% fastgeo)</div>
              <strong style={{color: theme.colors.tones.success.ink}}>T, M, N thẳng hàng ({String(model.collinearTMN)}) · NA² = NM·NT = {model.naSq.toFixed(3)}</strong>
            </div>
          </Fade>
        </div>
      }
    />
  );
};

export const OlyArchimedesLemma: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard title="Bổ đề Archimedes" subtitle="TM đi qua điểm chính giữa N của cung AB & NA² = NM·NT" fadeInFrames={15} outFrames={10} totalFrames={50} />
    </Sequence>
    <Sequence from={50} durationInFrames={OLY_ARCHIMEDES_DURATION_FRAMES - 50}>
      <OlyArchimedesScene />
    </Sequence>
  </VideoStageLayout>
);
